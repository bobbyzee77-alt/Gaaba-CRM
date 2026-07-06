import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export interface EmailOptions {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  attachments?: Array<{
    filename: string;
    path?: string;
    content?: Buffer;
    contentType?: string;
  }>;
}

export async function sendEmail(options: EmailOptions): Promise<void> {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.warn('SMTP not configured. Email not sent.');
    return;
  }

  try {
    await transporter.sendMail({
      from: `"GAABA SPORT" <${process.env.SMTP_USER}>`,
      to: options.to,
      subject: options.subject,
      html: options.html,
      text: options.text,
      attachments: options.attachments,
    });
  } catch (error) {
    console.error('Email sending failed:', error);
    throw error;
  }
}

export async function sendQuotationEmail(to: string, quotationNumber: string, pdfUrl: string): Promise<void> {
  await sendEmail({
    to,
    subject: `Quotation ${quotationNumber} - GAABA SPORT`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #DC2626;">GAABA SPORT</h2>
        <p>Dear Valued Customer,</p>
        <p>Please find attached your quotation <strong>${quotationNumber}</strong>.</p>
        <p>If you have any questions, please don't hesitate to contact us.</p>
        <p>Best regards,<br>GAABA SPORT Team</p>
      </div>
    `,
  });
}

export async function sendInvoiceEmail(to: string, orderNumber: string, pdfUrl: string): Promise<void> {
  await sendEmail({
    to,
    subject: `Invoice ${orderNumber} - GAABA SPORT`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #DC2626;">GAABA SPORT</h2>
        <p>Dear Valued Customer,</p>
        <p>Please find attached your invoice for order <strong>${orderNumber}</strong>.</p>
        <p>Best regards,<br>GAABA SPORT Team</p>
      </div>
    `,
  });
}
