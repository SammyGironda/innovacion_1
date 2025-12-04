import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Plus, MapPin, Calendar, Droplets, Thermometer, MoreVertical, Edit, Trash2 } from "lucide-react";
import { Badge } from "./ui/badge";

interface Crop {
  id: string;
  name: string;
  type: string;
  location: string;
  plantedDate: string;
  status: "healthy" | "warning" | "critical";
  area: string;
  waterLevel: number;
  temperature: number;
}

const mockCrops: Crop[] = [
  {
    id: "1",
    name: "Tomate - Parcela A",
    type: "Tomate",
    location: "Sector Norte",
    plantedDate: "15 Mar 2024",
    status: "healthy",
    area: "2.5 ha",
    waterLevel: 85,
    temperature: 24,
  },
  {
    id: "2",
    name: "Maíz - Parcela B",
    type: "Maíz",
    location: "Sector Este",
    plantedDate: "10 Feb 2024",
    status: "healthy",
    area: "4.0 ha",
    waterLevel: 78,
    temperature: 26,
  },
  {
    id: "3",
    name: "Lechuga - Parcela C",
    type: "Lechuga",
    location: "Sector Sur",
    plantedDate: "22 Abr 2024",
    status: "warning",
    area: "1.2 ha",
    waterLevel: 62,
    temperature: 22,
  },
  {
    id: "4",
    name: "Zanahoria - Parcela D",
    type: "Zanahoria",
    location: "Sector Oeste",
    plantedDate: "05 Mar 2024",
    status: "healthy",
    area: "1.8 ha",
    waterLevel: 80,
    temperature: 23,
  },
  {
    id: "5",
    name: "Fresa - Parcela E",
    type: "Fresa",
    location: "Invernadero 1",
    plantedDate: "18 Ene 2024",
    status: "critical",
    area: "0.8 ha",
    waterLevel: 45,
    temperature: 28,
  },
  {
    id: "6",
    name: "Pepino - Parcela F",
    type: "Pepino",
    location: "Sector Norte",
    plantedDate: "12 Abr 2024",
    status: "healthy",
    area: "1.5 ha",
    waterLevel: 88,
    temperature: 25,
  },
];

interface CultivosPageProps {
  onCreateCrop: () => void;
  onEditCrop: (cropId: string) => void;
}

export function CultivosPage({ onCreateCrop, onEditCrop }: CultivosPageProps) {
  const [crops] = useState<Crop[]>(mockCrops);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const getStatusColor = (status: Crop["status"]) => {
    switch (status) {
      case "healthy":
        return "bg-accent text-accent-foreground";
      case "warning":
        return "bg-secondary text-secondary-foreground";
      case "critical":
        return "bg-destructive text-destructive-foreground";
    }
  };

  const getStatusLabel = (status: Crop["status"]) => {
    switch (status) {
      case "healthy":
        return "Saludable";
      case "warning":
        return "Atención";
      case "critical":
        return "Crítico";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2>Mis Cultivos</h2>
          <p className="text-muted-foreground">
            Gestiona y monitorea todos tus cultivos
          </p>
        </div>
        <Button onClick={onCreateCrop} className="w-full sm:w-auto">
          <Plus className="size-5 mr-2" />
          Crear Cultivo
        </Button>
      </div>

      {/* Filters and View Toggle */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
          <Button variant="outline" size="sm">Todos ({crops.length})</Button>
          <Button variant="ghost" size="sm">
            Saludables ({crops.filter((c) => c.status === "healthy").length})
          </Button>
          <Button variant="ghost" size="sm">
            Atención ({crops.filter((c) => c.status === "warning").length})
          </Button>
          <Button variant="ghost" size="sm">
            Críticos ({crops.filter((c) => c.status === "critical").length})
          </Button>
        </div>

        <div className="flex gap-2">
          <Button
            variant={viewMode === "grid" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("grid")}
          >
            Grid
          </Button>
          <Button
            variant={viewMode === "list" ? "default" : "outline"}
            size="sm"
            onClick={() => setViewMode("list")}
          >
            Lista
          </Button>
        </div>
      </div>

      {/* Crops Grid */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {crops.map((crop) => (
            <Card key={crop.id} className="overflow-hidden group hover:shadow-lg transition-shadow">
              <div className="p-6 space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h4 className="truncate">{crop.name}</h4>
                    <p className="text-sm text-muted-foreground">{crop.type}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className={getStatusColor(crop.status)}>
                      {getStatusLabel(crop.status)}
                    </Badge>
                    <button className="p-1 hover:bg-muted rounded opacity-0 group-hover:opacity-100 transition-opacity">
                      <MoreVertical className="size-4" />
                    </button>
                  </div>
                </div>

                {/* Stats */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="size-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{crop.location}</span>
                    <span className="ml-auto">{crop.area}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="size-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Plantado:</span>
                    <span className="ml-auto">{crop.plantedDate}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Droplets className="size-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Humedad:</span>
                    <span className="ml-auto">{crop.waterLevel}%</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Thermometer className="size-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Temperatura:</span>
                    <span className="ml-auto">{crop.temperature}°C</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => onEditCrop(crop.id)}
                  >
                    <Edit className="size-4 mr-2" />
                    Editar
                  </Button>
                  <Button variant="outline" size="sm">
                    Ver Detalles
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        /* Crops List */
        <Card>
          <div className="divide-y divide-border">
            {crops.map((crop) => (
              <div
                key={crop.id}
                className="p-4 lg:p-6 hover:bg-muted/30 transition-colors"
              >
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-3">
                      <h4>{crop.name}</h4>
                      <Badge variant="secondary" className={getStatusColor(crop.status)}>
                        {getStatusLabel(crop.status)}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="size-4" />
                        {crop.location} • {crop.area}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="size-4" />
                        {crop.plantedDate}
                      </span>
                      <span className="flex items-center gap-1">
                        <Droplets className="size-4" />
                        {crop.waterLevel}%
                      </span>
                      <span className="flex items-center gap-1">
                        <Thermometer className="size-4" />
                        {crop.temperature}°C
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onEditCrop(crop.id)}
                    >
                      <Edit className="size-4 mr-2" />
                      Editar
                    </Button>
                    <Button variant="outline" size="sm">
                      Ver Detalles
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
