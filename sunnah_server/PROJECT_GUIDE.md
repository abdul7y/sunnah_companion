# Project Directory Guide

Complete guide to all files and directories in the Sunnah Companion GraphQL backend.

## 📁 Root Level Files

### Package & Configuration Files

```
package.json
├─ Project metadata & npm scripts
├─ Dependencies: apollo-server, express, graphql
└─ Scripts: start (production), dev (development)

.env.example
├─ Environment variable template
├─ Configuration examples
└─ Future settings (MongoDB, Redis, etc.)

.gitignore
├─ Git ignore patterns
└─ Excludes: node_modules, .env, logs, etc.

quick-start.sh
├─ Automated setup script
├─ Checks prerequisites
├─ Installs dependencies
└─ Displays next steps
```

### Documentation Files

```
README.md ⭐ START HERE
├─ Quick start guide (5 minutes)
├─ System features
├─ Installation instructions
├─ Sample queries
├─ Troubleshooting
└─ 500+ lines

ARCHITECTURE.md 📐 UNDERSTAND DESIGN
├─ System architecture diagram
├─ Layered architecture explanation
├─ Data flow diagrams
├─ Design patterns used
├─ Scalability considerations
├─ Performance characteristics
└─ 600+ lines

API_REFERENCE.md 🔗 API DETAILS
├─ Complete API documentation
├─ Endpoint details
├─ Type definitions
├─ Request/response examples
├─ Error codes & handling
├─ Integration patterns
└─ 400+ lines

TESTING_GUIDE.md 🧪 HOW TO TEST
├─ Testing with Apollo Studio
├─ cURL examples
├─ JavaScript/Node.js examples
├─ Python examples
├─ Postman setup
├─ Test scenarios
├─ Performance testing
└─ 500+ lines

SAMPLE_QUERIES.graphql 📝 EXAMPLES
├─ 35+ ready-to-use queries
├─ Basic to advanced examples
├─ Error test cases
├─ Performance tests
├─ Integration patterns
└─ cURL & code examples

COMPLETION_SUMMARY.md ✅ PROJECT STATUS
├─ Sprint 1 completion summary
├─ All deliverables checklist
├─ Architecture highlights
├─ Future roadmap
└─ Acceptance criteria
```

---

## 📂 Source Code Directory: `src/`

### `src/index.js` - Main Server

**Purpose:** Entry point for the application

**Key Features:**
- Initializes Apollo Server
- Imports schema and resolvers
- Configures error formatting
- Starts server on port 4000
- Displays startup messages

**When to Edit:**
- Change server port
- Add new middleware
- Modify error formatting
- Add health check endpoints

---

### `src/schema/typeDefs.js` - GraphQL Schema

**Purpose:** Defines GraphQL types and queries

**Contains:**
- Query type definition
- SunnahGuidance type
- Action type
- Dua type
- Field descriptions (auto-documentation)

**Types:**
```
Query
├─ getSunnahGuidance(context: String!): SunnahGuidance!

SunnahGuidance
├─ id: ID!
├─ contextName: String!
├─ actions: [Action!]!
└─ dua: Dua!

Action
├─ id: ID!
├─ title: String!
└─ description: String!

Dua
├─ arabicText: String!
└─ translation: String!
```

**When to Edit:**
- Add new types
- Add new query fields
- Add mutations
- Change type descriptions

**When NOT to Edit:**
- Field logic (edit resolvers)
- Business logic (edit services)
- Data storage (edit datasources)

---

### `src/resolvers/index.js` - Query Resolvers

**Purpose:** Implements GraphQL query logic

**Contains:**
- Query resolver for getSunnahGuidance
- Error handling wrapper
- Service delegation

**Pattern:**
```javascript
Query: {
  getSunnahGuidance: async (parent, args) => {
    return sunnahService.getSunnahGuidance(args.context);
  }
}
```

**Guidelines:**
- Keep resolvers thin
- Delegate to services
- Let services handle validation
- Let services handle errors

**When to Edit:**
- Add new query fields
- Change query signatures
- Add field resolvers
- Modify root level logic

**When NOT to Edit:**
- Business logic (goes in services)
- Validation logic (goes in services)
- Data access (goes in datasources)

---

### `src/services/SunnahService.js` - Business Logic Layer

**Purpose:** Contains all business logic

**Methods:**

```javascript
getSunnahGuidance(context)
├─ Validates context
├─ Fetches from datasource
├─ Formats response
└─ Handles errors

getAvailableContexts()
└─ Returns list of valid contexts

_formatGuidance(guidance)
└─ Transforms data to schema format
```

**Key Responsibilities:**
- Input validation
- Business logic orchestration
- Data transformation
- Error handling

**When to Edit:**
- Add business logic
- Modify validation rules
- Add data formatting
- Add service methods

**When NOT to Edit:**
- Type definitions (edit schema)
- Query handling (edit resolvers)
- Data storage (edit datasources)

---

### `src/datasources/sunnahDataSource.js` - Data Storage

**Purpose:** Stores and provides access to Sunnah data

**Contains:**
- sunnahDataSource object (all Sunnah data)
- getSunnahByContext() function
- getAvailableContexts() function

**Data Structure:**
```javascript
{
  eating: { id, contextName, actions, dua },
  sleeping: { id, contextName, actions, dua },
  traveling: { id, contextName, actions, dua },
  gym: { id, contextName, actions, dua },
  leaving_home: { id, contextName, actions, dua }
}
```

**Each Context Has:**
- 5 actions (id, title, description)
- 1 dua (arabicText, translation)

**When to Edit:**
- Add new context
- Modify existing context data
- Add/remove actions
- Update duas

**For Future Sprints:**
This file will be replaced with MongoDB queries. The interface remains the same for easy migration.

---

### `src/utils/errors.js` - Error Handling

**Purpose:** Centralized error management

**Contains:**
- Custom error classes
- Validation functions
- Error handling wrappers

**Error Classes:**
```javascript
ValidationError - Invalid input
NotFoundError - Resource not found
InternalServerError - Unexpected error
```

**Utilities:**
```javascript
validateContext() - Validate context parameter
withErrorHandling() - Wrapper for resolvers
```

**When to Edit:**
- Add new error types
- Modify validation logic
- Change error messages
- Add utility functions

**When NOT to Edit:**
- Error responses (handled by Apollo)
- GraphQL errors (use these classes)

---

## 📊 Data Files Reference

### Sunnah Data Content

Each context contains:

**Example: Eating**
- 5 Actions:
  1. Bismillah (Begin with Allah's name)
  2. Use right hand
  3. Eat from nearest portion
  4. Don't overeat (1/3 rule)
  5. Say Alhamdulillah after eating

- 1 Dua:
  - Arabic: الحمد لله الذي أطعمنا وسقانا...
  - Translation: All praise is due to Allah...

Similar structure for all 5 contexts.

---

## 🔄 Data Flow Reference

### How a Query is Processed

```
1. Client → GraphQL Query
   ↓
2. Apollo Server validates query
   ↓
3. Resolver executes: getSunnahGuidance
   ↓
4. Error handler wrapper catches exceptions
   ↓
5. Service validates context
   ↓
6. Service fetches from datasource
   ↓
7. Service formats response
   ↓
8. Resolver returns data
   ↓
9. Apollo formats response
   ↓
10. Client ← JSON Response
```

---

## 🛠️ Common Tasks & File Locations

### Task: Add New Context

**Files to Edit:**
1. `src/datasources/sunnahDataSource.js` - Add new context object
2. (No other changes needed! Schema/Resolvers/Services handle it)

**Steps:**
```
1. Open sunnahDataSource.js
2. Add new context object with:
   - id, contextName, actions, dua
3. Test with GraphQL query
```

### Task: Add New Query

**Files to Edit:**
1. `src/schema/typeDefs.js` - Add new query type
2. `src/resolvers/index.js` - Add resolver implementation
3. `src/services/SunnahService.js` - Add service method

**Steps:**
```
1. Define type in schema
2. Implement resolver
3. Add service method
4. Test with Apollo Studio
```

### Task: Modify Error Handling

**Files to Edit:**
1. `src/utils/errors.js` - Error classes
2. `src/services/SunnahService.js` - Error throwing

**Steps:**
```
1. Add/modify error class in errors.js
2. Update service to throw new error
3. Test error in Apollo Studio
```

### Task: Update Sunnah Data

**Files to Edit:**
1. `src/datasources/sunnahDataSource.js` - Update content

**Steps:**
```
1. Find context in sunnahDataSource.js
2. Update action title/description or dua
3. Restart server
4. Test with query
```

### Task: Change Server Port

**Files to Edit:**
1. `src/index.js` - Or use environment variable

**Steps:**
```
# Option 1: Edit src/index.js
const PORT = process.env.PORT || 5000;

# Option 2: Use environment variable
export PORT=5000
npm start
```

### Task: Add Server Endpoint

**Files to Edit:**
1. `src/index.js` - Or future middleware file

**Note:** Apollo Server v3 doesn't include Express by default. For REST endpoints, need to use apollo-server-express in future.

---

## 📚 Documentation Quick Reference

| Need | Go To | Purpose |
|------|-------|---------|
| Get started | README.md | Setup & quick start |
| Understand design | ARCHITECTURE.md | System architecture |
| API details | API_REFERENCE.md | Complete API docs |
| Test API | TESTING_GUIDE.md | How to test |
| Try queries | SAMPLE_QUERIES.graphql | Ready-to-use examples |
| Project status | COMPLETION_SUMMARY.md | What's done & roadmap |
| File locations | This file | File guide |

---

## 🔍 Search Guide

### By Problem

**Query not working?**
- See: SAMPLE_QUERIES.graphql
- See: TESTING_GUIDE.md

**Don't understand architecture?**
- See: ARCHITECTURE.md
- See: README.md

**Need API documentation?**
- See: API_REFERENCE.md

**Server won't start?**
- See: README.md "Troubleshooting"
- Check: src/index.js logs

**Want to add features?**
- See: ARCHITECTURE.md
- See: Code comments in files

---

## 🚀 Development Workflow

### Starting New Feature

```
1. Read relevant documentation
   ↓
2. Locate relevant files
   ↓
3. Review similar code
   ↓
4. Make changes
   ↓
5. Test with Apollo Studio
   ↓
6. Check error handling
   ↓
7. Done!
```

### Common Files Opened Together

- **For New Query:** schema/typeDefs.js + resolvers/index.js + services/SunnahService.js
- **For Data Update:** datasources/sunnahDataSource.js
- **For Error Fix:** utils/errors.js + services/SunnahService.js
- **For Understanding:** ARCHITECTURE.md + API_REFERENCE.md

---

## 📊 File Statistics

| Category | File | Lines | Purpose |
|----------|------|-------|---------|
| **Main** | src/index.js | 50 | Server setup |
| **Schema** | src/schema/typeDefs.js | 60 | Type definitions |
| **Resolvers** | src/resolvers/index.js | 40 | Query handlers |
| **Services** | src/services/SunnahService.js | 80 | Business logic |
| **Data** | src/datasources/sunnahDataSource.js | 250 | Sunnah data |
| **Utils** | src/utils/errors.js | 90 | Error handling |
| **Config** | package.json | 25 | Dependencies |
| **Docs** | README.md | 500 | Quick start |
| | ARCHITECTURE.md | 600 | Design |
| | API_REFERENCE.md | 400 | API docs |
| | TESTING_GUIDE.md | 500 | Testing |
| | SAMPLE_QUERIES.graphql | 300 | Examples |

---

## 🎓 Learning Path

### For Frontend Developers
1. Start: README.md
2. See: SAMPLE_QUERIES.graphql
3. Read: API_REFERENCE.md
4. Reference: TESTING_GUIDE.md (JavaScript section)

### For Backend Developers
1. Read: ARCHITECTURE.md
2. Review: src/ code
3. Check: API_REFERENCE.md
4. Plan: COMPLETION_SUMMARY.md (roadmap)

### For DevOps
1. Check: package.json (dependencies)
2. Read: README.md (running)
3. Note: Environment variables (.env.example)
4. Plan: Deployment strategy

### For QA/Testers
1. Follow: TESTING_GUIDE.md
2. Use: SAMPLE_QUERIES.graphql
3. Reference: API_REFERENCE.md
4. Report: Issues with code location

---

## 🔗 File Relationships

```
package.json
    ↓
src/index.js (imports)
    ├─ src/schema/typeDefs.js
    ├─ src/resolvers/index.js (imports)
    │   └─ src/services/SunnahService.js (imports)
    │       ├─ src/datasources/sunnahDataSource.js
    │       └─ src/utils/errors.js
    └─ [Apollo Server configuration]
```

---

**Guide Version:** 1.0  
**Last Updated:** April 28, 2026  
**Status:** Complete ✅
