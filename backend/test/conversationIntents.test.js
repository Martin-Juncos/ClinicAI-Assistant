import assert from "node:assert/strict";
import test from "node:test";

import { getSmallTalkReply } from "../src/utils/conversationIntents.js";

test("returns a greeting reply for hola", () => {
  const reply = getSmallTalkReply("Hola");

  assert.match(reply, /ClinicAI Assistant/i);
});

test("returns a thanks reply for gracias", () => {
  const reply = getSmallTalkReply("gracias!");

  assert.match(reply, /Con gusto/i);
});

test("returns a goodbye reply for chau", () => {
  const reply = getSmallTalkReply("chau");

  assert.match(reply, /Hasta luego/i);
});

test("returns null for non-small-talk input", () => {
  const reply = getSmallTalkReply("¿Cuál es el horario de atención?");

  assert.equal(reply, null);
});
