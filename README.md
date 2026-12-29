# NexaAI – AI-Powered SaaS Dashboard

## Project Overview

NexaAI is a modern SaaS dashboard designed to present business analytics and provide an AI assistant interface. The application demonstrates dashboard development using modern frontend technologies.

## Project Objectives

- Build a professional business dashboard.
- Display key business performance metrics.
- Present monthly revenue information.
- Display recent user information.
- Provide an AI assistant interface for business-related questions.
- Create a maintainable and responsive frontend application.

## Features

### 1. Business Analytics Dashboard
- Total Revenue
- Total Users
- Active Sessions
- New Signups
- Monthly revenue overview

### 2. Recent Users
- Display user information.
- Show email addresses.
- Display user roles and account statuses.

### 3. NexaAI Assistant
- AI assistant chat interface.
- Business-related questions and responses.
- General AI-related questions.
- Handles questions about information that is not available in the displayed dashboard data.

**Note:** Live Generative AI API connectivity must be verified separately.

## Technology Stack

- Next.js
- React
- TypeScript
- Node.js
- npm
- Git and GitHub

## Project Structure

```text
nexa-ai-dashboard/
├── public/
├── src/
│   └── app/
├── .gitignore
├── package.json
├── package-lock.json
├── next.config.ts
├── tsconfig.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/MEDIRAGHUVAMSHI/nexa-ai-dashboard.git
```

Navigate to the project directory:

```bash
cd nexa-ai-dashboard
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application:

```text
http://localhost:3000
```

## Production Build

To create a production build, run:

```bash
npm run build
```

To start the production server after building, run:

```bash
npm start
```

## Testing and Verification

The following checks have been performed during development:

- Verified that the dashboard loads successfully.
- Checked the business analytics dashboard.
- Verified the displayed monthly revenue information.
- Checked business-related assistant responses.
- Checked handling of questions about unavailable data.
- Verified the recent users section.
- Tested browser refresh.
- Successfully completed a production build.

Automated unit, component and end-to-end testing still need to be added.

## Security and Configuration

- Do not commit API keys, passwords or other secrets.
- Store sensitive configuration in environment variables.
- Keep local environment files out of the public GitHub repository.
- Verify API access and production configuration before deployment.

## Current Limitations and Future Improvements

The following improvements are planned:

- Verify and complete live Generative AI API integration.
- Implement REST API integration.
- Add authentication and protected routes.
- Add search, filtering, sorting and pagination.
- Improve responsive design and accessibility.
- Add Vitest and React Testing Library.
- Add Playwright end-to-end tests.
- Configure CI/CD using GitHub Actions.
- Deploy the application to a public hosting platform.
- Add UI/UX design documentation and a project demonstration.

## GitHub Repository

https://github.com/MEDIRAGHUVAMSHI/nexa-ai-dashboard

## Conclusion

NexaAI demonstrates the development of a business analytics dashboard with an AI assistant interface using Next.js, React and TypeScript. The project will continue to be improved with API integration, security, automated testing, deployment and professional documentation.