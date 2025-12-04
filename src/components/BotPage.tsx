import { useState, useRef, useEffect } from "react";
import { Button } from "./ui/button";
import { Send, Bot, User } from "lucide-react";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

const initialMessages: Message[] = [
  {
    id: "1",
    text: "¡Hola! Soy tu asistente agrícola virtual. Estoy aquí para ayudarte con tus cultivos, responder preguntas sobre agricultura y brindarte recomendaciones personalizadas. ¿En qué puedo ayudarte hoy?",
    sender: "bot",
    timestamp: new Date(),
  },
];

const botResponses = [
  "Para el cultivo de tomate, te recomiendo mantener el pH del suelo entre 6.0 y 6.8. Es importante asegurar un buen drenaje y un riego constante.",
  "El maíz requiere temperaturas entre 18-27°C para un crecimiento óptimo. Asegúrate de aplicar nitrógeno en las primeras etapas de crecimiento.",
  "La rotación de cultivos es fundamental para mantener la salud del suelo. Te recomiendo alternar cultivos de diferentes familias cada temporada.",
  "Para combatir plagas de forma natural, puedes usar extractos de ajo o neem. También considera plantar flores que atraigan insectos beneficiosos.",
  "El riego por goteo puede ahorrarte hasta un 50% de agua comparado con métodos tradicionales, además de ser más eficiente.",
  "Basándome en los datos de tu cultivo, sugiero ajustar el nivel de pH y aumentar ligeramente el riego en las próximas semanas.",
];

export function BotPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponses[Math.floor(Math.random() * botResponses.length)],
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("es-ES", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const quickActions = [
    "¿Cómo mejorar el pH del suelo?",
    "Consejos para riego eficiente",
    "Prevenir plagas naturalmente",
    "Análisis de mi cultivo",
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2>Asistente Virtual</h2>
        <p className="text-muted-foreground">
          Pregunta sobre tus cultivos y recibe recomendaciones personalizadas
        </p>
      </div>

      {/* Chat Container */}
      <div className="bg-card border border-border rounded-lg overflow-hidden flex flex-col h-[calc(100vh-16rem)] max-h-[700px]">
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${
                message.sender === "user" ? "flex-row-reverse" : ""
              }`}
            >
              {/* Avatar */}
              <div
                className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                  message.sender === "bot"
                    ? "bg-accent text-accent-foreground"
                    : "bg-primary text-primary-foreground"
                }`}
              >
                {message.sender === "bot" ? (
                  <Bot className="size-5" />
                ) : (
                  <User className="size-5" />
                )}
              </div>

              {/* Message Bubble */}
              <div
                className={`flex-1 max-w-[80%] lg:max-w-[70%] ${
                  message.sender === "user" ? "text-right" : ""
                }`}
              >
                <div
                  className={`inline-block rounded-2xl px-4 py-3 ${
                    message.sender === "bot"
                      ? "bg-muted text-foreground rounded-tl-none"
                      : "bg-primary text-primary-foreground rounded-tr-none"
                  }`}
                >
                  <p className="whitespace-pre-wrap break-words">
                    {message.text}
                  </p>
                </div>
                <p className="text-xs text-muted-foreground mt-1 px-2">
                  {formatTime(message.timestamp)}
                </p>
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center">
                <Bot className="size-5" />
              </div>
              <div className="bg-muted rounded-2xl rounded-tl-none px-4 py-3">
                <div className="flex gap-1">
                  <div
                    className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                    style={{ animationDelay: "0ms" }}
                  />
                  <div
                    className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                    style={{ animationDelay: "150ms" }}
                  />
                  <div
                    className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                    style={{ animationDelay: "300ms" }}
                  />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Actions */}
        {messages.length <= 1 && (
          <div className="px-4 lg:px-6 pb-4">
            <p className="text-sm text-muted-foreground mb-3">
              Sugerencias rápidas:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {quickActions.map((action) => (
                <button
                  key={action}
                  onClick={() => setInput(action)}
                  className="px-4 py-2 bg-muted hover:bg-muted/80 rounded-lg text-sm text-left transition-colors"
                >
                  {action}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Area */}
        <div className="border-t border-border p-4 lg:p-6 bg-background">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Escribe tu pregunta..."
              className="flex-1 px-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            <Button
              onClick={handleSendMessage}
              disabled={!input.trim()}
              className="px-4 py-3"
            >
              <Send className="size-5" />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            Presiona Enter para enviar, Shift + Enter para nueva línea
          </p>
        </div>
      </div>
    </div>
  );
}
