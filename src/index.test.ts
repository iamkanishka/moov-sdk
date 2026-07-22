import { describe, expect, it, vi } from "vitest";
import { Moov } from "./index.js";

function jsonResponse(status: number, body: unknown): Response {
  return new Response(status === 204 ? null : JSON.stringify(body), { status });
}

describe("Moov facade", () => {
  it("wires up every resource property with basic auth", () => {
    const moov = new Moov({ publicKey: "pub", privateKey: "priv" });
    expect(moov.accounts).toBeDefined();
    expect(moov.transfers).toBeDefined();
    expect(moov.bankAccounts).toBeDefined();
    expect(moov.applePay).toBeDefined();
    expect(moov.googlePay).toBeDefined();
    expect(moov.paymentMethods).toBeDefined();
    expect(moov.wallets).toBeDefined();
    expect(moov.issuing).toBeDefined();
    expect(moov.disputes).toBeDefined();
    expect(moov.auth).toBeDefined();
  });

  it("supports token-based (bearer) construction", () => {
    const moov = new Moov({ token: "tok_abc" });
    expect(moov.client).toBeDefined();
  });

  it("accounts.create() sends the request body and returns the decoded account", async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      jsonResponse(200, {
        accountID: "acc_1",
        accountType: "business",
        profile: { business: { legalBusinessName: "Acme" } },
        verification: { status: "verified" },
        createdOn: "2026-01-01T00:00:00Z",
        updatedOn: "2026-01-01T00:00:00Z",
      }),
    );
    const moov = new Moov({
      publicKey: "pub",
      privateKey: "priv",
      fetch: fetchMock,
      maxRetries: 0,
    });

    const account = await moov.accounts.create({
      accountType: "business",
      profile: { business: { legalBusinessName: "Acme" } },
    });

    expect(account.accountID).toBe("acc_1");
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("https://api.moov.io/accounts");
    expect(init.method).toBe("POST");
    expect(JSON.parse(init.body as string)).toMatchObject({ accountType: "business" });
  });

  it("accounts.list() appends query params from ListParams", async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse(200, []));
    const moov = new Moov({
      publicKey: "pub",
      privateKey: "priv",
      fetch: fetchMock,
      maxRetries: 0,
    });

    await moov.accounts.list({ name: "Jane", includeDisabled: false, count: 10 });

    const [url] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("https://api.moov.io/accounts?name=Jane&count=10");
  });

  it("transfers.create() is idempotent by default", async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse(200, { transferID: "tr_1" }));
    const moov = new Moov({
      publicKey: "pub",
      privateKey: "priv",
      fetch: fetchMock,
      maxRetries: 0,
    });

    await moov.transfers.create("acc_1", {
      source: { paymentMethodID: "pm_1" },
      destination: { paymentMethodID: "pm_2" },
      amount: { currency: "USD", value: 1000 },
    });

    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("https://api.moov.io/accounts/acc_1/transfers");
    expect((init.headers as Headers).get("X-Idempotency-Key")).not.toBeNull();
  });

  it("accounts.delete() sends DELETE and resolves to undefined", async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse(204, undefined));
    const moov = new Moov({
      publicKey: "pub",
      privateKey: "priv",
      fetch: fetchMock,
      maxRetries: 0,
    });
    const result = await moov.accounts.delete("acc_1");
    expect(result).toBeUndefined();
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("https://api.moov.io/accounts/acc_1");
    expect(init.method).toBe("DELETE");
  });

  it("images.getImage() (DoRaw-style) returns raw bytes", async () => {
    const bytes = new Uint8Array([0x89, 0x50, 0x4e, 0x47]);
    const fetchMock = vi.fn().mockResolvedValue(new Response(bytes, { status: 200 }));
    const moov = new Moov({
      publicKey: "pub",
      privateKey: "priv",
      fetch: fetchMock,
      maxRetries: 0,
    });
    const result = await moov.enrichment.avatar("uid_1");
    expect(Array.from(result)).toEqual([0x89, 0x50, 0x4e, 0x47]);
  });
});
