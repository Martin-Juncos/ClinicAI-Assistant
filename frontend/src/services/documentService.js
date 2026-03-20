import { apiRequest } from "./apiClient";

export function getDocuments() {
  return apiRequest("/documents");
}

export function ingestDocument({ file, title }) {
  const formData = new FormData();
  formData.append("file", file);

  if (title?.trim()) {
    formData.append("title", title.trim());
  }

  return apiRequest("/documents/ingest", {
    method: "POST",
    body: formData,
  });
}
