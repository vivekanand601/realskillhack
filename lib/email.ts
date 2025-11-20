import nodemailer from "nodemailer";

// Create a transporter using Gmail SMTP
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: parseInt(process.env.SMTP_PORT || "587"),
  secure: false,
  auth: {
    user: process.env.SMTP_USER || "",
    pass: process.env.SMTP_PASS || "",
  },
});

// Helper function to format array data for display
const formatArrayData = (data: any[] | string | undefined): string => {
  if (!data) return "N/A";
  if (Array.isArray(data)) {
    return data.length > 0 ? data.join(", ") : "N/A";
  }
  return data || "N/A";
};

// Helper function to create detailed admin email content
const createAdminEmailContent = (
  type: string,
  fullName: string,
  organizationName: string,
  data: any
) => {
  const getFormTypeTitle = () => {
    switch (type) {
      case "registration": return "New Hackathon Registration";
      case "volunteer": return "New Volunteer Application";
      case "partner": return "New Partnership Inquiry";
      default: return "New Form Submission";
    }
  };

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 800px; margin: 0 auto; padding: 20px; background: #f9f9f9; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
          .content { background: white; padding: 30px; }
          .section { margin: 20px 0; border: 1px solid #e5e5e5; border-radius: 8px; padding: 20px; }
          .section h3 { color: #667eea; margin-bottom: 15px; border-bottom: 2px solid #667eea; padding-bottom: 8px; }
          .detail-row { display: flex; margin: 8px 0; padding: 8px; background: #f8f9fa; border-radius: 4px; }
          .detail-label { font-weight: bold; min-width: 200px; color: #495057; }
          .detail-value { flex: 1; color: #212529; }
          .footer { background: #f5f5f5; padding: 20px; text-align: center; font-size: 12px; color: #666; border-radius: 0 0 8px 8px; }
          .timestamp { text-align: right; color: #6c757d; font-size: 12px; margin-bottom: 20px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>📋 ${getFormTypeTitle()}</h1>
            <p>You have received a new form submission</p>
          </div>
          <div class="content">
            <div class="timestamp">
              Submitted on: ${new Date().toLocaleString()}
            </div>
            
            <div class="section">
              <h3>👤 Contact Information</h3>
              ${type === "partner" ? `
                <div class="detail-row">
                  <div class="detail-label">Organization:</div>
                  <div class="detail-value">${organizationName}</div>
                </div>
                <div class="detail-row">
                  <div class="detail-label">Contact Person:</div>
                  <div class="detail-value">${data.contactName || fullName || "N/A"}</div>
                </div>
              ` : `
                <div class="detail-row">
                  <div class="detail-label">Full Name:</div>
                  <div class="detail-value">${fullName}</div>
                </div>
              `}
              <div class="detail-row">
                <div class="detail-label">Email:</div>
                <div class="detail-value">${data.email || data.contactEmail || "N/A"}</div>
              </div>
              <div class="detail-row">
                <div class="detail-label">Phone:</div>
                <div class="detail-value">${data.phone || data.contactPhone || "N/A"}</div>
              </div>
              ${data.linkedin ? `<div class="detail-row">
                <div class="detail-label">LinkedIn:</div>
                <div class="detail-value"><a href="${data.linkedin}">${data.linkedin}</a></div>
              </div>` : ""}
              ${data.github ? `<div class="detail-row">
                <div class="detail-label">GitHub:</div>
                <div class="detail-value"><a href="${data.github}">${data.github}</a></div>
              </div>` : ""}
              ${data.portfolio ? `<div class="detail-row">
                <div class="detail-label">Portfolio:</div>
                <div class="detail-value"><a href="${data.portfolio}">${data.portfolio}</a></div>
              </div>` : ""}
            </div>

            ${createFormSpecificSections(type, data)}
            
            <div class="section">
              <h3>📊 Additional Information</h3>
              ${data.expectations ? `<div class="detail-row">
                <div class="detail-label">Expectations:</div>
                <div class="detail-value">${data.expectations}</div>
              </div>` : ""}
              ${data.motivation ? `<div class="detail-row">
                <div class="detail-label">Motivation:</div>
                <div class="detail-value">${data.motivation}</div>
              </div>` : ""}
              ${data.specificRequests ? `<div class="detail-row">
                <div class="detail-label">Specific Requests:</div>
                <div class="detail-value">${data.specificRequests}</div>
              </div>` : ""}
              ${data.projectInterest ? `<div class="detail-row">
                <div class="detail-label">Project Interest:</div>
                <div class="detail-value">${data.projectInterest}</div>
              </div>` : ""}
              ${data.source ? `<div class="detail-row">
                <div class="detail-label">Source:</div>
                <div class="detail-value">${data.source}</div>
              </div>` : ""}
            </div>

            ${createTermsSection(data)}
          </div>
          <div class="footer">
            <p>&copy; 2025 RealSkill Hackathon. All rights reserved.</p>
            <p>This email was automatically generated from the website form submission.</p>
          </div>
        </div>
      </body>
    </html>
  `;
};

// Helper function to create terms acceptance section
const createTermsSection = (data: any) => {
  if (data.agreeToTerms !== undefined || data.subscribeUpdates !== undefined) {
    return `
      <div class="section">
        <h3>✅ Terms & Preferences</h3>
        ${data.agreeToTerms !== undefined ? `<div class="detail-row">
          <div class="detail-label">Agreed to Terms:</div>
          <div class="detail-value">${data.agreeToTerms ? "Yes" : "No"}</div>
        </div>` : ""}
        ${data.subscribeUpdates !== undefined ? `<div class="detail-row">
          <div class="detail-label">Subscribed to Updates:</div>
          <div class="detail-value">${data.subscribeUpdates ? "Yes" : "No"}</div>
        </div>` : ""}
      </div>
    `;
  }
  return "";
};

// Helper function to create form-specific sections
const createFormSpecificSections = (type: string, data: any) => {
  switch (type) {
    case "registration":
      return `
        <div class="section">
          <h3>🎯 Registration Details</h3>
          <div class="detail-row">
            <div class="detail-label">Participation Type:</div>
            <div class="detail-value">${data.participationType || "N/A"}</div>
          </div>
          ${data.teamName ? `<div class="detail-row">
            <div class="detail-label">Team Name:</div>
            <div class="detail-value">${data.teamName}</div>
          </div>` : ""}
          ${data.teamMembers ? `<div class="detail-row">
            <div class="detail-label">Team Members:</div>
            <div class="detail-value">${formatArrayData(data.teamMembers)}</div>
          </div>` : ""}
          <div class="detail-row">
            <div class="detail-label">Age:</div>
            <div class="detail-value">${data.age || "N/A"}</div>
          </div>
          <div class="detail-row">
            <div class="detail-label">Occupation:</div>
            <div class="detail-value">${data.occupation || "N/A"}</div>
          </div>
          <div class="detail-row">
            <div class="detail-label">Gender:</div>
            <div class="detail-value">${data.gender || "N/A"}</div>
          </div>
        </div>

        <div class="section">
          <h3>🚀 Project Details</h3>
          <div class="detail-row">
            <div class="detail-label">Problem Statement:</div>
            <div class="detail-value">${data.problemStatement || "N/A"}</div>
          </div>
          ${data.techStack ? `<div class="detail-row">
            <div class="detail-label">Tech Stack:</div>
            <div class="detail-value">${formatArrayData(data.techStack)}</div>
          </div>` : ""}
          ${data.skills ? `<div class="detail-row">
            <div class="detail-label">Skills:</div>
            <div class="detail-value">${formatArrayData(data.skills)}</div>
          </div>` : ""}
        </div>
      `;

    case "volunteer":
      return `
        <div class="section">
          <h3>🤝 Volunteer Details</h3>
          <div class="detail-row">
            <div class="detail-label">Preferred Role:</div>
            <div class="detail-value">${data.volunteerRole || "N/A"}</div>
          </div>
          <div class="detail-row">
            <div class="detail-label">Experience Level:</div>
            <div class="detail-value">${data.experience || "N/A"}</div>
          </div>
          <div class="detail-row">
            <div class="detail-label">Company/Organization:</div>
            <div class="detail-value">${data.company || "N/A"}</div>
          </div>
          ${data.availability ? `<div class="detail-row">
            <div class="detail-label">Availability:</div>
            <div class="detail-value">${formatArrayData(data.availability)}</div>
          </div>` : ""}
          <div class="detail-row">
            <div class="detail-label">Time Commitment:</div>
            <div class="detail-value">${data.timeCommitment || "N/A"}</div>
          </div>
          ${data.skills ? `<div class="detail-row">
            <div class="detail-label">Skills:</div>
            <div class="detail-value">${formatArrayData(data.skills)}</div>
          </div>` : ""}
          ${data.previousExperience ? `<div class="detail-row">
            <div class="detail-label">Previous Experience:</div>
            <div class="detail-value">${data.previousExperience}</div>
          </div>` : ""}
          ${data.references ? `<div class="detail-row">
            <div class="detail-label">References:</div>
            <div class="detail-value">${data.references}</div>
          </div>` : ""}
        </div>
      `;

    case "partner":
      return `
        <div class="section">
          <h3>🏢 Organization Details</h3>
          <div class="detail-row">
            <div class="detail-label">Organization Type:</div>
            <div class="detail-value">${data.organizationType || "N/A"}</div>
          </div>
          <div class="detail-row">
            <div class="detail-label">Industry:</div>
            <div class="detail-value">${data.industry || "N/A"}</div>
          </div>
          <div class="detail-row">
            <div class="detail-label">Company Size:</div>
            <div class="detail-value">${data.companySize || "N/A"}</div>
          </div>
          ${data.website ? `<div class="detail-row">
            <div class="detail-label">Website:</div>
            <div class="detail-value"><a href="${data.website}">${data.website}</a></div>
          </div>` : ""}
          <div class="detail-row">
            <div class="detail-label">Contact Position:</div>
            <div class="detail-value">${data.contactPosition || "N/A"}</div>
          </div>
        </div>

        <div class="section">
          <h3>🤝 Partnership Details</h3>
          ${data.partnershipType ? `<div class="detail-row">
            <div class="detail-label">Partnership Types:</div>
            <div class="detail-value">${formatArrayData(data.partnershipType)}</div>
          </div>` : ""}
          <div class="detail-row">
            <div class="detail-label">Budget Range:</div>
            <div class="detail-value">${data.budgetRange || "N/A"}</div>
          </div>
          <div class="detail-row">
            <div class="detail-label">Sponsorship Tier:</div>
            <div class="detail-value">${data.sponsorshipTier || "N/A"}</div>
          </div>
          ${data.previousSponsorship ? `<div class="detail-row">
            <div class="detail-label">Previous Sponsorship:</div>
            <div class="detail-value">${data.previousSponsorship}</div>
          </div>` : ""}
          ${data.marketingAssets ? `<div class="detail-row">
            <div class="detail-label">Marketing Assets:</div>
            <div class="detail-value">${data.marketingAssets}</div>
          </div>` : ""}
        </div>
      `;

    default:
      return "";
  }
};

// Send email to admin
const sendAdminNotification = async (
  type: string,
  email: string,
  fullName: string,
  organizationName: string,
  data: any
) => {
  const adminEmail = process.env.ADMIN_EMAIL || "admin@realskill.com";
  
  if (!adminEmail) {
    console.log("✗ Admin email not configured");
    return { success: false, error: "Admin email not configured" };
  }

  // Log the data being sent to debug
  console.log(`📧 Sending admin notification for ${type}:`, {
    fullName,
    organizationName,
    data: JSON.stringify(data, null, 2)
  });

  const htmlContent = createAdminEmailContent(type, fullName, organizationName, data);

  try {
    const mailOptions = {
      from: `${process.env.FROM_NAME || "RealSkill Hackathon"} <${process.env.FROM_EMAIL || "noreply@realskill.com"}>`,
      to: adminEmail,
      subject: `📋 New ${type.charAt(0).toUpperCase() + type.slice(1)} Submission - ${fullName || organizationName}`,
      html: htmlContent,
    };

    const result = await transporter.sendMail(mailOptions);
    console.log(`✓ Admin notification sent for ${type}:`, result.messageId);
    return { success: true, messageId: result.messageId };
  } catch (error) {
    console.error(`✗ Error sending admin email for ${type}:`, error);
    return { success: false, error: (error as Error).message };
  }
};

// Send registration confirmation email
export const sendRegistrationConfirmation = async (
  email: string,
  fullName: string,
  registrationDetails: any
) => {
  const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #f9f9f9; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
          .content { background: white; padding: 30px; }
          .section { margin: 20px 0; }
          .section h3 { color: #667eea; margin-bottom: 10px; }
          .detail { margin: 10px 0; padding: 10px; background: #f5f5f5; border-left: 4px solid #667eea; }
          .footer { background: #f5f5f5; padding: 20px; text-align: center; font-size: 12px; color: #666; border-radius: 0 0 8px 8px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🚀 Welcome to RealSkill Hackathon 2025!</h1>
          </div>
          <div class="content">
            <p>Hi <strong>${fullName}</strong>,</p>
            <p>Thank you for registering for the RealSkill Hackathon 2025!</p>
            <div class="section">
              <h3>📋 Registration Details</h3>
              <div class="detail">
                <strong>Email:</strong> ${registrationDetails.email || email}
              </div>
              <div class="detail">
                <strong>Phone:</strong> ${registrationDetails.phone || "N/A"}
              </div>
              <div class="detail">
                <strong>Participation Type:</strong> ${registrationDetails.participationType || "N/A"}
              </div>
              ${registrationDetails.teamName ? `<div class="detail"><strong>Team Name:</strong> ${registrationDetails.teamName}</div>` : ""}
              ${registrationDetails.problemStatement ? `<div class="detail"><strong>Problem Statement:</strong> ${registrationDetails.problemStatement}</div>` : ""}
              ${registrationDetails.techStack && registrationDetails.techStack.length > 0 ? `<div class="detail"><strong>Tech Stack:</strong> ${registrationDetails.techStack.join(", ")}</div>` : ""}
              ${registrationDetails.skills && registrationDetails.skills.length > 0 ? `<div class="detail"><strong>Skills:</strong> ${registrationDetails.skills.join(", ")}</div>` : ""}
            </div>
            <div class="section">
              <h3>✅ What's Next?</h3>
              <ul>
                <li>Check your email for further instructions</li>
                <li>Join our community</li>
                <li>Review the hackathon timeline and rules</li>
              </ul>
            </div>
            <p>Best regards,<br>RealSkill Hackathon Team</p>
          </div>
          <div class="footer">
            <p>&copy; 2025 RealSkill Hackathon. All rights reserved.</p>
          </div>
        </div>
      </body>
    </html>
  `;

  try {
    // Send to client
    const clientMailOptions = {
      from: `${process.env.FROM_NAME || "RealSkill Hackathon"} <${process.env.FROM_EMAIL || "noreply@realskill.com"}>`,
      to: email,
      subject: "🎉 Welcome to RealSkill Hackathon 2025 - Registration Confirmed",
      html: htmlContent,
    };

    const clientResult = await transporter.sendMail(clientMailOptions);
    console.log("✓ Registration email sent to client:", clientResult.messageId);

    // Send to admin
    const adminResult = await sendAdminNotification(
      "registration",
      email,
      fullName,
      "",
      registrationDetails
    );

    return { 
      success: true, 
      clientMessageId: clientResult.messageId,
      adminMessageId: adminResult.success ? adminResult.messageId : null
    };
  } catch (error) {
    console.error("✗ Error sending registration email:", error);
    return { success: false, error: (error as Error).message };
  }
};

// Send volunteer confirmation email
export const sendVolunteerConfirmation = async (
  email: string,
  fullName: string,
  volunteerDetails: any
) => {
  const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #f9f9f9; }
          .header { background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
          .content { background: white; padding: 30px; }
          .section { margin: 20px 0; }
          .section h3 { color: #10b981; margin-bottom: 10px; }
          .detail { margin: 10px 0; padding: 10px; background: #f5f5f5; border-left: 4px solid #10b981; }
          .footer { background: #f5f5f5; padding: 20px; text-align: center; font-size: 12px; color: #666; border-radius: 0 0 8px 8px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🤝 Thank You for Volunteering!</h1>
          </div>
          <div class="content">
            <p>Hi <strong>${fullName}</strong>,</p>
            <p>Thank you for expressing your interest in volunteering for RealSkill Hackathon 2025!</p>
            <div class="section">
              <h3>📋 Volunteer Details</h3>
              <div class="detail">
                <strong>Email:</strong> ${volunteerDetails.email || email}
              </div>
              <div class="detail">
                <strong>Phone:</strong> ${volunteerDetails.phone || "N/A"}
              </div>
              <div class="detail">
                <strong>Volunteer Role:</strong> ${volunteerDetails.volunteerRole || "N/A"}
              </div>
              <div class="detail">
                <strong>Availability:</strong> ${volunteerDetails.availability?.join(", ") || "N/A"}
              </div>
            </div>
            <div class="section">
              <h3>✅ Next Steps</h3>
              <ul>
                <li>We'll review your application</li>
                <li>You'll receive confirmation within 2-3 business days</li>
                <li>Volunteer briefing materials will be sent before the event</li>
              </ul>
            </div>
            <p>Best regards,<br>RealSkill Hackathon Team</p>
          </div>
          <div class="footer">
            <p>&copy; 2025 RealSkill Hackathon. All rights reserved.</p>
          </div>
        </div>
      </body>
    </html>
  `;

  try {
    // Send to client
    const clientMailOptions = {
      from: `${process.env.FROM_NAME || "RealSkill Hackathon"} <${process.env.FROM_EMAIL || "noreply@realskill.com"}>`,
      to: email,
      subject: "🤝 Thank You for Volunteering - Application Received",
      html: htmlContent,
    };

    const clientResult = await transporter.sendMail(clientMailOptions);
    console.log("✓ Volunteer email sent to client:", clientResult.messageId);

    // Send to admin
    const adminResult = await sendAdminNotification(
      "volunteer",
      email,
      fullName,
      "",
      volunteerDetails
    );

    return { 
      success: true, 
      clientMessageId: clientResult.messageId,
      adminMessageId: adminResult.success ? adminResult.messageId : null
    };
  } catch (error) {
    console.error("✗ Error sending volunteer email:", error);
    return { success: false, error: (error as Error).message };
  }
};

// Send partner confirmation email
export const sendPartnerConfirmation = async (
  email: string,
  organizationName: string,
  partnerDetails: any
) => {
  const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; background: #f9f9f9; }
          .header { background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
          .content { background: white; padding: 30px; }
          .section { margin: 20px 0; }
          .section h3 { color: #f59e0b; margin-bottom: 10px; }
          .detail { margin: 10px 0; padding: 10px; background: #f5f5f5; border-left: 4px solid #f59e0b; }
          .footer { background: #f5f5f5; padding: 20px; text-align: center; font-size: 12px; color: #666; border-radius: 0 0 8px 8px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🎯 Partnership Inquiry Received!</h1>
          </div>
          <div class="content">
            <p>Hello <strong>${organizationName}</strong>,</p>
            <p>Thank you for your interest in partnering with RealSkill Hackathon 2025!</p>
            <div class="section">
              <h3>📋 Partnership Details</h3>
              <div class="detail">
                <strong>Contact Email:</strong> ${partnerDetails.contactEmail || email}
              </div>
              <div class="detail">
                <strong>Contact Phone:</strong> ${partnerDetails.contactPhone || "N/A"}
              </div>
              <div class="detail">
                <strong>Organization Type:</strong> ${partnerDetails.organizationType || "N/A"}
              </div>
              <div class="detail">
                <strong>Partnership Type:</strong> ${partnerDetails.partnershipType?.join(", ") || "N/A"}
              </div>
            </div>
            <div class="section">
              <h3>✅ What Happens Next?</h3>
              <ul>
                <li>Our partnerships team will review your proposal</li>
                <li>You'll be contacted within 3-5 business days</li>
                <li>We'll discuss collaboration details and opportunities</li>
              </ul>
            </div>
            <p>Best regards,<br>RealSkill Hackathon Partnerships Team</p>
          </div>
          <div class="footer">
            <p>&copy; 2025 RealSkill Hackathon. All rights reserved.</p>
          </div>
        </div>
      </body>
    </html>
  `;

  try {
    // Send to client
    const clientMailOptions = {
      from: `${process.env.FROM_NAME || "RealSkill Hackathon"} <${process.env.FROM_EMAIL || "noreply@realskill.com"}>`,
      to: email,
      subject: "🎯 Partnership Inquiry - We're Interested!",
      html: htmlContent,
    };

    const clientResult = await transporter.sendMail(clientMailOptions);
    console.log("✓ Partner email sent to client:", clientResult.messageId);

    // Send to admin
    const adminResult = await sendAdminNotification(
      "partner",
      email,
      partnerDetails.contactName || "",
      organizationName,
      partnerDetails
    );

    return { 
      success: true, 
      clientMessageId: clientResult.messageId,
      adminMessageId: adminResult.success ? adminResult.messageId : null
    };
  } catch (error) {
    console.error("✗ Error sending partner email:", error);
    return { success: false, error: (error as Error).message };
  }
};

export default transporter;