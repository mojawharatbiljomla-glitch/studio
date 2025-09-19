
"use client"

import { Separator } from "@/components/ui/separator"
import { SettingsForm } from "./settings-form"

export default function SettingsPage() {
  return (
    <div className="space-y-6 p-4 md:p-8">
      <div>
        <h3 className="text-lg font-medium">الإعدادات العامة</h3>
        <p className="text-sm text-muted-foreground">
          إدارة إعدادات الموقع وسياسات التجارة والتكاملات الخارجية.
        </p>
      </div>
      <Separator />
      <SettingsForm />
    </div>
  )
}
