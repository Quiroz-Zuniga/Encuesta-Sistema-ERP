import jsPDF from "jspdf"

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

export function generatePDF(data: SurveyData) {
  const doc = new jsPDF()

  let yPosition = 20
  const lineHeight = 7
  const margin = 20
  const maxWidth = 170

  // Title
  doc.setFontSize(18)
  doc.setFont("helvetica", "bold")
  doc.text("Encuesta para Análisis de Sistema ERP", margin, yPosition)
  yPosition += 10

  // Subtitle
  doc.setFontSize(11)
  doc.setFont("helvetica", "normal")
  doc.text("Dirigida a: Bodeguitas, Ferreterías y Pulperías", margin, yPosition)
  yPosition += 10

  // Surveyor name
  doc.setFont("helvetica", "bold")
  doc.text(`Encuestador: ${data.encuestador}`, margin, yPosition)
  yPosition += 10

  doc.setFontSize(10)
  doc.setFont("helvetica", "normal")

  // Helper function to add text with word wrap
  const addQuestion = (question: string, answers: string[], isOpen = false) => {
    if (yPosition > 260) {
      doc.addPage()
      yPosition = 20
    }

    doc.setFont("helvetica", "bold")
    const questionLines = doc.splitTextToSize(question, maxWidth)
    questionLines.forEach((line: string) => {
      doc.text(line, margin, yPosition)
      yPosition += lineHeight
    })

    doc.setFont("helvetica", "normal")
    if (isOpen) {
      const answerLines = doc.splitTextToSize(answers[0] || "Sin respuesta", maxWidth - 5)
      answerLines.forEach((line: string) => {
        if (yPosition > 270) {
          doc.addPage()
          yPosition = 20
        }
        doc.text(line, margin + 5, yPosition)
        yPosition += lineHeight
      })
    } else {
      answers.forEach((answer) => {
        if (yPosition > 270) {
          doc.addPage()
          yPosition = 20
        }
        doc.text(`☑ ${answer}`, margin + 5, yPosition)
        yPosition += lineHeight
      })
      if (answers.length === 0) {
        doc.text("☐ Sin respuesta", margin + 5, yPosition)
        yPosition += lineHeight
      }
    }
    yPosition += 3
  }

  // Add all questions
  addQuestion(
    "1. ¿Qué tipo de negocio administra actualmente?",
    data.otroNegocio ? [...data.tipoNegocio, `Otro: ${data.otroNegocio}`] : data.tipoNegocio,
  )

  addQuestion("2. ¿Cómo registra actualmente sus ventas?", data.registroVentas)

  addQuestion("3. ¿Realiza Control de inventario?", data.problemasInventario)

  addQuestion(
    "4. Además del control de inventario y punto de venta, ¿qué funciones le gustaría que tenga el sistema?",
    data.otrasFunciones ? [...data.funcionesSistema, `Otros: ${data.otrasFunciones}`] : data.funcionesSistema,
  )

  addQuestion("5. ¿Qué tipo de información le gustaría ver reflejada en el sistema?", data.informacionSistema)

  addQuestion("6. ¿Cómo le gustaría acceder al sistema por medio de celular o computadora?", data.accesoDispositivos)

  addQuestion(
    "7. ¿En caso que le interesara el sistema ERP, le interesa solo el sistema, o todo el equipo necesario?",
    data.almacenamiento,
  )

  addQuestion(
    "8. En caso de que incluya los dispositivos, ¿estaría dispuesto(a) a pagar un costo adicional?",
    data.controlAcciones,
  )

  addQuestion(
    "9. ¿Estaría dispuesto a pagar una membresía mensual o un pago anual por el sistema ERP?",
    data.incluirDispositivos,
  )

  addQuestion("10. ¿Cuánto estaría dispuesto(a) a pagar mensualmente por el sistema ERP?", data.pagarDispositivos)

  addQuestion(
    "Pregunta abierta: ¿Qué problema principal le gustaría que este sistema resolviera en su negocio?",
    [data.problemaResolver || "Sin respuesta"],
    true,
  )

  // Add date
  doc.setFontSize(8)
  doc.setFont("helvetica", "italic")
  const date = new Date().toLocaleDateString("es-HN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
  doc.text(`Fecha de generación: ${date}`, margin, 285)

  // Save PDF
  const fileName = `Encuesta_ERP_${data.encuestador.replace(/\s+/g, "_")}_${Date.now()}.pdf`
  doc.save(fileName)
}
