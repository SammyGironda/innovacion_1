// Hook para lógica del bot rule-based
import { useState, useEffect } from 'react';
import { getBotDataset, getRecommendationsRules } from '../services/DataService';

const HISTORY_KEY = 'agroapp_bot_history';

function matchIntent(input, dataset) {
  input = input.toLowerCase();
  for (const item of dataset) {
    if (item.examples.some(ex => input.includes(ex.toLowerCase()))) {
      return item;
    }
  }
  return null;
}

export function useBot() {
  const [messages, setMessages] = useState(() => {
    const local = localStorage.getItem(HISTORY_KEY);
    return local ? JSON.parse(local) : [
      { id: '1', text: '¡Hola! Soy tu asistente agrícola virtual. ¿En qué puedo ayudarte hoy?', sender: 'bot', timestamp: Date.now() }
    ];
  });
  const [isTyping, setIsTyping] = useState(false);
  const [dataset, setDataset] = useState([]);
  const [rules, setRules] = useState([]);

  useEffect(() => {
    setDataset(getBotDataset());
    setRules(getRecommendationsRules());
  }, []);

  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(messages));
  }, [messages]);

  const sendMessage = (input, cropType = null) => {
    if (!input.trim()) return;
    const userMsg = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: Date.now()
    };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      let botMsg = null;
      const intent = matchIntent(input, dataset);
      if (intent) {
        botMsg = {
          id: Date.now().toString(),
          text: intent.responses[0],
          sender: 'bot',
          timestamp: Date.now()
        };
      } else if (cropType) {
        // Buscar reglas por tipo de cultivo
        const cropRules = rules.find(r => r.cropType === cropType);
        if (cropRules && cropRules.rules.length > 0) {
          botMsg = {
            id: Date.now().toString(),
            text: cropRules.rules[0].recommendation,
            sender: 'bot',
            timestamp: Date.now()
          };
        }
      }
      if (!botMsg) {
        botMsg = {
          id: Date.now().toString(),
          text: 'No tengo una respuesta precisa, pero puedo ayudarte a buscar información.',
          sender: 'bot',
          timestamp: Date.now()
        };
      }
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 800);
  };

  const resetHistory = () => {
    setMessages([
      { id: '1', text: '¡Hola! Soy tu asistente agrícola virtual. ¿En qué puedo ayudarte hoy?', sender: 'bot', timestamp: Date.now() }
    ]);
    localStorage.removeItem(HISTORY_KEY);
  };

  return {
    messages,
    isTyping,
    sendMessage,
    resetHistory
  };
}
