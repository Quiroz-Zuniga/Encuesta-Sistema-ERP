"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import { FileDown, User } from "lucide-react"
import { generatePDF } from "@/lib/generate-pdf"

type SurveyData = {
  encuestador: string
  tipoNegocio: string[]
  otroNegocio: string
  registroVentas: string[]
  problemasInventario: string[]
  funcionesSistema: string[]
  otrasFunciones: string
  informacionSistema: string[]
  accesoDispositivos: string[]
  almacenamiento: string[]
  controlAcciones: string[]
  incluirDispositivos: string[]
  pagarDispositivos: string[]
  pagarMembresia: string[]
  rangoPrecios: string[]
  problemaResolver: string
}

export function SurveyForm() {
  const [formData, setFormData] = useState<SurveyData>({
    encuestador: "",
    tipoNegocio: [],
    otroNegocio: "",
    registroVentas: [],
    problemasInventario: [],
    funcionesSistema: [],
    otrasFunciones: "",
    informacionSistema: [],
    accesoDispositivos: [],
    almacenamiento: [],
    controlAcciones: [],
    incluirDispositivos: [],
    pagarDispositivos: [],
    pagarMembresia: [],
    rangoPrecios: [],
    problemaResolver: "",
  })

  const handleCheckboxChange = (field: keyof SurveyData, value: string) => {
    const currentValues = formData[field] as string[]
    const newValues = currentValues.includes(value)
      ? currentValues.filter((v) => v !== value)
      : [...currentValues, value]
    setFormData({ ...formData, [field]: newValues })
  }

  const handleInputChange = (field: keyof SurveyData, value: string) => {
    setFormData({ ...formData, [field]: value })
  }

  const handleGeneratePDF = () => {
    if (!formData.encuestador.trim()) {
      alert("Por favor ingrese el nombre del encuestador")
      return
    }
    generatePDF(formData)
  }

  return (
    <Card className="border-border/40 shadow-lg">
      <CardHeader className="space-y-3 border-b bg-card">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-primary/10 p-2">
            <FileDown className="h-6 w-6 text-primary" />
          </div>
          <div className="flex-1">
            <CardTitle className="text-balance text-2xl md:text-3xl text-foreground">
              Encuesta de sistema de facturación
            </CardTitle>
            <CardDescription className="mt-2 text-base text-muted-foreground">
              Dirigida a: Bodeguitas, Ferreterías y Pulperías
            </CardDescription>
          </div>
        </div>

        <div className="pt-2">
          <Label htmlFor="encuestador" className="text-sm font-medium text-foreground">
            <div className="mb-2 flex items-center gap-2">
              <User className="h-4 w-4 text-primary" />
              Nombre del Encuestador
            </div>
          </Label>
          <Input
            id="encuestador"
            placeholder="Ingrese su nombre completo"
            value={formData.encuestador}
            onChange={(e) => handleInputChange("encuestador", e.target.value)}
            className="bg-input border-border text-foreground placeholder:text-muted-foreground"
          />
        </div>
      </CardHeader>

      <CardContent className="space-y-8 pt-8">
        {/* Question 1 */}
        <div className="space-y-3">
          <Label className="text-base font-semibold text-foreground">
            1. ¿Qué tipo de negocio administra actualmente?
          </Label>
          <div className="space-y-2.5 pl-1">
            {["Bodeguita", "Ferretería", "Pulpería"].map((option) => (
              <div key={option} className="flex items-center gap-3">
                <Checkbox
                  id={`tipo-${option}`}
                  checked={formData.tipoNegocio.includes(option)}
                  onCheckedChange={() => handleCheckboxChange("tipoNegocio", option)}
                />
                <Label htmlFor={`tipo-${option}`} className="cursor-pointer text-sm font-normal">
                  {option}
                </Label>
              </div>
            ))}
            <div className="flex items-start gap-3">
              <Checkbox
                id="tipo-otro"
                checked={formData.tipoNegocio.includes("Otro")}
                onCheckedChange={() => handleCheckboxChange("tipoNegocio", "Otro")}
              />
              <div className="flex-1">
                <Label htmlFor="tipo-otro" className="cursor-pointer text-sm font-normal">
                  Otro:
                </Label>
                <Input
                  placeholder="Especifique"
                  value={formData.otroNegocio}
                  onChange={(e) => handleInputChange("otroNegocio", e.target.value)}
                  className="mt-2"
                  disabled={!formData.tipoNegocio.includes("Otro")}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Question 2 */}
        <div className="space-y-3">
          <Label className="text-base font-semibold text-foreground">2. ¿Cómo registra actualmente sus ventas?</Label>
          <div className="space-y-2.5 pl-1">
            {[
              "Manual (libreta, facturas físicas)",
              "Excel u hojas de cálculo",
              "Sistema digital básico",
              "No llevo un control formal",
            ].map((option) => (
              <div key={option} className="flex items-center gap-3">
                <Checkbox
                  id={`ventas-${option}`}
                  checked={formData.registroVentas.includes(option)}
                  onCheckedChange={() => handleCheckboxChange("registroVentas", option)}
                />
                <Label htmlFor={`ventas-${option}`} className="cursor-pointer text-sm font-normal">
                  {option}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Question 3 */}
        <div className="space-y-3">
          <Label className="text-base font-semibold text-foreground">3. ¿Realiza Control de inventario?</Label>
          <div className="space-y-2.5 pl-1">
            {["Nunca", "Pocas veces", "Frecuentemente", "Siempre"].map((option) => (
              <div key={option} className="flex items-center gap-3">
                <Checkbox
                  id={`inventario-${option}`}
                  checked={formData.problemasInventario.includes(option)}
                  onCheckedChange={() => handleCheckboxChange("problemasInventario", option)}
                />
                <Label htmlFor={`inventario-${option}`} className="cursor-pointer text-sm font-normal">
                  {option}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Question 4 */}
        <div className="space-y-3">
          <Label className="text-base font-semibold text-foreground">
            4. Además del control de inventario y punto de venta, ¿qué funciones le gustaría que tenga el sistema?
          </Label>
          <div className="space-y-2.5 pl-1">
            {[
              "Compras y proveedores",
              "Reportes de ventas y ganancias",
              "Control de gastos",
              "Clientes y cuentas por cobrar",
              "Facturación",
              "Alertas de productos agotados",
            ].map((option) => (
              <div key={option} className="flex items-center gap-3">
                <Checkbox
                  id={`funciones-${option}`}
                  checked={formData.funcionesSistema.includes(option)}
                  onCheckedChange={() => handleCheckboxChange("funcionesSistema", option)}
                />
                <Label htmlFor={`funciones-${option}`} className="cursor-pointer text-sm font-normal">
                  {option}
                </Label>
              </div>
            ))}
            <div className="flex items-start gap-3">
              <Checkbox
                id="funciones-otros"
                checked={formData.funcionesSistema.includes("Otros")}
                onCheckedChange={() => handleCheckboxChange("funcionesSistema", "Otros")}
              />
              <div className="flex-1">
                <Label htmlFor="funciones-otros" className="cursor-pointer text-sm font-normal">
                  Otros:
                </Label>
                <Input
                  placeholder="Especifique"
                  value={formData.otrasFunciones}
                  onChange={(e) => handleInputChange("otrasFunciones", e.target.value)}
                  className="mt-2"
                  disabled={!formData.funcionesSistema.includes("Otros")}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Question 5 */}
        <div className="space-y-3">
          <Label className="text-base font-semibold text-foreground">
            5. ¿Qué tipo de información le gustaría ver reflejada en el sistema?
          </Label>
          <div className="space-y-2.5 pl-1">
            {[
              "Ventas diarias, semanales y mensuales",
              "Productos más vendidos",
              "Ganancias y pérdidas",
              "Historial de movimientos",
              "Todo lo anterior",
            ].map((option) => (
              <div key={option} className="flex items-center gap-3">
                <Checkbox
                  id={`info-${option}`}
                  checked={formData.informacionSistema.includes(option)}
                  onCheckedChange={() => handleCheckboxChange("informacionSistema", option)}
                />
                <Label htmlFor={`info-${option}`} className="cursor-pointer text-sm font-normal">
                  {option}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Question 6 */}
        <div className="space-y-3">
          <Label className="text-base font-semibold text-foreground">
            6. ¿Cómo le gustaría acceder al sistema por medio de celular o computadora?
          </Label>
          <div className="space-y-2.5 pl-1">
            {["Computadora", "Celular", "Ambos"].map((option) => (
              <div key={option} className="flex items-center gap-3">
                <Checkbox
                  id={`acceso-${option}`}
                  checked={formData.accesoDispositivos.includes(option)}
                  onCheckedChange={() => handleCheckboxChange("accesoDispositivos", option)}
                />
                <Label htmlFor={`acceso-${option}`} className="cursor-pointer text-sm font-normal">
                  {option}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Question 7 */}
        <div className="space-y-3">
          <Label className="text-base font-semibold text-foreground">
            7. ¿En caso que le interesara el sistema ERP, le interesa solo el sistema, o todo el equipo necesario?
            <span className="block text-sm font-normal text-muted-foreground mt-1">
              (impresora de facturas, lector de código de barras, equipo básico)
            </span>
          </Label>
          <div className="space-y-2.5 pl-1">
            {["Sí", "No", "Tal vez"].map((option) => (
              <div key={option} className="flex items-center gap-3">
                <Checkbox
                  id={`equipo-${option}`}
                  checked={formData.almacenamiento.includes(option)}
                  onCheckedChange={() => handleCheckboxChange("almacenamiento", option)}
                />
                <Label htmlFor={`equipo-${option}`} className="cursor-pointer text-sm font-normal">
                  {option}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Question 8 */}
        <div className="space-y-3">
          <Label className="text-base font-semibold text-foreground">
            8. En caso de que incluya los dispositivos, ¿estaría dispuesto(a) a pagar un costo adicional?
          </Label>
          <div className="space-y-2.5 pl-1">
            {["Sí", "No", "Dependería del precio"].map((option) => (
              <div key={option} className="flex items-center gap-3">
                <Checkbox
                  id={`costo-${option}`}
                  checked={formData.controlAcciones.includes(option)}
                  onCheckedChange={() => handleCheckboxChange("controlAcciones", option)}
                />
                <Label htmlFor={`costo-${option}`} className="cursor-pointer text-sm font-normal">
                  {option}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Question 9 */}
        <div className="space-y-3">
          <Label className="text-base font-semibold text-foreground">
            9. ¿Estaría dispuesto a pagar una membresía mensual o un pago anual por el sistema ERP?
          </Label>
          <div className="space-y-2.5 pl-1">
            {["Mensual", "Anual"].map((option) => (
              <div key={option} className="flex items-center gap-3">
                <Checkbox
                  id={`membresia-${option}`}
                  checked={formData.incluirDispositivos.includes(option)}
                  onCheckedChange={() => handleCheckboxChange("incluirDispositivos", option)}
                />
                <Label htmlFor={`membresia-${option}`} className="cursor-pointer text-sm font-normal">
                  {option}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Question 10 */}
        <div className="space-y-3">
          <Label className="text-base font-semibold text-foreground">
            10. ¿Cuánto estaría dispuesto(a) a pagar mensualmente por el sistema ERP?
          </Label>
          <div className="space-y-2.5 pl-1">
            {["De 1,000 a 1,100", "De 1,200 a 1,300", "De 1,200 a 1,300", "Pago Anual de 9,000 a 10,000"].map(
              (option) => (
                <div key={option} className="flex items-center gap-3">
                  <Checkbox
                    id={`precio-${option}`}
                    checked={formData.pagarDispositivos.includes(option)}
                    onCheckedChange={() => handleCheckboxChange("pagarDispositivos", option)}
                  />
                  <Label htmlFor={`precio-${option}`} className="cursor-pointer text-sm font-normal">
                    {option}
                  </Label>
                </div>
              ),
            )}
          </div>
        </div>

        {/* Open Question */}
        <div className="space-y-3">
          <Label htmlFor="problema" className="text-base font-semibold text-foreground">
            Pregunta abierta: ¿Qué problema principal le gustaría que este sistema resolviera en su negocio?
          </Label>
          <Textarea
            id="problema"
            placeholder="Escriba su respuesta aquí..."
            value={formData.problemaResolver}
            onChange={(e) => handleInputChange("problemaResolver", e.target.value)}
            className="min-h-32 resize-none bg-input"
          />
        </div>

        {/* Submit Button */}
        <div className="flex justify-end pt-4">
          <Button
            onClick={handleGeneratePDF}
            size="lg"
            className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <FileDown className="h-5 w-5" />
            Descargar Encuesta en PDF
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
