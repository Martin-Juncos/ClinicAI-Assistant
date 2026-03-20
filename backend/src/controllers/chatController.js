import { askQuestion, getSessionMessages } from "../services/chatService.js";

export async function askChatQuestion(request, response) {
  const payload = await askQuestion(request.body);

  response.status(200).json(payload);
}

export async function listChatMessages(request, response) {
  const payload = await getSessionMessages(request.params.sessionId);

  response.json(payload);
}
