export const welcomeEmailTemplate = ({
    fullName,
    role,
    email,
    password,
    loginUrl,
    companyName,
}: {
    fullName: string;
    role: string;
    email: string;
    password: string;
    loginUrl: string;
    companyName: string;
}) => {
    return {
        subject: `Welcome to ${companyName}`,
        html: `
      <div style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 40px 20px;">
        <table 
          width="100%" 
          cellpadding="0" 
          cellspacing="0" 
          style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 10px; overflow: hidden;"
        >
          <tr>
            <td style="background-color: #0f172a; padding: 30px; text-align: center;">
              <h1 style="color: #ffffff; margin: 0;">
                Welcome to ${companyName}
              </h1>
            </td>
          </tr>

          <tr>
            <td style="padding: 40px 30px;">
              <p style="font-size: 16px; color: #333333;">
                Dear ${fullName},
              </p>

              <p style="font-size: 16px; color: #333333; line-height: 1.6;">
                Congratulations and welcome to <strong>${companyName}</strong>.
                Your account has been successfully created and you have been assigned the role of 
                <strong>${role}</strong>.
              </p>

              <div 
                style="
                  background-color: #f8fafc;
                  border: 1px solid #e2e8f0;
                  border-radius: 8px;
                  padding: 20px;
                  margin: 30px 0;
                "
              >
                <h3 style="margin-top: 0; color: #0f172a;">
                  Login Credentials
                </h3>

                <p style="margin: 10px 0; color: #333333;">
                  <strong>Email:</strong> ${email}
                </p>

                <p style="margin: 10px 0; color: #333333;">
                  <strong>Temporary Password:</strong> ${password}
                </p>

                <p style="margin: 10px 0; color: #333333;">
                  <strong>Role:</strong> ${role}
                </p>
              </div>

              <div style="text-align: center; margin: 40px 0;">
                <a
                  href="${loginUrl}"
                  style="
                    background-color: #0f172a;
                    color: #ffffff;
                    text-decoration: none;
                    padding: 14px 28px;
                    border-radius: 6px;
                    display: inline-block;
                    font-weight: bold;
                  "
                >
                  Login to Your Account
                </a>
              </div>

              <p style="font-size: 14px; color: #64748b; line-height: 1.6;">
                For security reasons, please change your password immediately after your first login.
              </p>

              <p style="font-size: 16px; color: #333333;">
                We are excited to have you onboard and look forward to working with you.
              </p>

              <p style="font-size: 16px; color: #333333;">
                Best regards,<br />
                ${companyName} Team
              </p>
            </td>
          </tr>

          <tr>
            <td 
              style="
                background-color: #f8fafc;
                padding: 20px;
                text-align: center;
                font-size: 12px;
                color: #94a3b8;
              "
            >
              © ${new Date().getFullYear()} ${companyName}. All rights reserved.
            </td>
          </tr>
        </table>
      </div>
    `,
    };
};
