# General Wako Gutu No.1 Primary and Middle School Website

A simple, responsive static website for **General Wako Gutu No.1 Primary and Middle School**.

## Pages

| Page | File | Description |
|------|------|-------------|
| Home | `index.html` | Hero image, principal welcome, statistics, latest news |
| About Us | `about.html` | School history, vision & mission, leadership |
| Academics | `academics.html` | Primary & secondary programs, curriculum, exam results |
| Admissions | `admissions.html` | Requirements and online application form |
| Student Life | `student-life.html` | Sports, clubs, events, photo gallery |
| News & Events | `news-events.html` | Announcements, upcoming events, achievements |
| Contact | `contact.html` | Phone, email, map, contact form |

## Local Preview

Open `index.html` in your browser, or run a local server:

```bash
# Python
python -m http.server 8000

# Node.js (if installed)
npx serve .
```

Then visit: http://localhost:8000

## Deploy to GitHub Pages (Free Public Hosting)

### Step 1: Create a GitHub repository

1. Go to [github.com/new](https://github.com/new)
2. Name it e.g. `wako-gutu-school`
3. Set it to **Public**
4. Do **not** initialize with README (we already have one)
5. Click **Create repository**

### Step 2: Push this project to GitHub

```bash
cd "Wako Gutu School"
git init
git add .
git commit -m "Initial school website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/wako-gutu-school.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

### Step 3: Enable GitHub Pages

1. Open your repo on GitHub
2. Go to **Settings** → **Pages**
3. Under **Source**, select **Deploy from a branch**
4. Branch: **main**, folder: **/ (root)**
5. Click **Save**

After 1–2 minutes your site will be live at:

```
https://YOUR_USERNAME.github.io/wako-gutu-school/
```

## Project Structure

```
Wako Gutu School/
├── index.html
├── about.html
├── academics.html
├── admissions.html
├── student-life.html
├── news-events.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── README.md
```

## Contact Info (from official school site)

- **Phone:** +251 948 638 385
- **Email:** info.generalwakogutuno1primandmiddle.schoo@addislearning.edu.et

## License

© 2026 General Wako Gutu No.1 Primary and Middle School. All rights reserved.
