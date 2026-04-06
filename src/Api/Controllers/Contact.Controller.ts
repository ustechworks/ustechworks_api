import { NextFunction, Request, Response } from "express";
import NodeMailer from "../../Utils/Nodemailer";

export const SubmitContact = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { fullName, email, phone, subject, message } = req.body;

    if (!fullName || !email || !subject || !message) {
      throw new Error("All fields are required");
    }

    const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL;
    const logoUrl = "https://api.ustechworksglobal.com/logo.png";
    
    const emailBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #efefef; border-radius: 10px;">
        <div style="text-align: center; margin-bottom: 20px;">
          <img src="${logoUrl}" alt="US TechWorks Global" style="max-height: 80px; width: auto;" />
        </div>
        <h2 style="color: #2563eb; border-bottom: 2px solid #2563eb; padding-bottom: 10px;">New Contact Submission</h2>
        <div style="margin-top: 20px;">
          <p><strong>Name:</strong> ${fullName}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <div style="margin-top: 20px; padding: 15px; background-color: #f9f9f9; border-radius: 5px;">
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap;">${message}</p>
          </div>
        </div>
        <p style="margin-top: 30px; font-size: 12px; color: #666; text-align: center;">
          This email was sent from the contact form on US TechWorks Global.
        </p>
      </div>
    `;

    // Send email to admin
    await NodeMailer.send(
      receiverEmail || "admin@ustechworksglobal.com",
      `Contact Form: ${subject}`,
      emailBody
    );

    // Also send a thank you email to the user
    const thankYouBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #efefef; border-radius: 10px;">
        <div style="text-align: center; margin-bottom: 20px;">
          <img src="${logoUrl}" alt="US TechWorks Global" style="max-height: 80px; width: auto;" />
        </div>
        <h2 style="color: #2563eb;">Thank You for Reaching Out!</h2>
        <p>Hi ${fullName},</p>
        <p>We've received your message regarding "<strong>${subject}</strong>". Our team will review your inquiry and get back to you as soon as possible.</p>
        <p>Best Regards,<br/><strong>US TechWorks Global Team</strong></p>
      </div>
    `;

    await NodeMailer.send(
      email,
      "Thank you for contacting US TechWorks Global",
      thankYouBody
    );

    res.status(200).json({ message: "Your message has been sent successfully!" });
  } catch (error: any) {
    next(error);
  }
};
