const { VERIFICATION_EMAIL_TEMPLATE } = require("./emailTemplates.js");
const nodemailer = require("nodemailer");

const sendVerificationEmail = async (email, verificationToken) => {
    try {
        const emailContent = VERIFICATION_EMAIL_TEMPLATE(verificationToken); // Assuming it's a synchronous function

        const transporter = nodemailer.createTransport({
            host: "smtp.mailtrap.io",
            port: 2525,
            auth: {
                user: "b04d32e6e1b4a4",
                pass: "952c84764db6c7",
            },
        });

        const mailOptions = {
            from: "narayannawale1477@gmail.com",
            to: email, // Fixed: should be a string, not an array
            subject: "Test Email",
            text: "Hello, this is a test email.",
        };

        // Send email with async/await
        const info = await transporter.sendMail(mailOptions);
        console.log("Message sent: %s", info.messageId);
    } catch (error) {
        console.error("Error sending email:", error);
    }
};

module.exports = { sendVerificationEmail };


// const { mailtrapClient, sender } = require("./mailtrap.config.js");

// const sendVerificationEmail = async (email, verificationToken) => {
//   const recipient = [{ email }];

//   try {
//     // Get the email template string by calling the function
//     const emailContent = await VERIFICATION_EMAIL_TEMPLATE(verificationToken);

//     const response = await mailtrapClient.send({
//       from: sender,
//       to: recipient,
//       subject: "Verify your email",
//       html: emailContent.replace("{verificationCode}", verificationToken), // Now replace will work
//       category: "Email Verification",
//     });

//     console.log("Email sent successfully", response);
//   } catch (error) {
//     console.error(`Error sending verification`, error);
//     throw new Error(`Error sending verification email: ${error}`);
//   }
// };

// module.exports = { sendVerificationEmail };




  
//   const sendWelcomeEmail = async (email, name) => {
// 	const recipient = [{ email }];
  
// 	try {
// 	  const response = await mailtrapClient.send({
// 		from: sender,
// 		to: recipient,
// 		template_uuid: "e65925d1-a9d1-4a40-ae7c-d92b37d593df",
// 		template_variables: {
// 		  company_info_name: "Auth Company",
// 		  name: name,
// 		},
// 	  });
  
// 	  console.log("Welcome email sent successfully", response);
// 	} catch (error) {
// 	  console.error(`Error sending welcome email`, error);
// 	  throw new Error(`Error sending welcome email: ${error}`);
// 	}
//   };
  
//   const sendPasswordResetEmail = async (email, resetURL) => {
// 	const recipient = [{ email }];
  
// 	try {
// 	  const response = await mailtrapClient.send({
// 		from: sender,
// 		to: recipient,
// 		subject: "Reset your password",
// 		html: PASSWORD_RESET_REQUEST_TEMPLATE.replace("{resetURL}", resetURL),
// 		category: "Password Reset",
// 	  });
// 	} catch (error) {
// 	  console.error(`Error sending password reset email`, error);
// 	  throw new Error(`Error sending password reset email: ${error}`);
// 	}
//   };
  
//   const sendResetSuccessEmail = async (email) => {
// 	const recipient = [{ email }];
  
// 	try {
// 	  const response = await mailtrapClient.send({
// 		from: sender,
// 		to: recipient,
// 		subject: "Password Reset Successful",
// 		html: PASSWORD_RESET_SUCCESS_TEMPLATE,
// 		category: "Password Reset",
// 	  });
  
// 	  console.log("Password reset email sent successfully", response);
// 	} catch (error) {
// 	  console.error(`Error sending password reset success email`, error);
// 	  throw new Error(`Error sending password reset success email: ${error}`);
// 	}
//   };
  
//   // ✅ Correct Export for CommonJS
//   module.exports = {
// 	sendVerificationEmail,
// 	sendWelcomeEmail,
// 	sendPasswordResetEmail,
// 	sendResetSuccessEmail,
//   };
  