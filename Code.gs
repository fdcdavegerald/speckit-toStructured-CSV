// Fetch the API key from Script Properties (Highly recommended)
// Fallback to a hardcoded string if not set up in Project Settings
const OPENROUTER_API_KEY = PropertiesService.getScriptProperties().getProperty('OPENROUTER_API_KEY') || 'YOUR_OPENROUTER_API_KEY_HERE';
const MODEL_NAME = 'anthropic/claude-sonnet-4.5';

/**
 * Handles the PDF processing request from the frontend interface.
 * @param {string} base64Data - Raw base64 string of the PDF file.
 * @param {string} filename - Name of the uploaded file.
 * @return {string} Standardized CSV test cases.
 */
function processPdf(base64Data, filename) {
  const url = "https://openrouter.ai/api/v1/chat/completions";
  
  if (!OPENROUTER_API_KEY || OPENROUTER_API_KEY === 'YOUR_OPENROUTER_API_KEY_HERE') {
    throw new Error("API Key configuration missing. Please add your key to Script Properties or line 3 of code.gs.");
  }

  // Construct data URL prefix required by OpenRouter's multi-modal pipeline
  const dataUrl = "data:application/pdf;base64," + base64Data;

  // Strict structural rules to force valid CSV table formatting out of Claude
  const systemPrompt = "You are an expert software Quality Assurance Engineer. " +
                       "Analyze the provided software specification PDF document and convert its features into standard, structured manual test cases. " +
                       "Provide ONLY the raw CSV content as output. Do not include markdown blocks (```csv), introduction text, or post-generation notes. " +
                       "Keep the content clear, simplified, and easy to understand without repetitive phrases.\n" +
                       "Do not mix multiple different outcomes into a single expected result sentence; separate them cleanly into distinct numbered or dashed lines inside the cell.\n" +
                       "Your output columns must match this header signature exactly:\n" +
                       "Title/Description,Feature,Scenario,Preconditions,Test Data,Test Steps,Expected Result\n" +
                       "Ensure fields containing internal commas or line breaks are securely wrapped inside standard double quotes.";

  // Exact payload blueprint compliant with OpenRouter specifications
  const payload = {
    "model": MODEL_NAME,
    "messages": [
      {
        "role": "user",
        "content": [
          {
            "type": "text",
            "text": systemPrompt
          },
          {
            "type": "file",
            "file": {
              "filename": filename,
              "file_data": dataUrl
            }
          }
        ]
      }
    ],
    "temperature": 0.2
  };

  const options = {
    "method": "post",
    "headers": {
      "Authorization": "Bearer " + OPENROUTER_API_KEY,
      "Content-Type": "application/json",
      "HTTP-Referer": "[https://github.com/google/apps-script](https://github.com/google/apps-script)",
      "X-Title": "SpecKit QA Generator"
    },
    "payload": JSON.stringify(payload),
    "muteHttpExceptions": true
  };

  try {
    const response = UrlFetchApp.fetch(url, options);
    const responseCode = response.getResponseCode();
    const responseText = response.getContentText();
    
    if (responseCode !== 200) {
      throw new Error("API Execution Failed (" + responseCode + "): " + responseText);
    }
    
    const json = JSON.parse(responseText);
    if (!json.choices || json.choices.length === 0 || !json.choices[0].message) {
      throw new Error("Invalid payload format returned from upstream AI model.");
    }
    
    let csvResult = json.choices[0].message.content.trim();
    
    // Safety sanitation step: strip code formatting wraps if instructions are bypassed
    if (csvResult.startsWith("```")) {
      csvResult = csvResult.replace(/^```[a-zA-Z]*\n/, "").replace(/\n```$/, "");
    }
    
    return csvResult.trim();
    
  } catch (e) {
    throw new Error("Network or Parse Exception: " + e.message);
  }
}

/**
 * Creates a native Google Sheet from the generated CSV data.
 * @param {string} csvData - Parsed raw CSV text content.
 * @param {string} filename - Original PDF sheet filename reference.
 * @return {string} Shared access link URL for the newly built spreadsheet.
 */
function saveToDrive(csvData, filename) {
  try {
    const cleanName = filename.replace(/\.[^/.]+$/, ""); 
    const sheetTitle = cleanName + "_TestCases_" + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd");
    
    const ss = SpreadsheetApp.create(sheetTitle);
    const sheet = ss.getActiveSheet();
    
    // Process string through local RFC-compliant parsing engine
    const parsedRows = Utilities.parseCsv(csvData);
    
    if (parsedRows.length > 0) {
      sheet.getRange(1, 1, parsedRows.length, parsedRows[0].length).setValues(parsedRows);
      
      // Polish headers with a high-contrast styling layout
      sheet.getRange(1, 1, 1, parsedRows[0].length)
           .setBackground("#1e3a8a")
           .setFontColor("#ffffff")
           .setFontWeight("bold")
           .setHorizontalAlignment("center");
           
      sheet.autoResizeColumns(1, parsedRows[0].length);
    }
    
    return ss.getUrl();
  } catch (e) {
    throw new Error("Google Drive Export Failure: " + e.message);
  }
}

/**
 * Serves the HTML file for the web app UI.
 */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
      .setTitle('SpecKit QA Generator')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}