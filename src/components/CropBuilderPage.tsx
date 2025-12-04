import { useState } from "react";
import { Button } from "./ui/button";
import { FormInput } from "./FormInput";
import { Card } from "./ui/card";
import { X, Plus, Save, Trash2, Grid3x3 } from "lucide-react";

interface Parcel {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  name: string;
  cropType: string;
  plantDate: string;
  ph: string;
  irrigation: string;
  fertilizer: string;
}

export function CropBuilderPage() {
  const [parcels, setParcels] = useState<Parcel[]>([
    {
      id: "1",
      x: 50,
      y: 50,
      width: 150,
      height: 100,
      name: "Parcela A",
      cropType: "Tomate",
      plantDate: "2024-03-15",
      ph: "6.5",
      irrigation: "Goteo",
      fertilizer: "NPK 15-15-15",
    },
    {
      id: "2",
      x: 220,
      y: 50,
      width: 120,
      height: 120,
      name: "Parcela B",
      cropType: "Maíz",
      plantDate: "2024-02-10",
      ph: "6.8",
      irrigation: "Aspersión",
      fertilizer: "NPK 20-10-10",
    },
  ]);
  const [selectedParcelId, setSelectedParcelId] = useState<string | null>(null);
  const [showGrid, setShowGrid] = useState(true);

  const selectedParcel = parcels.find((p) => p.id === selectedParcelId);

  const handleUpdateParcel = (field: keyof Parcel, value: string) => {
    if (!selectedParcelId) return;
    
    setParcels((prev) =>
      prev.map((p) =>
        p.id === selectedParcelId ? { ...p, [field]: value } : p
      )
    );
  };

  const handleAddParcel = () => {
    const newParcel: Parcel = {
      id: Date.now().toString(),
      x: 100,
      y: 180,
      width: 130,
      height: 90,
      name: `Parcela ${String.fromCharCode(65 + parcels.length)}`,
      cropType: "",
      plantDate: new Date().toISOString().split("T")[0],
      ph: "",
      irrigation: "",
      fertilizer: "",
    };
    setParcels((prev) => [...prev, newParcel]);
    setSelectedParcelId(newParcel.id);
  };

  const handleDeleteParcel = () => {
    if (!selectedParcelId) return;
    setParcels((prev) => prev.filter((p) => p.id !== selectedParcelId));
    setSelectedParcelId(null);
  };

  const getParcelColor = (index: number) => {
    const colors = ["#53708C", "#3E852D", "#A46D49", "#856342", "#474D3A"];
    return colors[index % colors.length];
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2>Editor de Cultivos</h2>
          <p className="text-muted-foreground">
            Diseña y organiza tus parcelas de cultivo
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setShowGrid(!showGrid)}>
            <Grid3x3 className="size-5 mr-2" />
            {showGrid ? "Ocultar" : "Mostrar"} Grid
          </Button>
          <Button>
            <Save className="size-5 mr-2" />
            Guardar
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Canvas Area */}
        <div className="lg:col-span-2">
          <Card className="p-4 lg:p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3>Canvas de Diseño</h3>
                <Button variant="outline" size="sm" onClick={handleAddParcel}>
                  <Plus className="size-4 mr-2" />
                  Agregar Parcela
                </Button>
              </div>

              {/* Canvas */}
              <div className="relative bg-muted/20 rounded-lg overflow-hidden border-2 border-border min-h-[500px]">
                {/* Grid Background */}
                {showGrid && (
                  <svg
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    style={{ opacity: 0.2 }}
                  >
                    <defs>
                      <pattern
                        id="grid"
                        width="20"
                        height="20"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 20 0 L 0 0 0 20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="0.5"
                        />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                  </svg>
                )}

                {/* Parcels */}
                {parcels.map((parcel, index) => {
                  const isSelected = parcel.id === selectedParcelId;
                  return (
                    <div
                      key={parcel.id}
                      onClick={() => setSelectedParcelId(parcel.id)}
                      className={`absolute cursor-pointer transition-all ${
                        isSelected
                          ? "ring-4 ring-primary ring-offset-2 z-10"
                          : "hover:ring-2 hover:ring-primary/50"
                      }`}
                      style={{
                        left: `${parcel.x}px`,
                        top: `${parcel.y}px`,
                        width: `${parcel.width}px`,
                        height: `${parcel.height}px`,
                        backgroundColor: getParcelColor(index),
                        opacity: 0.85,
                        borderRadius: "8px",
                      }}
                    >
                      <div className="p-3 text-white h-full flex flex-col justify-between">
                        <div>
                          <p className="text-sm truncate">{parcel.name}</p>
                          {parcel.cropType && (
                            <p className="text-xs opacity-90 truncate">
                              {parcel.cropType}
                            </p>
                          )}
                        </div>
                        {isSelected && (
                          <div className="flex items-center justify-between text-xs">
                            <span className="opacity-75">Seleccionado</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

                {/* Empty State */}
                {parcels.length === 0 && (
                  <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                    <div className="text-center space-y-2">
                      <Grid3x3 className="size-12 mx-auto opacity-50" />
                      <p>Haz clic en "Agregar Parcela" para comenzar</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Card>
        </div>

        {/* Properties Panel */}
        <div className="lg:col-span-1">
          <Card className="p-4 lg:p-6 sticky top-24">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3>Propiedades</h3>
                {selectedParcelId && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleDeleteParcel}
                  >
                    <Trash2 className="size-4 text-destructive" />
                  </Button>
                )}
              </div>

              {selectedParcel ? (
                <div className="space-y-4">
                  <FormInput
                    label="Nombre de Parcela"
                    value={selectedParcel.name}
                    onChange={(e) => handleUpdateParcel("name", e.target.value)}
                    placeholder="Ej: Parcela A"
                  />

                  <FormInput
                    label="Tipo de Cultivo"
                    value={selectedParcel.cropType}
                    onChange={(e) => handleUpdateParcel("cropType", e.target.value)}
                    placeholder="Ej: Tomate, Maíz"
                  />

                  <FormInput
                    label="Fecha de Siembra"
                    type="date"
                    value={selectedParcel.plantDate}
                    onChange={(e) => handleUpdateParcel("plantDate", e.target.value)}
                  />

                  <div className="pt-4 border-t border-border">
                    <h4 className="mb-4">Parámetros</h4>
                    
                    <div className="space-y-4">
                      <FormInput
                        label="pH del Suelo"
                        value={selectedParcel.ph}
                        onChange={(e) => handleUpdateParcel("ph", e.target.value)}
                        placeholder="Ej: 6.5"
                        type="number"
                        step="0.1"
                      />

                      <div className="flex flex-col gap-1.5">
                        <label>Sistema de Riego</label>
                        <select
                          value={selectedParcel.irrigation}
                          onChange={(e) =>
                            handleUpdateParcel("irrigation", e.target.value)
                          }
                          className="px-4 py-2.5 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        >
                          <option value="">Seleccionar...</option>
                          <option value="Goteo">Goteo</option>
                          <option value="Aspersión">Aspersión</option>
                          <option value="Inundación">Inundación</option>
                          <option value="Manual">Manual</option>
                        </select>
                      </div>

                      <FormInput
                        label="Fertilizante"
                        value={selectedParcel.fertilizer}
                        onChange={(e) =>
                          handleUpdateParcel("fertilizer", e.target.value)
                        }
                        placeholder="Ej: NPK 15-15-15"
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <h4 className="mb-3">Dimensiones</h4>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-muted-foreground">Ancho</p>
                        <p>{selectedParcel.width}px</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Alto</p>
                        <p>{selectedParcel.height}px</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">X</p>
                        <p>{selectedParcel.x}px</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Y</p>
                        <p>{selectedParcel.y}px</p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <p>Selecciona una parcela para editar sus propiedades</p>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
