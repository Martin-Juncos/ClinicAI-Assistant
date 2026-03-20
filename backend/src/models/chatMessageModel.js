export function mapChatMessageRow(row) {
  return {
    id: row.id,
    sessionId: row.session_id,
    role: row.role,
    content: row.content,
    fallbackUsed: row.fallback_used,
    sources: row.sources ?? [],
    createdAt: row.created_at,
  };
}
