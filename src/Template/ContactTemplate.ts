import { ContactPostSchema } from "src/Types/User";

export const contactTemplate = ({
  subject,
  message,
  fullName,
  email,
  phone,
}: ContactPostSchema) => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contact Info</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
            line-height: 1.6;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            border: 1px solid #ddd;
            border-radius: 8px;
            background-color: #f9f9f9;
        }
        .field {
            margin-bottom: 15px;
        }
        .field label {
            font-weight: bold;
            display: block;
            margin-bottom: 5px;
        }
        .field span {
            display: block;
            padding: 8px;
            background: #fff;
            border: 1px solid #ccc;
            border-radius: 4px;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Contact Details</h1>
        
        <div class="field">
            <label for="subject">Subject:</label>
            <span id="subject">${subject}</span>
        </div>
        
        <div class="field">
            <label for="message">Message:</label>
            <span id="message">${message}</span>
        </div>
        
        <div class="field">
            <label for="fullName">Name:</label>
            <span id="fullName">${fullName}</span>
        </div>

        <div class="field">
            <label for="email">Email:</label>
            <span id="email">${email}</span>
        </div>
        
        <div class="field">
            <label for="phone">Phone:</label>
            <span id="phone">${phone || "Not provided"}</span>
        </div>
    </div>
</body>
</html>
`;
