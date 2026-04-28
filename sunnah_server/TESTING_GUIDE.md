# Testing Guide - Sunnah Companion GraphQL API

Complete guide for testing the Sunnah Companion backend API using various tools and methods.

## 📋 Table of Contents

1. [Quick Start Testing](#quick-start-testing)
2. [Apollo Studio (GUI Testing)](#apollo-studio-gui-testing)
3. [cURL (Command Line)](#curl-command-line)
4. [JavaScript/Node.js](#javascriptnodejs)
5. [Python](#python)
6. [PostMan](#postman)
7. [Test Scenarios](#test-scenarios)
8. [Performance Testing](#performance-testing)

## 🚀 Quick Start Testing

### Prerequisites
- Server running on `http://localhost:4000`
- Port 4000 is accessible

### Verify Server is Running
```bash
# Check health endpoint
curl http://localhost:4000/health

# Expected response:
# {
#   "status": "healthy",
#   "timestamp": "2026-04-28T10:30:00.000Z",
#   "environment": "development"
# }
```

## 🎨 Apollo Studio (GUI Testing)

**Best for:** Visual testing, schema exploration, interactive development

### Step 1: Open Apollo Studio
Open your browser and navigate to:
```
http://localhost:4000/graphql
```

### Step 2: Explore Schema
In the left sidebar, click "Docs" to see:
- Query documentation
- Type definitions
- Available fields

### Step 3: Write a Query
Click the "Query" button and copy-paste:
```graphql
query {
  getSunnahGuidance(context: "eating") {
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

### Step 4: Execute Query
- Click the play button (▶)
- Or press `Ctrl+Enter` (Windows/Linux) or `Cmd+Enter` (Mac)

### Step 5: View Results
Results appear on the right side of the screen

### Step 6: Inspect Variables
Click the "Variables" tab below the query to add variables:
```json
{
  "context": "sleeping"
}
```

Then use them in your query:
```graphql
query GetGuidance($context: String!) {
  getSunnahGuidance(context: $context) {
    contextName
  }
}
```

## 💻 cURL (Command Line)

**Best for:** Automation, scripting, CI/CD pipelines

### Basic Query
```bash
curl -X POST http://localhost:4000/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "query { getSunnahGuidance(context: \"eating\") { contextName } }"
  }'
```

### Query with Variables
```bash
curl -X POST http://localhost:4000/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "query GetGuidance($ctx: String!) { getSunnahGuidance(context: $ctx) { contextName actions { title } } }",
    "variables": {"ctx": "sleeping"}
  }'
```

### Save Query to File
```bash
# Create query file
cat > query.graphql << 'EOF'
query {
  getSunnahGuidance(context: "traveling") {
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
EOF

# Execute from file
curl -X POST http://localhost:4000/graphql \
  -H "Content-Type: application/json" \
  -d @query.json
```

### Pretty Print Response
```bash
curl -X POST http://localhost:4000/graphql \
  -H "Content-Type: application/json" \
  -d '{"query": "query { getSunnahGuidance(context: \"gym\") { contextName } }"}' \
  | jq
```

### Error Response Example
```bash
curl -X POST http://localhost:4000/graphql \
  -H "Content-Type: application/json" \
  -d '{"query": "query { getSunnahGuidance(context: \"invalid\") { contextName } }"}' \
  | jq
```

## 🌐 JavaScript/Node.js

**Best for:** Integration testing, automation

### Using Fetch API
```javascript
const query = `
  query GetGuidance($context: String!) {
    getSunnahGuidance(context: $context) {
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
`;

const variables = { context: "eating" };

fetch('http://localhost:4000/graphql', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ query, variables })
})
  .then(res => res.json())
  .then(data => console.log(JSON.stringify(data, null, 2)))
  .catch(err => console.error('Error:', err));
```

### Using Apollo Client
```javascript
import { ApolloClient, InMemoryCache, gql, useQuery } from "@apollo/client";

const client = new ApolloClient({
  uri: 'http://localhost:4000/graphql',
  cache: new InMemoryCache()
});

const GET_GUIDANCE = gql`
  query GetGuidance($context: String!) {
    getSunnahGuidance(context: $context) {
      contextName
      actions {
        title
      }
      dua {
        translation
      }
    }
  }
`;

client.query({
  query: GET_GUIDANCE,
  variables: { context: 'sleeping' }
})
  .then(result => console.log(result.data))
  .catch(error => console.error('Error:', error));
```

### Testing Multiple Contexts
```javascript
const contexts = ['eating', 'sleeping', 'traveling', 'gym', 'leaving_home'];

async function testAllContexts() {
  for (const ctx of contexts) {
    try {
      const response = await fetch('http://localhost:4000/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: `query { getSunnahGuidance(context: "${ctx}") { contextName } }`
        })
      });
      const data = await response.json();
      console.log(`✓ ${ctx}:`, data.data.getSunnahGuidance.contextName);
    } catch (error) {
      console.error(`✗ ${ctx}:`, error.message);
    }
  }
}

testAllContexts();
```

## 🐍 Python

**Best for:** Data science, backend integration

### Using requests Library
```python
import requests
import json

url = 'http://localhost:4000/graphql'

query = """
  query GetGuidance($context: String!) {
    getSunnahGuidance(context: $context) {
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
"""

variables = {"context": "traveling"}

payload = {
    "query": query,
    "variables": variables
}

headers = {
    "Content-Type": "application/json"
}

response = requests.post(url, json=payload, headers=headers)
data = response.json()

print(json.dumps(data, indent=2))
```

### Test All Contexts
```python
import requests

contexts = ['eating', 'sleeping', 'traveling', 'gym', 'leaving_home']
url = 'http://localhost:4000/graphql'

def get_guidance(context):
    query = f"""
      query {{
        getSunnahGuidance(context: "{context}") {{
          contextName
          dua {{
            translation
          }}
        }}
      }}
    """
    response = requests.post(url, json={"query": query})
    return response.json()

for ctx in contexts:
    result = get_guidance(ctx)
    if 'errors' in result:
        print(f"✗ {ctx}: {result['errors'][0]['message']}")
    else:
        data = result['data']['getSunnahGuidance']
        print(f"✓ {ctx}: {data['contextName']}")
```

### Error Handling
```python
import requests

def test_invalid_context():
    url = 'http://localhost:4000/graphql'
    query = 'query { getSunnahGuidance(context: "invalid") { contextName } }'
    
    response = requests.post(url, json={"query": query})
    data = response.json()
    
    if 'errors' in data:
        error = data['errors'][0]
        print(f"Error Code: {error.get('code')}")
        print(f"Message: {error.get('message')}")
        print(f"Context: {error.get('context')}")
    else:
        print("Unexpected: No error returned!")

test_invalid_context()
```

## 📮 Postman

**Best for:** API documentation, team collaboration

### Import GraphQL Collection

1. **Download Postman** from https://www.postman.com/
2. **Create New Collection** → "Sunnah Companion API"
3. **Add Requests:**

#### Request 1: Get Eating Guidance
- **Name:** Get Eating Guidance
- **Method:** POST
- **URL:** `http://localhost:4000/graphql`
- **Headers:**
  ```
  Content-Type: application/json
  ```
- **Body (GraphQL):**
  ```graphql
  query {
    getSunnahGuidance(context: "eating") {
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

#### Request 2: Test Invalid Context
- **Name:** Invalid Context Test
- **Method:** POST
- **URL:** `http://localhost:4000/graphql`
- **Body:**
  ```graphql
  query {
    getSunnahGuidance(context: "invalid_context") {
      contextName
    }
  }
  ```

#### Request 3: With Variables
- **Name:** Query with Variables
- **Method:** POST
- **URL:** `http://localhost:4000/graphql`
- **Body:**
  ```json
  {
    "query": "query GetGuidance($ctx: String!) { getSunnahGuidance(context: $ctx) { contextName } }",
    "variables": { "ctx": "sleeping" }
  }
  ```

4. **Test Requests** by clicking Send
5. **View Responses** in the response panel

## 🧪 Test Scenarios

### Scenario 1: Happy Path - Valid Context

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

**Expected:**
- HTTP 200
- Valid response with all fields
- No errors

### Scenario 2: Case Insensitivity

```graphql
query {
  eating: getSunnahGuidance(context: "EATING") {
    contextName
  }
  eating_lower: getSunnahGuidance(context: "eating") {
    contextName
  }
  eating_mixed: getSunnahGuidance(context: "EaTiNg") {
    contextName
  }
}
```

**Expected:**
- All three queries return the same result
- No validation error

### Scenario 3: Whitespace Handling

```graphql
query {
  getSunnahGuidance(context: "  eating  ") {
    contextName
  }
}
```

**Expected:**
- Whitespace is trimmed
- Returns valid response

### Scenario 4: Invalid Context

```graphql
query {
  getSunnahGuidance(context: "invalid_context") {
    contextName
  }
}
```

**Expected:**
- Error code: `VALIDATION_ERROR`
- Message mentions supported contexts
- Context array in error details

### Scenario 5: Empty String

```graphql
query {
  getSunnahGuidance(context: "") {
    contextName
  }
}
```

**Expected:**
- Error code: `VALIDATION_ERROR`
- Message about empty context

### Scenario 6: Multiple Contexts (Aliases)

```graphql
query {
  eating: getSunnahGuidance(context: "eating") {
    contextName
    dua { translation }
  }
  sleeping: getSunnahGuidance(context: "sleeping") {
    contextName
    dua { translation }
  }
  traveling: getSunnahGuidance(context: "traveling") {
    contextName
    dua { translation }
  }
}
```

**Expected:**
- All three queries execute
- Each returns correct data

### Scenario 7: Minimal Query (Performance)

```graphql
query {
  getSunnahGuidance(context: "eating") {
    contextName
  }
}
```

**Expected:**
- Small response size
- Low latency (<50ms)

### Scenario 8: Full Query (Comprehensive)

```graphql
query {
  getSunnahGuidance(context: "sleeping") {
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

**Expected:**
- Complete response with all fields
- All actions included

## 📊 Performance Testing

### Load Testing with Apache Bench

```bash
# Install Apache Bench (if not installed)
# Ubuntu: sudo apt-get install apache2-utils
# macOS: brew install httpd

# Create test script
cat > test_query.txt << 'EOF'
{"query": "query { getSunnahGuidance(context: \"eating\") { contextName } }"}
EOF

# Run load test: 1000 requests, 10 concurrent
ab -p test_query.txt \
   -T "application/json" \
   -n 1000 \
   -c 10 \
   http://localhost:4000/graphql
```

### Load Testing with wrk (Lua)

```bash
# Install wrk
# macOS: brew install wrk
# Ubuntu: build from source or use snap

# Create Lua script for GraphQL
cat > graphql.lua << 'EOF'
request = function()
  wrk.method = "POST"
  wrk.headers["Content-Type"] = "application/json"
  wrk.body = '{"query": "query { getSunnahGuidance(context: \"eating\") { contextName } }"}'
  return wrk.format(nil)
end
EOF

# Run load test: 10 seconds, 4 threads, 10 connections
wrk -t4 -c10 -d10s -s graphql.lua http://localhost:4000/graphql
```

### Expected Performance Metrics

| Metric | Expected |
|--------|----------|
| Response Time (p50) | <10ms |
| Response Time (p95) | <50ms |
| Response Time (p99) | <100ms |
| Throughput | >1000 req/s |
| Error Rate | <1% |

## 🔍 Debugging Tips

### Enable Verbose Output
```bash
# cURL with verbose
curl -v -X POST http://localhost:4000/graphql \
  -H "Content-Type: application/json" \
  -d '{"query": "query { getSunnahGuidance(context: \"eating\") { contextName } }"}'
```

### Check Server Logs
```bash
# If running with npm run dev
# Logs appear in terminal automatically

# Look for errors and timing information
```

### Network Tab in Browser
1. Open DevTools (F12)
2. Go to Network tab
3. Execute query in Apollo Studio
4. Click request to see details:
   - Request headers
   - Request body
   - Response status
   - Response body
   - Timing

### GraphQL Error Codes

| Code | Meaning |
|------|---------|
| `VALIDATION_ERROR` | Input validation failed |
| `NOT_FOUND` | Resource not found |
| `INTERNAL_SERVER_ERROR` | Unexpected server error |

---

**Testing Guide Version:** 1.0  
**Last Updated:** April 28, 2026
