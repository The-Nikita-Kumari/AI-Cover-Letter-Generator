// Get DOM elements
const form = document.getElementById('coverLetterForm');
const loadingState = document.getElementById('loadingState');
const resultContainer = document.getElementById('resultContainer');
const coverLetterOutput = document.getElementById('coverLetterOutput');
const copyBtn = document.getElementById('copyBtn');

// Form submit handler
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    console.log('Form submitted!');
    
    // Get form values
    const formData = {
        candidateName: document.getElementById('candidateName').value.trim(),
        jobRole: document.getElementById('jobRole').value.trim(),
        companyName: document.getElementById('companyName').value.trim(),
        keySkills: document.getElementById('keySkills').value.trim(),
        jobDescription: document.getElementById('jobDescription').value.trim()
    };
    
    console.log('Form data:', formData);
    
    // Hide result and show loading
    resultContainer.classList.add('hidden');
    loadingState.classList.remove('hidden');
    
    // Scroll to loading state
    loadingState.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    try {
        // Generate cover letter
        console.log('Calling API...');
        const coverLetter = await generateCoverLetter(formData);
        console.log('API response received!');
        
        // Display result
        displayResult(coverLetter);
    } catch (error) {
        console.error('Error generating cover letter:', error);
        displayError(error.message);
    }
});

// Generate cover letter using Gemini API
async function generateCoverLetter(formData) {
    // Check for API key
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    
    console.log('API Key present:', apiKey ? 'Yes' : 'No');
    console.log('API Key length:', apiKey ? apiKey.length : 0);
    
    if (!apiKey) {
        throw new Error('API key not found. Please check your .env file and restart the server.');
    }
    
    // Build the prompt
    const prompt = buildPrompt(formData);
    console.log('Prompt created, length:', prompt.length);
    
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
    
    const requestBody = {
        contents: [{
            parts: [{
                text: prompt
            }]
        }],
        generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 2048,
            topP: 0.95,
            topK: 40
        }
    };
    
    console.log('Making API request...');
    
    // Call Gemini API
    const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody)
    });
    
    console.log('API Response status:', response.status);
    
    if (!response.ok) {
        const errorData = await response.json();
        console.error('API Error:', errorData);
        throw new Error(errorData.error?.message || `API request failed with status ${response.status}`);
    }
    
    const data = await response.json();
    console.log('API Response data:', data);
    
    if (!data.candidates || !data.candidates[0]?.content?.parts?.[0]?.text) {
        console.error('Invalid API response structure:', data);
        throw new Error('Invalid response from API');
    }
    
    const generatedText = data.candidates[0].content.parts[0].text;
    const finishReason = data.candidates[0].finishReason;
    
    console.log('Generated text length:', generatedText.length);
    console.log('Finish reason:', finishReason);
    
    // Check if response was cut off
    if (finishReason && finishReason !== 'STOP') {
        console.warn('Response may be incomplete. Finish reason:', finishReason);
    }
    
    return generatedText;
}

// Build prompt for Gemini
function buildPrompt(formData) {
    const { candidateName, jobRole, companyName, keySkills, jobDescription } = formData;
    
    let prompt = `Write a professional and compelling cover letter for the following candidate:

Candidate Name: ${candidateName}
Job Role: ${jobRole}
Company Name: ${companyName}
Key Skills: ${keySkills}`;
    
    if (jobDescription) {
        prompt += `\nJob Description: ${jobDescription}`;
    }
    
    prompt += `

Instructions:
- Write a professional cover letter that is concise and impactful (3-4 paragraphs)
- Highlight the candidate's relevant skills and experience
- Show genuine interest for the role and company
- Use a professional yet warm tone
- Avoid sounding like a machine. Keep it natural and authentic (humamn-like)
- Avoid generic phrases and make it personalized to the candidate and job
- Start with "Dear Hiring Manager," or "Dear ${companyName} Team,"
- End with appropriate closing and signature
- Do not use placeholders or brackets in the output

Write the complete cover letter now:`;
    
    return prompt;
}

// Display the result
function displayResult(coverLetter) {
    console.log('Displaying result...');
    loadingState.classList.add('hidden');
    resultContainer.classList.remove('hidden');
    coverLetterOutput.textContent = coverLetter;
    
    // Scroll to result
    resultContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Display error
function displayError(message) {
    console.log('Displaying error:', message);
    loadingState.classList.add('hidden');
    resultContainer.classList.remove('hidden');
    coverLetterOutput.innerHTML = `<div style="color: #ef4444; padding: 20px; background: #fee2e2; border-radius: 8px; border: 1px solid #fca5a5;">
        <strong>❌ Error:</strong> ${message}
        <br><br>
        <strong>Troubleshooting steps:</strong>
        <ol style="margin-top: 10px; margin-left: 20px;">
            <li>Check your .env file exists in the project root</li>
            <li>Verify your API key is correct (no extra spaces)</li>
            <li>Make sure you restarted the dev server after creating .env</li>
            <li>Check browser console (F12) for detailed errors</li>
            <li>Verify your API key is active at <a href="https://makersuite.google.com/app/apikey" target="_blank" style="color: #2563eb;">Google AI Studio</a></li>
        </ol>
    </div>`;
    
    // Scroll to result
    resultContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Copy to clipboard functionality
copyBtn.addEventListener('click', async () => {
    const text = coverLetterOutput.textContent;
    
    try {
        await navigator.clipboard.writeText(text);
        
        // Update button text
        const originalHTML = copyBtn.innerHTML;
        copyBtn.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            Copied!
        `;
        copyBtn.classList.add('copied');
        
        // Reset after 2 seconds
        setTimeout(() => {
            copyBtn.innerHTML = originalHTML;
            copyBtn.classList.remove('copied');
        }, 2000);
    } catch (error) {
        console.error('Failed to copy:', error);
        alert('Failed to copy to clipboard');
    }
});

// Log when script loads
console.log('App.js loaded successfully!');
console.log('Environment check - API key exists:', import.meta.env.VITE_GEMINI_API_KEY ? 'Yes' : 'No');
