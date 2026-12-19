"use client"

import dynamic from "next/dynamic"
import { useState } from "react"
import { useTranslations } from "next-intl"
import { Bot } from "@/components/animate-ui/icons/bot"

// El chat (AI SDK + react-markdown) pesa y casi nadie lo abre: en la carga inicial solo va este boton,
// identico al del chat. El componente completo se descarga al pasar el mouse o enfocar el boton,
// y se monta ya abierto al hacer clic.
const loadChat = () => import("./Chatbot")
const Chat = dynamic(loadChat, { ssr: false, loading: () => <LauncherButton /> })

function LauncherButton({ onOpen }: { onOpen?: () => void }) {
  const t = useTranslations("chatbot")
  return (
    <div className="fixed bottom-6 right-6 z-40">
      <button
        type="button"
        onClick={onOpen}
        onPointerEnter={loadChat}
        onFocus={loadChat}
        aria-label={t("open")}
        className="group relative w-16 h-16 bg-action-inverse-bg hover:bg-action-inverse-bg-hover active:bg-action-inverse-bg-active border-2 border-border-strong rounded-full shadow-lg motion-safe:transition-colors duration-300 flex items-center justify-center focus-visible:ring-2 focus-visible:ring-focus-ring-on-dark"
      >
        <Bot animateOnHover size={34} className="text-action-inverse-fg" />
      </button>
    </div>
  )
}

export default function ChatLauncher() {
  const [requested, setRequested] = useState(false)
  if (requested) return <Chat defaultOpen />
  return <LauncherButton onOpen={() => setRequested(true)} />
}
