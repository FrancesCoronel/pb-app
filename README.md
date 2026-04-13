# PB App

Take-home technical exercise for a Prototyping Engineer role.

A participatory budgeting app where community members submit, discuss, and upvote budget requests. The most-supported requests surface to the top for project proposals.

**Company:** [Superpowered](https://superpowered.me)

## Features

- Submit budget requests
- Upvote and discuss community requests
- Detailed request view with threaded comments
- AI-generated expert feedback on new requests via OpenAI
- Auth and data persistence via Supabase

## Tech Stack

- [Next.js](https://nextjs.org/) — web framework
- [React](https://react.dev/) — UI library
- [TypeScript](https://www.typescriptlang.org/) — type safety
- [Tailwind CSS](https://tailwindcss.com/) — styling
- [Supabase](https://supabase.com/) — database and auth
- [OpenAI](https://openai.com/) — AI-generated comments

## Getting Started

Install dependencies:

```bash
npm install
```

Copy `.env.example` to `.env` and fill in your Supabase and OpenAI keys:

```bash
cp .env.example .env
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Test Users

Create your own test users via the sign-up page. You will need your own Supabase and OpenAI API keys configured in `.env` (see `.env.example`).

## Architecture

Built on Supabase for auth and data, with an OpenAI integration that auto-generates an expert comment whenever a new budget request is submitted.

## Caveats

- No automated testing (Cypress/Jest would be recommended)
- No Storybook component documentation
- AI comment generation was partially implemented within the time constraint
