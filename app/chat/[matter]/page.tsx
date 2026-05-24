import { notFound } from "next/navigation";
import { ChatInterface } from "@/components/ChatInterface";
import { isMatterId } from "@/lib/matters";

export default function ChatPage({ params }: { params: { matter: string } }) {
  if (!isMatterId(params.matter)) {
    notFound();
  }

  return <ChatInterface matterId={params.matter} />;
}
