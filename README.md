# SpecKit Test Generator

A Google Apps Script web application that automatically converts software specification PDF documents into structured CSV test cases using Claude 4.5 Sonnet AI model via OpenRouter API.

## 📋 Project Overview

**SpecKit Test Generator** is an intelligent QA automation tool that:
- Accepts PDF specification documents as input
- Analyzes content using Claude 4.5 Sonnet AI via OpenRouter API
- Generates standardized manual test cases in CSV format
- Provides options to download CSV locally or save directly to Google Sheets/Drive
- Features a modern, user-friendly drag-and-drop web interface

The application is built entirely on Google Apps Script platform, requiring no external hosting or infrastructure.

---

## 🎯 Features

✅ **PDF Processing** - Upload specification PDFs via drag-and-drop or file selection  
✅ **AI-Powered Analysis** - Uses Claude 4.5 Sonnet to intelligently extract features and generate test cases  
✅ **Structured CSV Output** - Generates test cases with columns: Title/Description, Feature, Scenario, Preconditions, Test Data, Test Steps, Expected Result  
✅ **Dual Export Options** - Download CSV to your computer or save directly as Google Sheets  
✅ **Beautiful UI** - Clean, responsive interface with loading indicators and error handling  
✅ **Automatic Formatting** - Google Sheets exports include styled headers and auto-resized columns  

---

## 🚀 Complete Setup Instructions

Follow these steps carefully to deploy the SpecKit Test Generator on Google Apps Script.

### Step 1: Create a New Google Apps Script Project

1. Go to [Google Apps Script](https://script.google.com/)
2. Click **"+ New project"** button
3. Rename your project (click "Untitled project" at the top) to **"SpecKit Test Generator"** or your preferred name

### Step 2: Get Your OpenRouter API Key

1. Visit [OpenRouter](https://openrouter.ai/)
2. Sign up or log in to your account
3. Navigate to the **API Keys** section
4. Click **"Create Key"** and copy the generated API key
5. Keep this key secure - you'll need it in the next step

### Step 3: Configure Script Properties

Script Properties is where you'll securely store your API key.

1. In your Apps Script project, click the **Settings** icon (⚙️) in the left sidebar
2. Scroll down to the **"Script Properties"** section
3. Click **"Add script property"**
4. Enter the following:
   - **Property**: `OPENROUTER_API_KEY`
   - **Value**: `your-actual-api-key-here` (paste your OpenRouter API key)
5. Click **"Save script properties"**

> **Important**: Do NOT store your API key directly in the code. Always use Script Properties for security.

### Step 4: Add Code.gs File

1. In your Apps Script project, you should see a file called `Code.gs` by default
2. Delete any existing content in `Code.gs`
3. **Copy the entire contents** of the `Code.gs` file from this repository
4. **Paste it** into the `Code.gs` file in your Apps Script editor
5. Click **Save** (💾 icon or Ctrl+S / Cmd+S)

The `Code.gs` file contains three essential functions:
- **`processPdf()`** - Processes PDF files and calls OpenRouter API
- **`saveToDrive()`** - Creates Google Sheets from CSV data
- **`doGet()`** - Serves the web application interface

### Step 5: Add Index.html File

1. In your Apps Script project, click the **"+"** button next to "Files"
2. Select **"HTML"** from the dropdown menu
3. Name it exactly **`Index`** (without the .html extension - Apps Script adds it automatically)
4. Delete any default content in the new file
5. **Copy the entire contents** of the `Index.html` file from this repository
6. **Paste it** into the `Index.html` file in your Apps Script editor
7. Click **Save** (💾 icon)

### Step 6: Verify Function Availability

The three main functions should now be available in your project:

1. Click on the **`Code.gs`** file
2. Look at the function dropdown menu (next to "Debug" button)
3. Verify you can see these functions:
   - `processPdf`
   - `saveToDrive`
   - `doGet`

> **Note**: These functions are automatically enabled when you paste the code. No additional action is required to "enable" them.

### Step 7: Deploy as Web App

Now you're ready to deploy your application online!

1. Click the **"Deploy"** button (top right corner)
2. Select **"New deployment"**
3. Click the **gear icon** (⚙️) next to "Select type"
4. Choose **"Web app"**
5. Configure deployment settings:
   - **Description**: `SpecKit Test Generator v1.0` (or any description)
   - **Execute as**: Select **"Me (your email)"**
   - **Who has access**: Select **"Anyone"** (or "Anyone with Google account" for restricted access)
6. Click **"Deploy"**
7. **Authorize the application**:
   - A dialog will appear asking for permissions
   - Click **"Authorize access"**
   - Choose your Google account
   - Click **"Advanced"** (if you see a warning)
   - Click **"Go to [Your Project Name] (unsafe)"**
   - Click **"Allow"** to grant necessary permissions
8. Copy the **Web app URL** that appears (it will look like: `https://script.google.com/macros/s/.../exec`)
9. Click **"Done"**

### Step 8: Access Your Web Application

1. Open the **Web app URL** you copied in Step 7
2. Your SpecKit Test Generator should now be live! 🎉

---

## 📖 How to Use

### Generating Test Cases

1. **Upload PDF**: Click the upload area or drag-and-drop your specification PDF file
2. **Generate**: Click the **"Generate Test Cases"** button
3. **Wait**: The AI (Claude 4.5 Sonnet) will analyze your document (usually takes 10-30 seconds)
4. **Success**: You'll see a success message when processing is complete

### Exporting Results

After successful generation, you have two export options:

**Option 1: Download CSV to PC**
- Click **"Download CSV to PC"** button
- The CSV file will download to your computer
- Open with Excel, Google Sheets, or any spreadsheet application

**Option 2: Save to Google Drive**
- Click **"Save to Google Drive"** button
- A new Google Sheet will be created in your Drive
- The sheet includes formatted headers and auto-resized columns
- Click the link that appears to open your sheet directly

---

## 📊 CSV Output Format

Generated test cases follow this standardized structure:

| Column | Description |
|--------|-------------|
| **Title/Description** | Brief title of the test case |
| **Feature** | Feature or module being tested |
| **Scenario** | Test scenario or use case |
| **Preconditions** | Setup requirements before testing |
| **Test Data** | Required input data for testing |
| **Test Steps** | Step-by-step testing instructions |
| **Expected Result** | Expected outcome after execution |

---

## 🔧 Technical Details

### Technologies Used
- **Google Apps Script** - Cloud-based JavaScript platform
- **OpenRouter API** - AI model gateway for Claude access
- **Claude 4.5 Sonnet** - Anthropic's advanced AI model
- **Google Drive API** - For spreadsheet creation and storage
- **HTML/CSS/JavaScript** - Frontend interface

### API Configuration
- **Model**: `anthropic/claude-sonnet-4.5`
- **Temperature**: `0.2` (for consistent, structured output)
- **Input**: PDF files encoded as base64 data URLs
- **Output**: Raw CSV text with proper escaping and formatting

### Security Features
- API keys stored securely in Script Properties (not in code)
- Fallback error handling for missing configuration
- Network connection validation
- File type validation (PDF only)
- Comprehensive error reporting

---

## 🔄 Updating Your Deployment

If you make changes to the code:

1. Edit the `Code.gs` or `Index.html` files
2. Click **"Deploy"** → **"Manage deployments"**
3. Click the **pencil icon** (✏️) next to your active deployment
4. Change the **Version** to **"New version"**
5. Add a description of changes
6. Click **"Deploy"**
7. The same URL will now serve the updated version

---

## ⚠️ Troubleshooting

### "API Key configuration missing" Error
- Verify you added `OPENROUTER_API_KEY` in Script Properties (Settings ⚙️)
- Check that the property name is spelled exactly correctly
- Ensure your API key is valid and active on OpenRouter

### "Network or Parse Exception" Error
- Check your internet connection
- Verify your OpenRouter API key is valid and has available credits
- Ensure the model name `anthropic/claude-sonnet-4.5` is still supported

### Authorization Issues
- Go to Apps Script project → **"Run"** → Select `doGet` function
- Click "Run" to trigger authorization again
- Follow the permission prompts

### PDF Not Processing
- Ensure the file is a valid PDF (not corrupted)
- Check that the PDF contains readable text (not just images)
- Verify the PDF size is reasonable (under 10MB recommended)

### Deployment Issues
- Make sure you selected "Execute as: Me"
- Verify "Who has access" is set to appropriate level
- Try creating a new deployment if updates aren't reflecting

---

## 💡 Tips & Best Practices

1. **PDF Quality**: Use text-based PDFs with clear specifications for best results
2. **API Credits**: Monitor your OpenRouter API usage and credits
3. **Version Control**: Keep track of your deployment versions with descriptive notes
4. **Testing**: Test with sample PDFs before processing important documents
5. **Backup**: Always save results to Google Drive for cloud backup

---

## 📝 License

This project is open source and available for personal and commercial use.
Web app URL: https://script.google.com/macros/s/AKfycbxh-_niLgZe1BowlqhH2MPR13LAPreMx9iVn_OSP_bFWM1CvgOQm6jdSRD82OZj4tyr/exec


---

## 🤝 Support

If you encounter any issues:
1. Check the Troubleshooting section above
2. Verify all setup steps were completed correctly
3. Check Google Apps Script execution logs (View → Logs)
4. Review OpenRouter API documentation for API-related issues

---

## 🎓 Credits

Built with:
- [Google Apps Script](https://developers.google.com/apps-script)
- [OpenRouter AI](https://openrouter.ai/)
- [Anthropic Claude](https://www.anthropic.com/)

---

**Last Updated**: July 2026  
**Version**: 1.0.0

Happy Testing! 🚀
Dave Gerald Booc  
fdc.davegeraldr00t@gmail.com
Forty Degrees Celsius Inc.
