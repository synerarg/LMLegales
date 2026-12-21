import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"
import type { VariantProps } from "class-variance-authority"
import Link from "next/link"
import { localePath } from "@/lib/seo"

const CtaButton = ({
  text,
  locale,
  url,
  className,
  variant,
}: {
  text?: string
  locale: string
  url: string
  className?: string
  variant?: VariantProps<typeof buttonVariants>["variant"]
}) => {
  return (
    <Link
      href={localePath(locale, url)}
      className={cn(buttonVariants({ variant }), className)}
    >
      <span>{text}</span>
    </Link>
  )
}

export default CtaButton
