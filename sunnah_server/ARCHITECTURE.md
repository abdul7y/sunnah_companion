# Sunnah Companion - Backend Architecture

## 📐 System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                     Mobile Client Application                    │
│                  (Sunnah Companion Mobile App)                   │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │ HTTP/HTTPS
                             │ GraphQL Request
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                        EXPRESS SERVER                            │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │              APOLLO GRAPHQL SERVER                       │   │
│  │  ┌────────────────────────────────────────────────────┐  │   │
│  │  │          GraphQL Schema (typeDefs)                │  │   │
│  │  │  - Query type                                     │  │   │
│  │  │  - SunnahGuidance type                            │  │   │
│  │  │  - Action type                                    │  │   │
│  │  │  - Dua type                                       │  │   │
│  │  └────────────────────────────────────────────────────┘  │   │
│  │                       │                                   │   │
│  │                       ▼                                   │   │
│  │  ┌────────────────────────────────────────────────────┐  │   │
│  │  │          GraphQL Resolvers                        │  │   │
│  │  │  - Query.getSunnahGuidance                        │  │   │
│  │  │  - Error handling wrapper                         │  │   │
│  │  └────────────────────────────────────────────────────┘  │   │
│  │                       │                                   │   │
│  │                       ▼                                   │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │         SERVICE LAYER (Business Logic)                  │   │
│  │                                                          │   │
│  │  SunnahService                                           │   │
│  │  ├─ getSunnahGuidance(context)                          │   │
│  │  ├─ validateContext()                                   │   │
│  │  ├─ formatGuidance()                                    │   │
│  │  └─ getAvailableContexts()                              │   │
│  │                                                          │   │
│  │  Features:                                               │   │
│  │  • Input validation                                      │   │
│  │  • Business logic orchestration                          │   │
│  │  • Data formatting                                       │   │
│  │  • Error handling                                        │   │
│  └──────────────────────────────────────────────────────────┘   │
│                          │                                      │
│                          ▼                                      │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │      DATA LAYER (Data Access & Storage)                │   │
│  │                                                          │   │
│  │  Datasources:                                            │   │
│  │  ├─ In-Memory Store (Sprint 1)                           │   │
│  │  │  └─ sunnahDataSource object                           │   │
│  │  │                                                       │   │
│  │  └─ MongoDB (Future - Sprint 2)                          │   │
│  │     └─ MongoDB Atlas integration                         │   │
│  │                                                          │   │
│  │  Data:                                                   │   │
│  │  ├─ eating                                               │   │
│  │  ├─ sleeping                                             │   │
│  │  ├─ traveling                                            │   │
│  │  ├─ gym                                                  │   │
│  │  └─ leaving_home                                         │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                  │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │         UTILITY LAYER (Cross-Cutting Concerns)         │   │
│  │                                                          │   │
│  │  Error Handling:                                         │   │
│  │  ├─ ValidationError                                      │   │
│  │  ├─ NotFoundError                                        │   │
│  │  ├─ InternalServerError                                 │   │
│  │  └─ withErrorHandling() wrapper                          │   │
│  │                                                          │   │
│  │  Utilities:                                              │   │
│  │  ├─ validateContext()                                    │   │
│  │  └─ Error formatting                                     │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

## 🏗️ Layered Architecture Details

### Layer 1: GraphQL Schema (schema/typeDefs.js)

**Purpose:** Define the contract between client and server

**Responsibilities:**
- Define GraphQL types (Query, SunnahGuidance, Action, Dua)
- Document all types with descriptions
- Specify input/output types
- Enforce type safety

**Key Types:**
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

### Layer 2: GraphQL Resolvers (resolvers/index.js)

**Purpose:** Connect GraphQL queries to business logic

**Responsibilities:**
- Implement Query type resolvers
- Call appropriate service methods
- Handle resolver-level error wrapping
- Parse and validate resolver arguments

**Pattern:** Thin resolvers that delegate to services

```javascript
Query: {
  getSunnahGuidance: async (parent, args) => {
    // Delegate to service
    return sunnahService.getSunnahGuidance(args.context);
  }
}
```

### Layer 3: Service Layer (services/SunnahService.js)

**Purpose:** Encapsulate all business logic

**Responsibilities:**
- Input validation
- Business logic orchestration
- Data transformation and formatting
- Error handling and propagation
- Service composition

**Methods:**
```
getSunnahGuidance(context)
├─ Validate context
├─ Fetch from data source
├─ Format response
└─ Handle errors

getAvailableContexts()
└─ Return list of valid contexts

_formatGuidance(guidance)
└─ Transform raw data to schema format
```

### Layer 4: Data Source Layer (datasources/sunnahDataSource.js)

**Purpose:** Abstract data storage and retrieval

**Responsibilities:**
- Store Sunnah data
- Provide query functions
- Isolation from business logic
- Easy replacement with databases

**Current Implementation:** In-memory JavaScript object

**Future Implementation:** MongoDB, Firebase, GraphQL Federation, etc.

### Layer 5: Utilities Layer (utils/errors.js)

**Purpose:** Cross-cutting concerns and shared utilities

**Responsibilities:**
- Error class definitions
- Error handling middleware
- Input validation functions
- Error formatting

**Error Classes:**
```
ValidationError      - Invalid input
NotFoundError        - Resource not found
InternalServerError  - Unexpected errors
```

## 🔄 Data Flow

### Successful Query Flow

```
1. Client sends GraphQL Query
   ↓
2. Apollo Server receives query
   ↓
3. Query validation against schema
   ↓
4. Resolver executes: getSunnahGuidance
   ↓
5. Error handler wrapper catches exceptions
   ↓
6. Service validates context
   ↓
7. Data source retrieves data
   ↓
8. Service formats response
   ↓
9. Resolver returns formatted data
   ↓
10. Apollo formats response
    ↓
11. Client receives valid JSON response
```

### Error Query Flow

```
1. Client sends invalid GraphQL query
   ↓
2. Validation error in service
   ↓
3. Custom error thrown (e.g., ValidationError)
   ↓
4. Error handler catches and formats
   ↓
5. GraphQL formatError processes error
   ↓
6. Error response sent to client
   ↓
7. Client displays error message
```

## 🎯 Design Patterns Used

### 1. **Separation of Concerns**
Each layer has a single, well-defined responsibility:
- Schema: Type definitions
- Resolvers: Query handling
- Services: Business logic
- Data sources: Data access
- Utils: Cross-cutting concerns

### 2. **Error Handling**
- Custom error classes for different scenarios
- Error wrapping in resolvers
- Meaningful error messages with context
- Consistent error response format

### 3. **Dependency Injection**
- Services are injected into resolvers
- Services call data sources
- Utilities are imported where needed

### 4. **Single Responsibility**
- Each function does one thing well
- Mixins and helpers are separate
- Clear function documentation

### 5. **Factory Pattern**
- Singleton service instances
- Easy to create multiple instances if needed

## 📊 Data Model

### Sunnah Guidance Structure

```javascript
{
  id: "context-001",
  contextName: "Context Name",
  actions: [
    {
      id: "action-1",
      title: "Action Title",
      description: "Detailed description"
    },
    // ... more actions
  ],
  dua: {
    arabicText: "العربية",
    translation: "English translation"
  }
}
```

## 🚀 Scalability Considerations

### Current Approach (Sprint 1)
- In-memory data store
- Single server instance
- Suitable for MVP and prototyping

### Future Scalability (Sprint 2+)

#### Database Integration
```
+─────────────┐
│ Apollo      │
│ Server      │
└──────┬──────┘
       │
       ├─────────────────────┐
       │                     │
   (Read)              (Write)
       │                     │
   ┌───▼─────────────────┐  │
   │  MongoDB            │  │
   │  - Collections      │  │
   │  - Indexes          │  │
   │  - Replication      │  │
   └───────────────────────┘
```

#### Horizontal Scaling
```
+────────────────┐
│  Load Balancer │
└────────┬───────┘
         │
    ┌────┼────┐
    │    │    │
┌───▼──┐ │ ┌──▼──┐
│ App  │ │ │ App │
│ #1   │ │ │ #2  │
└──────┘ │ └─────┘
    ┌────▼──┐
    │ App   │
    │ #3    │
    └───────┘
         │
    ┌────▼──────────┐
    │ MongoDB Atlas │
    │ (Shared DB)   │
    └───────────────┘
```

#### Caching Strategy
```
┌─────────────────────┐
│ Apollo Server       │
│ with Redis Cache    │
└──────────┬──────────┘
           │
      ┌────▼─────┐
      │  Cache   │
      │ (Redis)  │
      └────┬─────┘
           │
    ┌──────▼───────┐
    │  MongoDB     │
    │ (Database)   │
    └──────────────┘
```

## 🧪 Testing Strategy

### Unit Tests
```
Services/
├─ SunnahService.test.js
└─ Utilities.test.js

Data Sources/
├─ sunnahDataSource.test.js
```

### Integration Tests
```
Resolvers/
├─ resolvers.integration.test.js

Errors/
├─ errorHandling.test.js
```

### E2E Tests
```
API/
├─ graphql-queries.e2e.test.js
├─ error-cases.e2e.test.js
```

## 📈 Performance Characteristics

### Query Performance
- **In-Memory Lookups:** O(1) - Constant time
- **Context Validation:** O(1) - Lookup in object
- **Response Size:** ~2KB per query
- **Average Latency:** <10ms

### Future Optimizations
1. **Caching:** Redis for frequently accessed contexts
2. **Pagination:** For large action lists
3. **Field-Level Caching:** Apollo client-side caching
4. **DataLoader:** Batch loading for nested queries
5. **Subscriptions:** Real-time updates

## 🔐 Security Considerations

### Current Security
- Input validation on context parameter
- Error messages don't leak sensitive data
- No SQL injection (no database)
- Type safety via GraphQL

### Future Security Enhancements
1. **Authentication:** JWT tokens
2. **Authorization:** Role-based access control
3. **Rate Limiting:** Prevent abuse
4. **CORS Configuration:** Allow specific origins
5. **Input Sanitization:** XSS prevention
6. **API Key Rotation:** For admin endpoints

## 🔄 Integration Points

### External Services
- **Analytics:** Track query patterns
- **Logging:** Centralized error logging
- **Notifications:** Push notifications for new Sunnah
- **AI Services:** Context detection (future)

### Mobile Client Integration
```javascript
// React Native / Flutter
client.query({
  query: GET_SUNNAH_GUIDANCE,
  variables: { context: 'eating' }
}).then(response => {
  // Handle Sunnah guidance
}).catch(error => {
  // Handle GraphQL errors
})
```

## 🛠️ Development Workflow

### Adding New Context

1. **Update Data Source**
```javascript
// sunnahDataSource.js
export const sunnahDataSource = {
  new_context: {
    id: "new-001",
    // ... data
  }
}
```

2. **No Schema Changes Needed**
The schema already supports any context

3. **Schema Auto-Validates**
Invalid contexts return validation errors automatically

## 📚 Documentation Structure

```
Sunnah Companion Backend/
├─ README.md              - Quick start & overview
├─ ARCHITECTURE.md        - This document
├─ SAMPLE_QUERIES.graphql - GraphQL query examples
├─ package.json           - Dependencies
├─ src/
│  ├─ schema/
│  │  └─ typeDefs.js      - GraphQL schema
│  ├─ resolvers/
│  │  └─ index.js         - Resolver implementations
│  ├─ services/
│  │  └─ SunnahService.js - Business logic
│  ├─ datasources/
│  │  └─ sunnahDataSource.js - Data storage
│  ├─ utils/
│  │  └─ errors.js        - Error handling
│  └─ index.js            - Server entry point
└─ .gitignore            - Git ignore file
```

## 🎓 Learning Resources

### For New Team Members
1. Start with README.md for setup
2. Review ARCHITECTURE.md (this document)
3. Read SAMPLE_QUERIES.graphql for API examples
4. Explore code with inline comments
5. Try queries in Apollo Studio

### Key Concepts
- **GraphQL:** Query language for APIs
- **Apollo Server:** GraphQL server framework
- **Resolvers:** Functions that return data for fields
- **Schema:** Type definitions and contracts
- **Error Handling:** Custom errors with context

---

**Architecture Version:** 1.0  
**Last Updated:** April 28, 2026  
**Status:** Sprint 1 Complete ✅
