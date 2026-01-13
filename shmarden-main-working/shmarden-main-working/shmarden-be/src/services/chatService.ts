import { getParcelById } from './parcelService';

export async function generateChatResponse(
  message: string,
  parcelId?: string
): Promise<string> {
  // Simulate some latency
  await new Promise((resolve) => setTimeout(resolve, 500));

  let context = '';
  if (parcelId) {
    const parcel = getParcelById(parcelId);
    if (parcel) {
      context = `The parcel at ${parcel.address} is owned by ${parcel.ownerName}, zoned ${parcel.zoning}, with ${parcel.acreage} acres and assessed at $${parcel.assessedValue}.`;
    }
  }

  // Simple mock responses
  const lowerMessage = message.toLowerCase();

  if (lowerMessage.includes('owner')) {
    return context
      ? `Based on the parcel data: ${context}`
      : 'Please select a parcel to get owner information.';
  }

  if (lowerMessage.includes('zoning')) {
    return context
      ? `The zoning information: ${context}`
      : 'Select a parcel to see its zoning designation.';
  }

  if (lowerMessage.includes('value') || lowerMessage.includes('price')) {
    return context
      ? `Regarding the assessed value: ${context}`
      : 'Select a parcel to see its assessed value.';
  }

  return context
    ? `Here's what I know about this parcel: ${context} Is there something specific you'd like to know?`
    : 'Hello! I can help you with information about parcels. Select a parcel on the map and ask me about its owner, zoning, or value.';
}

export async function* generateChatResponseStream(
  message: string,
  parcelId?: string
): AsyncGenerator<string, void, unknown> {
  const fullResponse = await generateChatResponse(message, parcelId);

  // Stream word by word
  const words = fullResponse.split(' ');
  for (const word of words) {
    yield word + ' ';
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
}
