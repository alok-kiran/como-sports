"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { format } from "date-fns"
import { Calendar } from "lucide-react"
import { useRouter } from "next/navigation"
import axios from "axios"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { cn } from "@/lib/utils"
import { toast } from "sonner"
import { Separator } from "@/components/ui/separator"

const formSchema = z.object({
  email: z.string().email({
    message: "Invalid email address",
  }),
  name: z.string().min(1, "Name is required"),
  surname: z.string().min(1, "Surname is required"),
  birthday: z.date({
    message: "Birthday is required",
  }),
  consumerTerms: z.boolean().refine((val) => val === true, {
    message: "You must accept the consumer terms",
  }),
  consumerOptin: z.boolean(),
  stakeholderTerms: z.boolean().refine((val) => val === true, {
    message: "You must accept the stakeholder terms",
  }),
  stakeholderOptin: z.boolean(),
  stakeholderProfiling: z.boolean(),
  stakeholderPromos: z.boolean(),
})

type FormData = z.infer<typeof formSchema>

export default function RegisterPage() {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      name: "",
      surname: "",
      consumerTerms: false,
      consumerOptin: false,
      stakeholderTerms: false,
      stakeholderOptin: false,
      stakeholderProfiling: false,
      stakeholderPromos: false,
    },
  })

  const onSubmit = async (data: FormData) => {
    setIsLoading(true)

    try {
      // Format the payload as per your curl structure
      const formattedBirthday = format(data.birthday, "dd/MM/yyyy")
      
      const userData = {
        actor: {
          id: process.env.NEXT_PUBLIC_APP_ID!,
          objectType: "application",
        },
        verb: "create",
        object: {
          objectType: "user",
          password: process.env.NEXT_PUBLIC_DEFAULT_PASSWORD!, // Default password as per your curl
          ids: {
            email: {
              objectType: "user_id",
              value: data.email,
            },
          },
          datas: {
            name: {
              objectType: "user_data",
              displayName: "name",
              value: data.name,
            },
            surname: {
              objectType: "user_data",
              displayName: "surname",
              value: data.surname,
            },
            birthday: {
              objectType: "user_data",
              displayName: "birthday",
              value: formattedBirthday,
            },
          },
          assertions: {
            objectType: "assertions",
            items: [
              {
                objectType: "assertion",
                type: "terms",
                typology: "Consumer",
                mandatory: true,
                value: data.consumerTerms,
              },
              {
                objectType: "assertion",
                type: "optin",
                typology: "Consumer",
                mandatory: false,
                value: data.consumerOptin,
              },
              {
                objectType: "assertion",
                type: "terms",
                typology: "Stakeholder",
                mandatory: true,
                value: data.stakeholderTerms,
              },
              {
                objectType: "assertion",
                type: "optin",
                typology: "Stakeholder",
                mandatory: false,
                value: data.stakeholderOptin,
              },
              {
                objectType: "assertion",
                type: "profiling",
                typology: "Stakeholder",
                mandatory: false,
                value: data.stakeholderProfiling,
              },
              {
                objectType: "assertion",
                type: "promos",
                typology: "Stakeholder",
                mandatory: false,
                value: data.stakeholderPromos,
              },
            ],
            totalItems: 6,
          },
        },
        context: {
          url: 'http://localhost:3000/druid/callback',
        },
        source: {
          id: "mobile",
          objectType: "device",
        },
      }

      // Call user creation endpoint
      await axios.post("/api/user/create", {
        userData
      })
      
      toast.success("Registration successful!")
      router.push("/signin")
    } catch (error) {
      console.error("Registration error:", error)
      if (axios.isAxiosError(error) && error.response) {
        toast.error(error.response.data?.error || "Registration failed")
      } else {
        toast.error("Registration failed")
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-4">
      <Card className="w-full max-w-2xl shadow-2xl">
        <CardHeader className="space-y-1">
          <CardTitle className="text-3xl font-bold text-center">Create an account</CardTitle>
          <CardDescription className="text-center">
            Enter your details below to create your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>First Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="surname"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Last Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Doe" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="john.doe@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="birthday"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Date of birth</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "w-full pl-3 text-left font-normal",
                              !field.value && "text-muted-foreground"
                            )}
                          >
                            {field.value ? (
                              format(field.value, "PPP")
                            ) : (
                              <span>Pick a date</span>
                            )}
                            <Calendar className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <CalendarComponent
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) =>
                            date > new Date() || date < new Date("1900-01-01")
                          }
                          defaultMonth={field.value || new Date(2000, 0)}
                          fromYear={1900}
                          toYear={new Date().getFullYear()}
                          captionLayout="dropdown-buttons"
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="space-y-4">
                <Separator />
                <h3 className="text-lg font-semibold">Consumer Agreements</h3>
                <div className="space-y-3">
                  <FormField
                    control={form.control}
                    name="consumerTerms"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>
                            I accept the consumer terms and conditions *
                          </FormLabel>
                          <FormDescription>
                            You must accept the terms to continue
                          </FormDescription>
                        </div>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="consumerOptin"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>
                            I agree to receive consumer communications
                          </FormLabel>
                        </div>
                      </FormItem>
                    )}
                  />
                </div>

                <Separator />
                <h3 className="text-lg font-semibold">Stakeholder Agreements</h3>
                <div className="space-y-3">
                  <FormField
                    control={form.control}
                    name="stakeholderTerms"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>
                            I accept the stakeholder terms and conditions *
                          </FormLabel>
                          <FormDescription>
                            You must accept the terms to continue
                          </FormDescription>
                        </div>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="stakeholderOptin"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>
                            I agree to receive stakeholder communications
                          </FormLabel>
                        </div>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="stakeholderProfiling"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>
                            I agree to profiling for personalized experience
                          </FormLabel>
                        </div>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="stakeholderPromos"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel>
                            I want to receive promotional offers
                          </FormLabel>
                        </div>
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Creating account..." : "Create account"}
              </Button>
            </form>
          </Form>
        </CardContent>
        <CardFooter className="flex justify-center">
          <p className="text-sm text-muted-foreground">
            Already have an account?{" "}
            <a href="/signin" className="text-primary hover:underline">
              Sign in
            </a>
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}