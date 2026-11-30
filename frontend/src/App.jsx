import { AssistantRuntimeProvider, useLocalRuntime } from "@assistant-ui/react";

import { Thread } from "./components/thread.aui";
import SideNav from "./components/layout/SideNav";
import PageHeader from "./components/layout/PageHeader";

import {
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";

// FastAPI chat endpoint
const API_URL = "http://localhost:8000/chat";

// Extracts all text parts from a message and combines them into one string.
const getMessageText = (message) =>
  message.content
    .filter((part) => part.type === "text")
    .map((part) => part.text)
    .join("");

// Connects assistant-ui to the FastAPI backend.
const adapter = {
  // "async *run" (a generator) lets us show the answer while it is still arriving.
  async *run({ messages, abortSignal }) {
    // The user's newest message (the rest is context).
    const latestMessage = messages[messages.length - 1];

    // Convert prior messages into the {role, content} format the backend expects.
    const conversationHistory = messages.slice(0, -1).map((message) => ({
      role: message.role,
      content: getMessageText(message),
    }));

    // fetch (not axios): axios cannot read a stream in the browser.
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // Send the new message plus history; abortSignal lets the user cancel.
      body: JSON.stringify({
        message: getMessageText(latestMessage),
        history: conversationHistory,
      }),
      signal: abortSignal,
    });

    // Bail out if the server returned an error status.
    if (!response.ok) throw new Error("Chat request failed");

    // Read the answer piece by piece.
    const reader = response.body.getReader();
    // Decoder turns raw bytes into text (stream: true handles split chars).
    const decoder = new TextDecoder();
    let text = "";

    // Loop until the stream is exhausted.
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      // Append the newly received chunk to the accumulated text.
      text += decoder.decode(value, { stream: true });

      // Always send the full text so far, not just the new piece.
      yield { content: [{ type: "text", text }] };
    }
  },
};

const App = () => {
  // Creates the chat runtime using the custom adapter.
  const runtime = useLocalRuntime(adapter);

  return (
    <AssistantRuntimeProvider runtime={runtime}>
      {/* Sidebar state; CSS vars override default widths (16rem / 3.5rem). */}
      <SidebarProvider
        defaultOpen={true}
        style={{
          "--sidebar-width": "16rem",
          "--sidebar-width-icon": "3.5rem",
        }}
      >
        {/* RTL shell: full-height, no outer scroll. */}
        <div dir="rtl" className="flex h-dvh w-full overflow-hidden bg-white">
          {/* Sidebar — first in DOM = right side in RTL */}
          <SideNav />

          {/* Main content — fills remaining width, scrolls internally */}
          <SidebarInset className="flex min-w-0 flex-1 flex-col overflow-hidden bg-white">
            {/* Header — centered logo, absolutely positioned toggle */}
            <div className="relative flex shrink-0 items-center justify-center">
              <PageHeader />

              {/* Toggle — absolute so it doesn't shift the centered logo */}
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <SidebarTrigger />
              </div>
            </div>

            {/* Chat — min-h-0 allows flex child to shrink so scroll works */}
            <main className="min-h-0 flex-1 overflow-hidden">
              <Thread />
            </main>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </AssistantRuntimeProvider>
  );
};

export default App;
