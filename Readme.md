 # Meskerem's Portfolio

A responsive personal portfolio website presenting Meskerem's background, skills, education, projects, interests, achievements, and contact information.

## Project structure

```text
portifolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── image.jpg
    └── wollo-university-campus.png
```

`.vscode/` contains an optional VS Code spelling setting. It is not required to run the website.

## Technologies

- HTML5 for semantic page structure and form controls
- CSS3 for layout, styling, animation, and responsive behavior
- Vanilla JavaScript for page interactions and client-side validation

## Features

- Responsive section navigation and mobile menu
- Light/dark theme switch, with the selected theme saved in browser storage
- Animated introduction and skill indicators, with motion controls and reduced-motion support
- Project category filters and an accessible project-details dialog
- Contact form with required fields, email format checks, and length validation
- Meaningful alt text for the profile image

The contact form validates entries in the browser but does not send email. Use the email link on the page to contact Meskerem. Project cards show details in the portfolio; separate project-demo pages are not included in this folder.

## Run locally

The site has no package installation or build step. From the project folder, start a local server:

```powershell
py -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in a browser. Stop the server with `Ctrl+C`.

You can also open `index.html` directly, but a local server is closer to how the site is served online.

## Repository

[GitHub repository](https://github.com/meskeremlema16-creator/project)

For a short project report, see [PROJECT_REPORT.md](./PROJECT_REPORT.md). For the class demo outline, see [PRESENTATION.md](./PRESENTATION.md).
