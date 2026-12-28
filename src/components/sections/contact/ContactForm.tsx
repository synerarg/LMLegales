"use client"

import React, { useState } from "react"
import { toast } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import InputLabel from "./InputLabel"
import { buttonVariants } from "@/components/ui/button"
import { Loader2 } from "lucide-react"
import { ContactSchema } from "@/lib/validations/Forms"
import { BodyEmail } from "@/types"
import axios from "axios"
import { ZodError } from "zod"

interface Props {
  name: string
  email: string
  phone: string
  subject: string
  message: string
  btn: string
  success: string
  emailError: string
  formError: string
  accept: string
}

const ContactForm = ({
  name,
  email,
  phone,
  subject,
  message,
  btn,
  success,
  emailError,
  formError,
  accept,
}: Props) => {
  //Use state for checkbox
  const [isChecked, setIsChecked] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const formRef = React.useRef<HTMLFormElement>(null)

  const FormAction = async (formData: FormData) => {
    try {
      const name = formData.get("name")
      const email = formData.get("email")
      const phone = formData.get("phone")
      const subject = formData.get("subject")
      const message = formData.get("message")

      const values = {
        name: name as string,
        email: email as string,
        phone: phone as string,
        subject: subject as string,
        message: message as string,
      } as BodyEmail

      const result = ContactSchema.parse(values)

      const res = await axios.post(
        process.env.NODE_ENV === "development"
          ? "http://localhost:3000/api/emails"
          : "https://lmlegales.com.ar/api/emails",
        result
      )

      if (res.status === 200) {
        toast.success(success)
        setIsLoading(false)
        formRef?.current?.reset()
      } else {
        console.log(res)
        toast.error("Error al enviar el mensaje, por favor intente mas tarde.")
        setIsLoading(false)
      }
    } catch (error) {
      if (error instanceof ZodError) {
        error.issues.map((err) => toast.info(err.message))
      }
      console.log(error)
      setIsLoading(false)
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={(e) => {
        e.preventDefault()
        const formData = new FormData(formRef.current!)
        FormAction(formData)
      }}
      className="md:w-[45%] w-full grid gap-6 items-start h-fit"
    >
      <div className="flex flex-col gap-2">
        <InputLabel pos="01" text={name} htmlFor="contact-name"></InputLabel>
        <input
          id="contact-name"
          name="name"
          type="text"
          className="bg-transparent border-b border-border-control text-fg-primary focus-visible:border-focus-ring"
        />
      </div>
      <div className="flex flex-col gap-2">
        <InputLabel pos="02" text={email} htmlFor="contact-email"></InputLabel>
        <input
          id="contact-email"
          name="email"
          type="text"
          className="bg-transparent border-b border-border-control text-fg-primary focus-visible:border-focus-ring"
        />
      </div>
      <div className="flex flex-col gap-2">
        <InputLabel pos="03" text={phone} htmlFor="contact-phone"></InputLabel>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          className="bg-transparent border-b border-border-control text-fg-primary focus-visible:border-focus-ring"
        />
      </div>
      <div className="flex flex-col gap-2">
        <InputLabel pos="04" text={subject} htmlFor="contact-subject"></InputLabel>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          className="bg-transparent border-b border-border-control text-fg-primary focus-visible:border-focus-ring"
        />
      </div>
      <div className="flex flex-col gap-2">
        <InputLabel pos="05" text={message} htmlFor="contact-message"></InputLabel>
        <textarea
          id="contact-message"
          name="message"
          className="w-full resize-none bg-transparent border-b border-border-control text-fg-primary focus-visible:border-focus-ring"
        />
      </div>
      <div
        onClick={() => {
          setIsChecked(!isChecked)
        }}
        className="flex gap-2 text-xs font-light text-fg-secondary"
      >
        <input
          name="check"
          type="checkbox"
          checked={isChecked}
          onChange={() => {}}
          className="accent-action-bg"
          aria-label={accept}
        />
        <span className="cursor-default">{accept}</span>
      </div>
      <div className="w-full flex justify-start">
        <button
          onClick={() => setIsLoading(true)}
          type="submit"
          // min-w para que el boton no se achique cuando el texto se cambia por el loader.
          className={buttonVariants({ className: "min-w-28" })}
        >
          {isLoading ? (
            <Loader2 className="w-6 h-6 text-action-fg animate-spin" />
          ) : (
            btn
          )}
        </button>
      </div>
    </form>
  )
}

export default ContactForm
