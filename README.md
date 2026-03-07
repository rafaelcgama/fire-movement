# FIRE Scenario Explorer

> A personalized, AI-enhanced Financial Independence, Retire Early (FIRE) planning tool.

## Background & Purpose

The purpose of this project was to build a financial planning tool that is more custom and personalized than typical calculators. Not all financial planning tools address the same needs, risk tolerances, or assumptions about geographic arbitrage (moving abroad). The goal was to create something genuinely useful and interesting to users, including myself, that visualizes the timeline to financial independence.

### AI-Driven Development: An Orchestration Exercise

At the same time, this project served as a practical exercise in learning how to work with LLM agents and modern AI development tools. Instead of writing all the code manually, the focus was on prompting, orchestrating, and guiding the execution of AI agents to design and implement the system.

Many components of this project involve areas requiring specialized knowledge—such as complex financial projections, Monte Carlo simulations, and modern frontend development frameworks. Rather than spending months mastering those technologies from scratch, I leveraged AI tools to generate, refine, and integrate the necessary pieces.

The objective was to demonstrate the ability to act as the pilot and orchestrator of AI-driven development, coordinating multiple tools, frameworks, and languages (Python, React, TypeScript, Tailwind CSS) to produce a unified, working solution. This project showcases not only familiarity with LLM agents but also an understanding of how to guide them effectively to create, refine, test, and execute a complex web application end-to-end.

---

## Project Architecture

The FIRE Scenario Explorer is a full-stack web application divided into two distinct services that communicate via a REST API. 

1. **[Backend API (`/backend`)](./backend/README.md)**: A high-performance Python application built with FastAPI. It handles the financial mathematics, calculates the "Magic Number" target, projects portfolio growth over time, and integrates with **Google's Gemini 2.5 Flash** model (via PydanticAI) to generate plain-English, personalized financial advice based on the user's specific numbers.
2. **[Frontend Client (`/frontend`)](./frontend/README.md)**: A modern, responsive React Single Page Application (SPA) built with Vite and TypeScript. It uses Tailwind CSS v4 for styling and Recharts to visualize the portfolio's growth curve against the retirement target.

### How it Works (High Level)

1. The user inputs their current age, savings, contribution rate, estimated retirement spending, and risk tolerance in the React UI.
2. The frontend sends this structured data as a JSON payload to the FastAPI backend.
3. The backend calculates the compound interest growth year-by-year until the target retirement age, factoring in inflation-adjusted ("real") returns based on the chosen risk profile.
4. The backend then calculates the "Magic Number" (using the standard 4% Safe Withdrawal Rate rule) and checks if the projected portfolio hits that target.
5. The raw numbers and results are fed into the PydanticAI Agent, which queries the Gemini LLM to write a 2-3 paragraph custom analysis.
6. The combined math results, timeline data points, and AI text are returned to the frontend and rendered in the Results Dashboard.

---

## Developer Quick Start

To run the full stack locally, you need to start both the backend server and the frontend development proxy.

### 1. Start with Docker (Recommended)
The easiest way to run the entire application stack is using Docker Compose. Make sure you have added your Google Gemini API Key to `backend/.env`.

**Step 1: Build the Application**
First, build the Docker images for both the frontend and backend.
```bash
docker-compose build
```

**Step 2: Run the Application**
Once built, start the containers in detached mode (in the background).
```bash
docker-compose up -d
```
The app will automatically spin up the FastAPI backend and a production-ready Nginx container hosting the React frontend. The app will be available at `http://localhost:8080`. (This port is used to avoid conflicts with the local development server).

**Helpful Docker Commands:**
- **View Logs:** If you want to see the live logs for the application, run:
  ```bash
  docker-compose logs -f
  ```
- **Stop the Application:** When you are done testing, you can stop the containers with:
  ```bash
  docker-compose down
  ```

---

### 2. Start Manually (Without Docker)

#### Start the Backend
*You will need a Google Gemini API Key saved in `backend/.env` (e.g., `GEMINI_API_KEY="your-key"`).*

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```
*For more details on backend development and testing, read the [Backend README](./backend/README.md).*

#### Start the Frontend
*Requires Node.js 20+*

Open a new terminal window:
```bash
cd frontend
npm install
npm run dev
```
Navigate to `http://localhost:5173` in your browser.

*For more details on frontend architecture, components, and E2E testing, read the [Frontend README](./frontend/README.md).*
