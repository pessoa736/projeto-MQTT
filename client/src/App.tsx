
import { useEffect, useRef, useState } from "react"

import { Button } from "#components/ui/button"
import { Input } from "#components/ui/input"
import { Avatar, AvatarFallback } from "#components/ui/avatar"

import {
  Send,
  MessageCircle,
  Hash,
  Wifi,
  WifiOff,
} from "lucide-react"



type Message = {
  id: number
  user: string
  content: string
  time: string
  mine: boolean
}


const initialMessages: Message[] = []



export default function App() 
{
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [message, setMessage] = useState("")
  const [username, setUsername] = useState("Davi")
  const [topic, setTopic] = useState("general")

  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => 
    {
      messagesEndRef.current?.scrollIntoView({
        behavior: "smooth",
      })
    }, 
    [messages]
  )

  function handleSend() 
  {
    const content = message.trim()

    if (!content) return;

    const newMessage: Message = 
    {
      id: Date.now(),
      user: username,
      content,
      time: new Date().toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      mine: true,
    }

    
    setMessages((previous) => [...previous, newMessage])
    setMessage("")
  }

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLInputElement>
  ) {
    if (event.key === "Enter") {
      handleSend()
    }
  }

  const otherUsers = Array.from(
    new Set(
      messages
        .filter((msg) => !msg.mine)
        .map((msg) => msg.user)
    )
  )

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col">

      {/* Cabeçalho */}
      <header className="border-b border-zinc-800 bg-zinc-950 px-6 py-4">

        <div className="mx-auto max-w-5xl grid grid-cols-1 items-center gap-4 md:grid-cols-[1fr_auto_1fr]">

          {/* Esquerda: outros usuários */}
          <div className="flex flex-wrap items-center gap-3 md:justify-start">

            {otherUsers.length === 0 ? (
              <span className="text-sm text-zinc-600">
                Ninguém mais por aqui
              </span>
            ) : (
              otherUsers.map((user) => (
                <div key={user} className="flex items-center gap-2">

                  <Avatar className="size-8 shrink-0">
                    <AvatarFallback className="bg-zinc-800 text-zinc-200 text-xs">
                      {user.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>

                  <span className="text-sm text-zinc-400">{user}</span>

                </div>
              ))
            )}

          </div>

          {/* Centro: identidade do app */}
          <div className="order-first flex items-center gap-3 md:order-none">

            <div className="bg-zinc-800 p-3 rounded-2xl">
              <MessageCircle className="size-5" />
            </div>

            <div>
              <h1 className="font-semibold text-lg">
                Conversas deliciosas
              </h1>

              <p className="text-xs text-zinc-500">
                Um chat MQTT
              </p>
            </div>

          </div>

          {/* Direita: somente o usuário atual */}
          <div className="flex items-center gap-3 md:justify-end">

            <Avatar className="size-9 shrink-0">
              <AvatarFallback className="bg-zinc-800 text-zinc-200">
                {username.slice(0, 2).toUpperCase() || "?"}
              </AvatarFallback>
            </Avatar>

            <Input
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              aria-label="Nome de usuário"
              className="w-36 h-9 bg-zinc-900 border-zinc-800"
              placeholder="Seu nome"
            />

          </div>

        </div>

      </header>

      {/* Barra fina: tópico e conexão */}
      <section className="border-b border-zinc-800 px-6 py-3">

        <div className="mx-auto max-w-5xl flex flex-wrap items-center justify-center gap-6">

          <div className="flex items-center gap-1.5">
            <Hash className="size-4 text-zinc-500" />

            <Input
              value={topic}
              onChange={(event) => setTopic(event.target.value)}
              aria-label="Tópico"
              className="w-40 h-9 bg-zinc-900 border-zinc-800"
              placeholder="tópico"
            />
          </div>

          <div className="flex items-center gap-2 text-sm text-zinc-500">
            <WifiOff className="size-4" />
            <span>Offline</span>
          </div>

        </div>

      </section>


      {/* Área principal das mensagens */}
      <section className="flex-1 overflow-y-auto px-6 py-8">

        <div className="mx-auto max-w-5xl space-y-6">

          {messages.map((msg) => (

            <div
              key={msg.id}
              className={`flex gap-3 ${
                msg.mine ? "flex-row-reverse" : "flex-row"
              }`}
            >

              {/* Avatar */}
              <Avatar className="size-9 shrink-0">
                <AvatarFallback className="bg-zinc-800 text-zinc-200">
                  {msg.user.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>

              {/* Conteúdo da mensagem */}
              <div
                className={`flex max-w-[80%] flex-col gap-1 ${
                  msg.mine ? "items-end" : "items-start"
                }`}
              >

                <div className="flex items-center gap-2 text-xs text-zinc-500">
                  <span>{msg.user}</span>
                  <span>{msg.time}</span>
                </div>

                <div
                  className={`rounded-2xl px-4 py-3 text-sm leading-relaxed break-words ${
                    msg.mine
                      ? "bg-zinc-100 text-zinc-950 rounded-tr-sm"
                      : "bg-zinc-800 text-zinc-100 rounded-tl-sm"
                  }`}
                >
                  {msg.content}
                </div>

              </div>

            </div>

          ))}

          {/* Referência utilizada para scroll automático */}
          <div ref={messagesEndRef} />

        </div>

      </section>

      {/* Área de envio */}
      <footer className="border-t border-zinc-800 px-6 py-5">

        <div className="mx-auto max-w-5xl">

          <div className="flex gap-3">

            <Input
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Escreva uma mensagem..."
              className="bg-zinc-900 border-zinc-800 h-12"
            />

            <Button
              onClick={handleSend}
              disabled={!message.trim()}
              className="h-12 px-5"
            >
              <Send className="size-4" />
            </Button>

          </div>

          <p className="mt-3 text-center text-xs text-zinc-600">
            Conversando no tópico #{topic}
          </p>

        </div>

      </footer>

    </main>
  )
}
