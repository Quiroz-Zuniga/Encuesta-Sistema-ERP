"use client"

import { SurveyForm } from "@/components/survey-form"

export default function Home() {
  return (
    <main className="min-h-screen bg-background py-8 px-4 md:py-12">
      <div className="mx-auto max-w-4xl">
        <SurveyForm />
      </div>
    </main>
  )
}
