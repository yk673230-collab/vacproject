// Import the Express framework to build the web server.
const express = require("express");
// Import the path module to work with file paths safely.
const path = require("path");

// Create an Express application instance.
const app = express();
// Set the port where the server will run.
const PORT = 3000;

// Middleware to parse URL-encoded form data sent by HTML forms.
app.use(express.urlencoded({ extended: true }));
// Middleware to serve static files from the public folder.
app.use(express.static(path.join(__dirname, "public")));

// Create a POST route for the form submission.
app.post("/submit-form", (req, res) => {
  // Read submitted values from the request body.
  const { name, email, age } = req.body;

  // Print the submitted form data in the terminal.
  console.log("===== FORM DATA =====");
  console.log(`Name : ${name}`);
  console.log(`Email : ${email}`);
  console.log(`Age : ${age}`);
  console.log("=====================");

  // Send an HTML response back to the browser.
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Form Submitted Successfully</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            background: #f4f7fb;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
          }
          .card {
            background: white;
            padding: 30px 40px;
            border-radius: 12px;
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
            text-align: center;
          }
          h2 {
            color: #2e7d32;
          }
          p {
            color: #555;
          }
        </style>
      </head>
      <body>
        <div class="card">
          <h2>Form Submitted Successfully</h2>
          <p>Your information was received successfully.</p>
        </div>
      </body>
    </html>
  `);
});

// Start the server and listen on the chosen port.
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
