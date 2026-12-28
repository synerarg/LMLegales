"use client"

import type { Dispatch, SetStateAction } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { useLocale } from "next-intl"
import { NICE_CLASSES } from "@/utils/nice-classes"

const CheckboxGrid = ({
  selectedClasses,
  setSelectedClasses,
}: {
  selectedClasses: number[]
  setSelectedClasses: Dispatch<SetStateAction<number[]>>
}) => {
  // Clasificacion de Niza: clases 1 a 45. El nombre de cada clase aparece al pasar el mouse.
  const locale = useLocale() === "en" ? "en" : "es"
  const numbers = NICE_CLASSES.map((c) => c.n)
  const describe = (n: number) => NICE_CLASSES[n - 1][locale]

  const handleCheckboxChange = (
    checked: boolean | "indeterminate",
    value: number
  ) => {
    setSelectedClasses((prev) =>
      checked === true
        ? prev.includes(value)
          ? prev
          : [...prev, value].sort((a, b) => a - b)
        : prev.filter((n) => n !== value)
    )
  }

  return (
    <div className="w-full border rounded-lg p-4">
      <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-9 gap-2">
        {numbers.map((number) => (
          <Label
            key={number}
            title={describe(number)}
            className="flex items-center space-x-2 cursor-pointer hover:bg-surface-sunken p-1 rounded-sm"
          >
            <Checkbox
              id={`class-${number}`}
              aria-label={`${number}. ${describe(number)}`}
              checked={selectedClasses.includes(number)}
              onCheckedChange={(checked) =>
                handleCheckboxChange(checked, number)
              }

            />
            <span className="text-sm text-fg-secondary">{number}</span>
          </Label>
        ))}
      </div>
    </div>
  )
}

export default CheckboxGrid
