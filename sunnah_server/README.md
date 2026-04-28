# Sunnah Companion - GraphQL Backend (Sprint 1)

A modern GraphQL backend for the Sunnah Companion mobile application, providing Islamic guidance based on user context (eating, sleeping, traveling, gym, leaving home).

## 🎯 Project Overview

Sunnah Companion is a mobile application that provides contextual Islamic guidance (Sunnah) to help users make daily decisions aligned with Islamic teachings. The backend uses GraphQL to provide flexible, efficient data querying with proper error handling and clean architecture.

### Key Features

- ✅ **GraphQL API** - Single endpoint with flexible querying
- ✅ **Clean Architecture** - Separated layers (Schema, Resolvers, Services, Data Sources)
- ✅ **5 Contexts Supported** - Eating, Sleeping, Traveling, Gym, Leaving Home
- ✅ **Structured Responses** - Context name, actions list, and Dua
- ✅ **Error Handling** - Meaningful error messages for invalid contexts
- ✅ **Modular & Scalable** - Ready for MongoDB and AI integration
- ✅ **Production Ready** - Proper logging and environment configuration

## 📋 System Architecture

```
src/
├── schema/
│   └── typeDefs.js           # GraphQL schema definitions
├── resolvers/
│   └── index.js              # GraphQL resolver implementations
├── services/
│   └── SunnahService.js      # Business logic layer
├── datasources/
│   └── sunnahDataSource.js   # In-memory data store
├── utils/
│   └── errors.js             # Error handling and validation
└── index.js                  # Main server file
```

### Architecture Benefits

1. **Schema Layer** - Clean, well-documented GraphQL type definitions
2. **Resolver Layer** - Thin resolvers that delegate to services
3. **Service Layer** - All business logic, validation, and data formatting
4. **Data Source Layer** - Abstracted data access (easily swappable)
5. **Error Handling** - Centralized validation and error management

## 🚀 Installation & Setup

### Prerequisites

- Node.js 16+ installed
- npm or yarn package manager

### Installation Steps

1. **Navigate to project directory**
   ```bash
   cd /home/abdullah/Sunnah_Companion/sunnah_server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   
   This installs:
   - `apollo-server-express` - GraphQL server
   - `express` - Web framework
   - `graphql` - GraphQL implementation

3. **Start the server**
   
   **Development mode (with auto-reload):**
   ```bash
   npm run dev
   ```
   
   **Production mode:**
   ```bash
   npm start
   ```

4. **Verify server is running**
   
   Open your browser and visit:
   ```
   http://localhost:4000/graphql
   ```
   
   You should see Apollo Studio (GraphQL IDE)

## 📡 GraphQL API Documentation

### Supported Contexts

| Context | Description |
|---------|-------------|
| `eating` | Sunnah guidance for meals and eating |
| `sleeping` | Sunnah guidance for rest and sleep |
| `traveling` | Sunnah guidance for journeys and trips |
| `gym` | Sunnah guidance for exercise and physical activity |
| `leaving_home` | Sunnah guidance for departing from home |

### Query: getSunnahGuidance

Retrieve Sunnah guidance for a specific context.

**Parameters:**
- `context` (String, required) - The context identifier (case-insensitive)

**Response:**
- `id` (ID) - Unique identifier
- `contextName` (String) - Display name of the context
- `actions` (Array[Action]) - List of recommended actions
  - `id` (ID) - Action identifier
  - `title` (String) - Action title
  - `description` (String) - Detailed description
- `dua` (Object) - Associated supplication
  - `arabicText` (String) - Arabic dua text
  - `translation` (String) - English translation

## 📝 Sample GraphQL Queries

### 1. Get Guidance for Eating

```graphql
query {
  getSunnahGuidance(context: "eating") {
    id
    contextName
    actions {
      id
      title
      description
    }
    dua {
      arabicText
      translation
    }
  }
}
```

**Response:**
```json
{
  "data": {
    "getSunnahGuidance": {
      "id": "eating-001",
      "contextName": "Eating",
      "actions": [
        {
          "id": "action-eating-1",
          "title": "Bismillah (Begin with the name of Allah)",
          "description": "Always begin eating by saying 'Bismillah'..."
        },
        ...more actions...
      ],
      "dua": {
        "arabicText": "الحمد لله الذي أطعمنا وسقانا...",
        "translation": "All praise is due to Allah who has given us food..."
      }
    }
  }
}
```

### 2. Get Guidance for Sleeping

```graphql
query {
  getSunnahGuidance(context: "sleeping") {
    contextName
    actions {
      title
    }
    dua {
      arabicText
      translation
    }
  }
}
```

### 3. Get Guidance for Traveling

```graphql
query GetTravelingGuidance {
  getSunnahGuidance(context: "traveling") {
    id
    contextName
    actions {
      id
      title
      description
    }
    dua {
      arabicText
      translation
    }
  }
}
```

### 4. Get Guidance for Gym/Exercise

```graphql
query {
  getSunnahGuidance(context: "gym") {
    contextName
    actions {
      title
      description
    }
    dua {
      translation
    }
  }
}
```

### 5. Get Guidance for Leaving Home

```graphql
query {
  getSunnahGuidance(context: "leaving_home") {
    contextName
    actions {
      title
      description
    }
    dua {
      arabicText
      translation
    }
  }
}
```

### 6. Query with Invalid Context (Error Handling)

```graphql
query {
  getSunnahGuidance(context: "invalid_context") {
    contextName
  }
}
```

**Error Response:**
```json
{
  "errors": [
    {
      "message": "Invalid context: 'invalid_context'. Supported contexts are: eating, sleeping, traveling, gym, leaving_home",
      "code": "VALIDATION_ERROR",
      "context": {
        "provided": "invalid_context",
        "valid": ["eating", "sleeping", "traveling", "gym", "leaving_home"]
      }
    }
  ]
}
```

## 🧪 Testing with Apollo Studio

### Step 1: Open Apollo Studio
Navigate to `http://localhost:4000/graphql`

### Step 2: Write a Query
Copy any of the sample queries above into the query editor

### Step 3: Execute Query
Click the play button or press Ctrl+Enter

### Step 4: View Results
See the response in the Results panel on the right

## 🔍 API Endpoints

### REST Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/graphql` | POST | GraphQL queries and mutations |
| `/health` | GET | Health check for server status |

### Health Check Example

```bash
curl http://localhost:4000/health
```

Response:
```json
{
  "status": "healthy",
  "timestamp": "2026-04-28T10:30:00.000Z",
  "environment": "development"
}
```

## 📦 Code Structure Explanation

### typeDefs.js - Schema Definition
Defines the GraphQL schema with clear descriptions for all types and queries. This serves as the contract between client and server.

### SunnahService.js - Business Logic
Contains all business logic:
- Context validation
- Data formatting
- Error handling
- Service orchestration

### resolvers/index.js - Query Handlers
Thin resolver that delegates to the service layer. Wrapped with error handling.

### sunnahDataSource.js - Data Access
In-memory data store with utility functions. Can be replaced with MongoDB in future sprints.

### errors.js - Error Management
Custom error classes and validation functions for consistent error handling.

## 🔄 Future Enhancements (Upcoming Sprints)

### Sprint 2 - Database Integration
- [ ] MongoDB integration
- [ ] Data persistence
- [ ] Scalable schema design

### Sprint 3 - AI Features
- [ ] Context detection from natural language
- [ ] Smart recommendations
- [ ] User preference learning

### Sprint 4 - Advanced Features
- [ ] User authentication
- [ ] Favorite/bookmark functionality
- [ ] User progress tracking
- [ ] Push notifications

### Sprint 5 - Analytics & Optimization
- [ ] Query analytics
- [ ] Performance monitoring
- [ ] Caching strategy
- [ ] Rate limiting

## 🛠️ Environment Variables

Configure these optional environment variables:

```bash
PORT=4000                 # Server port (default: 4000)
NODE_ENV=development      # Environment (development/production)
```

Set environment variables:

```bash
export PORT=4000
export NODE_ENV=development
npm start
```

## 📚 API Usage Examples

### Using cURL

```bash
# Query for eating guidance
curl -X POST http://localhost:4000/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "query { getSunnahGuidance(context: \"eating\") { contextName dua { translation } } }"
  }'
```

### Using JavaScript/Node.js

```javascript
import fetch from 'node-fetch';

const query = `
  query {
    getSunnahGuidance(context: "sleeping") {
      contextName
      actions {
        title
      }
      dua {
        arabicText
      }
    }
  }
`;

const response = await fetch('http://localhost:4000/graphql', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ query })
});

const data = await response.json();
console.log(data);
```

### Using Python

```python
import requests

query = """
  query {
    getSunnahGuidance(context: "traveling") {
      contextName
      actions {
        title
        description
      }
    }
  }
"""

response = requests.post(
  'http://localhost:4000/graphql',
  json={'query': query}
)

print(response.json())
```

## 🐛 Troubleshooting

### Issue: "Cannot find module" error

**Solution:** Install dependencies
```bash
npm install
```

### Issue: Port 4000 already in use

**Solution:** Use a different port
```bash
PORT=5000 npm start
```

### Issue: GraphQL endpoint not accessible

**Solution:** 
1. Verify server is running (check console output)
2. Check firewall settings
3. Verify you're using `http://` not `https://`

### Issue: "Invalid context" error

**Solution:** 
- Check spelling (case-insensitive)
- Verify context is one of: `eating`, `sleeping`, `traveling`, `gym`, `leaving_home`

## 📞 Support & Questions

For issues or questions:
1. Check troubleshooting section above
2. Review error messages in the GraphQL response
3. Check server console output for detailed logs
4. Verify all dependencies are installed correctly

## 📄 License

This project is part of the Sunnah Companion application.

## ✨ Contributors

- Backend Team - Sprint 1 Implementation

---

**Status:** Sprint 1 Complete ✅
**Last Updated:** April 28, 2026
