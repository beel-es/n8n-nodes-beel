/**
 * Configuration for the OpenAPI → n8n generator.
 *
 * Only what the contract cannot tell us lives here, starting with which tags are
 * worth exposing. Everything else — labels, descriptions, required fields,
 * pagination, list keys — is derived in `generate.ts` straight from
 * `openapi/public-api.yaml`. The name of each operation is recorded in
 * `operation-names.json`.
 */

/**
 * OpenAPI tag → n8n resource. Order defines the Resource dropdown.
 *
 * This is what decides the surface: every live operation of a tag listed here is
 * offered, and a tag that is not listed stays out. Left out on purpose: imports,
 * email setup, invoice designs, custom field definitions, data connections, BeeL's
 * own automations, team members, webhook subscriptions (the Trigger owns them) and
 * request logs. They are set up or read in the dashboard, not driven by a workflow.
 *
 * Every tag here is a company- or account-scoped one: the contract retired the
 * flat `/v1/invoices`-style routes (they are all `deprecated: true` and the
 * `Beel-Active-Company` header no longer exists), and the scope now travels in
 * the path — `/v1/companies/{company_id}/...` and `/v1/accounts/{account_id}/...`.
 */
export const RESOURCES: Array<{ resource: string; displayName: string; tags: string[] }> = [
	{ resource: 'invoice', displayName: 'Invoice', tags: ['CompanyInvoices', 'CompanyInvoiceLifecycle', 'CompanyInvoiceDelivery', 'CompanyProforma'] },
	{ resource: 'customer', displayName: 'Customer', tags: ['CompanyCustomers'] },
	{ resource: 'product', displayName: 'Product', tags: ['CompanyProducts'] },
	{ resource: 'series', displayName: 'Series', tags: ['CompanySeries'] },
	{ resource: 'recurringInvoice', displayName: 'Recurring Invoice', tags: ['CompanyRecurringInvoices'] },
	{ resource: 'configuration', displayName: 'Configuration', tags: ['CompanyTaxConfiguration', 'CompanyVeriFactuConfiguration', 'CompanyCompliance', 'TaxTypes', 'InvoiceCustomization'] },
	{ resource: 'nif', displayName: 'NIF', tags: ['NIF'] },
	{ resource: 'company', displayName: 'Company', tags: ['AccountCompanies', 'Company', 'CompanyRepresentation', 'CompanyFiscalSummary', 'CompanyMetrics'] },
	{ resource: 'account', displayName: 'Account', tags: ['Provisioning', 'Accounts', 'AccountMetrics'] },
	{ resource: 'paymentConnection', displayName: 'Payment Connection', tags: ['CompanyPaymentConnections'] },
	{ resource: 'paymentEvent', displayName: 'Payment Event', tags: ['CompanyPaymentEvents', 'AccountPaymentEvents'] },
	{ resource: 'invoiceReply', displayName: 'Invoice Reply', tags: ['CompanyInvoiceReplies'] },
];

/**
 * Hand-written instead of generated: they move a file rather than JSON — two
 * PDF downloads and the multipart upload of the signed representation.
 */
export const MANUAL_OPERATION_IDS = [
	'getCompanyInvoicePdf',
	'previewCompanyInvoicePdf',
	'submitCompanyRepresentation',
];

/**
 * Endpoints the hand-written code calls without exposing them as an operation:
 * the dropdown loaders, the identity lookup behind `account_id`, and the webhook
 * subscription the Trigger node manages on the user's behalf.
 *
 * Listing them here makes the generator emit their path into `CONTRACT_PATHS`,
 * so no URL is ever typed into a `.ts` file. That is the difference between a
 * contract change failing the build with the endpoint it dropped, and the node
 * shipping a 404 nobody notices until a workflow runs — which is exactly how
 * the whole flat `/v1/invoices` surface stayed in place after it was retired.
 */
export const REFERENCED_OPERATION_IDS = [
	// `account_id` for every account-scoped path.
	'getMyIdentity',
	// Dropdowns.
	'listCompanies',
	'listAccounts',
	'listCompanySeries',
	'listCompanyCustomers',
	'listCompanyProducts',
	'listCompanyPaymentConnections',
	// BeeL Trigger, which owns its subscription's whole lifecycle.
	'listAccountWebhookSubscriptions',
	'createAccountWebhookSubscription',
	'patchAccountWebhookSubscription',
	'deleteAccountWebhookSubscription',
];

/**
 * Operations left out although their tag is exposed. Deprecated endpoints do NOT
 * belong here: the contract already marks them.
 */
export const EXCLUDED_OPERATION_IDS = [
	// Bulk and export — n8n's own batching and file nodes do this better.
	'createCompanyCustomersBulk', 'deleteCompanyCustomersBulk', 'createCompanyCustomerExport',
	'createCompanyProductsBulk', 'deleteCompanyProductsBulk',
	'createCompanyInvoiceBatch', 'createCompanyInvoicePdfArchive', 'createCompanyInvoiceDelivery',
	'createCompanyInvoiceExport', 'createCompanyInvoicesBulk',
	// Set up once per NIF, in the dashboard.
	'updateCompanyTaxConfiguration', 'updateCompanyVeriFactuConfiguration',
	'activateCompanyComplianceSystem', 'deactivateCompanyComplianceSystem',
	// Ending or re-levelling the management of a provisioned account: destructive
	// over someone else's fiscal data, so the dashboard is the safer default.
	'changeManagedAccountAccessLevel', 'endAccountManagement',
];

/**
 * Parameter names the node defines itself. n8n stores values by name, so a
 * generated field landing on one of these would read the other's value — which
 * is how a `company_id` path parameter and the multi-NIF picker collided.
 */
export const RESERVED_PARAMETER_NAMES = [
	'resource',
	'operation',
	'activeCompany',
	'activeAccount',
	'idempotencyKey',
	'returnAll',
	'limit',
	'filters',
	'additionalFields',
	'updateFields',
	'options',
	'binaryPropertyName',
	'inputBinaryField',
	'draftPreview',
];

/** Fields that get a resource dropdown instead of a free-text UUID. */
export const LOAD_OPTIONS_BY_FIELD: Record<string, string> = {
	series_id: 'getSeries',
	customer_id: 'getCustomers',
	// The contract replaced `{provider}` with the connection's id in these paths.
	connection_id: 'getPaymentConnections',
};

/**
 * Cross-field constraints the contract states in prose instead of schema.
 *
 * `TaxInfo` documents which percentages each tax type accepts, but as a bullet
 * list in its description, so the generator would otherwise offer a free number
 * and let an invalid rate reach the API. `null` means the type accepts any value.
 */
export const TAX_PERCENTAGES: Record<string, number[] | null> = {
	// 2, 5 and 7.5 are temporary rates the API accepts only for operations dated
	// in the period they were in force (`VAT_RATE_NOT_ACCEPTED_ON_DATE` otherwise).
	// 0 under IVA and IPSI is the exemption sentinel: it needs an exemption reason.
	IVA: [0, 2, 4, 5, 7.5, 10, 21],
	IGIC: [0, 3, 5, 7, 9.5, 15, 20],
	IPSI: [0, 0.5, 1, 2, 4, 8, 10],
	OTHER: null,
};

/**
 * Groups of fields the API accepts EXACTLY ONE of, even though the contract says
 * so only in prose: the rule lives in the server, not in the schema.
 *
 * Without this there is no way to get it right. n8n materialises every field of a
 * collection with its default, and a number's default is `0` — a legitimate
 * value, so it cannot simply be dropped. An invoice line went out carrying
 * `unit_price`, `total_excluding_tax` and `total_including_tax` at once, and the
 * API rejected it with "must carry exactly one of...".
 *
 * Declared here, the generator adds a selector that decides which one is shown,
 * so sending two stops being possible from the form.
 */
export const EXCLUSIVE_FIELD_GROUPS: Array<{
	/** Name of the generated selector. Never sent: it is `uiOnly`. */
	name: string;
	displayName: string;
	description: string;
	/** The `apiName` of each alternative, and how it reads in the dropdown. */
	choices: Array<{ apiName: string; label: string; description: string }>;
}> = [
	{
		name: 'price_mode',
		displayName: 'Price Given As',
		description: 'Which figure you are stating for this line. BeeL works the other two out.',
		choices: [
			{ apiName: 'unit_price', label: 'Unit Price', description: 'Price per unit, before taxes — the usual case' },
			{ apiName: 'total_excluding_tax', label: 'Line Total Without Tax', description: 'You know the taxable base and want it respected exactly' },
			{ apiName: 'total_including_tax', label: 'Line Total With Tax', description: 'You know what the customer pays and want the base worked back from it' },
		],
	},
];

/**
 * UI copy lives in `ui-text.ts`, not here: `FIELD_UI_OVERRIDES` for a field's
 * placeholder, default or description, and `OPTION_NAME_OVERRIDES` for enum
 * labels. That module also holds the guard that fails generation when a
 * user-visible string is not English.
 */

/** Acronyms and one-letter names that title-casing would mangle. */
export const DISPLAY_NAME_OVERRIDES: Record<string, string> = {
	nif: 'NIF',
	iban: 'IBAN',
	swift: 'SWIFT',
	irpf: 'IRPF',
	irpf_rate: 'IRPF Rate',
	url: 'URL',
	pdf: 'PDF',
	verifactu: 'VeriFactu',
	web: 'Website',
	cc: 'CC',
	q: 'Search Query',
};
