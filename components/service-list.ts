import { serviceItems } from "@/lib/content"
import {
  IconAccountingSupervision,
  IconAdminSupport,
  IconAuditAssurance,
  IconBookkeeping,
  IconFinancialAnalysis,
  IconFinancialSetup,
  IconGovernance,
  IconZakatTax,
} from "@/components/icons"

// Services (text lives in lib/content.ts; icons are mapped here by index)
const serviceIcons = [IconFinancialSetup, IconZakatTax, IconBookkeeping, IconAuditAssurance, IconFinancialAnalysis, IconAccountingSupervision, IconGovernance, IconAdminSupport]

export const services = serviceItems.map((service, index) => ({ ...service, icon: serviceIcons[index] }))
