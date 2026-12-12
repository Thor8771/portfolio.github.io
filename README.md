# Shubham Kushwaha — Personal Portfolio Website

A lightweight, responsive, framework-free personal portfolio built using pure **HTML5**, **CSS3**, and **Vanilla JavaScript**.

## Project Structure

```text
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   ├── profile.jpg
│   │   ├── project-insurance.jpg
│   │   ├── project-banking.jpg
│   │   └── project-chatbot.jpg
│   ├── certificates/
│   ├── resume/
│   │   └── (place Shubham_Kushwaha_Resume.pdf here)
│   └── favicon.png
└── README.md
```

## Features

- **Dark / Light Theme Toggle** (deep navy & electric cyan default with persisted preference in `localStorage`)
- **Responsive Sticky Navbar & Mobile Drawer** with active section highlighting (`IntersectionObserver`) and smooth scrolling
- **Hero Typing Animation** showcasing verified career titles
- **Editable Experience Timeline** for NHAI and Welspun World
- **Interactive Skills Matrix** across 5 categories with clickable skill details and honest proficiency labels (`Working Knowledge`, `Basic`, `Learning`, `Beginner`)
- **Filterable Projects Showcase** (`All`, `Data & ML`, `Software & Database`, `AI & Chatbot`) with detail modals
- **Certificate Preview Modal** ready for PDF or image certificates
- **Contact Form with EmailJS Integration** + validation and `mailto:` fallback
- **Resume Download Handler** supporting `assets/resume/Shubham_Kushwaha_Resume.pdf` (and `assets/Shubham_Kushwaha_Resume.pdf`)

## How to Run Locally

Because modern browsers restrict `fetch()` checks on `file://` URLs, it is best to preview the portfolio over a local HTTP server:

```bash
# Using Python 3
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser. (You can also use the **Live Server** extension in VS Code.)

## Customization & Placeholder Guide

### 1. Replace Profile Photograph
Replace `assets/images/profile.jpg` with your own square portrait photo (keep the filename `profile.jpg` or update the `<img src="...">` in `index.html`). You can also remove the small `.profile-replace-note` caption overlay inside `index.html` once your photo is in place.

### 2. Add Your Resume PDF
Place your official resume file at:
- `assets/resume/Shubham_Kushwaha_Resume.pdf` (recommended, matches project structure)
- or `assets/Shubham_Kushwaha_Resume.pdf`

Both paths are checked automatically by the **Download Resume** buttons.

### 3. Link Your GitHub Profile & Project Repositories
Open `js/script.js` and edit `PORTFOLIO_CONFIG`:
- Set `githubProfileUrl` to your GitHub profile URL.
- Set `projectRepos.insurance`, `projectRepos.banking`, and `projectRepos.chatbot` to your repository URLs.

### 4. Attach Certificates
1. Add your certificate `.pdf`, `.jpg`, or `.png` files into `assets/certificates/`.
2. Update the `file`, `issuer`, and `date` fields under `PORTFOLIO_CONFIG.certificates` in `js/script.js`.
3. Update the visible issuer/date text in the Certifications section of `index.html`.

### 5. Update Editable Experience & Internship Placeholders
In `index.html`, search for `Editable` comments to update:
- **NHAI**: Designation and confirmed work responsibilities
- **Internship (Cranes Varsity)**: Start and end dates
- **Lead Generation Chatbot**: Adjust `Python / JavaScript` tag to match your final implementation

### 6. Set Up the Contact Form (EmailJS)
1. Create a free account at [EmailJS](https://www.emailjs.com/).
2. Connect an **Email Service** (e.g., Gmail) and copy your **Service ID**.
3. Create an **Email Template** using template variables:
   - `{{from_name}}`
   - `{{reply_to}}`
   - `{{subject}}`
   - `{{message}}`
4. Copy your **Template ID** and **Public Key** (from Account -> API Keys).
5. Open `js/script.js` and replace the placeholders inside `PORTFOLIO_CONFIG.emailjs`:
   ```js
   emailjs: {
     serviceId: 'YOUR_EMAILJS_SERVICE_ID',
     templateId: 'YOUR_EMAILJS_TEMPLATE_ID',
     publicKey: 'YOUR_EMAILJS_PUBLIC_KEY'
   }
   ```
   > **Security Note:** Only use your EmailJS **Public Key** in frontend code. Never place private/secret keys in client-side JavaScript.

## Hosting / Deployment

### Option A: GitHub Pages
1. Push the contents of this folder to a GitHub repository.
2. Go to **Repository Settings -> Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.

### Option B: Netlify
1. Log in to [Netlify](https://www.netlify.com/).
2. Drag and drop the `portfolio` folder into Netlify Drop, or connect your GitHub repository with an empty build command and publish directory `.`.
