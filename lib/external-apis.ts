// Utility functions for external API integrations

export async function sendWhatsAppAlert(phoneNumber: string, message: string) {
  try {
    const response = await fetch(`https://graph.facebook.com/v17.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: phoneNumber,
        type: "text",
        text: {
          body: message,
        },
      }),
    })

    return response.ok
  } catch (error) {
    console.error("WhatsApp API error:", error)
    return false
  }
}

export async function sendEmailAlert(email: string, subject: string, message: string) {
  try {
    // Using EmailJS for client-side email sending
    const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        service_id: process.env.EMAILJS_SERVICE_ID,
        template_id: process.env.EMAILJS_TEMPLATE_ID,
        user_id: process.env.EMAILJS_USER_ID,
        template_params: {
          to_email: email,
          subject: subject,
          message: message,
        },
      }),
    })

    return response.ok
  } catch (error) {
    console.error("Email API error:", error)
    return false
  }
}

export async function uploadToCloudinary(file: Buffer, folder: string): Promise<string> {
  try {
    const formData = new FormData()
    formData.append("file", new Blob([file]))
    formData.append("upload_preset", process.env.CLOUDINARY_UPLOAD_PRESET!)
    formData.append("folder", folder)

    const response = await fetch(`https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_CLOUD_NAME}/image/upload`, {
      method: "POST",
      body: formData,
    })

    const data = await response.json()
    return data.secure_url
  } catch (error) {
    console.error("Cloudinary upload error:", error)
    throw error
  }
}
