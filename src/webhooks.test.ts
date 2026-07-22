import { describe, expect, it } from "vitest";
import {
  computeSignature,
  InvalidSignatureError,
  MissingSignatureHeadersError,
  parseEvent,
  verifySignature,
} from "./webhooks.js";

const SECRET = "whsec_test_secret";

async function signedHeaders(timestamp: string, nonce: string, webhookID: string, secret = SECRET) {
  const signature = await computeSignature(timestamp, nonce, webhookID, secret);
  return new Headers({
    "x-timestamp": timestamp,
    "x-nonce": nonce,
    "x-webhook-id": webhookID,
    "x-signature": signature,
  });
}

describe("verifySignature", () => {
  it("accepts a correctly signed request", async () => {
    const headers = await signedHeaders("1721160000", "nonce-1", "wh_123");
    await expect(verifySignature(headers, SECRET)).resolves.toBeUndefined();
  });

  it("rejects a tampered signature", async () => {
    const headers = await signedHeaders("1721160000", "nonce-1", "wh_123");
    headers.set("x-signature", "0".repeat(128));
    await expect(verifySignature(headers, SECRET)).rejects.toBeInstanceOf(InvalidSignatureError);
  });

  it("rejects the wrong secret", async () => {
    const headers = await signedHeaders("1721160000", "nonce-1", "wh_123");
    await expect(verifySignature(headers, "wrong-secret")).rejects.toBeInstanceOf(
      InvalidSignatureError,
    );
  });

  it("throws MissingSignatureHeadersError when headers are absent", async () => {
    const headers = new Headers();
    await expect(verifySignature(headers, SECRET)).rejects.toBeInstanceOf(
      MissingSignatureHeadersError,
    );
  });

  it("accepts a plain object as the header source", async () => {
    const timestamp = "1721160000";
    const nonce = "nonce-2";
    const webhookID = "wh_456";
    const signature = await computeSignature(timestamp, nonce, webhookID, SECRET);
    await expect(
      verifySignature(
        {
          "x-timestamp": timestamp,
          "x-nonce": nonce,
          "x-webhook-id": webhookID,
          "x-signature": signature,
        },
        SECRET,
      ),
    ).resolves.toBeUndefined();
  });
});

describe("parseEvent", () => {
  it("verifies the signature and parses the JSON body", async () => {
    const body = JSON.stringify({
      eventID: "evt_1",
      type: "transfer.updated",
      data: { transferID: "tr_1" },
      createdOn: "2026-07-17T00:00:00Z",
    });
    const headers = await signedHeaders("1721160000", "nonce-3", "wh_789");
    const event = await parseEvent(headers, body, SECRET);
    expect(event.type).toBe("transfer.updated");
    expect(event.eventID).toBe("evt_1");
  });

  it("rejects when the signature does not match", async () => {
    const body = JSON.stringify({ eventID: "evt_1", type: "x", data: {}, createdOn: "now" });
    const headers = await signedHeaders("1721160000", "nonce-4", "wh_789", "different-secret");
    await expect(parseEvent(headers, body, SECRET)).rejects.toBeInstanceOf(InvalidSignatureError);
  });
});
