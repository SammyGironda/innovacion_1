import { useBot } from '../hooks/useBot';
import BotPage from '../components/BotPage';

export default function BotLogic() {
  const { messages, isTyping, sendMessage, resetHistory } = useBot();

  return (
    <BotPage
      messages={messages}
      isTyping={isTyping}
      onSendMessage={sendMessage}
      onResetHistory={resetHistory}
    />
  );
}
