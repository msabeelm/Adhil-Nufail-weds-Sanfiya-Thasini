# 🌙 Adhil Nufail weds Sanfiya Thasini — Wedding Invitation Website

A premium, interactive, and fully responsive Islamic-themed wedding invitation website. It features a live countdown timer, interactive RSVP details, Google Calendar integration, a virtual Selfie Booth with custom photo frames, and a Guestbook (Dua Wall) for wishes.

---

## ✨ Features

- **Islamic Aesthetics:** Elegant gold-and-green theme with ambient background animations, custom lanterns, and beautiful calligraphy.
- **Audio Nasheed:** Interactive floating audio player with a fallback mechanism for auto-playing nasheed tracks.
- **Dynamic Countdown:** A countdown timer ticking down to the Nikkah ceremony.
- **Calendar Integration:** "Add to Google Calendar" button for guests to easily schedule the wedding.
- **Selfie Booth:** Canvas-based camera booth allowing guests to take photos or upload images, apply custom wedding borders/frames, add stickers, and download/post them.
- **Dua Wall (Guestbook):** Live guestbook where visitors can leave prayers, messages, and RSVPs.
- **Copy Address:** Copying the venue location details to the clipboard in one click.

---

## 🚀 How to Run Locally

Since this is a static frontend website, you can view it directly on your computer:

1. **Option A (Simple):** Double-click the [index.html](file:///Users/mohamedsabeel/SABEEL/index.html) file to open it in any web browser.
2. **Option B (Recommended):** Use a local web server to enable webcam access for the Selfie Booth (browsers require a secure context like `localhost` or `HTTPS` for webcam access):
   - If using VS Code, install the **Live Server** extension and click **Go Live**.
   - Or, run the following command in your terminal inside this folder:
     ```bash
     python -m http.server 8000
     ```
     Then navigate to `http://localhost:8000` in your browser.

---

## 📦 How to Upload to GitHub

Follow these steps to upload your folder to GitHub and host it live for free:

### 1. Initialize Git locally
Run the following commands in your computer's terminal to set up Git in this folder:
```bash
# Initialize git repository
git init

# Add all files to staging (uses the .gitignore file to exclude temporary OS/editor files)
git add .

# Create the initial commit
git commit -m "Initial commit: Nikkah Wedding Invitation website"

# Rename default branch to main
git branch -M main
```

### 2. Connect and Push to GitHub
1. Go to [GitHub](https://github.com/) and log in (or sign up).
2. Click the green **New** button to create a new repository.
3. Name your repository (e.g., `nikkah-invitation`).
4. **Important Settings Choice:** 
   - Choose **Public** if you want to host it for free using GitHub Pages.
   - Choose **Private** if you want to keep the code confidential (requires GitHub Pages to be set up through specific Actions or a paid plan).
5. Leave "Add a README", "Add .gitignore", and "Choose a license" **unchecked** (since we have already created them locally).
6. Copy your repository's URL from the quick setup page (it will look like `https://github.com/your-username/nikkah-invitation.git`).
7. Run the following commands in your terminal:
   ```bash
   # Link local repo to GitHub
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY_NAME.git

   # Push files to GitHub
   git push -u origin main
   ```

---

## 🌐 How to Deploy Live (Free Hosting via GitHub Pages)

Once uploaded, you can make the invitation website live on the internet:

1. On your repository page on GitHub, click the **Settings** tab.
2. Under the left sidebar menu, click on **Pages**.
3. Under the **Build and deployment** section, look for **Source**. Set it to **Deploy from a branch**.
4. Under **Branch**, select `main` and keep the directory as `/ (root)`. Click **Save**.
5. Wait 1–2 minutes, then refresh the page.
6. A box will appear at the top showing: `"Your site is live at: https://your-username.github.io/your-repository-name/"`.
7. Share this URL with your guests!

---

## ⚖️ Terms & Conditions for GitHub Upload

Before uploading your website files to GitHub, please read and verify these important conditions and setup rules:

### 1. Privacy & Personal Information (Crucial)
* **Public Visibility:** If you choose a **Public** repository (needed for standard free GitHub Pages hosting), **anyone** on the internet can see your code and files.
* **Information Exposure:** Make sure you are comfortable with public access to the wedding details (names, location, date, and any photos you add to the assets folder). Do not put private contact numbers, personal home addresses, or private emails in `index.html` unless you want them indexed by search engines.

### 2. Asset Licensing & Copyrights
* **Audio Track:** The embedded nasheed song (`Shukran Laka Rabbi`) is fetched from a third-party source. While suitable for personal invitations, please ensure compliance with copyright terms if you receive any takedown request.
* **Fonts and Icons:** The website uses Google Fonts and FontAwesome Icons which are free for personal use under open-source licenses.
* **Default Images:** Any graphics or SVG components are open-source and customizable.

### 3. Virtual Guestbook & Storage Limitations
* **Local Storage Only:** By default, this website stores selfies and wishes in the guest's browser `localStorage`. 
  * **What this means:** When a guest writes a wish or takes a selfie, it will only be visible on *their* own browser and will not automatically sync to a global database for you or other guests to see.
  * **How to enable global storage:** If you wish to save guestbooks and selfies permanently in a central database, you will need to link the form in `index.html` and `app.js` to a database service (such as Netlify Forms, Formspree, Firebase, or Google Sheets API).

### 4. GitHub Terms of Service (TOS) Compliance
* **Usage Policy:** By hosting on GitHub Pages, you agree to the [GitHub Terms of Service](https://docs.github.com/en/site-policy/github-terms/github-terms-of-service) and the [GitHub Pages Acceptable Use Policy](https://docs.github.com/en/site-policy/github-terms/github-pages-acceptable-use-policy).
* **Restrictions:** You must not use the repository or page to distribute spam, malware, commercial transactions (e.g. online stores), or copyrighted media without permission.
