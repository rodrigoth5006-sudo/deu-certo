import { NextRequest, NextResponse } from "next/server"

// @ts-ignore
import nodemailer from "nodemailer"

export async function POST(req: NextRequest) {
try {
const body = await req.json()

```
const { name, email, message } = body

// validação simples
if (!name || !email || !message) {
  return NextResponse.json(
    { error: "Campos obrigatórios faltando" },
    { status: 400 }
  )
}

// cria transporter (SMTP)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
})

// envia email
await transporter.sendMail({
  from: `"Atlas Growth" <${process.env.EMAIL_USER}>`,
  to: process.env.EMAIL_USER,
  subject: `Novo contato de ${name}`,
  html: `
    <h2>Novo lead recebido</h2>
    <p><strong>Nome:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Mensagem:</strong></p>
    <p>${message}</p>
  `,
})

return NextResponse.json({ success: true })
```

} catch (error) {
console.error(error)

```
return NextResponse.json(
  { error: "Erro ao enviar mensagem" },
  { status: 500 }
)
```

}
}
