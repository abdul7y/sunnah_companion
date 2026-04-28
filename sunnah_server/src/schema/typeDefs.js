export const typeDefs = `
  """
  Represents a Dua (supplication) with Arabic text and its translation
  """
  type Dua {
    """The Arabic text of the dua"""
    arabicText: String!
    """The English translation of the dua"""
    translation: String!
  }

  """
  Represents an action to perform in a given Sunnah context
  """
  type Action {
    """Unique identifier for the action"""
    id: ID!
    """Title of the action"""
    title: String!
    """Detailed description of the action"""
    description: String!
  }

  """
  Represents a Sunnah guidance context with associated actions and dua
  """
  type SunnahGuidance {
    """The unique identifier for the context"""
    id: ID!
    """Name of the context (e.g., eating, sleeping, traveling)"""
    contextName: String!
    """List of recommended actions for this context"""
    actions: [Action!]!
    """Associated dua for this context"""
    dua: Dua!
  }

  """
  Root query type for the API
  """
  type Query {
    """
    Get Sunnah guidance based on a provided context string
    
    Arguments:
      context: The context string identifying the scenario (e.g., 'eating', 'sleeping', 'traveling', 'gym', 'leaving_home')
    
    Returns:
      SunnahGuidance object with relevant actions and dua, or an error if context is invalid
    """
    getSunnahGuidance(context: String!): SunnahGuidance!
  }

  """
  Error response type for validation and client errors
  """
  type ErrorMessage {
    message: String!
    code: String!
  }
`;
