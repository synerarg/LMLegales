"use client"

import { NewsletterSchema } from "@/lib/validations/Forms"
import axios from "axios"
import { useState } from "react"
import { buttonVariants } from "@/components/ui/button"

import "react-toastify/dist/ReactToastify.css"
import { z } from "zod"

interface Props {
  label: string
  accept: string
  submit: string
  success: string
  emailError: string
  formError: string
}

const Newsletter = ({ label, accept, submit }: Props) => {
  //Use state for checkbox
  const [isChecked, setIsChecked] = useState(false)

  const FormAction = async (formData: FormData) => {
    const email = formData.get("newsletterEmail")

    const values = {
      email: email as string,
    }

    if (Object.values(values).some((value) => value === "")) {
      return { status: 500, message: "Por favor, complete todos los campos" }
    }

    try {
      const result = NewsletterSchema.parse(values)
      const res = await axios.post(
        process.env.NODE_ENV === "development"
          ? "http://localhost:3000/api/newsletter"
          : "https://lmlegales.com.ar/api/newsletter",
        result
      )

      return res.data
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errors = error.issues.map((err) => err.message)
        return { status: 500, message: errors }
      } else {
        console.log(error)
        return error
      }
    }
  }

  return (
    <form action={FormAction} className="flex flex-col gap-4 text-sm">
      <div className="w-full flex flex-col gap-2">
        <label htmlFor="newsletterEmail">{label}</label>
        <input
          // No se llama "email" a proposito: forms-capture.js de Loona mandaria la suscripcion al CRM como contacto.
          id="newsletterEmail"
          name="newsletterEmail"
          type="text"
          autoComplete="email"
          className="bg-transparent border-b border-border-control-on-dark text-fg-on-dark text-sm p-1 focus-visible:border-focus-ring-on-dark"
        />
      </div>
      <div
        onClick={() => {
          setIsChecked(!isChecked)
        }}
        className="flex gap-2 text-xs font-light text-fg-on-dark-2"
      >
        <input
          onChange={() => {}}
          name="check"
          type="checkbox"
          checked={isChecked}
          className="accent-fg-on-dark"
          aria-label={accept}
        />
        <span className="cursor-default">{accept}</span>
      </div>
      <div className="w-full flex justify-start">
        <button
          type="submit"
          className={buttonVariants({ variant: "inverse", size: "sm" })}
        >
          {submit}
        </button>
      </div>
    </form>
  )
}

export default Newsletter
