# Ruchi Jaiswal - Full Stack Developer Portfolio

A modern, responsive portfolio website built with React, TypeScript, and Tailwind CSS.

## Overview

This project is a frontend-only portfolio application created with Vite.
All profile content is managed from one place in `src/data/manageData.ts`.

## Features

- Modern responsive UI with section-based layout
- Light and dark theme support
- Technical Skills and Soft Skills sections
- Projects, Experience, Education, and Achievements sections
- Contact form integrated with EmailJS
- Centralized content management in one data file

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Lucide React
- EmailJS

## Project Structure

```text
portfolio/
├── src/
│   ├── components/
│   │   ├── Navigation.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Experience.tsx
│   │   ├── Skills.tsx
│   │   ├── SoftSkills.tsx
│   │   ├── Projects.tsx
│   │   ├── Impact.tsx
│   │   ├── Education.tsx
│   │   ├── Achievements.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── context/
│   │   └── ThemeContext.tsx
│   ├── data/
│   │   └── manageData.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install and run

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Scripts

- `npm run dev` - Start local development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript checks

## Content Customization

Edit `src/data/manageData.ts` to update:

- Personal details and headline
- Contact links
- Skills and tool logos
- Experience and education
- Projects and achievements
- Soft skills section data

## Contact Form Setup

The contact form sends emails through EmailJS. Create a `.env.local` file in the project root and add:

```bash
VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
```

You can copy `.env.example` as a starting point.

## Contact

- Name: Ruchi Jaiswal
- Email: jaiswalruchi254@gmail.com
- LinkedIn: https://www.linkedin.com/in/ruchi-jwal01/
- GitHub: https://github.com/RJais0911/
