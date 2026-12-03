"use client"

import React from "react"
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useParams } from "next/navigation"
import { toast } from "sonner"
import { LuMapPin, LuPhone, LuBuilding2, LuCreditCard } from "react-icons/lu"
import { ImSpinner9 } from "react-icons/im"

import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { CheckoutSchema, CheckoutSchemaType } from "@/schemas/checkout.schema"
import { onlinePayment } from "@/actions/checkout.actions"

export default function Checkout() {
  const { id } = useParams<{ id: string }>()

  const form = useForm<CheckoutSchemaType>({
    defaultValues: {
      details: "",
      phone: "",
      city: "",
    },
    resolver: zodResolver(CheckoutSchema),
  })

  const {
    handleSubmit,
    control,
    formState: { isSubmitting },
  } = form

  async function mySubmit(data: CheckoutSchemaType) {
    const res = await onlinePayment(id, "", data)

    if (res?.status === "success") {
      window.location.href = res.session.url
    } else {
      toast.error(res?.message || "Something went wrong, please try again", {
        position: "top-center",
        duration: 2000,
      })
    }
  }

  return (
    <section className="min-h-[70vh] px-4 py-12 flex items-start justify-center bg-slate-50">
      <div className="w-full max-w-lg bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
        <div className="flex flex-col items-center text-center mb-8">
          <div className="size-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-4">
            <LuCreditCard className="size-7" />
          </div>
          <h1 className="font-bold text-3xl text-slate-900">Online payment</h1>
          <p className="text-slate-500 mt-2 text-sm">
            Enter your shipping details, then you will be redirected to pay securely.
          </p>
        </div>

        <form onSubmit={handleSubmit(mySubmit)} className="flex flex-col gap-5">
          <Controller
            name="details"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="details">Address details</FieldLabel>
                <div className="relative">
                  <LuMapPin className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                  <Input
                    type="text"
                    {...field}
                    id="details"
                    className="pl-10 h-11"
                    aria-invalid={fieldState.invalid}
                    placeholder="Street, building, apartment"
                    autoComplete="off"
                  />
                </div>
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <Controller
            name="phone"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="phone">Phone number</FieldLabel>
                <div className="relative">
                  <LuPhone className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                  <Input
                    type="tel"
                    {...field}
                    id="phone"
                    className="pl-10 h-11"
                    aria-invalid={fieldState.invalid}
                    placeholder="01xxxxxxxxx"
                    autoComplete="off"
                  />
                </div>
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <Controller
            name="city"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="city">City</FieldLabel>
                <div className="relative">
                  <LuBuilding2 className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                  <Input
                    type="text"
                    {...field}
                    id="city"
                    className="pl-10 h-11"
                    aria-invalid={fieldState.invalid}
                    placeholder="Your city"
                    autoComplete="off"
                  />
                </div>
                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
              </Field>
            )}
          />

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full h-12 mt-2 cursor-pointer font-bold text-base bg-emerald-600 hover:bg-emerald-700 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <ImSpinner9 className="animate-spin" />
                Processing...
              </span>
            ) : (
              "Pay now"
            )}
          </Button>
        </form>
      </div>
    </section>
  )
}
