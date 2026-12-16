import { useAui } from "@assistant-ui/react";
import { useNavigate } from "react-router";
import { MessageCircle } from "lucide-react";

// Sends a question to the chat and opens the chat page.
const AskAssistantButton = ({ courseTitle }) => {
  const aui = useAui();
  const navigate = useNavigate();

  const ask = () => {
    aui.thread().append(`درباره درس «${courseTitle}» توضیح بده.`);
    navigate("/");
  };

  return (
    <button
      type="button"
      onClick={ask}
      className="mt-6 flex items-center gap-2 rounded-2xl bg-brand px-6 py-3 font-bold text-white hover:bg-blue-800"
    >
      <MessageCircle className="size-5" />
      پرسیدن از دستیار درباره این درس
    </button>
  );
};

export default AskAssistantButton;