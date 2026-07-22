/**
 * moov-client — a production-grade, zero-dependency TypeScript SDK for the
 * Moov payments API: accounts, transfers, cards, ACH, issuing, wallets,
 * and more.
 *
 *   import { Moov } from "moov-client";
 *
 *   const moov = new Moov({ publicKey, privateKey, apiVersion: "v2026.04.00" });
 *   const account = await moov.accounts.create({ ... });
 *   const transfer = await moov.transfers.create(account.accountID, { ... });
 *
 * # Error handling
 *
 * Every method returns a Promise that rejects with a {@link MoovAPIError},
 * {@link MoovNetworkError}, or {@link MoovDecodeError} on failure:
 *
 *   import { isNotFound, MoovAPIError } from "moov-client";
 *
 *   try {
 *     await moov.accounts.get(accountID);
 *   } catch (err) {
 *     if (isNotFound(err)) return null;
 *     if (err instanceof MoovAPIError) console.error(err.statusCode, err.requestID);
 *     throw err;
 *   }
 *
 * # Idempotency
 *
 * transfers.create() automatically generates a UUID v4 idempotency key and
 * reuses it across every retry attempt. Pin your own key to stay deduplicated
 * across process restarts:
 *
 *   moov.transfers.create(accountID, req, { idempotencyKey: "order-" + orderID });
 *
 * # Webhook verification
 *
 * Import from the "moov-client/webhooks" sub-path:
 *
 *   import { parseEvent } from "moov-client/webhooks";
 *   const event = await parseEvent(request.headers, rawBody, secret);
 */

import { MoovClient, type ClientOptions } from "./core/client.js";

import { PingService } from "./resources/ping/service.js";
import { AccountsService } from "./resources/accounts/service.js";
import { CapabilitiesService } from "./resources/capabilities/service.js";
import { RepresentativesService } from "./resources/representatives/service.js";
import { UnderwritingService } from "./resources/underwriting/service.js";
import { BillingService } from "./resources/billing/service.js";
import { FilesService } from "./resources/files/service.js";
import { OnboardingService } from "./resources/onboarding/service.js";
import { ResolutionService } from "./resources/resolution/service.js";
import { PartnerService } from "./resources/partner/service.js";
import { BankAccountsService } from "./resources/bankaccounts/service.js";
import { CardsService } from "./resources/cards/service.js";
import { ApplePayService } from "./resources/applepay/service.js";
import { GooglePayService } from "./resources/googlepay/service.js";
import { PaymentMethodsService } from "./resources/paymentmethods/service.js";
import { TerminalService } from "./resources/terminal/service.js";
import { WalletsService } from "./resources/wallets/service.js";
import { TransfersService } from "./resources/transfers/service.js";
import { SweepsService } from "./resources/sweeps/service.js";
import { RefundsService } from "./resources/refunds/service.js";
import { DisputesService } from "./resources/disputes/service.js";
import { IssuingService } from "./resources/issuing/service.js";
import { InvoicesService } from "./resources/invoices/service.js";
import { PaymentLinksService } from "./resources/paymentlinks/service.js";
import { ReceiptsService } from "./resources/receipts/service.js";
import { SchedulesService } from "./resources/schedules/service.js";
import { ImagesService } from "./resources/images/service.js";
import { ProductsService } from "./resources/products/service.js";
import { SupportService } from "./resources/support/service.js";
import { BrandingService } from "./resources/branding/service.js";
import { EnrichmentService } from "./resources/enrichment/service.js";
import { InstitutionsService } from "./resources/institutions/service.js";
import { AuthService } from "./resources/auth/service.js";
import { E2eeService } from "./resources/e2ee/service.js";

export { MoovClient } from "./core/client.js";
export type { ClientOptions, RequestOptions, Logger } from "./core/client.js";
export * from "./errors.js";
export * from "./types.js";

export { PingService } from "./resources/ping/service.js";
export { AccountsService } from "./resources/accounts/service.js";
export { CapabilitiesService } from "./resources/capabilities/service.js";
export { RepresentativesService } from "./resources/representatives/service.js";
export { UnderwritingService } from "./resources/underwriting/service.js";
export { BillingService } from "./resources/billing/service.js";
export { FilesService } from "./resources/files/service.js";
export { OnboardingService } from "./resources/onboarding/service.js";
export { ResolutionService } from "./resources/resolution/service.js";
export { PartnerService } from "./resources/partner/service.js";
export { BankAccountsService } from "./resources/bankaccounts/service.js";
export { CardsService } from "./resources/cards/service.js";
export { ApplePayService } from "./resources/applepay/service.js";
export { GooglePayService } from "./resources/googlepay/service.js";
export { PaymentMethodsService } from "./resources/paymentmethods/service.js";
export { TerminalService } from "./resources/terminal/service.js";
export { WalletsService } from "./resources/wallets/service.js";
export { TransfersService } from "./resources/transfers/service.js";
export { SweepsService } from "./resources/sweeps/service.js";
export { RefundsService } from "./resources/refunds/service.js";
export { DisputesService } from "./resources/disputes/service.js";
export { IssuingService } from "./resources/issuing/service.js";
export { InvoicesService } from "./resources/invoices/service.js";
export { PaymentLinksService } from "./resources/paymentlinks/service.js";
export { ReceiptsService } from "./resources/receipts/service.js";
export { SchedulesService } from "./resources/schedules/service.js";
export { ImagesService } from "./resources/images/service.js";
export { ProductsService } from "./resources/products/service.js";
export { SupportService } from "./resources/support/service.js";
export { BrandingService } from "./resources/branding/service.js";
export { EnrichmentService } from "./resources/enrichment/service.js";
export { InstitutionsService } from "./resources/institutions/service.js";
export { AuthService } from "./resources/auth/service.js";
export { E2eeService } from "./resources/e2ee/service.js";

/** Constructor options for {@link Moov}. Provide exactly one auth method. */
export type MoovOptions = ClientOptions &
  (
    | { publicKey: string; privateKey: string; token?: never }
    | { token: string; publicKey?: never; privateKey?: never }
  );

/**
 * Moov is the top-level SDK facade — construct one and access every
 * resource as a property.
 */
export class Moov {
  /** The underlying HTTP client, if you need to construct a resource service directly. */
  readonly client: MoovClient;

  // Core
  readonly ping: PingService;

  // Moov accounts
  readonly accounts: AccountsService;
  readonly capabilities: CapabilitiesService;
  readonly representatives: RepresentativesService;
  readonly underwriting: UnderwritingService;
  readonly billing: BillingService;
  readonly files: FilesService;
  readonly onboarding: OnboardingService;
  readonly resolution: ResolutionService;
  readonly partner: PartnerService;

  // Sources
  readonly bankAccounts: BankAccountsService;
  readonly cards: CardsService;
  readonly applePay: ApplePayService;
  readonly googlePay: GooglePayService;
  readonly paymentMethods: PaymentMethodsService;
  readonly terminal: TerminalService;
  readonly wallets: WalletsService;

  // Money movement
  readonly transfers: TransfersService;
  readonly sweeps: SweepsService;
  readonly refunds: RefundsService;
  readonly disputes: DisputesService;
  readonly issuing: IssuingService;
  readonly invoices: InvoicesService;
  readonly paymentLinks: PaymentLinksService;
  readonly receipts: ReceiptsService;
  readonly schedules: SchedulesService;

  // Account tools
  readonly images: ImagesService;
  readonly products: ProductsService;
  readonly support: SupportService;

  // Enrichment
  readonly branding: BrandingService;
  readonly enrichment: EnrichmentService;
  readonly institutions: InstitutionsService;

  // Authentication
  readonly auth: AuthService;
  readonly e2ee: E2eeService;

  constructor(options: MoovOptions) {
    const { publicKey, privateKey, token, ...clientOptions } = options;
    this.client =
      token !== undefined
        ? MoovClient.withToken(token, clientOptions)
        : MoovClient.withBasicAuth(publicKey as string, privateKey as string, clientOptions);

    this.ping = new PingService(this.client);
    this.accounts = new AccountsService(this.client);
    this.capabilities = new CapabilitiesService(this.client);
    this.representatives = new RepresentativesService(this.client);
    this.underwriting = new UnderwritingService(this.client);
    this.billing = new BillingService(this.client);
    this.files = new FilesService(this.client);
    this.onboarding = new OnboardingService(this.client);
    this.resolution = new ResolutionService(this.client);
    this.partner = new PartnerService(this.client);
    this.bankAccounts = new BankAccountsService(this.client);
    this.cards = new CardsService(this.client);
    this.applePay = new ApplePayService(this.client);
    this.googlePay = new GooglePayService(this.client);
    this.paymentMethods = new PaymentMethodsService(this.client);
    this.terminal = new TerminalService(this.client);
    this.wallets = new WalletsService(this.client);
    this.transfers = new TransfersService(this.client);
    this.sweeps = new SweepsService(this.client);
    this.refunds = new RefundsService(this.client);
    this.disputes = new DisputesService(this.client);
    this.issuing = new IssuingService(this.client);
    this.invoices = new InvoicesService(this.client);
    this.paymentLinks = new PaymentLinksService(this.client);
    this.receipts = new ReceiptsService(this.client);
    this.schedules = new SchedulesService(this.client);
    this.images = new ImagesService(this.client);
    this.products = new ProductsService(this.client);
    this.support = new SupportService(this.client);
    this.branding = new BrandingService(this.client);
    this.enrichment = new EnrichmentService(this.client);
    this.institutions = new InstitutionsService(this.client);
    this.auth = new AuthService(this.client);
    this.e2ee = new E2eeService(this.client);
  }
}

export default Moov;
