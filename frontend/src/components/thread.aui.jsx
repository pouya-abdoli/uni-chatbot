"use client";
import { ThreadFollowupSuggestions } from "@/components/follow-up-suggestions.aui";
import { MarkdownText } from "@/components/markdown-text";
import { TooltipIconButton } from "@/components/tooltip-icon-button";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  ActionBarPrimitive,
  AuiIf,
  ComposerPrimitive,
  ErrorPrimitive,
  groupPartByType,
  MessagePrimitive,
  SuggestionPrimitive,
  ThreadPrimitive,
  useAuiState,
} from "@assistant-ui/react";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  CheckIcon,
  CopyIcon,
  RefreshCwIcon,
  SquareIcon,
  TriangleAlertIcon,
} from "lucide-react";

// Tool calls and reasoning parts are grouped here only so that they can be
// dropped in AssistantMessage. The bot sends plain text, so students never see them.
const messageGroupBy = groupPartByType({
  reasoning: ["group-chainOfThought", "group-reasoning"],
  "tool-call": ["group-chainOfThought", "group-tool"],
  "standalone-tool-call": [],
});

// Startup exposes a loading placeholder thread; treat it as a new chat so
// the composer mounts centered. Loads after startup keep the docked layout.
const isNewChatView = (s) =>
  s.thread.messages.length === 0 &&
  (!s.thread.isLoading || s.threads.isLoading);

// Whole chat screen: welcome text, messages, and the footer with the composer.
export const Thread = ({ autoFocus = true, welcomeIllustration }) => {
  const isEmpty = useAuiState(isNewChatView);

  return (
    <ThreadRoot
      isEmpty={isEmpty}
      autoFocus={autoFocus}
      welcomeIllustration={welcomeIllustration}
    />
  );
};

const ThreadRoot = ({ isEmpty, autoFocus, welcomeIllustration }) => {
  return (
    <ThreadPrimitive.Root
      className="aui-root aui-thread-root bg-background @container flex h-full flex-col"
      style={{
        ["--thread-max-width"]: "44rem",
        ["--composer-bg"]:
          "color-mix(in oklab, var(--color-muted) 30%, transparent)",
        ["--composer-radius"]: "1rem",
        ["--composer-padding"]: "8px",
      }}
    >
      <ThreadPrimitive.Viewport
        turnAnchor="top"
        data-slot="aui_thread-viewport"
        className="relative flex flex-1 flex-col overflow-x-auto overflow-y-scroll scroll-smooth"
      >
        <div
          className={cn(
            "mx-auto flex w-full max-w-(--thread-max-width) flex-1 flex-col px-4 pt-4",
            isEmpty && "justify-start",
          )}
        >
          <AuiIf condition={isNewChatView}>
            <ThreadWelcome illustration={welcomeIllustration} />
          </AuiIf>

          <div
            data-slot="aui_message-group"
            className="mb-14 flex flex-col gap-y-6 empty:hidden"
          >
            <ThreadPrimitive.Messages>
              {() => <ThreadMessage />}
            </ThreadPrimitive.Messages>
          </div>

          <ThreadPrimitive.ViewportFooter
            className={cn(
              "aui-thread-viewport-footer bg-background flex flex-col gap-4 overflow-visible pb-4 md:pb-6",
              !isEmpty &&
                "sticky bottom-0 mt-auto rounded-t-(--composer-radius)",
            )}
          >
            <ThreadScrollToBottom />
            <ThreadFollowupSuggestions />
            <Composer autoFocus={autoFocus} />
            <AuiIf condition={(s) => isNewChatView(s) && s.composer.isEmpty}>
              <ThreadSuggestions />
            </AuiIf>
          </ThreadPrimitive.ViewportFooter>
        </div>
      </ThreadPrimitive.Viewport>
    </ThreadPrimitive.Root>
  );
};

// Picks the right layout for each message: the student's or the assistant's.
const ThreadMessage = () => {
  const role = useAuiState((s) => s.message.role);

  if (role === "user") return <UserMessage />;
  return <AssistantMessage />;
};

// Round button that jumps back to the newest message.
const ThreadScrollToBottom = () => {
  return (
    <ThreadPrimitive.ScrollToBottom
      render={
        <TooltipIconButton
          tooltip="Scroll to bottom"
          variant="outline"
          className="aui-thread-scroll-to-bottom dark:border-border dark:bg-background dark:hover:bg-accent absolute -top-12 z-10 self-center rounded-full p-4 disabled:invisible"
        />
      }
    >
      <ArrowDownIcon />
    </ThreadPrimitive.ScrollToBottom>
  );
};

// Greeting shown on an empty chat.
const ThreadWelcome = ({ illustration }) => {
  return (
    <div
      dir="rtl"
      className="mb-6 flex flex-col items-center gap-2 px-3 text-center md:mb-10 md:gap-3 md:px-4"
    >
      {illustration}

      <h1 className="text-2xl font-bold text-blue-950 md:text-3xl">سلام!</h1>

      <h2 className="text-xl font-bold text-blue-950 md:text-2xl">
        چطور می‌توانم به شما کمک کنم؟
      </h2>

      <p className="text-sm leading-6 text-blue-950 md:text-base md:leading-normal">
        پرسش‌های خود را درباره درس، پیش‌نیازها، برنامه درسی و سایر موارد
        دانشگاهی بپرسید.
      </p>
    </div>
  );
};

// Starter questions shown under the composer on an empty chat.
const ThreadSuggestions = () => {
  return (
    <div className="aui-thread-welcome-suggestions flex w-full flex-col">
      <ThreadPrimitive.Suggestions>
        {() => <ThreadSuggestionItem />}
      </ThreadPrimitive.Suggestions>
    </div>
  );
};

const ThreadSuggestionItem = () => {
  return (
    <div className="aui-thread-welcome-suggestion-display fade-in slide-in-from-bottom-2 animate-in fill-mode-both duration-200">
      <SuggestionPrimitive.Trigger
        send
        render={
          <button
            type="button"
            className="aui-thread-welcome-suggestion group hover:bg-foreground/[0.03] focus-visible:ring-ring/50 flex w-full items-baseline gap-2.5 rounded-md px-2 py-2 text-start text-sm transition-colors outline-none focus-visible:ring-1 motion-reduce:transition-none"
          />
        }
      >
        <span
          aria-hidden
          className="text-muted-foreground/60 group-hover:text-foreground font-mono text-xs transition-colors motion-reduce:transition-none"
        >
          {">"}
        </span>
        <span className="min-w-0 flex-1 truncate">
          <SuggestionPrimitive.Title className="aui-thread-welcome-suggestion-text-1 text-foreground" />{" "}
          <SuggestionPrimitive.Description className="aui-thread-welcome-suggestion-text-2 text-muted-foreground empty:hidden" />
        </span>
      </SuggestionPrimitive.Trigger>
    </div>
  );
};

// Text box where the student types the question (text only, no attachments).

const Composer = ({ autoFocus }) => {
  return (
    <ComposerPrimitive.Root className="aui-composer-root relative flex w-full">
      <div
        dir="rtl"
        data-slot="aui_composer-shell"
        className="
    flex w-full flex-row items-center
    gap-1.5 md:gap-3
    rounded-2xl md:rounded-3xl
    border border-neutral-300 bg-white
    p-1.5 md:p-2.5
    transition-colors focus-within:border-blue-400
  "
      >
        <ComposerPrimitive.Input
          placeholder="سوال خود را بپرسید..."
          className="
      aui-composer-input
      max-h-36 min-h-[32px] md:min-h-[44px]
      min-w-0 flex-1 resize-none bg-transparent
      px-2 py-1 md:py-2
      text-base leading-5 md:leading-6
      text-right outline-none placeholder:text-neutral-400
    "
          rows={1}
          autoFocus={autoFocus}
          enterKeyHint="send"
          aria-label="Message input"
        />

        <ComposerAction />
      </div>
    </ComposerPrimitive.Root>
  );
};

const ComposerAction = () => {
  const isSending = useAuiState(
    (s) =>
      s.composer.submission !== undefined &&
      !(s.thread.isRunning && s.thread.capabilities.cancel),
  );

  return (
    <div className="aui-composer-action-wrapper flex shrink-0 items-end">
      <div className="flex items-center">
        <AuiIf condition={(s) => !s.composer.canCancel}>
          <ComposerPrimitive.Send
            render={
              <TooltipIconButton
                tooltip="Send message"
                side="bottom"
                type="button"
                variant="default"
                size="icon"
                className="aui-composer-send size-8 md:size-10 rounded-full bg-blue-500 text-white hover:bg-blue-600"
                aria-label="Send message"
              />
            }
          >
            <ArrowUpIcon className="size-5" />
          </ComposerPrimitive.Send>
        </AuiIf>

        <AuiIf condition={(s) => s.composer.canCancel}>
          <ComposerPrimitive.Cancel
            render={
              <Button
                type="button"
                variant="default"
                size="icon"
                className="aui-composer-cancel size-10 rounded-full"
                aria-label={isSending ? "Cancel sending" : "Stop generating"}
              />
            }
          >
            <SquareIcon className="size-4 fill-current" />
          </ComposerPrimitive.Cancel>
        </AuiIf>
      </div>
    </div>
  );
};

// Red box shown when a request fails, with a button to try again.
const MessageError = () => {
  return (
    <MessagePrimitive.Error>
      <ErrorPrimitive.Root className="aui-message-error-root border-destructive bg-destructive/10 text-destructive dark:bg-destructive/5 mt-2 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-md border p-3 text-sm dark:text-red-200">
        <TriangleAlertIcon className="size-4 shrink-0" />
        <ErrorPrimitive.Message className="aui-message-error-message line-clamp-2 min-w-0 flex-1" />
        <ActionBarPrimitive.RefreshRun
          render={
            <Button
              variant="ghost"
              size="sm"
              className="h-7 gap-1.5 disabled:hidden"
            />
          }
        >
          <RefreshCwIcon className="size-3.5" />
          Refresh
        </ActionBarPrimitive.RefreshRun>
      </ErrorPrimitive.Root>
    </MessagePrimitive.Error>
  );
};

// The bot's answer: markdown text, a "working" dot while it generates, and a copy button.
const AssistantMessage = () => {
  const ACTION_BAR_PT = "pt-1.5";
  // Keep the action bar inside the contained root's paint box, then cancel its reserved space in flow.
  const ACTION_BAR_HEIGHT = `min-h-7.5 ${ACTION_BAR_PT}`;

  return (
    <MessagePrimitive.Root
      data-slot="aui_assistant-message-root"
      data-role="assistant"
      className="fade-in slide-in-from-bottom-1 animate-in relative -mb-7.5 pb-7.5 duration-150 [contain-intrinsic-size:auto_200px] [content-visibility:auto]"
    >
      <div
        data-slot="aui_assistant-message-content"
        className="text-foreground px-2 leading-relaxed wrap-break-word"
      >
        <MessagePrimitive.GroupedParts groupBy={messageGroupBy}>
          {({ part }) => {
            switch (part.type) {
              case "text":
                return <MarkdownText />;
              case "indicator":
                return (
                  <span
                    data-slot="aui_assistant-message-indicator"
                    className="animate-pulse font-sans"
                    aria-label="Assistant is working"
                  >
                    {"●"}
                  </span>
                );
              // Everything else (tool calls, reasoning, files, images, groups) is not shown.
              default:
                return null;
            }
          }}
        </MessagePrimitive.GroupedParts>
        <MessageError />
      </div>

      <div
        data-slot="aui_assistant-message-footer"
        className={cn("ms-2 flex items-center", ACTION_BAR_HEIGHT)}
      >
        <AssistantActionBar />
      </div>
    </MessagePrimitive.Root>
  );
};

// Only a copy button under each answer.
const AssistantActionBar = () => {
  return (
    <ActionBarPrimitive.Root
      hideWhenRunning
      autohide="not-last"
      className="aui-assistant-action-bar-root text-muted-foreground animate-in fade-in col-start-3 row-start-2 -ms-1 flex gap-1 duration-200"
    >
      <ActionBarPrimitive.Copy render={<TooltipIconButton tooltip="Copy" />}>
        <AuiIf condition={(s) => s.message.isCopied}>
          <CheckIcon className="animate-in zoom-in-50 fade-in duration-200 ease-out" />
        </AuiIf>
        <AuiIf condition={(s) => !s.message.isCopied}>
          <CopyIcon className="animate-in zoom-in-75 fade-in duration-150" />
        </AuiIf>
      </ActionBarPrimitive.Copy>
    </ActionBarPrimitive.Root>
  );
};

// The student's message bubble (plain text; no edit button or version picker).
const UserMessage = () => {
  return (
    <MessagePrimitive.Root
      data-slot="aui_user-message-root"
      className="fade-in slide-in-from-bottom-1 animate-in grid auto-rows-auto grid-cols-[minmax(72px,1fr)_auto] content-start gap-y-2 px-2 duration-150 [contain-intrinsic-size:auto_200px] [content-visibility:auto] [&:where(>*)]:col-start-2"
      data-role="user"
    >
      <div className="aui-user-message-content-wrapper relative col-start-2 min-w-0">
        <div className="aui-user-message-content bg-muted text-foreground rounded-(--composer-radius) px-4 py-2 wrap-break-word empty:hidden">
          <MessagePrimitive.Parts />
        </div>
      </div>
    </MessagePrimitive.Root>
  );
};
