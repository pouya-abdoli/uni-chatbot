import { useAui } from "@assistant-ui/react";
import { useNavigate } from "react-router";
import { MessageCircle } from "lucide-react";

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
      className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-3 py-2.5 text-xs font-bold text-white transition-colors hover:bg-blue-800 sm:mt-6 sm:w-fit sm:rounded-2xl sm:px-6 sm:py-3 sm:text-base"
    >
      <MessageCircle className="size-4 shrink-0 sm:size-5" />
      پرسیدن از دستیار درباره این درس
    </button>
  );
};

export default AskAssistantButton;