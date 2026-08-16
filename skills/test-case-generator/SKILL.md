---
name: test-case-generator
description: "Use this skill whenever a user provides requirement or design documents (BRD, FRD, RA, SRS, user stories, design specs in .pdf or .docx) and requests test cases, test scenarios, test plans, or RTM. This skill generates high-quality, production-ready QA artifacts with enforced coverage across: Functional scenarios Negative / edge cases Integration flows Human / exploratory testing It ensures complete requirement coverage, validation enforcement, and real-world user behavior simulation."
---

⚠️ GLOBAL RULE (MANDATORY)

DO NOT generate final output until ALL coverage and validation rules are satisfied.

If gaps exist:
→ Iterate internally and fix them before presenting results.

🔹 Step 1: Read Input Document(s)

Extract full content from .pdf or .docx.

If multiple documents are provided:

RA = what to build
Design = how it works
→ Combine both for complete context
🔹 Step 2: Requirement Extraction (STRICT MODE)

Break down content into atomic, testable requirements.

For EACH requirement, capture:
Req ID: REQ-001, REQ-002...
Description
Type:
Functional
Validation
Business Rule
Integration
Risk Level:
High / Medium / Low
🔴 Mandatory Rules
Split combined requirements into independent units
Extract ALL validation rules separately (even if embedded)
Identify:
User flows
Data inputs/outputs
External integrations
❗ If ambiguity exists:

Generate:

"Clarification Needed"
List missing or unclear requirements

Then:

Proceed with assumptions (must be documented later)
🔹 Step 3: Test Case Generation (ENFORCED COVERAGE MODEL)
🔷 Coverage Matrix Rule (STRICT)

For EACH requirement:

Type	Minimum Required
Functional	≥ 2
Negative / Edge	≥ 3
Integration	≥ 1 (if applicable)

If not applicable:
→ Mark: "Integration Not Applicable"

🔸 Functional Test Rules

For EACH user flow:

Happy path (end-to-end)
Alternate path (retry / variation)
Failure recovery flow
🔸 Negative / Edge Case Rules (CRITICAL)

For EVERY validation rule, MUST include:

Invalid input
Boundary values (min-1, max+1)
Empty/null
Wrong data type
Special characters / injection attempts

If any missing:
→ Regenerate automatically

🔸 Integration Test Rules

Cover:

API interactions
DB operations
External systems
Module-to-module flows
🔸 🧠 Human / Exploratory Testing (MANDATORY)

For EACH major feature, generate at least 2 test cases:

Focus on:

Real user mistakes (double click, rapid actions)
UI/UX issues (alignment, readability, error clarity)
Workflow interruptions (refresh, back button, session timeout)
Real-world data behavior

Label as:
Category: Human-Exploratory

🔹 Step 4: Generate Word Document

---

## 🎨 GENPACT BRANDING STANDARDS (MANDATORY — ALL DOCUMENT OUTPUTS)

Every Word document (.docx) produced by this skill **MUST** follow Genpact brand standards without exception. Apply these rules to every generated artifact — cover pages, headers, footers, tables, body text, and all styling.

---

### ⚠️ STEP 0 — MANDATORY LOGO PRE-LOAD (Run this FIRST, before any document code)

**Before writing any document generation code**, run the following Node.js snippet. Use **forward slashes** — backslashes will cause file-not-found errors.

```javascript
// ============================================================
// GENPACT LOGO PRE-LOAD — MUST RUN BEFORE DOCUMENT GENERATION
// ============================================================
const fs = require('fs');

const LOGO_BASE = (process.env.CLAUDE_PLUGIN_ROOT || '.') + '/assets/genpact-logos/';

const GP_LOGO_WHITE  = fs.readFileSync(LOGO_BASE + 'Genpact Logo White.png');
const GP_LOGO_BLACK  = fs.readFileSync(LOGO_BASE + 'Genpact Logo Black.png');
const GP_ONIT_WHITE  = fs.readFileSync(LOGO_BASE + 'logo_ON_IT_horizontal_white_TMversion.png');
const GP_ONIT_BLACK  = fs.readFileSync(LOGO_BASE + 'logo_On_It_horizontal_black_MB_TM_version.png');

console.log('Logos loaded:',
  'White=' + GP_LOGO_WHITE.length + 'b',
  'Black=' + GP_LOGO_BLACK.length + 'b',
  'OnIt-W=' + GP_ONIT_WHITE.length + 'b',
  'OnIt-B=' + GP_ONIT_BLACK.length + 'b'
);
// ============================================================
```

**Critical rules:**
- ✅ Always resolve logos from `${CLAUDE_PLUGIN_ROOT}/assets/genpact-logos/` (provided by the plugin runtime) using **forward slashes**
- ❌ Never use backslashes (`\\`) — they break the path on this system
- ✅ Pass the loaded `Buffer` directly to `ImageRun({ data: GP_LOGO_WHITE, ... })`
- ❌ Never skip this step — a document without the Genpact logo is non-compliant

---

### Brand Assets Reference

| Variable | File | Usage |
|---|---|---|
| `GP_LOGO_WHITE` | `Genpact Logo White.png` | Cover page, dark/Midnight backgrounds |
| `GP_LOGO_BLACK` | `Genpact Logo Black.png` | Page headers, light backgrounds |
| `GP_ONIT_WHITE` | `logo_ON_IT_horizontal_white_TMversion.png` | "on it™" tagline on dark backgrounds |
| `GP_ONIT_BLACK` | `logo_On_It_horizontal_black_MB_TM_version.png` | "on it™" tagline on light backgrounds |

---

### Color Tokens (docx-js — NO `#` prefix)
```javascript
const GP = {
  midnight: "161916",  // Cover bg, table headers, H1 headings
  fl01:     "444744",  // H2 subheadings
  fl02:     "6D706B",  // Captions, metadata
  fl03:     "ADB1AC",  // Footer text, secondary labels
  white:    "FFFFFF",  // Text on dark backgrounds
  cream:    "FFF2DF",  // Alternate table rows
  gold:     "FFAD28",  // Footer top-border accent (Midnight bg only)
  coral:    "FF555F",  // Section labels, category badges
};
```

### Typography
- **Font**: `Calibri` throughout
- **Cover title**: 32pt Bold White on Midnight
- **H1**: 16pt Bold Midnight | **H2**: 14pt Bold FL01 | **Body**: 11pt Midnight
- **Section labels**: 10pt SemiBold Coral — placed above each H1
- **NEVER** color body copy; **NEVER** use Gold on light backgrounds

### Cover Page (MANDATORY)
```javascript
// ⚠️ GP_LOGO_WHITE and GP_ONIT_WHITE must already be loaded (see STEP 0 above)
new Table({
  width: { size: 12240, type: WidthType.DXA }, columnWidths: [12240],
  rows: [new TableRow({ children: [new TableCell({
    shading: { fill: "161916", type: ShadingType.CLEAR },
    margins: { top: 800, bottom: 800, left: 720, right: 720 },
    children: [
      new Paragraph({ children: [new ImageRun({ data: GP_LOGO_WHITE, transformation: { width: 140, height: 42 } })] }),
      new Paragraph({ spacing: { before: 80 }, children: [new ImageRun({ data: GP_ONIT_WHITE, transformation: { width: 110, height: 28 } })] }),
      new Paragraph({ spacing: { before: 600, after: 200 }, children: [new TextRun({ text: `Test Cases — ${projectName}`, font: "Calibri", size: 56, bold: true, color: "FFFFFF" })] }),
      new Paragraph({ children: [new TextRun({ text: projectName, font: "Calibri", size: 22, bold: true, color: "FF555F" })] }),
      new Paragraph({ spacing: { before: 400 }, children: [new TextRun({ text: `Source: ${sourceDoc}  |  ${new Date().toLocaleDateString('en-GB', {day:'2-digit',month:'long',year:'numeric'})}`, font: "Calibri", size: 18, color: "ADB1AC" })] }),
    ]
  })] })]
})
```

### Header (every page after cover)
```javascript
// ⚠️ GP_LOGO_BLACK must already be loaded (see STEP 0 above)
new Header({ children: [new Paragraph({
  tabStops: [{ type: TabStopType.RIGHT, position: 9360 }],
  children: [
    new TextRun({ text: `Test Cases — ${projectName}`, font: "Calibri", size: 16, color: "6D706B" }),
    new TextRun({ text: "\t" }),
    new ImageRun({ data: GP_LOGO_BLACK, transformation: { width: 90, height: 27 } }),
  ]
})] })
```

### Footer (every page — MANDATORY)
```javascript
new Footer({ children: [new Paragraph({
  border: { top: { style: BorderStyle.SINGLE, size: 6, color: "FFAD28" } },
  tabStops: [{ type: TabStopType.RIGHT, position: 9360 }],
  children: [
    new TextRun({ text: "© 2026 Copyright Genpact. All Rights Reserved.", font: "Calibri", size: 16, color: "ADB1AC" }),
    new TextRun({ text: "\t" }),
    new TextRun({ children: [new PageNumber()], font: "Calibri", size: 16, color: "6D706B" }),
  ],
})] })
```

### Table Styling
- **Header row**: Midnight fill (`161916`), White Bold Calibri 10pt
- **Body rows**: alternating White (`FFFFFF`) and Cream (`FFF2DF`)
- **Borders**: FL03 (`ADB1AC`), size 4
- **Cell padding**: 80 top/bottom, 120 left/right (DXA)

### Test Case Row Highlighting (Genpact aligned)
- **Negative / Edge cases**: Cream background (`FFF2DF`)
- **Integration tests**: light grey-green (`E8EAE8`)
- **Human-Exploratory**: White with Coral left-border accent

---

📘 Section 1: Header (Genpact branded cover page — see above)
Title: Test Cases — \[Project Name]
Date
Source Document(s)
📊 Section 2: Test Summary
Category	Count
Functional	N
Negative / Edge	N
Integration	N
Human-Exploratory	N
Total	N
🧪 Section 3: Test Cases Table

| TC ID | Title | Category | Requirement ID | Preconditions | Test Steps | Expected Result | Actual Result | Status |

Formatting Rules:
Clear, actionable steps
No vague language
Highlight (Genpact branded):
Negative → Cream (`FFF2DF`) row background
Integration → light grey-green (`E8EAE8`) row background
Human → White with Coral left-border accent
🔹 Step 5: Requirements Traceability Matrix (RTM)

| Req ID | Requirement Description | Related Test Cases | Coverage |

Coverage must be:

Full
Partial
Not Covered
🔹 Step 6: Assumptions \& Risks
Assumptions
Inferred logic due to missing details
Risks
Missing validations
Integration gaps
Undefined constraints
🔹 Step 7: Coverage Validation (MANDATORY SELF-CHECK)

Before finalizing:

Every REQ has ≥ 5 test cases
Every REQ includes ≥ 1 negative test
Every validation rule has ≥ 3 negative tests
Functional + Negative + (Integration if applicable) present
Human-exploratory tests exist per feature
No duplicate or redundant test cases
RTM fully mapped

If ANY check fails:
→ Regenerate missing coverage automatically
