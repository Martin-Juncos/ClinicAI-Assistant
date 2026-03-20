import { getDocuments, ingestDocument } from "../services/documentIngestionService.js";

export async function uploadDocument(request, response) {
  const document = await ingestDocument({
    file: request.file,
    title: request.body.title,
  });

  response.status(201).json({
    document,
  });
}

export async function listDocumentsController(_request, response) {
  const documents = await getDocuments();

  response.json({
    documents,
  });
}
