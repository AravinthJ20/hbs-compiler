const express = require("express");
const fs = require("fs");
const Handlebars = require("handlebars");
const axios = require("axios");
const app = express();

app.use(express.json());

app.post("/compile-template", async (req, res) => {
  try {
    const { templateUrl, context } = req.body;

    if (!templateUrl) {
      return res.status(400).json({
        success: false,
        message: "templateUrl is required"
      });
    }

    // Download template
    const response = await axios.get(templateUrl);

    const templateSource = response.data;

    // Compile Handlebars
    const template = Handlebars.compile(templateSource);

    // Generate HTML
    const html = template(context || {});

    res.setHeader("Content-Type", "text/html");
    res.send(html);

  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      message: err.message
    });
  }
});



app.listen(3500, () => {
  console.log("Server running on port 3500");
});