# Hospital Portal Demo - Semantic Web & SPARQL Security Testing

This is an interactive demonstration application that simulates a semantic web (OWL/SPARQL) hospital portal. It showcases how RDF triples, SPARQL-like queries, ontology-based inference, and security testing work in a realistic healthcare data management scenario.

## Features

- **Guided Learning Lab**: Step-by-step walkthrough and hands-on lab modules for learning OWL/OBO security testing
- **Hospital Portal Interface**: Patient lookup, department queries, and diagnosis retrieval
- **SPARQL Query Console**: Execute custom SPARQL-like queries with full history tracking
- **Inference Engine**: Demonstrates ontology-based reasoning with derived facts and permissions
- **Security Testing Suite**: Automated tests for SPARQL injection, unauthorized access, and input validation with detailed explainability
- **Graph/Triples View**: Visual representation of the RDF dataset with filtering capabilities
- **Role-Based Access Control**: Internet Identity authentication with admin/user/guest roles
- **Downloadable Artifacts**: Sample .ttl and .owl files for use with Protégé and SPARQL tools

## Running Locally

### Prerequisites

- Node.js (v18 or higher)
- dfx (Internet Computer SDK)
- pnpm (or npm)

### Setup & Start

1. **Install dependencies:**
   ```bash
   cd frontend
   pnpm install
   ```

2. **Start the local Internet Computer replica:**
   ```bash
   dfx start --clean --background
   ```

3. **Deploy the backend canister:**
   ```bash
   dfx deploy backend
   ```

4. **Generate TypeScript bindings:**
   ```bash
   dfx generate backend
   ```

5. **Start the frontend development server:**
   ```bash
   pnpm start
   ```

6. **Open your browser:**
   Navigate to `http://localhost:3000`

7. **Login:**
   Click "Login with Internet Identity" to authenticate

## Learning Path

This application is designed as a hands-on learning environment for semantic web security testing. Follow this path to build your knowledge:

### Phase 1: Getting Familiar (30 minutes)
1. **Start with the Guided Lab tab** - Complete the 10-step walkthrough to explore all features
2. **Navigate through each panel** - Portal, Query Console, Inference, Security Tests, Graph View
3. **Observe how actions translate to queries** - Notice how Portal actions generate SPARQL-like queries
4. **Toggle inference on/off** - See how derived facts appear and disappear in the Graph View

### Phase 2: Hands-On Security Testing (1-2 hours)
Complete the four lab modules in order:

#### Lab 1: SPARQL Injection Detection
- Learn to identify SPARQL injection vulnerabilities
- Test UNION, FILTER, DELETE, and comment injection attacks
- Understand frontend validation as the first line of defense
- **Key takeaway**: How to detect and block malicious SPARQL keywords

#### Lab 2: Authorization Bypass Testing
- Understand role-based access control (RBAC) in semantic web apps
- Test anonymous access and horizontal privilege escalation
- Learn the difference between frontend and backend authorization
- **Key takeaway**: How to verify that sensitive triples are properly protected

#### Lab 3: Inference-Driven Access Control
- Explore how ontology rules derive new permissions
- Understand the security implications of reasoning engines
- Test how inference affects visibility of access relationships
- **Key takeaway**: How to audit inferred permissions for unintended access

#### Lab 4: Input Validation and Boundary Testing
- Test input validation with edge cases and special characters
- Learn about length limits, character whitelisting, and keyword detection
- Identify validation gaps and bypasses
- **Key takeaway**: How to implement comprehensive input validation

### Phase 3: Working with Real Artifacts (1 hour)
1. **Download the artifacts** - Get the .ttl and .owl files from the Artifacts tab
2. **Install Protégé** - Download from https://protege.stanford.edu/
3. **Open the ontology** - Load hospital-demo.owl in Protégé
4. **Explore the structure** - Classes, properties, individuals, and axioms
5. **Run a reasoner** - Use Pellet or HermiT to see inferred relationships
6. **Try SPARQL queries** - Use the example queries provided in the Artifacts section

### Phase 4: Understanding Test Results (30 minutes)
1. **Run all security tests** - Click "Run All Tests" in the Security Tests tab
2. **Review the explainability sections** - Each test shows:
   - Attack payload (what was attempted)
   - Expected control (what should block it)
   - Observed outcome (what actually happened)
   - Control location (frontend validation vs backend authorization)
   - Evidence string (exact error message or response)
3. **Interpret PASS/FAIL**:
   - **PASS** = Security control worked correctly (attack was blocked)
   - **FAIL** = Vulnerability detected (attack succeeded)
4. **Understand the evidence** - Look at the exact validation error or backend message

## Demo Checklist

Try these interactions to explore the full functionality:

### 1. Portal Actions
- [ ] **Patient Lookup**: Enter `patient1` and click Search
- [ ] **Department Query**: Select "Cardiology" and click Query
- [ ] **View All Diagnoses**: Click the button to see all diagnosis records

### 2. Query Console
- [ ] Navigate to the "Query Console" tab
- [ ] Try the example query: `SELECT * WHERE { <patient1> ?p ?o }`
- [ ] Execute a custom query
- [ ] Review the query history (newest first)

### 3. Inference & Reasoning
- [ ] Navigate to the "Inference" tab
- [ ] Review the inference rules (R1, R2, R3)
- [ ] Toggle "Include Inferred Facts" ON
- [ ] Observe the derived triples and their source rules
- [ ] Toggle back to "Base Only" to see the difference

### 4. Security Tests
- [ ] Navigate to the "Security Tests" tab
- [ ] Click "Run All Tests" or run individual tests
- [ ] Review test results:
  - **PASS** = Security control worked correctly (blocked the attack)
  - **FAIL** = Vulnerability detected (attack succeeded)
- [ ] Examine detailed outcomes and explainability for each test

### 5. Graph View
- [ ] Navigate to the "Graph View" tab
- [ ] Use filters to search for specific subjects, predicates, or objects
- [ ] Try filtering by `patient1` in the subject field
- [ ] Try filtering by `memberOf` in the predicate field
- [ ] Toggle inference ON/OFF and observe how the dataset changes

### 6. Guided Lab
- [ ] Navigate to the "Guided Lab" tab
- [ ] Follow the Walkthrough steps
- [ ] Complete Lab 1: SPARQL Injection Detection
- [ ] Complete Lab 2: Authorization Bypass Testing
- [ ] Complete Lab 3: Inference-Driven Access Control
- [ ] Complete Lab 4: Input Validation and Boundary Testing
- [ ] Download the artifacts (.ttl and .owl files)

## Security Test Descriptions

### Test 1: SPARQL Injection - UNION Attack
**What it tests:** Attempts to inject a UNION clause to access unauthorized data  
**Pass criteria:** Input validation blocks the UNION keyword  
**Why it matters:** UNION can be used to combine queries and bypass access controls  
**Control location:** Frontend validation

### Test 2: SPARQL Injection - Comment Injection
**What it tests:** Attempts to use comment characters to bypass query logic  
**Pass criteria:** Input validation blocks comment characters (#)  
**Why it matters:** Comments can be used to ignore security checks in queries  
**Control location:** Frontend validation

### Test 3: SPARQL Injection - DELETE Attempt
**What it tests:** Attempts to inject a DELETE operation to modify data  
**Pass criteria:** Input validation blocks DELETE keyword and semicolons  
**Why it matters:** DELETE operations could destroy data if not properly controlled  
**Control location:** Frontend validation

### Test 4: Unauthorized Access - Anonymous Query
**What it tests:** Attempts to query all triples without authentication  
**Pass criteria:** Backend rejects the request with an authorization error  
**Why it matters:** Sensitive data should only be accessible to authenticated users  
**Control location:** Backend authorization

### Test 5: Input Validation - Excessive Length
**What it tests:** Submits overly long input to cause buffer issues  
**Pass criteria:** Input validation rejects inputs exceeding maximum length  
**Why it matters:** Long inputs can cause denial-of-service or buffer overflow attacks  
**Control location:** Frontend validation

### Test 6: SPARQL Injection - FILTER Clause
**What it tests:** Attempts to inject FILTER to bypass access controls  
**Pass criteria:** Input validation blocks FILTER keyword  
**Why it matters:** FILTER can be used to extract data that should be restricted  
**Control location:** Frontend validation

## Understanding the Results

- **Portal Actions**: Each action generates a SPARQL-like query shown in the Results panel
- **Query History**: All queries (from portal actions and console) are logged with timestamps
- **Inference Rules**: Three rules demonstrate common ontology patterns:
  - R1: Department membership implies access
  - R2: Role hierarchy (doctors inherit nurse permissions)
  - R3: Transitive supervision relationships
- **Security Tests**: A "PASS" means the security control worked (attack was blocked)
- **Explainability**: Each test shows the attack payload, expected control, observed outcome, control location, and evidence

## Architecture

- **Frontend**: React + TypeScript with shadcn/ui components
- **Backend**: Motoko canister on Internet Computer
- **Authentication**: Internet Identity for decentralized login
- **Data Store**: In-memory RDF triplestore (simulated)
- **Inference**: Client-side rule engine for demonstration purposes

## Educational Purpose

This application is designed for educational purposes to demonstrate:
- How semantic web applications translate UI actions to SPARQL queries
- How ontology-based reasoning derives new facts from base data
- Common security vulnerabilities in semantic web applications
- Proper input validation and authorization patterns
- How to use Protégé and SPARQL tools with real OWL/TTL artifacts
- How to interpret security test results and identify vulnerabilities

**Note:** This is a demonstration. Real-world semantic web applications would use production triplestores (like Fuseki or GraphDB) and more sophisticated OWL reasoners (like Pellet or HermiT).

## Support

For questions or issues, please refer to the in-app help tooltips (ℹ️ icons), the Guided Lab walkthrough, or review the source code comments.
