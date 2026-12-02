"use server"

import nodemailer from "nodemailer"

export async function sendContactEmail(formData: FormData) {
    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const message = formData.get("message") as string

    if (!name || !email || !message) {
        return { success: false, error: "Todos los campos son requeridos." }
    }

    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER, 
                pass: process.env.EMAIL_PASS, 
            },
        })

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER, 
            replyTo: email, 
            subject: `Nuevo mensaje de portafolio de: ${name}`,
            text: `Nombre: ${name}\nCorreo: ${email}\n\nMensaje:\n${message}`,
            html: `
                <h3>Nuevo mensaje desde tu portafolio</h3>
                <p><strong>Nombre:</strong> ${name}</p>
                <p><strong>Correo:</strong> ${email}</p>
                <p><strong>Mensaje:</strong></p>
                <p>${message.replace(/\n/g, '<br>')}</p>
            `,
        }

        await transporter.sendMail(mailOptions)

        return { success: true }
    } catch (error) {
        console.error("Error enviando el correo:", error)
        return { success: false, error: "Hubo un error al enviar el mensaje." }
    }
}