# Sunnah Companion GraphQL API Reference

Complete technical reference for the Sunnah Companion GraphQL API.

## 📡 Endpoint Details

### GraphQL Endpoint

| Property | Value |
|----------|-------|
| **Protocol** | HTTP/HTTPS |
| **Method** | POST |
| **URL** | `http://localhost:4000/graphql` |
| **Content-Type** | `application/json` |

### Example Request

```http
POST /graphql HTTP/1.1
Host: localhost:4000
Content-Type: application/json
Content-Length: 128

{"query":"query{getSunnahGuidance(context:\"eating\"){contextName}}"}
```

## 🎯 Available Queries

### Query: `getSunnahGuidance`

Retrieve Sunnah guidance for a specific Islamic context.

**Signature:**
```graphql
getSunnahGuidance(context: String!): SunnahGuidance!
```

**Arguments:**
| Argument | Type | Required | Description |
|----------|------|----------|-------------|
| `context` | String | Yes | Context identifier (case-insensitive): `eating`, `sleeping`, `traveling`, `gym`, `leaving_home` |

**Returns:**
- `SunnahGuidance` object or GraphQL error

**Validation:**
- Context must be non-empty string
- Context must be in supported list (case-insensitive)
- Whitespace is automatically trimmed

---

## 📦 Types Reference

### `SunnahGuidance`

Represents complete Sunnah guidance for a context.

**Fields:**
```graphql
type SunnahGuidance {
  id: ID!
  contextName: String!
  actions: [Action!]!
  dua: Dua!
}
```

| Field | Type | Description |
|-------|------|-------------|
| `id` | ID | Unique identifier for this guidance |
| `contextName` | String | Human-readable name of the context |
| `actions` | [Action!] | List of recommended actions (never empty) |
| `dua` | Dua | Associated Islamic supplication |

**Example Response:**
```json
{
  "id": "eating-001",
  "contextName": "Eating",
  "actions": [...],
  "dua": {...}
}
```

### `Action`

Represents a single recommended action in a context.

**Fields:**
```graphql
type Action {
  id: ID!
  title: String!
  description: String!
}
```

| Field | Type | Description |
|-------|------|-------------|
| `id` | ID | Unique action identifier |
| `title` | String | Brief action title |
| `description` | String | Detailed description with Islamic basis |

**Example Response:**
```json
{
  "id": "action-eating-1",
  "title": "Bismillah (Begin with the name of Allah)",
  "description": "Always begin eating by saying 'Bismillah'..."
}
```

### `Dua`

Islamic supplication associated with a context.

**Fields:**
```graphql
type Dua {
  arabicText: String!
  translation: String!
}
```

| Field | Type | Description |
|-------|------|-------------|
| `arabicText` | String | The dua in Arabic script |
| `translation` | String | English translation |

**Example Response:**
```json
{
  "arabicText": "الحمد لله الذي أطعمنا وسقانا",
  "translation": "All praise is due to Allah who has given us food and drink"
}
```

---

## 🔍 Context Reference

### Supported Contexts

| Context | Description | Use Case |
|---------|-------------|----------|
| `eating` | Sunnah for meals | Before/during/after eating |
| `sleeping` | Sunnah for rest | Before bedtime |
| `traveling` | Sunnah for journeys | Starting a trip |
| `gym` | Sunnah for exercise | Before/during gym |
| `leaving_home` | Sunnah for departure | Leaving the house |

### Context Matching Rules

- **Case-Insensitive:** `EATING`, `eating`, `Eating` all match
- **Whitespace Trimmed:** `"  eating  "` matches `"eating"`
- **Exact Match:** `"eat"` does NOT match `"eating"`
- **Special Characters:** `"eating_"` does NOT match `"eating"`

---

## ⚠️ Error Handling

### Error Response Format

All errors follow this structure:

```json
{
  "errors": [
    {
      "message": "Human-readable error message",
      "code": "ERROR_CODE",
      "context": {
        "provided": "value_provided",
        "valid": ["list", "of", "valid", "values"]
      }
    }
  ],
  "data": null
}
```

### Error Codes

#### `VALIDATION_ERROR`

**Causes:**
- Invalid context provided
- Empty context string
- Context not in supported list

**Example:**
```json
{
  "errors": [{
    "message": "Invalid context: 'invalid_context'. Supported contexts are: eating, sleeping, traveling, gym, leaving_home",
    "code": "VALIDATION_ERROR",
    "context": {
      "provided": "invalid_context",
      "valid": ["eating", "sleeping", "traveling", "gym", "leaving_home"]
    }
  }]
}
```

**Handling:**
```javascript
if (error.code === 'VALIDATION_ERROR') {
  // Show list of valid contexts to user
  const validContexts = error.context.valid;
  console.log('Please choose from:', validContexts);
}
```

#### `NOT_FOUND`

**Causes:**
- Guidance not found for context (shouldn't occur in normal operations)

**Example:**
```json
{
  "errors": [{
    "message": "Sunnah guidance for context 'X' not found",
    "code": "NOT_FOUND"
  }]
}
```

#### `INTERNAL_SERVER_ERROR`

**Causes:**
- Unexpected server error
- System failure

**Example:**
```json
{
  "errors": [{
    "message": "An unexpected error occurred",
    "code": "INTERNAL_SERVER_ERROR"
  }]
}
```

---

## 📋 Request Examples

### Basic Query

**Request:**
```graphql
query {
  getSunnahGuidance(context: "eating") {
    contextName
  }
}
```

**Response:**
```json
{
  "data": {
    "getSunnahGuidance": {
      "contextName": "Eating"
    }
  }
}
```

---

### Complete Query

**Request:**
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

**Response:**
```json
{
  "data": {
    "getSunnahGuidance": {
      "id": "sleeping-001",
      "contextName": "Sleeping",
      "actions": [
        {
          "id": "action-sleep-1",
          "title": "Perform Wudhu before bed",
          "description": "It is Sunnah to perform ablution..."
        },
        ...
      ],
      "dua": {
        "arabicText": "اللهم باسمك أموت وأحيا",
        "translation": "O Allah, in Your name I die and I live"
      }
    }
  }
}
```

---

### Query with Variables

**Request:**
```graphql
query GetGuidance($context: String!) {
  getSunnahGuidance(context: $context) {
    contextName
    dua {
      translation
    }
  }
}
```

**Variables:**
```json
{
  "context": "traveling"
}
```

**Response:**
```json
{
  "data": {
    "getSunnahGuidance": {
      "contextName": "Traveling",
      "dua": {
        "translation": "O Allah, I ask You for righteousness..."
      }
    }
  }
}
```

---

### Named Query

**Request:**
```graphql
query GetEatingGuidance {
  getSunnahGuidance(context: "eating") {
    contextName
    actions {
      title
    }
  }
}
```

---

### Aliased Query (Multiple Contexts)

**Request:**
```graphql
query {
  eatingGuidance: getSunnahGuidance(context: "eating") {
    contextName
  }
  sleepingGuidance: getSunnahGuidance(context: "sleeping") {
    contextName
  }
  travelGuidance: getSunnahGuidance(context: "traveling") {
    contextName
  }
}
```

**Response:**
```json
{
  "data": {
    "eatingGuidance": {
      "contextName": "Eating"
    },
    "sleepingGuidance": {
      "contextName": "Sleeping"
    },
    "travelGuidance": {
      "contextName": "Traveling"
    }
  }
}
```

---

### Error Query

**Request:**
```graphql
query {
  getSunnahGuidance(context: "invalid") {
    contextName
  }
}
```

**Response:**
```json
{
  "errors": [
    {
      "message": "Invalid context: 'invalid'. Supported contexts are: eating, sleeping, traveling, gym, leaving_home",
      "code": "VALIDATION_ERROR",
      "context": {
        "provided": "invalid",
        "valid": ["eating", "sleeping", "traveling", "gym", "leaving_home"]
      }
    }
  ]
}
```

---

## 🔌 Integration Patterns

### Mobile App (React Native)

```javascript
import { useQuery, gql } from '@apollo/client';

const GET_SUNNAH = gql`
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
`;

function SunnahScreen({ context }) {
  const { loading, error, data } = useQuery(GET_SUNNAH, {
    variables: { context }
  });

  if (loading) return <Text>Loading...</Text>;
  if (error) return <Text>Error: {error.message}</Text>;

  const guidance = data.getSunnahGuidance;
  return (
    <View>
      <Text>{guidance.contextName}</Text>
      {guidance.actions.map(action => (
        <Text key={action.id}>{action.title}</Text>
      ))}
    </View>
  );
}
```

### Web App (React)

```javascript
import { useQuery, gql } from '@apollo/client';

const GET_SUNNAH = gql`
  query GetGuidance($context: String!) {
    getSunnahGuidance(context: $context) {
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
`;

export function SunnahComponent({ context }) {
  const { loading, error, data } = useQuery(GET_SUNNAH, {
    variables: { context }
  });

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="error">{error.message}</div>;

  const guidance = data.getSunnahGuidance;
  return (
    <div className="sunnah-card">
      <h2>{guidance.contextName}</h2>
      <div className="actions">
        {guidance.actions.map(action => (
          <div key={action.id} className="action">
            <h3>{action.title}</h3>
            <p>{action.description}</p>
          </div>
        ))}
      </div>
      <div className="dua">
        <p className="arabic">{guidance.dua.arabicText}</p>
        <p className="english">{guidance.dua.translation}</p>
      </div>
    </div>
  );
}
```

### Backend Service

```javascript
import fetch from 'node-fetch';

async function getSunnahGuidance(context) {
  const query = `
    query {
      getSunnahGuidance(context: "${context}") {
        contextName
        actions { title }
        dua { translation }
      }
    }
  `;

  const response = await fetch('http://localhost:4000/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query })
  });

  const data = await response.json();
  return data.data.getSunnahGuidance;
}
```

---

## 📊 API Statistics

### Response Time SLA

| Percentile | Target |
|-----------|--------|
| P50 | <10ms |
| P95 | <50ms |
| P99 | <100ms |

### Data Size

| Query Type | Response Size |
|-----------|--------------|
| Minimal (contextName only) | ~100 bytes |
| Standard (with actions titles) | ~2 KB |
| Full (complete response) | ~5 KB |

### Rate Limits (Future Implementation)

- **Development:** Unlimited
- **Production:** To be determined

---

## 🔐 Security Notes

### Current

- Input validation on all parameters
- Type safety via GraphQL
- Error messages don't leak sensitive data

### Future

- JWT authentication
- API key rate limiting
- CORS configuration
- HTTPS enforcement

---

## 🚀 Versioning

**Current Version:** 1.0  
**Released:** April 28, 2026  
**Stability:** Stable

### Backward Compatibility

Current API follows semantic versioning. Breaking changes will increment major version.

---

## 📚 Related Documentation

- [README.md](./README.md) - Quick start guide
- [ARCHITECTURE.md](./ARCHITECTURE.md) - System design
- [TESTING_GUIDE.md](./TESTING_GUIDE.md) - Testing instructions
- [SAMPLE_QUERIES.graphql](./SAMPLE_QUERIES.graphql) - Query examples

---

**Last Updated:** April 28, 2026  
**Status:** Active ✅
