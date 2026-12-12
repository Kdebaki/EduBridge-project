# EduBridge – From Scholarship Discovery to Application Readiness

## 1. Project Overview

EduBridge is a web-based scholarship discovery and application-readiness platform designed to help students identify potentially suitable scholarships and prepare the required documents before applying.

The system collects student profile information, evaluates scholarship eligibility using a rule-based engine, extracts certificate information using Optical Character Recognition (OCR), validates document details and generates an application-readiness report.

EduBridge aims to simplify scholarship discovery and reduce confusion related to eligibility requirements and document preparation.

## 2. Problem Statement

Students often face difficulties when searching and applying for scholarships due to:

- Scholarship information being scattered across multiple websites and portals.
- Difficulty understanding scholarship eligibility conditions.
- Lack of awareness about suitable scholarship opportunities.
- Missing, outdated or inconsistent supporting documents.
- Difficulty preparing the required documents before application submission.

EduBridge addresses these challenges through a centralized and guided scholarship discovery and document-readiness process.

## 3. Objectives

- Provide a centralized scholarship discovery platform.
- Collect student academic, personal and financial information.
- Identify potentially suitable scholarships using predefined eligibility rules.
- Extract information from certificates using OCR technology.
- Validate certificate information against student profile details.
- Identify missing documents and inconsistencies.
- Generate an application-readiness report.
- Improve accessibility through multilingual interface support.

## 4. Key Features

### 4.1 Student Profile Management
Collects student information such as:
- Personal details
- Gender
- State and domicile
- Category
- Family income
- Educational qualification
- Course and academic marks

### 4.2 Scholarship Matching
Uses a JavaScript-based rule engine to compare student profiles against scholarship eligibility conditions.

Matching results are categorized as:
- Likely Match
- Possible Match
- Not a Match

The engine supports hard eligibility rules and indicative rules.

### 4.3 OCR-Based Document Processing
Uses Tesseract.js to extract text from uploaded certificate images.

Currently supported OCR document types:
- Income Certificate
- Caste Certificate

### 4.4 Document Validation
Checks extracted certificate information, including:
- Name consistency
- Income mismatch
- Certificate issue date
- Category mismatch
- Missing required fields
- OCR confidence warnings

### 4.5 Application-Readiness Report
Generates a report containing:
- Potential scholarship matches
- Matching scores
- Document validation results
- Missing document information
- Validation warnings
- Recommended next steps
- Official scholarship portal links

### 4.6 Multilingual Accessibility
Provides a multilingual interface with built-in support for:
- English
- Hindi
- Kannada

### 4.7 Privacy and Consent
- Supports consent-based storage of student profile and report information.
- Processes uploaded certificate images in memory.
- Provides session deletion functionality.

## 5. Technology Stack

| Technology | Purpose |
|---|---|
| React 19 | Frontend development |
| JavaScript | Application logic |
| HTML5 | Webpage structure |
| CSS3 | User interface styling |
| Node.js | Backend runtime |
| Express.js | REST API development |
| SQLite | Session data storage |
| Tesseract.js | Optical Character Recognition |
| Vite | Frontend development and build tool |
| JSON | Scholarship catalogue and structured data |

## 6. System Architecture

EduBridge follows a frontend-backend architecture.

### Frontend
Developed using React and Vite. It provides the student interface for profile entry, scholarship matching, document uploads and readiness reports.

### Backend
Developed using Node.js and Express.js. It handles API requests, scholarship processing, OCR operations and database communication.

### Rules Engine
Implemented in JavaScript. It evaluates student information against predefined scholarship eligibility conditions.

### OCR Module
Uses Tesseract.js to extract text from uploaded certificate images.

### Database
Uses SQLite to store session information and consent-based profile and report data.

## 7. Scholarship Catalogue

The prototype currently includes eight scholarship entries:

1. AICTE Pragati Scholarship
2. Central Sector Scheme of Scholarship
3. Karnataka Post-Matric Scholarship – SC
4. Karnataka Post-Matric Scholarship – ST
5. Karnataka Post-Matric Scholarship – OBC
6. Karnataka Vidyasiri
7. Karnataka Post-Matric Scholarship – Minorities
8. Karnataka Post-Matric Scholarship – Students with Disabilities

Scholarship information and eligibility conditions are maintained in `data/schemes.json`.

**Note:** Scholarship conditions and portal links are indicative and should be verified against current official sources before actual applications.

## 8. Project Workflow

1. Student enters personal, academic and financial details.
2. The rules engine evaluates the profile against scholarship conditions.
3. The system displays potential scholarship matches.
4. Student uploads income and caste certificates.
5. Tesseract.js extracts text from the uploaded documents.
6. The document validation module checks extracted information.
7. The system identifies missing fields and inconsistencies.
8. An application-readiness report is generated.
9. The student can continue through the official scholarship portal link.

## 9. Project Folder Structure

```text
EduBridge/
│
├── web/
│   ├── index.html
│   └── src/
│       ├── App.jsx
│       ├── api.js
│       ├── main.jsx
│       ├── i18n.js
│       ├── styles.css
│       ├── samples.js
│       └── fixtures/
│
├── server/
│   ├── index.js
│   ├── db.js
│   ├── ocr.js
│   └── providers.js
│
├── shared/
│   └── engine.js
│
├── data/
│   └── schemes.json
│
├── db/
│   └── schema.mysql.sql
│
├── test/
│   ├── engine.test.js
│   └── api.test.js
│
├── scripts/
├── package.json
├── package-lock.json
├── vite.config.js
├── Dockerfile
├── .env.example
└── README.md
```

## 10. Installation and Setup

### Prerequisites

Install the following:

- Node.js 22.12 or newer
- npm
- Visual Studio Code
- Web browser

### Step 1: Extract the Project

Extract the downloaded EduBridge ZIP file.

### Step 2: Open the Project

Open the extracted `EduBridge` folder in Visual Studio Code.

Ensure that the terminal is opened in the folder containing `package.json`.

### Step 3: Verify Node.js and npm

```bash
node -v
npm -v
```

### Step 4: Install Dependencies

```bash
npm install
```

### Step 5: Build the Frontend

```bash
npm run build
```

### Step 6: Start the Application

```bash
npm start
```

### Step 7: Open the Application

Open the following URL in your browser:

```text
http://localhost:3000
```

The SQLite database is created automatically at:

```text
data/edubridge.sqlite
```

No separate MySQL configuration is required for the default application.

## 11. Available Commands

| Command | Description |
|---|---|
| `npm install` | Installs project dependencies |
| `npm run build` | Builds the React frontend |
| `npm start` | Starts the integrated application |
| `npm test` | Runs project test cases |
| `npm run dev:web` | Starts the Vite frontend development server |
| `npm run build:static` | Creates a standalone static demo |
| `npm run fixtures` | Generates OCR test fixtures |
| `npm run samples` | Generates sample certificate images |

## 12. API Endpoints

The backend provides REST API endpoints for the application.

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/health` | GET | Checks server health |
| `/api/schemes` | GET | Retrieves scholarship catalogue |
| `/api/session` | POST | Creates a session |
| `/api/match` | POST | Evaluates scholarship eligibility |
| `/api/ocr` | POST | Processes certificate images |
| `/api/report` | POST | Generates readiness report |
| `/api/handoff/:id` | POST | Records official portal handoff |
| `/api/session/:id` | DELETE | Deletes a session |
| `/api/metrics` | GET | Retrieves application metrics |
| `/api/translate` | POST | Optional translation integration |
| `/api/explain` | POST | Optional AI explanation integration |

## 13. Testing

EduBridge includes automated tests for the rules engine and backend APIs.

### Rules Engine Testing

File: `test/engine.test.js`

Tests include:
- Scholarship matching
- Eligibility rule evaluation
- Missing profile information
- OCR text extraction and parsing
- Name similarity
- Income mismatch detection
- Certificate date validation
- Document readiness

### API Testing

File: `test/api.test.js`

Tests include:
- Backend health check
- Scholarship catalogue retrieval
- OCR API processing
- Unsupported file rejection
- Consent-based data storage
- Session deletion
- Metrics calculation

Run all tests using:

```bash
npm test
```

## 14. Limitations

- The scholarship catalogue currently contains eight entries.
- Eligibility conditions are indicative and require verification against official guidelines.
- OCR accuracy depends on certificate image quality.
- Only income and caste certificates are currently processed through OCR.
- Other supporting documents are handled through a checklist.
- The prototype does not authenticate certificates against government databases.
- The system does not directly submit scholarship applications.
- Full production-grade authentication and access control are not implemented.

## 15. Future Enhancements

- Expand the scholarship catalogue with verified government schemes.
- Integrate more regional languages.
- Improve OCR accuracy and document preprocessing.
- Add secure student registration and authentication.
- Introduce a centralized production database.
- Add scholarship deadline notifications.
- Integrate authorized government scholarship APIs.
- Improve accessibility and mobile responsiveness.
- Extend document validation to additional certificate types.

## 16. Expected Outcome

EduBridge provides a guided approach to scholarship discovery and application preparation.

By combining rule-based scholarship matching, OCR-based certificate extraction, document validation and readiness reporting, the platform helps students understand potential opportunities and identify issues before proceeding to official scholarship applications.

## 17. Disclaimer

EduBridge is an academic prototype intended to assist with scholarship discovery and application preparation. It does not guarantee scholarship eligibility, certificate authenticity, application acceptance or scholarship approval. Students should verify all eligibility requirements and submit applications through the respective official scholarship portals.

---

**Project Name:** EduBridge

**Tagline:** From Scholarship Discovery to Application Readiness.

**Project Team:** Dassling Decoders
