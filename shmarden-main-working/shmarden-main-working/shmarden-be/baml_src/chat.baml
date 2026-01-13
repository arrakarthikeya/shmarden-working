// BAML chat function for parcel questions
// Note: For the tech screen, the backend uses a mock implementation
// that doesn't require real API keys. To use real LLM, set OPENAI_API_KEY.

client<llm> MockClient {
  provider openai
  options {
    model "gpt-4o-mini"
    api_key env.OPENAI_API_KEY
  }
}

function AnswerParcelQuestion(question: string, parcelContext: string) -> string {
  client MockClient
  prompt #"
    You are a helpful assistant answering questions about real estate parcels.

    Context about the parcel:
    {{ parcelContext }}

    User question: {{ question }}

    Provide a helpful, concise answer.
  "#
}
