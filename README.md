## PB App

Participatory Budgeting is a democratic process where community members directly decide how to allocate a portion of a public budget.

In this PB app, members submit requests, which other members can discuss, upvote, and prioritize.

Upon tapping a request, a detailed view opens, where members can further deliberate and optionally suggest modifications.

The most supported and feasible requests are then opened up for project proposals to be deliberated on.

## Description

Community Mate: Empower Your Voice in Budgeting

Unlock the power of community decision-making with the Community Mate app, inspired by the democratic ideals of Participatory Budgeting.

Dive into a platform where every voice matters and every idea is valued.

Key Features:

- Submit and Showcase Ideas: Propose how to allocate public funds effectively. Present your vision, and let the community resonate with it.
- Engage in Lively Discussions: View all community requests, discuss the merits, and promote the ideas you believe in with upvotes.
- Detailed Deliberations: Understand the nuances of each request, read community feedback, and suggest improvements.
- Prioritize the Best: Watch as the community steers towards the most feasible and supported requests, laying the groundwork for actionable project proposals.

Become an active participant in the destiny of your community's finances.

With Community Mate, you're not just a member; you're a decision-maker.

## Architecture

![Architecture](./system-architecture.png)

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then run the development server:

```bash
npm run dev
```

You're also going to need to have the API keys which you can find in the .env file. You can get the API keys from Supabase and OpenAI.

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Features

- View request list
- Make a new request
- Automatically generate an AI generated expert comment when a new request is made
- Store and retrieve requests and users

## Tech Stack

- React (web library)
- Next.js (web framework)
- Tailwind CSS (styling)
- Anima (plugin for Figma to convert mockup to React code)
- Figma (design mockups)
- Supabase (database)
- OpenAI GPT-3 (LLM)

## Figma Link

https://www.figma.com/file/lawVa6r7SchHoo6wjrqTDt/Prototyping-Engineer---Technical-Exercise?node-id=0%3A1&mode=dev

## Tasks

- [x] transform Figma mockup to React code
- [x] setup database + user auth using Supabase
- [x] create components to support request list page, new request modal and request detail page
- [x] add ability to create new request
- [ ] add ability for expert bot to automatically generate comment when new request is made
- [ ] rewrite styling for components using Tailwind
- [ ] clean up code so its more readable, DRY and modular

## Assumptions

- user defines the priority of the request
  - inkling that priority is based on number of upvotes
- when user makes new request, then an expert bot called CommunityBot will automatically submit feedback as a comment

## Caveats

- no automated testing - it would have been great to test using Axe and Lighthouse at minimum
- no unit testing or end to end testing - Cypress or Jest tests would have been recommended but definitely out of scope
- no documentation of components - usually I'd love to use Storybook to document components, but I didn't have time to do so

## Test Users

- fvcproductions+user1@gmail.com
- fvcproductions+user2@gmail.com
- fvcproductions+user3@gmail.com

password for all 3 are FH8Y63QRhUeMYXgC9XAN
