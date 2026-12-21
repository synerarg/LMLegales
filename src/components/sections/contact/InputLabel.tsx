import { cn } from "@/lib/utils"

interface Props {
  pos: string
  text: string
  className?: string
  /** id del campo que describe: asi el texto funciona como <label> real. */
  htmlFor?: string
}

const InputLabel = ({ pos, text, className, htmlFor }: Props) => {
  return (
    <label
      htmlFor={htmlFor}
      className="w-full flex gap-6 font-normal text-left items-center cursor-default"
    >
      <span className="text-fg-muted text-[0.875rem]">{pos}</span>
      <span className={cn("text-[1.125rem]", className)}>{text}</span>
    </label>
  )
}

export default InputLabel
