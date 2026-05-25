import sgMail from '@sendgrid/mail';

interface EmailProps {
    to: string;
    from: string;
    templateId: string;
    tmplateMeta: string[];
}
async function HandleSendWelcomeEmail(data: EmailProps) {}

export default { HandleSendWelcomeEmail };
