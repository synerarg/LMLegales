import { Plus } from "lucide-react"

// Preguntas con <details> nativo: las respuestas quedan en el HTML aunque esten cerradas,
// asi las leen Google y los buscadores con IA (el acordeon de Radix las saca del DOM).
const FaqList = ({ items }: { items: { id: string; q: string; a: string }[] }) => (
  <div className="border-t border-border-hairline">
    {items.map((item) => (
      <details key={item.id} id={item.id} className="group scroll-mt-28 border-b border-border-hairline">
        <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left text-base sm:text-lg font-medium text-fg-primary [&::-webkit-details-marker]:hidden">
          <h3 className="font-medium">{item.q}</h3>
          <Plus
            aria-hidden="true"
            strokeWidth={1.5}
            className="h-5 w-5 shrink-0 mt-1 text-fg-muted motion-safe:transition-transform duration-200 group-open:rotate-45"
          />
        </summary>
        <p className="pb-6 pr-11 max-w-prose text-base leading-relaxed text-fg-muted">{item.a}</p>
      </details>
    ))}
  </div>
)

export default FaqList
