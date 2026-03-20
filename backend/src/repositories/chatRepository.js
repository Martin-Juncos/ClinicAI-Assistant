import crypto from "node:crypto";

import { getPool } from "../db/pool.js";
import { mapChatMessageRow } from "../models/chatMessageModel.js";

export async function upsertSession(sessionId, metadata = {}, db = getPool()) {
  await db.query(
    `
      INSERT INTO chat_sessions (id, metadata)
      VALUES ($1, $2::jsonb)
      ON CONFLICT (id)
      DO UPDATE SET
        metadata = chat_sessions.metadata || EXCLUDED.metadata,
        updated_at = NOW()
    `,
    [sessionId, JSON.stringify(metadata)],
  );
}

export async function createMessage(messageInput, db = getPool()) {
  const result = await db.query(
    `
      INSERT INTO chat_messages (
        id,
        session_id,
        role,
        content,
        fallback_used,
        sources
      )
      VALUES ($1, $2, $3, $4, $5, $6::jsonb)
      RETURNING *
    `,
    [
      crypto.randomUUID(),
      messageInput.sessionId,
      messageInput.role,
      messageInput.content,
      messageInput.fallbackUsed ?? false,
      JSON.stringify(messageInput.sources ?? []),
    ],
  );

  return mapChatMessageRow(result.rows[0]);
}

export async function listMessagesBySession(sessionId, db = getPool()) {
  const result = await db.query(
    `
      SELECT *
      FROM chat_messages
      WHERE session_id = $1
      ORDER BY created_at ASC
    `,
    [sessionId],
  );

  return result.rows.map(mapChatMessageRow);
}
