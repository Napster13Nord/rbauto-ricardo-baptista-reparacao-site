'use client'
import { useEffect, useState } from 'react'

// A escolha fica no localStorage: é ela que evita perguntar em cada visita.
const CHAVE = 'consentimento-cookies'

// O código oficial da Meta, escrito por extenso. Só corre depois do "Aceitar".
const ligarPixel = (id) => {
  if (window.fbq) return
  const f = function () {
    f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments)
  }
  window.fbq = f
  window._fbq = f
  f.push = f
  f.loaded = true
  f.version = '2.0'
  f.queue = []
  const s = document.createElement('script')
  s.async = true
  s.src = 'https://connect.facebook.net/en_US/fbevents.js'
  document.head.appendChild(s)
  f('init', id)
  f('track', 'PageView')
}

export default function Cookies({ pixel }) {
  const [perguntar, setPerguntar] = useState(false)

  useEffect(() => {
    const escolha = localStorage.getItem(CHAVE)
    if (escolha === 'sim') ligarPixel(pixel)
    else if (!escolha) setPerguntar(true)
  }, [pixel])

  if (!perguntar) return null

  const escolher = (sim) => {
    localStorage.setItem(CHAVE, sim ? 'sim' : 'nao')
    setPerguntar(false)
    if (sim) ligarPixel(pixel)
  }

  // Os dois botões com o mesmo peso: recusar tem de ser tão fácil como aceitar.
  return (
    <div role="dialog" aria-label="Cookies"
         className="fixed inset-x-3 bottom-3 z-[100] mx-auto max-w-xl rounded-2xl border border-black/10 bg-white p-5 text-sm text-ink shadow-2xl">
      <p>
        Usamos cookies da Meta para medir as visitas vindas dos nossos anúncios. Só os ativamos
        se aceitar.{' '}
        <a href="/privacidade" className="underline">Saber mais</a>
      </p>
      <div className="mt-4 flex gap-3">
        <button type="button" onClick={() => escolher(false)}
                className="flex-1 rounded-full border border-black/20 px-4 py-2 font-semibold">
          Recusar
        </button>
        <button type="button" onClick={() => escolher(true)}
                className="flex-1 rounded-full bg-primary px-4 py-2 font-semibold text-white">
          Aceitar
        </button>
      </div>
    </div>
  )
}
