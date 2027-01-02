/**
 * GENERATED FILE — DO NOT EDIT.
 *
 * Produced by `npm run generate` from `openapi/public-api.yaml`
 * (BeeL Public API 1.9.0).
 *
 * Hand-written operations live in `../InvoiceDescription.ts`.
 */

import type { INodePropertyOptions } from 'n8n-workflow';

import type { GeneratedOperation, GeneratedResource } from './types';

/** Resource dropdown, in the order declared in scripts/config.ts. */
export const GENERATED_RESOURCES: GeneratedResource[] = [
	{
		"resource": "invoice",
		"displayName": "Invoice"
	},
	{
		"resource": "customer",
		"displayName": "Customer"
	},
	{
		"resource": "product",
		"displayName": "Product"
	},
	{
		"resource": "series",
		"displayName": "Series"
	},
	{
		"resource": "recurringInvoice",
		"displayName": "Recurring Invoice"
	},
	{
		"resource": "configuration",
		"displayName": "Configuration"
	},
	{
		"resource": "nif",
		"displayName": "NIF"
	},
	{
		"resource": "company",
		"displayName": "Company"
	},
	{
		"resource": "account",
		"displayName": "Account"
	},
	{
		"resource": "paymentConnection",
		"displayName": "Payment Connection"
	},
	{
		"resource": "paymentEvent",
		"displayName": "Payment Event"
	},
	{
		"resource": "invoiceReply",
		"displayName": "Invoice Reply"
	}
];

export const GENERATED_OPERATIONS: GeneratedOperation[] = [
	{
		"resource": "invoice",
		"operation": "getAll",
		"displayName": "Get Many",
		"action": "List invoices",
		"description": "Returns a paginated list of the invoices of this company, filterable by status, type, series, customer, date range and free text",
		"operationId": "listCompanyInvoices",
		"method": "GET",
		"path": "/v1/companies/{company_id}/invoices",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [
			{
				"name": "search",
				"apiName": "search",
				"displayName": "Search",
				"description": "Global search across invoice number, recipient name, recipient NIF, and series code (partial, case-insensitive)",
				"type": "string",
				"default": ""
			},
			{
				"name": "status",
				"apiName": "status",
				"displayName": "Status",
				"description": "Filter by invoice status",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "SCHEDULED",
						"value": "SCHEDULED",
						"description": "Scheduled invoice to be issued automatically on a future date"
					},
					{
						"name": "DRAFT",
						"value": "DRAFT",
						"description": "Draft invoice not sent yet (modifiable)"
					},
					{
						"name": "ISSUED",
						"value": "ISSUED",
						"description": "Finalized invoice with definitive number but not sent"
					},
					{
						"name": "SENT",
						"value": "SENT",
						"description": "Invoice sent to customer"
					},
					{
						"name": "PAID",
						"value": "PAID",
						"description": "Invoice paid."
					},
					{
						"name": "OVERDUE",
						"value": "OVERDUE",
						"description": "Unpaid invoice in `ISSUED` or `SENT` status, with a total above zero, whose `due_date` is"
					},
					{
						"name": "RECTIFIED",
						"value": "RECTIFIED",
						"description": "Partially corrected invoice (one or more PARTIAL corrective invoices)"
					},
					{
						"name": "VOIDED",
						"value": "VOIDED",
						"description": "Cancelled invoice."
					},
					{
						"name": "CONVERTED",
						"value": "CONVERTED",
						"description": "Proforma converted into an invoice (terminal; the proforma survives"
					},
					{
						"name": "ACTIVE",
						"value": "ACTIVE",
						"description": "Active proforma."
					},
					{
						"name": "EXPIRED",
						"value": "EXPIRED",
						"description": "Proforma whose offer validity (`valid_until`) has passed."
					}
				],
				"multipleValues": true,
				"default": []
			},
			{
				"name": "payment_method",
				"apiName": "payment_method",
				"displayName": "Payment Method",
				"description": "Filter by payment method",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "NONE",
						"value": "NONE",
						"description": "no payment information is shown."
					},
					{
						"name": "BANK TRANSFER",
						"value": "BANK_TRANSFER",
						"description": "bank transfer to the IBAN of the payment details; the only method"
					},
					{
						"name": "CARD",
						"value": "CARD",
						"description": "card payment."
					},
					{
						"name": "CASH",
						"value": "CASH",
						"description": "cash payment."
					},
					{
						"name": "CHECK",
						"value": "CHECK",
						"description": "payment by cheque."
					},
					{
						"name": "DIRECT DEBIT",
						"value": "DIRECT_DEBIT",
						"description": "direct debit from the customer's bank account."
					},
					{
						"name": "BIZUM",
						"value": "BIZUM",
						"description": "payment through Bizum."
					},
					{
						"name": "OTHER",
						"value": "OTHER",
						"description": "any other method."
					}
				],
				"multipleValues": true,
				"default": []
			},
			{
				"name": "type",
				"apiName": "type",
				"displayName": "Type",
				"description": "Filter by invoice type",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "STANDARD",
						"value": "STANDARD",
						"description": "Standard invoice"
					},
					{
						"name": "CORRECTIVE",
						"value": "CORRECTIVE",
						"description": "Corrects or cancels a previous invoice"
					},
					{
						"name": "SIMPLIFIED",
						"value": "SIMPLIFIED",
						"description": "Simplified invoice (ticket), for a recipient that is not identified."
					},
					{
						"name": "PROFORMA",
						"value": "PROFORMA",
						"description": "Commercial document (formal quote) with no fiscal validity."
					}
				],
				"default": ""
			},
			{
				"name": "fiscal_only",
				"apiName": "fiscal_only",
				"displayName": "Fiscal Only",
				"description": "When `true` (the default), returns only fiscal documents (STANDARD, CORRECTIVE, SIMPLIFIED), excluding proformas and any other non-fiscal document",
				"type": "boolean",
				"default": true
			},
			{
				"name": "pending_collection_only",
				"apiName": "pending_collection_only",
				"displayName": "Pending Collection Only",
				"description": "When `true`, returns only the invoices pending collection: STANDARD, SIMPLIFIED or CORRECTIVE invoices in status ISSUED, SENT, OVERDUE or RECTIFIED with no payment recorded (no `payment_date`)",
				"type": "boolean",
				"default": false
			},
			{
				"name": "customer_id",
				"apiName": "customer_id",
				"displayName": "Customer ID",
				"description": "Filter by customer UUID",
				"validation": {
					"format": "uuid"
				},
				"type": "options",
				"loadOptionsMethod": "getCustomers",
				"default": ""
			},
			{
				"name": "ids",
				"apiName": "ids",
				"displayName": "IDs",
				"description": "Returns only the invoices whose `id` is in this comma-separated list, up to 100 identifiers, for example `ids=<uuid>,<uuid>`",
				"validation": {
					"format": "uuid",
					"minItems": 1
				},
				"type": "string",
				"multipleValues": true,
				"default": []
			},
			{
				"name": "date_from",
				"apiName": "date_from",
				"displayName": "Date From",
				"description": "Date from, inclusive (YYYY-MM-DD)",
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "date_to",
				"apiName": "date_to",
				"displayName": "Date To",
				"description": "Date to, inclusive (YYYY-MM-DD)",
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "due_date_from",
				"apiName": "due_date_from",
				"displayName": "Due Date From",
				"description": "Due date from, inclusive (YYYY-MM-DD)",
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "due_date_to",
				"apiName": "due_date_to",
				"displayName": "Due Date To",
				"description": "Due date to, inclusive (YYYY-MM-DD)",
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "payment_date_from",
				"apiName": "payment_date_from",
				"displayName": "Payment Date From",
				"description": "Payment date from, inclusive (YYYY-MM-DD)",
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "payment_date_to",
				"apiName": "payment_date_to",
				"displayName": "Payment Date To",
				"description": "Payment date to, inclusive (YYYY-MM-DD)",
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "invoice_number",
				"apiName": "invoice_number",
				"displayName": "Invoice Number",
				"description": "Search by invoice number (e.g., 2025/0001)",
				"type": "string",
				"default": ""
			},
			{
				"name": "recipient_name",
				"apiName": "recipient_name",
				"displayName": "Recipient Name",
				"description": "Filter by recipient's fiscal name (partial, case-insensitive search)",
				"type": "string",
				"default": ""
			},
			{
				"name": "recipient_nif",
				"apiName": "recipient_nif",
				"displayName": "Recipient NIF",
				"description": "Filter by recipient's NIF (partial search)",
				"type": "string",
				"default": ""
			},
			{
				"name": "series_code",
				"apiName": "series_code",
				"displayName": "Series Code",
				"description": "Filter by series code (exact match, case-insensitive)",
				"type": "string",
				"default": ""
			},
			{
				"name": "external_ref",
				"apiName": "external_ref",
				"displayName": "External Ref",
				"description": "Filter by exact external reference (client-supplied order/cart/contract id)",
				"type": "string",
				"default": ""
			},
			{
				"name": "rectified_invoice_id",
				"apiName": "rectified_invoice_id",
				"displayName": "Rectified Invoice ID",
				"description": "Return the corrective invoices that correct this invoice",
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "replaced_by_invoice_id",
				"apiName": "replaced_by_invoice_id",
				"displayName": "Replaced By Invoice ID",
				"description": "Return the simplified invoices replaced by this exchange invoice",
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "taxable_base_min",
				"apiName": "taxable_base_min",
				"displayName": "Taxable Base Min",
				"description": "Minimum taxable base",
				"validation": {
					"format": "double"
				},
				"type": "number",
				"default": 0
			},
			{
				"name": "taxable_base_max",
				"apiName": "taxable_base_max",
				"displayName": "Taxable Base Max",
				"description": "Maximum taxable base",
				"validation": {
					"format": "double"
				},
				"type": "number",
				"default": 0
			},
			{
				"name": "total_min",
				"apiName": "total_min",
				"displayName": "Total Min",
				"description": "Minimum invoice total",
				"validation": {
					"format": "double"
				},
				"type": "number",
				"default": 0
			},
			{
				"name": "total_max",
				"apiName": "total_max",
				"displayName": "Total Max",
				"description": "Maximum invoice total",
				"validation": {
					"format": "double"
				},
				"type": "number",
				"default": 0
			},
			{
				"name": "verifactu_status",
				"apiName": "verifactu_status",
				"displayName": "VeriFactu Status",
				"description": "Filter by the VeriFactu submission status of the invoice, using the very same vocabulary that `verifactu.submission_status` publishes on each invoice",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "PENDING",
						"value": "PENDING"
					},
					{
						"name": "ACCEPTED",
						"value": "ACCEPTED"
					},
					{
						"name": "ACCEPTED WITH ERRORS",
						"value": "ACCEPTED_WITH_ERRORS"
					},
					{
						"name": "VOIDED",
						"value": "VOIDED"
					},
					{
						"name": "REJECTED",
						"value": "REJECTED"
					},
					{
						"name": "NOT SUBMITTED",
						"value": "NOT_SUBMITTED"
					}
				],
				"default": ""
			},
			{
				"name": "verifactu_enabled",
				"apiName": "verifactu_enabled",
				"displayName": "VeriFactu Enabled",
				"description": "Filter by whether VeriFactu is enabled for the invoice — the same flag published as `verifactu.enabled`",
				"type": "boolean",
				"default": false
			},
			{
				"name": "metadata",
				"apiName": "metadata",
				"displayName": "Metadata",
				"description": "Filter by metadata key/value pairs (exact match, AND between keys)",
				"type": "json",
				"default": "{}"
			},
			{
				"name": "custom_fields",
				"apiName": "custom_fields",
				"displayName": "Custom Fields",
				"description": "Filter by the custom fields saved on the invoice, written as `custom_fields[<key>]=<value>`",
				"type": "json",
				"default": "{}"
			},
			{
				"name": "sort_by",
				"apiName": "sort_by",
				"displayName": "Sort By",
				"description": "Field to sort by: `issue_date` (default), `operation_date`, `due_date`, `invoice_number`, `series_code`, `status`, `invoice_total`, `taxable_base`, `total_vat`, `total_equivalence_surcharge`, `total_discounts`, `recipient_name`, `recipient_nif`, `created_at` or `updated_at`",
				"type": "string",
				"default": ""
			},
			{
				"name": "sort_order",
				"apiName": "sort_order",
				"displayName": "Sort Order",
				"description": "Sort direction",
				"type": "options",
				"options": [
					{
						"name": "Asc",
						"value": "asc"
					},
					{
						"name": "Desc",
						"value": "desc"
					}
				],
				"default": "desc"
			},
			{
				"name": "from",
				"apiName": "from",
				"displayName": "From",
				"description": "Start of the date range, inclusive (YYYY-MM-DD)",
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "to",
				"apiName": "to",
				"displayName": "To",
				"description": "End of the date range, inclusive (YYYY-MM-DD)",
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "q",
				"apiName": "q",
				"displayName": "Search Query",
				"description": "Free-text search",
				"type": "string",
				"default": ""
			}
		],
		"optionalCollectionName": "options",
		"queryParamNames": [
			"search",
			"status",
			"payment_method",
			"type",
			"fiscal_only",
			"pending_collection_only",
			"customer_id",
			"ids",
			"date_from",
			"date_to",
			"due_date_from",
			"due_date_to",
			"payment_date_from",
			"payment_date_to",
			"invoice_number",
			"recipient_name",
			"recipient_nif",
			"series_code",
			"external_ref",
			"rectified_invoice_id",
			"replaced_by_invoice_id",
			"taxable_base_min",
			"taxable_base_max",
			"total_min",
			"total_max",
			"verifactu_status",
			"verifactu_enabled",
			"metadata",
			"custom_fields",
			"sort_by",
			"sort_order",
			"from",
			"to",
			"q"
		],
		"paginated": true,
		"isList": true,
		"listKey": "invoices"
	},
	{
		"resource": "invoice",
		"operation": "create",
		"displayName": "Create",
		"action": "Create an invoice",
		"description": "Creates an invoice for this company, as a draft unless `options.issue_directly` issues it in the same call",
		"operationId": "createCompanyInvoice",
		"method": "POST",
		"path": "/v1/companies/{company_id}/invoices",
		"pathParams": [],
		"requiredFields": [
			{
				"name": "type",
				"apiName": "type",
				"displayName": "Type",
				"description": "Invoice type to create",
				"required": true,
				"type": "options",
				"options": [
					{
						"name": "STANDARD",
						"value": "STANDARD"
					},
					{
						"name": "CORRECTIVE",
						"value": "CORRECTIVE"
					},
					{
						"name": "SIMPLIFIED",
						"value": "SIMPLIFIED"
					},
					{
						"name": "PROFORMA",
						"value": "PROFORMA"
					}
				],
				"default": "STANDARD"
			},
			{
				"name": "recipient",
				"apiName": "recipient",
				"displayName": "Recipient",
				"description": "Invoice recipient: either a registered customer (`customer_id`) or the recipient's data inline (`legal_name`, `nif`, `address`…), never both",
				"required": true,
				"type": "fixedCollection",
				"fields": [
					{
						"name": "customer_id",
						"apiName": "customer_id",
						"displayName": "Customer ID",
						"description": "UUID of a registered customer",
						"validation": {
							"format": "uuid"
						},
						"type": "options",
						"loadOptionsMethod": "getCustomers",
						"default": ""
					},
					{
						"name": "legal_name",
						"apiName": "legal_name",
						"displayName": "Legal Name",
						"description": "Recipient legal name (max 255 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "My Company Ltd"
					},
					{
						"name": "trade_name",
						"apiName": "trade_name",
						"displayName": "Trade Name",
						"description": "Recipient trade name (optional) (max 255 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "My Company"
					},
					{
						"name": "nif",
						"apiName": "nif",
						"displayName": "NIF",
						"description": "Spanish Tax ID (9 alphanumeric characters) (exactly 9 characters)",
						"validation": {
							"pattern": "^[A-Za-z0-9]{9}$",
							"minLength": 9,
							"maxLength": 9
						},
						"type": "string",
						"default": "",
						"placeholder": "B12345674"
					},
					{
						"name": "alternative_id_type",
						"apiName": "alternative_id.type",
						"displayName": "Alternative ID Type",
						"description": "Identifier type",
						"type": "options",
						"options": [
							{
								"name": "NIF IVA",
								"value": "NIF_IVA"
							},
							{
								"name": "PASSPORT",
								"value": "PASSPORT"
							},
							{
								"name": "COUNTRY ID",
								"value": "COUNTRY_ID"
							},
							{
								"name": "RESIDENCE CERTIFICATE",
								"value": "RESIDENCE_CERTIFICATE"
							},
							{
								"name": "OTHER DOCUMENT",
								"value": "OTHER_DOCUMENT"
							},
							{
								"name": "NOT REGISTERED",
								"value": "NOT_REGISTERED"
							},
							{
								"name": "02",
								"value": "02"
							},
							{
								"name": "03",
								"value": "03"
							},
							{
								"name": "04",
								"value": "04"
							},
							{
								"name": "05",
								"value": "05"
							},
							{
								"name": "06",
								"value": "06"
							},
							{
								"name": "07",
								"value": "07"
							}
						],
						"default": "NIF_IVA",
						"required": false,
						"groupRequired": true
					},
					{
						"name": "alternative_id_number",
						"apiName": "alternative_id.number",
						"displayName": "Alternative ID Number",
						"description": "Identifier number (max 20 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"required": false,
						"groupRequired": true
					},
					{
						"name": "alternative_id_country_code",
						"apiName": "alternative_id.country_code",
						"displayName": "Alternative ID Country Code",
						"description": "ISO 3166-1 alpha-2 code of the country that issued the document (exactly 2 characters)",
						"validation": {
							"pattern": "^[A-Z]{2}$",
							"minLength": 2,
							"maxLength": 2
						},
						"type": "string",
						"default": "",
						"required": false
					},
					{
						"name": "address_street",
						"apiName": "address.street",
						"displayName": "Address Street",
						"description": "Full address (street, number, floor, etc.) - Latin characters only (max 255 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "123 Main Street",
						"required": false,
						"groupRequired": true
					},
					{
						"name": "address_number",
						"apiName": "address.number",
						"displayName": "Address Number",
						"description": "Street number (max 20 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"placeholder": "123",
						"required": false
					},
					{
						"name": "address_floor",
						"apiName": "address.floor",
						"displayName": "Address Floor",
						"description": "Floor or level (max 10 characters)",
						"validation": {
							"maxLength": 10
						},
						"type": "string",
						"default": "",
						"placeholder": "2nd floor, Apt A",
						"required": false
					},
					{
						"name": "address_door",
						"apiName": "address.door",
						"displayName": "Address Door",
						"description": "Door or apartment (max 10 characters)",
						"validation": {
							"maxLength": 10
						},
						"type": "string",
						"default": "",
						"placeholder": "A",
						"required": false
					},
					{
						"name": "address_postal_code",
						"apiName": "address.postal_code",
						"displayName": "Address Postal Code",
						"description": "Postal code (5 digits for Spain, free format for other countries) (max 20 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"placeholder": "28001",
						"required": false,
						"groupRequired": true
					},
					{
						"name": "address_city",
						"apiName": "address.city",
						"displayName": "Address City",
						"description": "City or town - Latin characters only (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Madrid",
						"required": false,
						"groupRequired": true
					},
					{
						"name": "address_province",
						"apiName": "address.province",
						"displayName": "Address Province",
						"description": "Province or state - Latin characters only (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Madrid",
						"required": false
					},
					{
						"name": "address_country",
						"apiName": "address.country",
						"displayName": "Address Country",
						"description": "Country name (in English, Spanish or Catalan) or ISO code. Prefer Country Code; if both are set they must name the same country (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Spain",
						"required": false
					},
					{
						"name": "address_country_code",
						"apiName": "address.country_code",
						"displayName": "Address Country Code",
						"description": "ISO 3166-1 alpha-2 country code: the canonical field that decides the country of the address (exactly 2 characters)",
						"validation": {
							"pattern": "^[A-Z]{2}$",
							"minLength": 2,
							"maxLength": 2
						},
						"type": "string",
						"default": "",
						"placeholder": "ES",
						"required": false
					},
					{
						"name": "phone",
						"apiName": "phone",
						"displayName": "Phone",
						"description": "A phone number as this API accepts it: 9 to 20 characters, and only digits, spaces, dashes, parentheses and an optional leading `+` (min 9 characters, max 20 characters)",
						"validation": {
							"pattern": "^[+]?[0-9\\s\\-\\(\\)]+$",
							"minLength": 9,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"placeholder": "+34 612 345 678"
					},
					{
						"name": "email",
						"apiName": "email",
						"displayName": "Email",
						"description": "Email address (minimum valid email is 5 chars, e.g (min 5 characters, max 255 characters)",
						"validation": {
							"pattern": "^[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+@[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+\\.[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+$",
							"minLength": 5,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "user@example.com"
					}
				],
				"default": {}
			},
			{
				"name": "lines",
				"apiName": "lines",
				"displayName": "Lines",
				"required": true,
				"validation": {
					"minItems": 1
				},
				"type": "fixedCollection",
				"fields": [
					{
						"name": "description",
						"apiName": "description",
						"displayName": "Description",
						"description": "Description of invoiced concept (max 2000 characters)",
						"validation": {
							"maxLength": 2000
						},
						"type": "string",
						"default": "",
						"placeholder": "Web application development - Sprint 1"
					},
					{
						"name": "quantity",
						"apiName": "quantity",
						"displayName": "Quantity",
						"description": "Product/service quantity (can be negative for franchises or discounts)",
						"required": true,
						"type": "number",
						"default": 0
					},
					{
						"name": "unit",
						"apiName": "unit",
						"displayName": "Unit",
						"type": "string",
						"default": "",
						"placeholder": "hours"
					},
					{
						"name": "price_mode",
						"apiName": "price_mode",
						"displayName": "Price Given As",
						"description": "Which figure you are stating for this line. BeeL works the other two out.",
						"type": "options",
						"uiOnly": true,
						"options": [
							{
								"name": "Unit Price",
								"value": "unit_price",
								"description": "Price per unit, before taxes — the usual case"
							},
							{
								"name": "Line Total Without Tax",
								"value": "total_excluding_tax",
								"description": "You know the taxable base and want it respected exactly"
							},
							{
								"name": "Line Total With Tax",
								"value": "total_including_tax",
								"description": "You know what the customer pays and want the base worked back from it"
							}
						],
						"default": "unit_price"
					},
					{
						"name": "unit_price",
						"apiName": "unit_price",
						"displayName": "Unit Price",
						"description": "Unit price before taxes (between 0 and 999999.9999)",
						"validation": {
							"minimum": 0,
							"maximum": 999999.9999
						},
						"type": "number",
						"default": 0,
						"showWhen": {
							"field": "price_mode",
							"values": [
								"unit_price"
							]
						}
					},
					{
						"name": "total_excluding_tax",
						"apiName": "total_excluding_tax",
						"displayName": "Total Excluding Tax",
						"description": "Declared line total excluding taxes (total-declared mode, e.g (max 99999999.99)",
						"validation": {
							"maximum": 99999999.99
						},
						"type": "number",
						"default": 0,
						"showWhen": {
							"field": "price_mode",
							"values": [
								"total_excluding_tax"
							]
						}
					},
					{
						"name": "total_including_tax",
						"apiName": "total_including_tax",
						"displayName": "Total Including Tax",
						"description": "Declared line total including taxes (tax-inclusive total-declared mode): what the customer paid for this line — taxable base + VAT + equivalence surcharge (max 99999999.99)",
						"validation": {
							"maximum": 99999999.99
						},
						"type": "number",
						"default": 0,
						"showWhen": {
							"field": "price_mode",
							"values": [
								"total_including_tax"
							]
						}
					},
					{
						"name": "discount_percentage",
						"apiName": "discount_percentage",
						"displayName": "Discount Percentage",
						"description": "Discount percentage applied (0-100) (between 0 and 100)",
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "number",
						"default": 0
					},
					{
						"name": "main_tax_type",
						"apiName": "main_tax.type",
						"displayName": "Main Tax Type",
						"description": "Tax type by territory: - IVA: Iberian Peninsula and Balearic Islands (4%, 10%, 21%; 2%, 5% and 7.5% only on operations of their period) - IGIC: Canary Islands (0%, 3%, 5%, 7%, 9.5%, 15%, 20%) - IPSI: Ceuta and Melilla (0.5%, 1%, 2%, 4%, 8%, 10%) - OTHER: Configurable 0%-100% Under IVA and IPSI, 0...",
						"type": "options",
						"options": [
							{
								"name": "IVA",
								"value": "IVA",
								"description": "Iberian Peninsula and Balearic Islands (4%, 10%, 21%; 2%, 5% and 7.5% only on operations of their period)"
							},
							{
								"name": "IGIC",
								"value": "IGIC",
								"description": "Canary Islands (0%, 3%, 5%, 7%, 9.5%, 15%, 20%)"
							},
							{
								"name": "IPSI",
								"value": "IPSI",
								"description": "Ceuta and Melilla (0.5%, 1%, 2%, 4%, 8%, 10%)"
							},
							{
								"name": "OTHER",
								"value": "OTHER",
								"description": "Configurable 0%-100%"
							}
						],
						"default": "IVA",
						"required": false,
						"groupRequired": true
					},
					{
						"name": "main_tax_percentage_IVA",
						"apiName": "main_tax.percentage",
						"displayName": "Main Tax Percentage",
						"description": "Tax percentage (between 0 and 100) — rates allowed for IVA",
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "options",
						"default": 21,
						"required": false,
						"groupRequired": true,
						"options": [
							{
								"name": "0%",
								"value": 0
							},
							{
								"name": "2%",
								"value": 2
							},
							{
								"name": "4%",
								"value": 4
							},
							{
								"name": "5%",
								"value": 5
							},
							{
								"name": "7.5%",
								"value": 7.5
							},
							{
								"name": "10%",
								"value": 10
							},
							{
								"name": "21%",
								"value": 21
							}
						],
						"showWhen": {
							"field": "main_tax_type",
							"values": [
								"IVA"
							]
						}
					},
					{
						"name": "main_tax_percentage_IGIC",
						"apiName": "main_tax.percentage",
						"displayName": "Main Tax Percentage",
						"description": "Tax percentage (between 0 and 100) — rates allowed for IGIC",
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "options",
						"default": 0,
						"required": false,
						"groupRequired": true,
						"options": [
							{
								"name": "0%",
								"value": 0
							},
							{
								"name": "3%",
								"value": 3
							},
							{
								"name": "5%",
								"value": 5
							},
							{
								"name": "7%",
								"value": 7
							},
							{
								"name": "9.5%",
								"value": 9.5
							},
							{
								"name": "15%",
								"value": 15
							},
							{
								"name": "20%",
								"value": 20
							}
						],
						"showWhen": {
							"field": "main_tax_type",
							"values": [
								"IGIC"
							]
						}
					},
					{
						"name": "main_tax_percentage_IPSI",
						"apiName": "main_tax.percentage",
						"displayName": "Main Tax Percentage",
						"description": "Tax percentage (between 0 and 100) — rates allowed for IPSI",
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "options",
						"default": 0.5,
						"required": false,
						"groupRequired": true,
						"options": [
							{
								"name": "0%",
								"value": 0
							},
							{
								"name": "0.5%",
								"value": 0.5
							},
							{
								"name": "1%",
								"value": 1
							},
							{
								"name": "2%",
								"value": 2
							},
							{
								"name": "4%",
								"value": 4
							},
							{
								"name": "8%",
								"value": 8
							},
							{
								"name": "10%",
								"value": 10
							}
						],
						"showWhen": {
							"field": "main_tax_type",
							"values": [
								"IPSI"
							]
						}
					},
					{
						"name": "main_tax_percentage_OTHER",
						"apiName": "main_tax.percentage",
						"displayName": "Main Tax Percentage",
						"description": "Tax percentage (between 0 and 100)",
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "number",
						"default": 0,
						"required": false,
						"groupRequired": true,
						"showWhen": {
							"field": "main_tax_type",
							"values": [
								"OTHER"
							]
						}
					},
					{
						"name": "main_tax_regime_key",
						"apiName": "main_tax.regime_key",
						"displayName": "Main Tax Regime Key",
						"description": "Regime key according to VeriFactu regulations",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "01",
								"value": "01",
								"description": "General regime operation"
							},
							{
								"name": "02",
								"value": "02",
								"description": "Export (IVA and IGIC; not IPSI, whose AEAT list is `01, 08, 11, 18, 19, 20`)"
							},
							{
								"name": "03",
								"value": "03",
								"description": "Used goods, art, antiques (not accepted, see below)"
							},
							{
								"name": "04",
								"value": "04",
								"description": "only reverse charge (an `ISP_ART_84_2_*` reason) or an exemption"
							},
							{
								"name": "05",
								"value": "05",
								"description": "Travel agencies"
							},
							{
								"name": "06",
								"value": "06",
								"description": "Group of entities (not accepted, see below)"
							},
							{
								"name": "07",
								"value": "07",
								"description": "Cash basis"
							},
							{
								"name": "08",
								"value": "08",
								"description": "only `exemption_reason: NO_SUJETA_LOCALIZACION`, at 0 %"
							},
							{
								"name": "09",
								"value": "09",
								"description": "Mediating agencies"
							},
							{
								"name": "10",
								"value": "10",
								"description": "only `exemption_reason: NO_SUJETA_ART_7_9`, on a `STANDARD` invoice whose"
							},
							{
								"name": "11",
								"value": "11",
								"description": "Local rental"
							},
							{
								"name": "14",
								"value": "14",
								"description": "VAT pending in certifications (not accepted, see below)"
							},
							{
								"name": "15",
								"value": "15",
								"description": "VAT pending successive tract"
							},
							{
								"name": "17",
								"value": "17",
								"description": "OSS and IOSS"
							},
							{
								"name": "18",
								"value": "18",
								"description": "Equivalence surcharge"
							},
							{
								"name": "19",
								"value": "19",
								"description": "REAGYP"
							},
							{
								"name": "20",
								"value": "20",
								"description": "Simplified regime"
							}
						],
						"default": "",
						"required": false
					},
					{
						"name": "equivalence_surcharge_rate",
						"apiName": "equivalence_surcharge_rate",
						"displayName": "Equivalence Surcharge Rate",
						"description": "Equivalence surcharge rate for this line",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "0%",
								"value": 0
							},
							{
								"name": "0.26%",
								"value": 0.26
							},
							{
								"name": "0.5%",
								"value": 0.5
							},
							{
								"name": "0.62%",
								"value": 0.62
							},
							{
								"name": "1%",
								"value": 1
							},
							{
								"name": "1.4%",
								"value": 1.4
							},
							{
								"name": "1.75%",
								"value": 1.75
							},
							{
								"name": "5.2%",
								"value": 5.2
							}
						],
						"default": ""
					},
					{
						"name": "irpf_rate",
						"apiName": "irpf_rate",
						"displayName": "IRPF Rate",
						"description": "IRPF withholding rate for this line",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "0%",
								"value": 0
							},
							{
								"name": "1%",
								"value": 1
							},
							{
								"name": "2%",
								"value": 2
							},
							{
								"name": "2.8%",
								"value": 2.8
							},
							{
								"name": "6%",
								"value": 6
							},
							{
								"name": "7%",
								"value": 7
							},
							{
								"name": "7.6%",
								"value": 7.6
							},
							{
								"name": "9.5%",
								"value": 9.5
							},
							{
								"name": "15%",
								"value": 15
							},
							{
								"name": "19%",
								"value": 19
							},
							{
								"name": "24%",
								"value": 24
							}
						],
						"default": ""
					},
					{
						"name": "exemption_reason",
						"apiName": "exemption_reason",
						"displayName": "Exemption Reason",
						"description": "Tax exemption reason code per the Spanish VAT Law (Ley 37/1992, LIVA), with the VeriFactu code each one is reported as",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "Exempt — Art. 20 LIVA",
								"value": "EXENTA_ART_20",
								"description": "exempt, art. 20 (domestic operations such as medical, educational,"
							},
							{
								"name": "Exempt — Art. 21 LIVA",
								"value": "EXENTA_ART_21",
								"description": "exempt, art. 21 (exports of goods). E2."
							},
							{
								"name": "Exempt — Art. 22 LIVA",
								"value": "EXENTA_ART_22",
								"description": "exempt, art. 22 (operations treated as exports). E3."
							},
							{
								"name": "Exempt — Art. 24 LIVA",
								"value": "EXENTA_ART_24",
								"description": "exempt, art. 24 (free zones, warehouses and customs regimes). E4."
							},
							{
								"name": "Exempt — Art. 25 LIVA",
								"value": "EXENTA_ART_25",
								"description": "exempt, art. 25 (intra-community supplies of goods). E5."
							},
							{
								"name": "Exempt — Art. 26 LIVA",
								"value": "EXENTA_ART_26",
								"description": "exempt, art. 26 (intra-community acquisitions of goods)."
							},
							{
								"name": "Exempt — Art. 140 LIVA",
								"value": "EXENTA_ART_140",
								"description": "investment gold exemption, art. 140 bis (usually with `regime_key`"
							},
							{
								"name": "Not Subject to VAT — Art. 7.9 LIVA",
								"value": "NO_SUJETA_ART_7_9",
								"description": "not subject under art. 7 (such as the transfer of a business as"
							},
							{
								"name": "Not Subject to VAT — Outside the Spanish VAT Territory",
								"value": "NO_SUJETA_LOCALIZACION",
								"description": "not subject by the place-of-supply rules (intra-community"
							},
							{
								"name": "Reverse Charge — Art. 84.2.a LIVA",
								"value": "ISP_ART_84_2_A"
							},
							{
								"name": "Reverse Charge — Art. 84.2.b LIVA",
								"value": "ISP_ART_84_2_B"
							},
							{
								"name": "Reverse Charge — Art. 84.2.c LIVA",
								"value": "ISP_ART_84_2_C"
							},
							{
								"name": "Reverse Charge — Art. 84.2.d LIVA",
								"value": "ISP_ART_84_2_D"
							},
							{
								"name": "Reverse Charge — Art. 84.2.e LIVA",
								"value": "ISP_ART_84_2_E"
							},
							{
								"name": "Reverse Charge — Art. 84.2.f LIVA",
								"value": "ISP_ART_84_2_F"
							},
							{
								"name": "Reverse Charge — Art. 84.2.g LIVA",
								"value": "ISP_ART_84_2_G",
								"description": "reverse charge of letter g) (silver, platinum, palladium, mobile phones,"
							},
							{
								"name": "Special Regime — Art. 129 LIVA",
								"value": "REGIMEN_ART_129"
							},
							{
								"name": "Special Regime — Art. 135 LIVA",
								"value": "REGIMEN_ART_135"
							},
							{
								"name": "Special Regime — Art. 141 LIVA",
								"value": "REGIMEN_ART_141"
							},
							{
								"name": "Special Regime — Art. 154 LIVA",
								"value": "REGIMEN_ART_154"
							},
							{
								"name": "Special Regime — Art. 163 Decies LIVA",
								"value": "REGIMEN_ART_163_DECIES"
							},
							{
								"name": "Other",
								"value": "OTRO",
								"description": "any other provision. Requires the text in `exemption_reason_text`. E6."
							}
						],
						"default": ""
					},
					{
						"name": "exemption_reason_text",
						"apiName": "exemption_reason_text",
						"displayName": "Exemption Reason Text",
						"description": "Custom exemption text (max 500 characters)",
						"validation": {
							"maxLength": 500
						},
						"type": "string",
						"default": ""
					},
					{
						"name": "line_type",
						"apiName": "line_type",
						"displayName": "Line Type",
						"description": "Fiscal line type",
						"type": "options",
						"options": [
							{
								"name": "NORMAL",
								"value": "NORMAL"
							},
							{
								"name": "SUPLIDO",
								"value": "SUPLIDO"
							}
						],
						"default": "NORMAL"
					},
					{
						"name": "nature",
						"apiName": "nature",
						"displayName": "Nature",
						"description": "Whether the line is a supply of goods or a provision of services",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "GOODS",
								"value": "GOODS"
							},
							{
								"name": "SERVICES",
								"value": "SERVICES"
							}
						],
						"default": ""
					},
					{
						"name": "source_invoice_reference",
						"apiName": "source_invoice_reference",
						"displayName": "Source Invoice Reference",
						"description": "Reference to the original invoice issued by the third party in the client's name (max 50 characters)",
						"validation": {
							"maxLength": 50
						},
						"type": "string",
						"default": ""
					},
					{
						"name": "source_invoice_ids",
						"apiName": "source_invoice_ids",
						"displayName": "Source Invoice IDs",
						"description": "Ids of the issued invoices that make up the SUPLIDO (UUID)",
						"type": "string",
						"validation": {
							"format": "uuid"
						},
						"multipleValues": true,
						"default": []
					}
				],
				"multipleValues": true,
				"default": {}
			}
		],
		"optionalFields": [
			{
				"name": "series_id",
				"apiName": "series_id",
				"displayName": "Series ID",
				"description": "Invoicing series",
				"validation": {
					"format": "uuid"
				},
				"type": "options",
				"loadOptionsMethod": "getSeries",
				"default": ""
			},
			{
				"name": "operation_date",
				"apiName": "operation_date",
				"displayName": "Operation Date",
				"description": "Date when the operation actually occurred (YYYY-MM-DD)",
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": "",
				"placeholder": "2025-01-10"
			},
			{
				"name": "due_date",
				"apiName": "due_date",
				"displayName": "Due Date",
				"description": "Payment due date (YYYY-MM-DD)",
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": "",
				"placeholder": "2025-02-14"
			},
			{
				"name": "valid_until",
				"apiName": "valid_until",
				"displayName": "Valid Until",
				"description": "Offer validity date (YYYY-MM-DD)",
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": "",
				"placeholder": "2025-02-28"
			},
			{
				"name": "payment_info",
				"apiName": "payment_info",
				"displayName": "Payment Info",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "method",
						"apiName": "method",
						"displayName": "Method",
						"description": "Preferred payment method",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "NONE",
								"value": "NONE"
							},
							{
								"name": "BANK TRANSFER",
								"value": "BANK_TRANSFER"
							},
							{
								"name": "CARD",
								"value": "CARD"
							},
							{
								"name": "CASH",
								"value": "CASH"
							},
							{
								"name": "CHECK",
								"value": "CHECK"
							},
							{
								"name": "DIRECT DEBIT",
								"value": "DIRECT_DEBIT"
							},
							{
								"name": "BIZUM",
								"value": "BIZUM"
							},
							{
								"name": "OTHER",
								"value": "OTHER"
							}
						],
						"default": ""
					},
					{
						"name": "iban",
						"apiName": "iban",
						"displayName": "IBAN",
						"description": "IBAN (International Bank Account Number) (min 15 characters, max 34 characters)",
						"validation": {
							"pattern": "^[A-Z]{2}\\d{2}[A-Z0-9]{1,30}$",
							"minLength": 15,
							"maxLength": 34
						},
						"type": "string",
						"default": "",
						"placeholder": "ES1234567890123456789012"
					},
					{
						"name": "swift",
						"apiName": "swift",
						"displayName": "SWIFT",
						"description": "SWIFT/BIC code (min 8 characters, max 11 characters)",
						"validation": {
							"pattern": "^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$",
							"minLength": 8,
							"maxLength": 11
						},
						"type": "string",
						"default": "",
						"placeholder": "ABCDESMMXXX"
					},
					{
						"name": "payment_term_days",
						"apiName": "payment_term_days",
						"displayName": "Payment Term Days",
						"description": "Payment term in days (between 0 and 365)",
						"validation": {
							"minimum": 0,
							"maximum": 365
						},
						"type": "number",
						"default": 0,
						"numberPrecision": 0
					}
				],
				"default": {}
			},
			{
				"name": "notes",
				"apiName": "notes",
				"displayName": "Notes",
				"description": "Format: max 1000 characters",
				"validation": {
					"maxLength": 1000
				},
				"type": "string",
				"default": "",
				"placeholder": "Payment by bank transfer. Includes technical support for 30 days."
			},
			{
				"name": "external_ref",
				"apiName": "external_ref",
				"displayName": "External Ref",
				"description": "This field was previously named `external_reference` (max 255 characters)",
				"validation": {
					"maxLength": 255
				},
				"type": "string",
				"default": "",
				"placeholder": "ORD-2025-0042"
			},
			{
				"name": "metadata",
				"apiName": "metadata",
				"displayName": "Metadata",
				"description": "Your own key/value pairs to cross-reference this invoice with records in your system (order ids, tenants)",
				"type": "json",
				"default": "{}"
			},
			{
				"name": "custom_fields",
				"apiName": "custom_fields",
				"displayName": "Custom Fields",
				"description": "Values for the company's custom fields, at most one per `key`; a repeated `key` answers `422 VALIDATION_ERROR`",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "key",
						"apiName": "key",
						"displayName": "Key",
						"description": "Identifier of the custom field within the company, chosen when the field is created: lowercase letters, digits and `_`, up to 64 characters (max 64 characters)",
						"required": true,
						"validation": {
							"pattern": "^[a-z0-9_]{1,64}$",
							"minLength": 1,
							"maxLength": 64
						},
						"type": "string",
						"default": "",
						"placeholder": "store"
					},
					{
						"name": "value",
						"apiName": "value",
						"displayName": "Value",
						"description": "Text of the value (max 255 characters)",
						"required": true,
						"validation": {
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "Main Street 12"
					}
				],
				"multipleValues": true,
				"default": {}
			},
			{
				"name": "options",
				"apiName": "options",
				"displayName": "Options",
				"description": "Controls how the invoice is processed after creation",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "issue_directly",
						"apiName": "issue_directly",
						"displayName": "Issue Directly",
						"description": "If `true`, creates the invoice directly as **ISSUED** with a definitive number and PDF",
						"type": "boolean",
						"default": false
					},
					{
						"name": "wait_for_pdf",
						"apiName": "wait_for_pdf",
						"displayName": "Wait For PDF",
						"description": "Only applies when `issue_directly` is `true`",
						"type": "boolean",
						"default": false
					},
					{
						"name": "send_automatically",
						"apiName": "send_automatically",
						"displayName": "Send Automatically",
						"description": "Only applies when `issue_directly` is `true`",
						"type": "boolean",
						"default": false
					},
					{
						"name": "attach_source_invoices",
						"apiName": "attach_source_invoices",
						"displayName": "Attach Source Invoices",
						"description": "Only applies when `send_automatically` is `true`",
						"type": "boolean",
						"default": false
					},
					{
						"name": "email_config_recipients",
						"apiName": "email_config.recipients",
						"displayName": "Email Config Recipients",
						"description": "List of recipient emails (at least 1 required) (min 5 characters, max 255 characters)",
						"validation": {
							"pattern": "^[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+@[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+\\.[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+$",
							"minLength": 5,
							"maxLength": 255,
							"minItems": 1
						},
						"type": "string",
						"multipleValues": true,
						"default": [],
						"required": false,
						"groupRequired": true
					},
					{
						"name": "email_config_cc",
						"apiName": "email_config.cc",
						"displayName": "Email Config CC",
						"description": "List of CC emails (optional) (min 5 characters, max 255 characters)",
						"type": "string",
						"validation": {
							"pattern": "^[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+@[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+\\.[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+$",
							"minLength": 5,
							"maxLength": 255
						},
						"multipleValues": true,
						"default": [],
						"required": false
					},
					{
						"name": "email_config_subject",
						"apiName": "email_config.subject",
						"displayName": "Email Config Subject",
						"description": "Custom email subject (optional) (max 200 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 200
						},
						"type": "string",
						"default": "",
						"placeholder": "Invoice 2025/0001 - Web development services",
						"required": false
					},
					{
						"name": "email_config_message",
						"apiName": "email_config.message",
						"displayName": "Email Config Message",
						"description": "Body of the email for this invoice (max 2000 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 2000
						},
						"type": "string",
						"default": "",
						"placeholder": "Dear customer, please find attached the invoice for the services provided. Thank you for your trust.",
						"required": false
					}
				],
				"default": {}
			}
		],
		"filters": [
			{
				"name": "wait_for_pdf",
				"apiName": "wait_for_pdf",
				"displayName": "Wait For PDF",
				"description": "Same flag as `options.wait_for_pdf`",
				"type": "boolean",
				"default": false
			}
		],
		"optionalCollectionName": "additionalFields",
		"queryParamNames": [
			"wait_for_pdf"
		],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "invoice",
		"operation": "get",
		"displayName": "Get",
		"action": "Get an invoice",
		"description": "Retrieves the full details of an invoice of this company",
		"operationId": "getCompanyInvoice",
		"method": "GET",
		"path": "/v1/companies/{company_id}/invoices/{invoice_id}",
		"pathParams": [
			{
				"name": "invoiceId",
				"apiName": "invoice_id",
				"displayName": "Invoice ID",
				"description": "Invoice ID",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": "",
				"placeholder": "550e8400-e29b-41d4-a716-446655440000"
			}
		],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "invoice",
		"operation": "update",
		"displayName": "Update",
		"action": "Update an invoice",
		"description": "Updates only the fields present in the body of an invoice in `DRAFT` or `SCHEDULED`, or of an `ACTIVE` proforma",
		"operationId": "patchCompanyInvoice",
		"method": "PATCH",
		"path": "/v1/companies/{company_id}/invoices/{invoice_id}",
		"pathParams": [
			{
				"name": "invoiceId",
				"apiName": "invoice_id",
				"displayName": "Invoice ID",
				"description": "Invoice ID",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": "",
				"placeholder": "550e8400-e29b-41d4-a716-446655440000"
			}
		],
		"requiredFields": [],
		"optionalFields": [
			{
				"name": "type",
				"apiName": "type",
				"displayName": "Type",
				"description": "New invoice type",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "STANDARD",
						"value": "STANDARD"
					},
					{
						"name": "CORRECTIVE",
						"value": "CORRECTIVE"
					},
					{
						"name": "SIMPLIFIED",
						"value": "SIMPLIFIED"
					},
					{
						"name": "PROFORMA",
						"value": "PROFORMA"
					}
				],
				"default": ""
			},
			{
				"name": "series_id",
				"apiName": "series_id",
				"displayName": "Series ID",
				"description": "Series ID",
				"validation": {
					"format": "uuid"
				},
				"type": "options",
				"loadOptionsMethod": "getSeries",
				"default": ""
			},
			{
				"name": "operation_date",
				"apiName": "operation_date",
				"displayName": "Operation Date",
				"description": "Date when the operation occurred (YYYY-MM-DD)",
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "due_date",
				"apiName": "due_date",
				"displayName": "Due Date",
				"description": "New due date (YYYY-MM-DD)",
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "valid_until",
				"apiName": "valid_until",
				"displayName": "Valid Until",
				"description": "Offer validity date (YYYY-MM-DD)",
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "recipient",
				"apiName": "recipient",
				"displayName": "Recipient",
				"description": "Replaces the recipient when present",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "customer_id",
						"apiName": "customer_id",
						"displayName": "Customer ID",
						"description": "UUID of a registered customer",
						"validation": {
							"format": "uuid"
						},
						"type": "options",
						"loadOptionsMethod": "getCustomers",
						"default": ""
					},
					{
						"name": "legal_name",
						"apiName": "legal_name",
						"displayName": "Legal Name",
						"description": "Recipient legal name (max 255 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "My Company Ltd"
					},
					{
						"name": "trade_name",
						"apiName": "trade_name",
						"displayName": "Trade Name",
						"description": "Recipient trade name (optional) (max 255 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "My Company"
					},
					{
						"name": "nif",
						"apiName": "nif",
						"displayName": "NIF",
						"description": "Spanish Tax ID (9 alphanumeric characters) (exactly 9 characters)",
						"validation": {
							"pattern": "^[A-Za-z0-9]{9}$",
							"minLength": 9,
							"maxLength": 9
						},
						"type": "string",
						"default": "",
						"placeholder": "B12345674"
					},
					{
						"name": "alternative_id_type",
						"apiName": "alternative_id.type",
						"displayName": "Alternative ID Type",
						"description": "Identifier type",
						"type": "options",
						"options": [
							{
								"name": "NIF IVA",
								"value": "NIF_IVA"
							},
							{
								"name": "PASSPORT",
								"value": "PASSPORT"
							},
							{
								"name": "COUNTRY ID",
								"value": "COUNTRY_ID"
							},
							{
								"name": "RESIDENCE CERTIFICATE",
								"value": "RESIDENCE_CERTIFICATE"
							},
							{
								"name": "OTHER DOCUMENT",
								"value": "OTHER_DOCUMENT"
							},
							{
								"name": "NOT REGISTERED",
								"value": "NOT_REGISTERED"
							},
							{
								"name": "02",
								"value": "02"
							},
							{
								"name": "03",
								"value": "03"
							},
							{
								"name": "04",
								"value": "04"
							},
							{
								"name": "05",
								"value": "05"
							},
							{
								"name": "06",
								"value": "06"
							},
							{
								"name": "07",
								"value": "07"
							}
						],
						"default": "NIF_IVA",
						"required": false,
						"groupRequired": true
					},
					{
						"name": "alternative_id_number",
						"apiName": "alternative_id.number",
						"displayName": "Alternative ID Number",
						"description": "Identifier number (max 20 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"required": false,
						"groupRequired": true
					},
					{
						"name": "alternative_id_country_code",
						"apiName": "alternative_id.country_code",
						"displayName": "Alternative ID Country Code",
						"description": "ISO 3166-1 alpha-2 code of the country that issued the document (exactly 2 characters)",
						"validation": {
							"pattern": "^[A-Z]{2}$",
							"minLength": 2,
							"maxLength": 2
						},
						"type": "string",
						"default": "",
						"required": false
					},
					{
						"name": "address_street",
						"apiName": "address.street",
						"displayName": "Address Street",
						"description": "Full address (street, number, floor, etc.) - Latin characters only (max 255 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "123 Main Street",
						"required": false,
						"groupRequired": true
					},
					{
						"name": "address_number",
						"apiName": "address.number",
						"displayName": "Address Number",
						"description": "Street number (max 20 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"placeholder": "123",
						"required": false
					},
					{
						"name": "address_floor",
						"apiName": "address.floor",
						"displayName": "Address Floor",
						"description": "Floor or level (max 10 characters)",
						"validation": {
							"maxLength": 10
						},
						"type": "string",
						"default": "",
						"placeholder": "2nd floor, Apt A",
						"required": false
					},
					{
						"name": "address_door",
						"apiName": "address.door",
						"displayName": "Address Door",
						"description": "Door or apartment (max 10 characters)",
						"validation": {
							"maxLength": 10
						},
						"type": "string",
						"default": "",
						"placeholder": "A",
						"required": false
					},
					{
						"name": "address_postal_code",
						"apiName": "address.postal_code",
						"displayName": "Address Postal Code",
						"description": "Postal code (5 digits for Spain, free format for other countries) (max 20 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"placeholder": "28001",
						"required": false,
						"groupRequired": true
					},
					{
						"name": "address_city",
						"apiName": "address.city",
						"displayName": "Address City",
						"description": "City or town - Latin characters only (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Madrid",
						"required": false,
						"groupRequired": true
					},
					{
						"name": "address_province",
						"apiName": "address.province",
						"displayName": "Address Province",
						"description": "Province or state - Latin characters only (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Madrid",
						"required": false
					},
					{
						"name": "address_country",
						"apiName": "address.country",
						"displayName": "Address Country",
						"description": "Country name (in English, Spanish or Catalan) or ISO code. Prefer Country Code; if both are set they must name the same country (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Spain",
						"required": false
					},
					{
						"name": "address_country_code",
						"apiName": "address.country_code",
						"displayName": "Address Country Code",
						"description": "ISO 3166-1 alpha-2 country code: the canonical field that decides the country of the address (exactly 2 characters)",
						"validation": {
							"pattern": "^[A-Z]{2}$",
							"minLength": 2,
							"maxLength": 2
						},
						"type": "string",
						"default": "",
						"placeholder": "ES",
						"required": false
					},
					{
						"name": "phone",
						"apiName": "phone",
						"displayName": "Phone",
						"description": "A phone number as this API accepts it: 9 to 20 characters, and only digits, spaces, dashes, parentheses and an optional leading `+` (min 9 characters, max 20 characters)",
						"validation": {
							"pattern": "^[+]?[0-9\\s\\-\\(\\)]+$",
							"minLength": 9,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"placeholder": "+34 612 345 678"
					},
					{
						"name": "email",
						"apiName": "email",
						"displayName": "Email",
						"description": "Email address (minimum valid email is 5 chars, e.g (min 5 characters, max 255 characters)",
						"validation": {
							"pattern": "^[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+@[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+\\.[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+$",
							"minLength": 5,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "user@example.com"
					}
				],
				"default": {}
			},
			{
				"name": "lines",
				"apiName": "lines",
				"displayName": "Lines",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "description",
						"apiName": "description",
						"displayName": "Description",
						"description": "Required for NORMAL lines; optional for SUPLIDO lines (max 2000 characters)",
						"validation": {
							"maxLength": 2000
						},
						"type": "string",
						"default": ""
					},
					{
						"name": "quantity",
						"apiName": "quantity",
						"displayName": "Quantity",
						"required": true,
						"type": "number",
						"default": 0
					},
					{
						"name": "unit",
						"apiName": "unit",
						"displayName": "Unit",
						"type": "string",
						"default": ""
					},
					{
						"name": "price_mode",
						"apiName": "price_mode",
						"displayName": "Price Given As",
						"description": "Which figure you are stating for this line. BeeL works the other two out.",
						"type": "options",
						"uiOnly": true,
						"options": [
							{
								"name": "Unit Price",
								"value": "unit_price",
								"description": "Price per unit, before taxes — the usual case"
							},
							{
								"name": "Line Total Without Tax",
								"value": "total_excluding_tax",
								"description": "You know the taxable base and want it respected exactly"
							},
							{
								"name": "Line Total With Tax",
								"value": "total_including_tax",
								"description": "You know what the customer pays and want the base worked back from it"
							}
						],
						"default": "unit_price"
					},
					{
						"name": "unit_price",
						"apiName": "unit_price",
						"displayName": "Unit Price",
						"description": "Unit price before taxes (between 0 and 999999.9999)",
						"validation": {
							"minimum": 0,
							"maximum": 999999.9999
						},
						"type": "number",
						"default": 0,
						"showWhen": {
							"field": "price_mode",
							"values": [
								"unit_price"
							]
						}
					},
					{
						"name": "total_excluding_tax",
						"apiName": "total_excluding_tax",
						"displayName": "Total Excluding Tax",
						"description": "Declared line total excluding taxes (total-declared mode, e.g (max 99999999.99)",
						"validation": {
							"maximum": 99999999.99
						},
						"type": "number",
						"default": 0,
						"showWhen": {
							"field": "price_mode",
							"values": [
								"total_excluding_tax"
							]
						}
					},
					{
						"name": "total_including_tax",
						"apiName": "total_including_tax",
						"displayName": "Total Including Tax",
						"description": "Declared line total including taxes (tax-inclusive total-declared mode): what the customer paid for this line — taxable base + VAT + equivalence surcharge (max 99999999.99)",
						"validation": {
							"maximum": 99999999.99
						},
						"type": "number",
						"default": 0,
						"showWhen": {
							"field": "price_mode",
							"values": [
								"total_including_tax"
							]
						}
					},
					{
						"name": "discount_percentage",
						"apiName": "discount_percentage",
						"displayName": "Discount Percentage",
						"type": "number",
						"default": 0
					},
					{
						"name": "main_tax_type",
						"apiName": "main_tax.type",
						"displayName": "Main Tax Type",
						"description": "Tax type by territory: - IVA: Iberian Peninsula and Balearic Islands (4%, 10%, 21%; 2%, 5% and 7.5% only on operations of their period) - IGIC: Canary Islands (0%, 3%, 5%, 7%, 9.5%, 15%, 20%) - IPSI: Ceuta and Melilla (0.5%, 1%, 2%, 4%, 8%, 10%) - OTHER: Configurable 0%-100% Under IVA and IPSI, 0...",
						"type": "options",
						"options": [
							{
								"name": "IVA",
								"value": "IVA",
								"description": "Iberian Peninsula and Balearic Islands (4%, 10%, 21%; 2%, 5% and 7.5% only on operations of their period)"
							},
							{
								"name": "IGIC",
								"value": "IGIC",
								"description": "Canary Islands (0%, 3%, 5%, 7%, 9.5%, 15%, 20%)"
							},
							{
								"name": "IPSI",
								"value": "IPSI",
								"description": "Ceuta and Melilla (0.5%, 1%, 2%, 4%, 8%, 10%)"
							},
							{
								"name": "OTHER",
								"value": "OTHER",
								"description": "Configurable 0%-100%"
							}
						],
						"default": "IVA",
						"required": false,
						"groupRequired": true
					},
					{
						"name": "main_tax_percentage_IVA",
						"apiName": "main_tax.percentage",
						"displayName": "Main Tax Percentage",
						"description": "Tax percentage (between 0 and 100) — rates allowed for IVA",
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "options",
						"default": 21,
						"required": false,
						"groupRequired": true,
						"options": [
							{
								"name": "0%",
								"value": 0
							},
							{
								"name": "2%",
								"value": 2
							},
							{
								"name": "4%",
								"value": 4
							},
							{
								"name": "5%",
								"value": 5
							},
							{
								"name": "7.5%",
								"value": 7.5
							},
							{
								"name": "10%",
								"value": 10
							},
							{
								"name": "21%",
								"value": 21
							}
						],
						"showWhen": {
							"field": "main_tax_type",
							"values": [
								"IVA"
							]
						}
					},
					{
						"name": "main_tax_percentage_IGIC",
						"apiName": "main_tax.percentage",
						"displayName": "Main Tax Percentage",
						"description": "Tax percentage (between 0 and 100) — rates allowed for IGIC",
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "options",
						"default": 0,
						"required": false,
						"groupRequired": true,
						"options": [
							{
								"name": "0%",
								"value": 0
							},
							{
								"name": "3%",
								"value": 3
							},
							{
								"name": "5%",
								"value": 5
							},
							{
								"name": "7%",
								"value": 7
							},
							{
								"name": "9.5%",
								"value": 9.5
							},
							{
								"name": "15%",
								"value": 15
							},
							{
								"name": "20%",
								"value": 20
							}
						],
						"showWhen": {
							"field": "main_tax_type",
							"values": [
								"IGIC"
							]
						}
					},
					{
						"name": "main_tax_percentage_IPSI",
						"apiName": "main_tax.percentage",
						"displayName": "Main Tax Percentage",
						"description": "Tax percentage (between 0 and 100) — rates allowed for IPSI",
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "options",
						"default": 0.5,
						"required": false,
						"groupRequired": true,
						"options": [
							{
								"name": "0%",
								"value": 0
							},
							{
								"name": "0.5%",
								"value": 0.5
							},
							{
								"name": "1%",
								"value": 1
							},
							{
								"name": "2%",
								"value": 2
							},
							{
								"name": "4%",
								"value": 4
							},
							{
								"name": "8%",
								"value": 8
							},
							{
								"name": "10%",
								"value": 10
							}
						],
						"showWhen": {
							"field": "main_tax_type",
							"values": [
								"IPSI"
							]
						}
					},
					{
						"name": "main_tax_percentage_OTHER",
						"apiName": "main_tax.percentage",
						"displayName": "Main Tax Percentage",
						"description": "Tax percentage (between 0 and 100)",
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "number",
						"default": 0,
						"required": false,
						"groupRequired": true,
						"showWhen": {
							"field": "main_tax_type",
							"values": [
								"OTHER"
							]
						}
					},
					{
						"name": "main_tax_regime_key",
						"apiName": "main_tax.regime_key",
						"displayName": "Main Tax Regime Key",
						"description": "Regime key according to VeriFactu regulations",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "01",
								"value": "01",
								"description": "General regime operation"
							},
							{
								"name": "02",
								"value": "02",
								"description": "Export (IVA and IGIC; not IPSI, whose AEAT list is `01, 08, 11, 18, 19, 20`)"
							},
							{
								"name": "03",
								"value": "03",
								"description": "Used goods, art, antiques (not accepted, see below)"
							},
							{
								"name": "04",
								"value": "04",
								"description": "only reverse charge (an `ISP_ART_84_2_*` reason) or an exemption"
							},
							{
								"name": "05",
								"value": "05",
								"description": "Travel agencies"
							},
							{
								"name": "06",
								"value": "06",
								"description": "Group of entities (not accepted, see below)"
							},
							{
								"name": "07",
								"value": "07",
								"description": "Cash basis"
							},
							{
								"name": "08",
								"value": "08",
								"description": "only `exemption_reason: NO_SUJETA_LOCALIZACION`, at 0 %"
							},
							{
								"name": "09",
								"value": "09",
								"description": "Mediating agencies"
							},
							{
								"name": "10",
								"value": "10",
								"description": "only `exemption_reason: NO_SUJETA_ART_7_9`, on a `STANDARD` invoice whose"
							},
							{
								"name": "11",
								"value": "11",
								"description": "Local rental"
							},
							{
								"name": "14",
								"value": "14",
								"description": "VAT pending in certifications (not accepted, see below)"
							},
							{
								"name": "15",
								"value": "15",
								"description": "VAT pending successive tract"
							},
							{
								"name": "17",
								"value": "17",
								"description": "OSS and IOSS"
							},
							{
								"name": "18",
								"value": "18",
								"description": "Equivalence surcharge"
							},
							{
								"name": "19",
								"value": "19",
								"description": "REAGYP"
							},
							{
								"name": "20",
								"value": "20",
								"description": "Simplified regime"
							}
						],
						"default": "",
						"required": false
					},
					{
						"name": "equivalence_surcharge_rate",
						"apiName": "equivalence_surcharge_rate",
						"displayName": "Equivalence Surcharge Rate",
						"description": "Equivalence surcharge percentage in decimal format, one of the values AEAT accepts",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "0%",
								"value": 0
							},
							{
								"name": "0.26%",
								"value": 0.26
							},
							{
								"name": "0.5%",
								"value": 0.5
							},
							{
								"name": "0.62%",
								"value": 0.62
							},
							{
								"name": "1%",
								"value": 1
							},
							{
								"name": "1.4%",
								"value": 1.4
							},
							{
								"name": "1.75%",
								"value": 1.75
							},
							{
								"name": "5.2%",
								"value": 5.2
							}
						],
						"default": ""
					},
					{
						"name": "irpf_rate",
						"apiName": "irpf_rate",
						"displayName": "IRPF Rate",
						"description": "IRPF withholding rate for this line",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "0%",
								"value": 0
							},
							{
								"name": "1%",
								"value": 1
							},
							{
								"name": "2%",
								"value": 2
							},
							{
								"name": "2.8%",
								"value": 2.8
							},
							{
								"name": "6%",
								"value": 6
							},
							{
								"name": "7%",
								"value": 7
							},
							{
								"name": "7.6%",
								"value": 7.6
							},
							{
								"name": "9.5%",
								"value": 9.5
							},
							{
								"name": "15%",
								"value": 15
							},
							{
								"name": "19%",
								"value": 19
							},
							{
								"name": "24%",
								"value": 24
							}
						],
						"default": ""
					},
					{
						"name": "exemption_reason",
						"apiName": "exemption_reason",
						"displayName": "Exemption Reason",
						"description": "Tax exemption reason code per the Spanish VAT Law (Ley 37/1992, LIVA), with the VeriFactu code each one is reported as",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "Exempt — Art. 20 LIVA",
								"value": "EXENTA_ART_20",
								"description": "exempt, art. 20 (domestic operations such as medical, educational,"
							},
							{
								"name": "Exempt — Art. 21 LIVA",
								"value": "EXENTA_ART_21",
								"description": "exempt, art. 21 (exports of goods). E2."
							},
							{
								"name": "Exempt — Art. 22 LIVA",
								"value": "EXENTA_ART_22",
								"description": "exempt, art. 22 (operations treated as exports). E3."
							},
							{
								"name": "Exempt — Art. 24 LIVA",
								"value": "EXENTA_ART_24",
								"description": "exempt, art. 24 (free zones, warehouses and customs regimes). E4."
							},
							{
								"name": "Exempt — Art. 25 LIVA",
								"value": "EXENTA_ART_25",
								"description": "exempt, art. 25 (intra-community supplies of goods). E5."
							},
							{
								"name": "Exempt — Art. 26 LIVA",
								"value": "EXENTA_ART_26",
								"description": "exempt, art. 26 (intra-community acquisitions of goods)."
							},
							{
								"name": "Exempt — Art. 140 LIVA",
								"value": "EXENTA_ART_140",
								"description": "investment gold exemption, art. 140 bis (usually with `regime_key`"
							},
							{
								"name": "Not Subject to VAT — Art. 7.9 LIVA",
								"value": "NO_SUJETA_ART_7_9",
								"description": "not subject under art. 7 (such as the transfer of a business as"
							},
							{
								"name": "Not Subject to VAT — Outside the Spanish VAT Territory",
								"value": "NO_SUJETA_LOCALIZACION",
								"description": "not subject by the place-of-supply rules (intra-community"
							},
							{
								"name": "Reverse Charge — Art. 84.2.a LIVA",
								"value": "ISP_ART_84_2_A"
							},
							{
								"name": "Reverse Charge — Art. 84.2.b LIVA",
								"value": "ISP_ART_84_2_B"
							},
							{
								"name": "Reverse Charge — Art. 84.2.c LIVA",
								"value": "ISP_ART_84_2_C"
							},
							{
								"name": "Reverse Charge — Art. 84.2.d LIVA",
								"value": "ISP_ART_84_2_D"
							},
							{
								"name": "Reverse Charge — Art. 84.2.e LIVA",
								"value": "ISP_ART_84_2_E"
							},
							{
								"name": "Reverse Charge — Art. 84.2.f LIVA",
								"value": "ISP_ART_84_2_F"
							},
							{
								"name": "Reverse Charge — Art. 84.2.g LIVA",
								"value": "ISP_ART_84_2_G",
								"description": "reverse charge of letter g) (silver, platinum, palladium, mobile phones,"
							},
							{
								"name": "Special Regime — Art. 129 LIVA",
								"value": "REGIMEN_ART_129"
							},
							{
								"name": "Special Regime — Art. 135 LIVA",
								"value": "REGIMEN_ART_135"
							},
							{
								"name": "Special Regime — Art. 141 LIVA",
								"value": "REGIMEN_ART_141"
							},
							{
								"name": "Special Regime — Art. 154 LIVA",
								"value": "REGIMEN_ART_154"
							},
							{
								"name": "Special Regime — Art. 163 Decies LIVA",
								"value": "REGIMEN_ART_163_DECIES"
							},
							{
								"name": "Other",
								"value": "OTRO",
								"description": "any other provision. Requires the text in `exemption_reason_text`. E6."
							}
						],
						"default": ""
					},
					{
						"name": "exemption_reason_text",
						"apiName": "exemption_reason_text",
						"displayName": "Exemption Reason Text",
						"description": "Format: max 500 characters",
						"validation": {
							"maxLength": 500
						},
						"type": "string",
						"default": ""
					},
					{
						"name": "line_type",
						"apiName": "line_type",
						"displayName": "Line Type",
						"description": "Fiscal line type",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "NORMAL",
								"value": "NORMAL"
							},
							{
								"name": "SUPLIDO",
								"value": "SUPLIDO"
							}
						],
						"default": ""
					},
					{
						"name": "nature",
						"apiName": "nature",
						"displayName": "Nature",
						"description": "Whether the line is a supply of goods or a provision of services",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "GOODS",
								"value": "GOODS"
							},
							{
								"name": "SERVICES",
								"value": "SERVICES"
							}
						],
						"default": ""
					},
					{
						"name": "source_invoice_reference",
						"apiName": "source_invoice_reference",
						"displayName": "Source Invoice Reference",
						"description": "Reference to the original invoice issued by the third party in the client's name (max 50 characters)",
						"validation": {
							"maxLength": 50
						},
						"type": "string",
						"default": ""
					},
					{
						"name": "source_invoice_ids",
						"apiName": "source_invoice_ids",
						"displayName": "Source Invoice IDs",
						"description": "Ids of the issued invoices that make up the SUPLIDO (UUID)",
						"type": "string",
						"validation": {
							"format": "uuid"
						},
						"multipleValues": true,
						"default": []
					}
				],
				"multipleValues": true,
				"default": {}
			},
			{
				"name": "payment_info",
				"apiName": "payment_info",
				"displayName": "Payment Info",
				"description": "Replaces the payment information when present (sets method/IBAN/SWIFT/term days)",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "method",
						"apiName": "method",
						"displayName": "Method",
						"description": "Preferred payment method",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "NONE",
								"value": "NONE"
							},
							{
								"name": "BANK TRANSFER",
								"value": "BANK_TRANSFER"
							},
							{
								"name": "CARD",
								"value": "CARD"
							},
							{
								"name": "CASH",
								"value": "CASH"
							},
							{
								"name": "CHECK",
								"value": "CHECK"
							},
							{
								"name": "DIRECT DEBIT",
								"value": "DIRECT_DEBIT"
							},
							{
								"name": "BIZUM",
								"value": "BIZUM"
							},
							{
								"name": "OTHER",
								"value": "OTHER"
							}
						],
						"default": ""
					},
					{
						"name": "iban",
						"apiName": "iban",
						"displayName": "IBAN",
						"description": "IBAN (International Bank Account Number) (min 15 characters, max 34 characters)",
						"validation": {
							"pattern": "^[A-Z]{2}\\d{2}[A-Z0-9]{1,30}$",
							"minLength": 15,
							"maxLength": 34
						},
						"type": "string",
						"default": "",
						"placeholder": "ES1234567890123456789012"
					},
					{
						"name": "swift",
						"apiName": "swift",
						"displayName": "SWIFT",
						"description": "SWIFT/BIC code (min 8 characters, max 11 characters)",
						"validation": {
							"pattern": "^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$",
							"minLength": 8,
							"maxLength": 11
						},
						"type": "string",
						"default": "",
						"placeholder": "ABCDESMMXXX"
					},
					{
						"name": "payment_term_days",
						"apiName": "payment_term_days",
						"displayName": "Payment Term Days",
						"description": "Payment term in days (between 0 and 365)",
						"validation": {
							"minimum": 0,
							"maximum": 365
						},
						"type": "number",
						"default": 0,
						"numberPrecision": 0
					}
				],
				"default": {}
			},
			{
				"name": "notes",
				"apiName": "notes",
				"displayName": "Notes",
				"type": "string",
				"default": ""
			},
			{
				"name": "custom_fields",
				"apiName": "custom_fields",
				"displayName": "Custom Fields",
				"description": "Replaces the custom fields of the invoice as a whole: the list sent becomes the new list",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "key",
						"apiName": "key",
						"displayName": "Key",
						"description": "Identifier of the custom field within the company, chosen when the field is created: lowercase letters, digits and `_`, up to 64 characters (max 64 characters)",
						"required": true,
						"validation": {
							"pattern": "^[a-z0-9_]{1,64}$",
							"minLength": 1,
							"maxLength": 64
						},
						"type": "string",
						"default": "",
						"placeholder": "store"
					},
					{
						"name": "value",
						"apiName": "value",
						"displayName": "Value",
						"description": "Text of the value (max 255 characters)",
						"required": true,
						"validation": {
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "Main Street 12"
					}
				],
				"multipleValues": true,
				"default": {}
			},
			{
				"name": "options",
				"apiName": "options",
				"displayName": "Options",
				"description": "Processing options for the draft",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "send_automatically",
						"apiName": "send_automatically",
						"displayName": "Send Automatically",
						"description": "Whether the invoice should be auto-emailed after issuing",
						"type": "boolean",
						"default": false
					},
					{
						"name": "email_config_recipients",
						"apiName": "email_config.recipients",
						"displayName": "Email Config Recipients",
						"description": "List of recipient emails (at least 1 required) (min 5 characters, max 255 characters)",
						"validation": {
							"pattern": "^[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+@[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+\\.[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+$",
							"minLength": 5,
							"maxLength": 255,
							"minItems": 1
						},
						"type": "string",
						"multipleValues": true,
						"default": [],
						"required": false,
						"groupRequired": true
					},
					{
						"name": "email_config_cc",
						"apiName": "email_config.cc",
						"displayName": "Email Config CC",
						"description": "List of CC emails (optional) (min 5 characters, max 255 characters)",
						"type": "string",
						"validation": {
							"pattern": "^[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+@[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+\\.[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+$",
							"minLength": 5,
							"maxLength": 255
						},
						"multipleValues": true,
						"default": [],
						"required": false
					},
					{
						"name": "email_config_subject",
						"apiName": "email_config.subject",
						"displayName": "Email Config Subject",
						"description": "Custom email subject (optional) (max 200 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 200
						},
						"type": "string",
						"default": "",
						"placeholder": "Invoice 2025/0001 - Web development services",
						"required": false
					},
					{
						"name": "email_config_message",
						"apiName": "email_config.message",
						"displayName": "Email Config Message",
						"description": "Body of the email for this invoice (max 2000 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 2000
						},
						"type": "string",
						"default": "",
						"placeholder": "Dear customer, please find attached the invoice for the services provided. Thank you for your trust.",
						"required": false
					}
				],
				"default": {}
			}
		],
		"filters": [],
		"optionalCollectionName": "updateFields",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "invoice",
		"operation": "delete",
		"displayName": "Delete",
		"action": "Delete a draft or scheduled invoice, or a proforma",
		"description": "Deletes a draft or scheduled invoice, or an `ACTIVE` proforma, of this company; the record is marked as deleted rather than removed",
		"operationId": "deleteCompanyInvoice",
		"method": "DELETE",
		"path": "/v1/companies/{company_id}/invoices/{invoice_id}",
		"pathParams": [
			{
				"name": "invoiceId",
				"apiName": "invoice_id",
				"displayName": "Invoice ID",
				"description": "Invoice ID",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": "",
				"placeholder": "550e8400-e29b-41d4-a716-446655440000"
			}
		],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "invoice",
		"operation": "duplicate",
		"displayName": "Duplicate",
		"action": "Derive a draft invoice from an existing one",
		"description": "Creates a draft invoice by copying an existing invoice of this company, named in `from_invoice_id`",
		"operationId": "createCompanyInvoiceDerivation",
		"method": "POST",
		"path": "/v1/companies/{company_id}/invoices/derivations",
		"pathParams": [],
		"requiredFields": [
			{
				"name": "from_invoice_id",
				"apiName": "from_invoice_id",
				"displayName": "From Invoice ID",
				"description": "Invoice this one is derived from (UUID)",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": "",
				"placeholder": "550e8400-e29b-41d4-a716-446655440000"
			},
			{
				"name": "mode",
				"apiName": "mode",
				"displayName": "Mode",
				"description": "How to derive the new invoice from `from_invoice_id`",
				"required": true,
				"type": "options",
				"options": [
					{
						"name": "DUPLICATE",
						"value": "DUPLICATE"
					}
				],
				"default": "DUPLICATE"
			}
		],
		"optionalFields": [
			{
				"name": "series_id",
				"apiName": "series_id",
				"displayName": "Series ID",
				"description": "Series for the new draft",
				"validation": {
					"format": "uuid"
				},
				"type": "options",
				"loadOptionsMethod": "getSeries",
				"default": ""
			},
			{
				"name": "notes",
				"apiName": "notes",
				"displayName": "Notes",
				"description": "Observations for the new draft (max 2000 characters)",
				"validation": {
					"maxLength": 2000
				},
				"type": "string",
				"default": ""
			}
		],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "invoice",
		"operation": "issue",
		"displayName": "Issue",
		"action": "Issue an invoice",
		"description": "Issues a draft invoice of this company: assigns its definitive number from the series and makes it immutable",
		"operationId": "issueCompanyInvoice",
		"method": "POST",
		"path": "/v1/companies/{company_id}/invoices/{invoice_id}/issue",
		"pathParams": [
			{
				"name": "invoiceId",
				"apiName": "invoice_id",
				"displayName": "Invoice ID",
				"description": "Invoice ID",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": "",
				"placeholder": "550e8400-e29b-41d4-a716-446655440000"
			}
		],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [
			{
				"name": "wait_for_pdf",
				"apiName": "wait_for_pdf",
				"displayName": "Wait For PDF",
				"description": "If `true`, waits for PDF generation and returns the URL in the response",
				"type": "boolean",
				"default": false
			},
			{
				"name": "attach_source_invoices",
				"apiName": "attach_source_invoices",
				"displayName": "Attach Source Invoices",
				"description": "Only applies when the invoice has automatic email sending enabled",
				"type": "boolean",
				"default": false
			}
		],
		"optionalCollectionName": "options",
		"queryParamNames": [
			"wait_for_pdf",
			"attach_source_invoices"
		],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "invoice",
		"operation": "void",
		"displayName": "Void",
		"action": "Void an issued invoice",
		"description": "Voids an issued invoice of this company that was issued by mistake",
		"operationId": "voidCompanyInvoice",
		"method": "POST",
		"path": "/v1/companies/{company_id}/invoices/{invoice_id}/void",
		"pathParams": [
			{
				"name": "invoiceId",
				"apiName": "invoice_id",
				"displayName": "Invoice ID",
				"description": "Invoice ID",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": "",
				"placeholder": "550e8400-e29b-41d4-a716-446655440000"
			}
		],
		"requiredFields": [
			{
				"name": "reason",
				"apiName": "reason",
				"displayName": "Reason",
				"description": "Void reason (minimum 10 characters); it is fiscal data (min 10 characters, max 500 characters)",
				"required": true,
				"validation": {
					"minLength": 10,
					"maxLength": 500
				},
				"type": "string",
				"default": "",
				"placeholder": "Duplicate of invoice F-2026-0142, issued twice by mistake"
			}
		],
		"optionalFields": [
			{
				"name": "issued_in_error",
				"apiName": "issued_in_error",
				"displayName": "Issued In Error",
				"description": "Confirms that the invoice was issued by mistake: the operation it describes never took place, it was a test, or it is an accidental duplicate",
				"type": "boolean",
				"default": false
			},
			{
				"name": "void_date",
				"apiName": "void_date",
				"displayName": "Void Date",
				"description": "**Deprecated.** The void is recorded with the instant it actually takes place, returned as `voided_at` on the invoice: a void cannot be dated by the caller, and this value never changes `voided_at` (YYYY-MM-DD)",
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": "",
				"placeholder": "2025-01-20"
			}
		],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "invoice",
		"operation": "createCorrective",
		"displayName": "Create Corrective",
		"action": "Create a corrective invoice",
		"description": "Issues a corrective invoice that amends the invoice in the path",
		"operationId": "createCompanyCorrectiveInvoice",
		"method": "POST",
		"path": "/v1/companies/{company_id}/invoices/{invoice_id}/corrective",
		"pathParams": [
			{
				"name": "invoiceId",
				"apiName": "invoice_id",
				"displayName": "Invoice ID",
				"description": "Invoice ID",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": "",
				"placeholder": "550e8400-e29b-41d4-a716-446655440000"
			}
		],
		"requiredFields": [
			{
				"name": "rectification_type",
				"apiName": "rectification_type",
				"displayName": "Rectification Type",
				"description": "Type of rectification applied to a corrective invoice: - TOTAL: Rectifies everything still invoiced on the original, its live correctives included (status → VOIDED) - PARTIAL: Partially corrects the original invoice (status → RECTIFIED) A simplified invoice already exchanged stays `VOIDED` with `...",
				"required": true,
				"type": "options",
				"options": [
					{
						"name": "TOTAL",
						"value": "TOTAL",
						"description": "Rectifies everything still invoiced on the original, its live correctives included (status → VOIDED)"
					},
					{
						"name": "PARTIAL",
						"value": "PARTIAL",
						"description": "Partially corrects the original invoice (status → RECTIFIED)"
					}
				],
				"default": "TOTAL"
			},
			{
				"name": "rectification_code",
				"apiName": "rectification_code",
				"displayName": "Rectification Code",
				"description": "Rectification codes according to VeriFactu regulations (AEAT): - R1: Error founded in law and Art",
				"required": true,
				"type": "options",
				"options": [
					{
						"name": "R1",
						"value": "R1",
						"description": "Error founded in law and Art. 80 One, Two and Six LIVA"
					},
					{
						"name": "R2",
						"value": "R2",
						"description": "Article 80 Three LIVA (Bankruptcy proceedings)"
					},
					{
						"name": "R3",
						"value": "R3",
						"description": "Article 80 Four LIVA (Uncollectable debts)"
					},
					{
						"name": "R4",
						"value": "R4",
						"description": "Other causes"
					},
					{
						"name": "R5",
						"value": "R5",
						"description": "Corrective of a simplified invoice - ONLY for simplified invoices"
					}
				],
				"default": "R1"
			},
			{
				"name": "reason_invoice_createCorrective",
				"apiName": "reason",
				"displayName": "Reason",
				"description": "Detailed reason for rectification (minimum 10 characters) (min 10 characters, max 1000 characters)",
				"required": true,
				"validation": {
					"minLength": 10,
					"maxLength": 1000
				},
				"type": "string",
				"default": "",
				"placeholder": "Amount correction due to calculation error in hours worked during the project"
			}
		],
		"optionalFields": [
			{
				"name": "lines",
				"apiName": "lines",
				"displayName": "Lines",
				"description": "**TOTAL**: not accepted",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "description",
						"apiName": "description",
						"displayName": "Description",
						"description": "Concept description (max 2000 characters)",
						"validation": {
							"maxLength": 2000
						},
						"type": "string",
						"default": "",
						"placeholder": "Adjustment for incorrectly invoiced hours"
					},
					{
						"name": "quantity",
						"apiName": "quantity",
						"displayName": "Quantity",
						"description": "Quantity (can be negative for corrective invoices)",
						"required": true,
						"type": "number",
						"default": 0
					},
					{
						"name": "unit",
						"apiName": "unit",
						"displayName": "Unit",
						"type": "string",
						"default": "",
						"placeholder": "hours"
					},
					{
						"name": "price_mode",
						"apiName": "price_mode",
						"displayName": "Price Given As",
						"description": "Which figure you are stating for this line. BeeL works the other two out.",
						"type": "options",
						"uiOnly": true,
						"options": [
							{
								"name": "Unit Price",
								"value": "unit_price",
								"description": "Price per unit, before taxes — the usual case"
							},
							{
								"name": "Line Total Without Tax",
								"value": "total_excluding_tax",
								"description": "You know the taxable base and want it respected exactly"
							},
							{
								"name": "Line Total With Tax",
								"value": "total_including_tax",
								"description": "You know what the customer pays and want the base worked back from it"
							}
						],
						"default": "unit_price"
					},
					{
						"name": "unit_price",
						"apiName": "unit_price",
						"displayName": "Unit Price",
						"description": "Unit price before taxes (can be negative in corrective invoices) (max 999999.9999)",
						"validation": {
							"maximum": 999999.9999
						},
						"type": "number",
						"default": 0,
						"showWhen": {
							"field": "price_mode",
							"values": [
								"unit_price"
							]
						}
					},
					{
						"name": "total_excluding_tax",
						"apiName": "total_excluding_tax",
						"displayName": "Total Excluding Tax",
						"description": "Declared line total excluding taxes (total-declared mode, e.g (max 99999999.99)",
						"validation": {
							"maximum": 99999999.99
						},
						"type": "number",
						"default": 0,
						"showWhen": {
							"field": "price_mode",
							"values": [
								"total_excluding_tax"
							]
						}
					},
					{
						"name": "total_including_tax",
						"apiName": "total_including_tax",
						"displayName": "Total Including Tax",
						"description": "Declared line total including taxes (tax-inclusive total-declared mode): what the customer paid for this line — taxable base + VAT + equivalence surcharge (max 99999999.99)",
						"validation": {
							"maximum": 99999999.99
						},
						"type": "number",
						"default": 0,
						"showWhen": {
							"field": "price_mode",
							"values": [
								"total_including_tax"
							]
						}
					},
					{
						"name": "discount_percentage",
						"apiName": "discount_percentage",
						"displayName": "Discount Percentage",
						"description": "Format: between 0 and 100",
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "number",
						"default": 0
					},
					{
						"name": "main_tax_type",
						"apiName": "main_tax.type",
						"displayName": "Main Tax Type",
						"description": "Tax type by territory: - IVA: Iberian Peninsula and Balearic Islands (4%, 10%, 21%; 2%, 5% and 7.5% only on operations of their period) - IGIC: Canary Islands (0%, 3%, 5%, 7%, 9.5%, 15%, 20%) - IPSI: Ceuta and Melilla (0.5%, 1%, 2%, 4%, 8%, 10%) - OTHER: Configurable 0%-100% Under IVA and IPSI, 0...",
						"type": "options",
						"options": [
							{
								"name": "IVA",
								"value": "IVA",
								"description": "Iberian Peninsula and Balearic Islands (4%, 10%, 21%; 2%, 5% and 7.5% only on operations of their period)"
							},
							{
								"name": "IGIC",
								"value": "IGIC",
								"description": "Canary Islands (0%, 3%, 5%, 7%, 9.5%, 15%, 20%)"
							},
							{
								"name": "IPSI",
								"value": "IPSI",
								"description": "Ceuta and Melilla (0.5%, 1%, 2%, 4%, 8%, 10%)"
							},
							{
								"name": "OTHER",
								"value": "OTHER",
								"description": "Configurable 0%-100%"
							}
						],
						"default": "IVA",
						"required": false,
						"groupRequired": true
					},
					{
						"name": "main_tax_percentage_IVA",
						"apiName": "main_tax.percentage",
						"displayName": "Main Tax Percentage",
						"description": "Tax percentage (between 0 and 100) — rates allowed for IVA",
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "options",
						"default": 21,
						"required": false,
						"groupRequired": true,
						"options": [
							{
								"name": "0%",
								"value": 0
							},
							{
								"name": "2%",
								"value": 2
							},
							{
								"name": "4%",
								"value": 4
							},
							{
								"name": "5%",
								"value": 5
							},
							{
								"name": "7.5%",
								"value": 7.5
							},
							{
								"name": "10%",
								"value": 10
							},
							{
								"name": "21%",
								"value": 21
							}
						],
						"showWhen": {
							"field": "main_tax_type",
							"values": [
								"IVA"
							]
						}
					},
					{
						"name": "main_tax_percentage_IGIC",
						"apiName": "main_tax.percentage",
						"displayName": "Main Tax Percentage",
						"description": "Tax percentage (between 0 and 100) — rates allowed for IGIC",
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "options",
						"default": 0,
						"required": false,
						"groupRequired": true,
						"options": [
							{
								"name": "0%",
								"value": 0
							},
							{
								"name": "3%",
								"value": 3
							},
							{
								"name": "5%",
								"value": 5
							},
							{
								"name": "7%",
								"value": 7
							},
							{
								"name": "9.5%",
								"value": 9.5
							},
							{
								"name": "15%",
								"value": 15
							},
							{
								"name": "20%",
								"value": 20
							}
						],
						"showWhen": {
							"field": "main_tax_type",
							"values": [
								"IGIC"
							]
						}
					},
					{
						"name": "main_tax_percentage_IPSI",
						"apiName": "main_tax.percentage",
						"displayName": "Main Tax Percentage",
						"description": "Tax percentage (between 0 and 100) — rates allowed for IPSI",
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "options",
						"default": 0.5,
						"required": false,
						"groupRequired": true,
						"options": [
							{
								"name": "0%",
								"value": 0
							},
							{
								"name": "0.5%",
								"value": 0.5
							},
							{
								"name": "1%",
								"value": 1
							},
							{
								"name": "2%",
								"value": 2
							},
							{
								"name": "4%",
								"value": 4
							},
							{
								"name": "8%",
								"value": 8
							},
							{
								"name": "10%",
								"value": 10
							}
						],
						"showWhen": {
							"field": "main_tax_type",
							"values": [
								"IPSI"
							]
						}
					},
					{
						"name": "main_tax_percentage_OTHER",
						"apiName": "main_tax.percentage",
						"displayName": "Main Tax Percentage",
						"description": "Tax percentage (between 0 and 100)",
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "number",
						"default": 0,
						"required": false,
						"groupRequired": true,
						"showWhen": {
							"field": "main_tax_type",
							"values": [
								"OTHER"
							]
						}
					},
					{
						"name": "main_tax_regime_key",
						"apiName": "main_tax.regime_key",
						"displayName": "Main Tax Regime Key",
						"description": "Regime key according to VeriFactu regulations",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "01",
								"value": "01",
								"description": "General regime operation"
							},
							{
								"name": "02",
								"value": "02",
								"description": "Export (IVA and IGIC; not IPSI, whose AEAT list is `01, 08, 11, 18, 19, 20`)"
							},
							{
								"name": "03",
								"value": "03",
								"description": "Used goods, art, antiques (not accepted, see below)"
							},
							{
								"name": "04",
								"value": "04",
								"description": "only reverse charge (an `ISP_ART_84_2_*` reason) or an exemption"
							},
							{
								"name": "05",
								"value": "05",
								"description": "Travel agencies"
							},
							{
								"name": "06",
								"value": "06",
								"description": "Group of entities (not accepted, see below)"
							},
							{
								"name": "07",
								"value": "07",
								"description": "Cash basis"
							},
							{
								"name": "08",
								"value": "08",
								"description": "only `exemption_reason: NO_SUJETA_LOCALIZACION`, at 0 %"
							},
							{
								"name": "09",
								"value": "09",
								"description": "Mediating agencies"
							},
							{
								"name": "10",
								"value": "10",
								"description": "only `exemption_reason: NO_SUJETA_ART_7_9`, on a `STANDARD` invoice whose"
							},
							{
								"name": "11",
								"value": "11",
								"description": "Local rental"
							},
							{
								"name": "14",
								"value": "14",
								"description": "VAT pending in certifications (not accepted, see below)"
							},
							{
								"name": "15",
								"value": "15",
								"description": "VAT pending successive tract"
							},
							{
								"name": "17",
								"value": "17",
								"description": "OSS and IOSS"
							},
							{
								"name": "18",
								"value": "18",
								"description": "Equivalence surcharge"
							},
							{
								"name": "19",
								"value": "19",
								"description": "REAGYP"
							},
							{
								"name": "20",
								"value": "20",
								"description": "Simplified regime"
							}
						],
						"default": "",
						"required": false
					},
					{
						"name": "equivalence_surcharge_rate",
						"apiName": "equivalence_surcharge_rate",
						"displayName": "Equivalence Surcharge Rate",
						"description": "Equivalence surcharge rate for this line of the corrective invoice",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "0%",
								"value": 0
							},
							{
								"name": "0.26%",
								"value": 0.26
							},
							{
								"name": "0.5%",
								"value": 0.5
							},
							{
								"name": "0.62%",
								"value": 0.62
							},
							{
								"name": "1%",
								"value": 1
							},
							{
								"name": "1.4%",
								"value": 1.4
							},
							{
								"name": "1.75%",
								"value": 1.75
							},
							{
								"name": "5.2%",
								"value": 5.2
							}
						],
						"default": ""
					},
					{
						"name": "irpf_rate",
						"apiName": "irpf_rate",
						"displayName": "IRPF Rate",
						"description": "IRPF withholding rate for this line of the corrective invoice",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "0%",
								"value": 0
							},
							{
								"name": "1%",
								"value": 1
							},
							{
								"name": "2%",
								"value": 2
							},
							{
								"name": "2.8%",
								"value": 2.8
							},
							{
								"name": "6%",
								"value": 6
							},
							{
								"name": "7%",
								"value": 7
							},
							{
								"name": "7.6%",
								"value": 7.6
							},
							{
								"name": "9.5%",
								"value": 9.5
							},
							{
								"name": "15%",
								"value": 15
							},
							{
								"name": "19%",
								"value": 19
							},
							{
								"name": "24%",
								"value": 24
							}
						],
						"default": ""
					},
					{
						"name": "exemption_reason",
						"apiName": "exemption_reason",
						"displayName": "Exemption Reason",
						"description": "Tax exemption reason code per the Spanish VAT Law (Ley 37/1992, LIVA), with the VeriFactu code each one is reported as",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "Exempt — Art. 20 LIVA",
								"value": "EXENTA_ART_20",
								"description": "exempt, art. 20 (domestic operations such as medical, educational,"
							},
							{
								"name": "Exempt — Art. 21 LIVA",
								"value": "EXENTA_ART_21",
								"description": "exempt, art. 21 (exports of goods). E2."
							},
							{
								"name": "Exempt — Art. 22 LIVA",
								"value": "EXENTA_ART_22",
								"description": "exempt, art. 22 (operations treated as exports). E3."
							},
							{
								"name": "Exempt — Art. 24 LIVA",
								"value": "EXENTA_ART_24",
								"description": "exempt, art. 24 (free zones, warehouses and customs regimes). E4."
							},
							{
								"name": "Exempt — Art. 25 LIVA",
								"value": "EXENTA_ART_25",
								"description": "exempt, art. 25 (intra-community supplies of goods). E5."
							},
							{
								"name": "Exempt — Art. 26 LIVA",
								"value": "EXENTA_ART_26",
								"description": "exempt, art. 26 (intra-community acquisitions of goods)."
							},
							{
								"name": "Exempt — Art. 140 LIVA",
								"value": "EXENTA_ART_140",
								"description": "investment gold exemption, art. 140 bis (usually with `regime_key`"
							},
							{
								"name": "Not Subject to VAT — Art. 7.9 LIVA",
								"value": "NO_SUJETA_ART_7_9",
								"description": "not subject under art. 7 (such as the transfer of a business as"
							},
							{
								"name": "Not Subject to VAT — Outside the Spanish VAT Territory",
								"value": "NO_SUJETA_LOCALIZACION",
								"description": "not subject by the place-of-supply rules (intra-community"
							},
							{
								"name": "Reverse Charge — Art. 84.2.a LIVA",
								"value": "ISP_ART_84_2_A"
							},
							{
								"name": "Reverse Charge — Art. 84.2.b LIVA",
								"value": "ISP_ART_84_2_B"
							},
							{
								"name": "Reverse Charge — Art. 84.2.c LIVA",
								"value": "ISP_ART_84_2_C"
							},
							{
								"name": "Reverse Charge — Art. 84.2.d LIVA",
								"value": "ISP_ART_84_2_D"
							},
							{
								"name": "Reverse Charge — Art. 84.2.e LIVA",
								"value": "ISP_ART_84_2_E"
							},
							{
								"name": "Reverse Charge — Art. 84.2.f LIVA",
								"value": "ISP_ART_84_2_F"
							},
							{
								"name": "Reverse Charge — Art. 84.2.g LIVA",
								"value": "ISP_ART_84_2_G",
								"description": "reverse charge of letter g) (silver, platinum, palladium, mobile phones,"
							},
							{
								"name": "Special Regime — Art. 129 LIVA",
								"value": "REGIMEN_ART_129"
							},
							{
								"name": "Special Regime — Art. 135 LIVA",
								"value": "REGIMEN_ART_135"
							},
							{
								"name": "Special Regime — Art. 141 LIVA",
								"value": "REGIMEN_ART_141"
							},
							{
								"name": "Special Regime — Art. 154 LIVA",
								"value": "REGIMEN_ART_154"
							},
							{
								"name": "Special Regime — Art. 163 Decies LIVA",
								"value": "REGIMEN_ART_163_DECIES"
							},
							{
								"name": "Other",
								"value": "OTRO",
								"description": "any other provision. Requires the text in `exemption_reason_text`. E6."
							}
						],
						"default": ""
					},
					{
						"name": "exemption_reason_text",
						"apiName": "exemption_reason_text",
						"displayName": "Exemption Reason Text",
						"description": "Format: max 500 characters",
						"validation": {
							"maxLength": 500
						},
						"type": "string",
						"default": ""
					},
					{
						"name": "line_type",
						"apiName": "line_type",
						"displayName": "Line Type",
						"description": "Only `NORMAL` is accepted, which is also what an omitted value means",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "NORMAL",
								"value": "NORMAL"
							},
							{
								"name": "SUPLIDO",
								"value": "SUPLIDO"
							}
						],
						"default": ""
					}
				],
				"multipleValues": true,
				"default": {}
			},
			{
				"name": "circumstance_date",
				"apiName": "circumstance_date",
				"displayName": "Circumstance Date",
				"description": "When the circumstance that causes the rectification took place, if it is one of article 80 of the VAT Act (Ley 37/1992): a discount granted after the sale, an operation cancelled or a price changed after it took place, the customer's insolvency, a bad debt (YYYY-MM-DD)",
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": "",
				"placeholder": "2026-03-10"
			},
			{
				"name": "recipient_is_business",
				"apiName": "recipient_is_business",
				"displayName": "Recipient Is Business",
				"description": "Declares that the recipient acted as a business or professional in the operation being rectified",
				"type": "boolean",
				"default": false
			},
			{
				"name": "notes",
				"apiName": "notes",
				"displayName": "Notes",
				"description": "Additional observations about the rectification (max 1000 characters)",
				"validation": {
					"maxLength": 1000
				},
				"type": "string",
				"default": "",
				"placeholder": "Rectification requested by the customer due to quantity error"
			},
			{
				"name": "series_id",
				"apiName": "series_id",
				"displayName": "Series ID",
				"description": "Series for the corrective invoice",
				"validation": {
					"format": "uuid"
				},
				"type": "options",
				"loadOptionsMethod": "getSeries",
				"default": ""
			},
			{
				"name": "external_ref",
				"apiName": "external_ref",
				"displayName": "External Ref",
				"description": "Client-supplied identifier from an external system (order, cart, contract…) (max 255 characters)",
				"validation": {
					"maxLength": 255
				},
				"type": "string",
				"default": "",
				"placeholder": "ORD-2025-0042"
			},
			{
				"name": "metadata",
				"apiName": "metadata",
				"displayName": "Metadata",
				"description": "Your own key/value pairs to cross-reference this invoice with records in your system (order ids, tenants)",
				"type": "json",
				"default": "{}"
			},
			{
				"name": "recipient",
				"apiName": "recipient",
				"displayName": "Recipient",
				"description": "Only to correct the recipient's data",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "customer_id",
						"apiName": "customer_id",
						"displayName": "Customer ID",
						"description": "UUID of a registered customer",
						"validation": {
							"format": "uuid"
						},
						"type": "options",
						"loadOptionsMethod": "getCustomers",
						"default": ""
					},
					{
						"name": "legal_name",
						"apiName": "legal_name",
						"displayName": "Legal Name",
						"description": "Recipient legal name (max 255 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "My Company Ltd"
					},
					{
						"name": "trade_name",
						"apiName": "trade_name",
						"displayName": "Trade Name",
						"description": "Recipient trade name (optional) (max 255 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "My Company"
					},
					{
						"name": "nif",
						"apiName": "nif",
						"displayName": "NIF",
						"description": "Spanish Tax ID (9 alphanumeric characters) (exactly 9 characters)",
						"validation": {
							"pattern": "^[A-Za-z0-9]{9}$",
							"minLength": 9,
							"maxLength": 9
						},
						"type": "string",
						"default": "",
						"placeholder": "B12345674"
					},
					{
						"name": "alternative_id_type",
						"apiName": "alternative_id.type",
						"displayName": "Alternative ID Type",
						"description": "Identifier type",
						"type": "options",
						"options": [
							{
								"name": "NIF IVA",
								"value": "NIF_IVA"
							},
							{
								"name": "PASSPORT",
								"value": "PASSPORT"
							},
							{
								"name": "COUNTRY ID",
								"value": "COUNTRY_ID"
							},
							{
								"name": "RESIDENCE CERTIFICATE",
								"value": "RESIDENCE_CERTIFICATE"
							},
							{
								"name": "OTHER DOCUMENT",
								"value": "OTHER_DOCUMENT"
							},
							{
								"name": "NOT REGISTERED",
								"value": "NOT_REGISTERED"
							},
							{
								"name": "02",
								"value": "02"
							},
							{
								"name": "03",
								"value": "03"
							},
							{
								"name": "04",
								"value": "04"
							},
							{
								"name": "05",
								"value": "05"
							},
							{
								"name": "06",
								"value": "06"
							},
							{
								"name": "07",
								"value": "07"
							}
						],
						"default": "NIF_IVA",
						"required": false,
						"groupRequired": true
					},
					{
						"name": "alternative_id_number",
						"apiName": "alternative_id.number",
						"displayName": "Alternative ID Number",
						"description": "Identifier number (max 20 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"required": false,
						"groupRequired": true
					},
					{
						"name": "alternative_id_country_code",
						"apiName": "alternative_id.country_code",
						"displayName": "Alternative ID Country Code",
						"description": "ISO 3166-1 alpha-2 code of the country that issued the document (exactly 2 characters)",
						"validation": {
							"pattern": "^[A-Z]{2}$",
							"minLength": 2,
							"maxLength": 2
						},
						"type": "string",
						"default": "",
						"required": false
					},
					{
						"name": "address_street",
						"apiName": "address.street",
						"displayName": "Address Street",
						"description": "Full address (street, number, floor, etc.) - Latin characters only (max 255 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "123 Main Street",
						"required": false,
						"groupRequired": true
					},
					{
						"name": "address_number",
						"apiName": "address.number",
						"displayName": "Address Number",
						"description": "Street number (max 20 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"placeholder": "123",
						"required": false
					},
					{
						"name": "address_floor",
						"apiName": "address.floor",
						"displayName": "Address Floor",
						"description": "Floor or level (max 10 characters)",
						"validation": {
							"maxLength": 10
						},
						"type": "string",
						"default": "",
						"placeholder": "2nd floor, Apt A",
						"required": false
					},
					{
						"name": "address_door",
						"apiName": "address.door",
						"displayName": "Address Door",
						"description": "Door or apartment (max 10 characters)",
						"validation": {
							"maxLength": 10
						},
						"type": "string",
						"default": "",
						"placeholder": "A",
						"required": false
					},
					{
						"name": "address_postal_code",
						"apiName": "address.postal_code",
						"displayName": "Address Postal Code",
						"description": "Postal code (5 digits for Spain, free format for other countries) (max 20 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"placeholder": "28001",
						"required": false,
						"groupRequired": true
					},
					{
						"name": "address_city",
						"apiName": "address.city",
						"displayName": "Address City",
						"description": "City or town - Latin characters only (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Madrid",
						"required": false,
						"groupRequired": true
					},
					{
						"name": "address_province",
						"apiName": "address.province",
						"displayName": "Address Province",
						"description": "Province or state - Latin characters only (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Madrid",
						"required": false
					},
					{
						"name": "address_country",
						"apiName": "address.country",
						"displayName": "Address Country",
						"description": "Country name (in English, Spanish or Catalan) or ISO code. Prefer Country Code; if both are set they must name the same country (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Spain",
						"required": false
					},
					{
						"name": "address_country_code",
						"apiName": "address.country_code",
						"displayName": "Address Country Code",
						"description": "ISO 3166-1 alpha-2 country code: the canonical field that decides the country of the address (exactly 2 characters)",
						"validation": {
							"pattern": "^[A-Z]{2}$",
							"minLength": 2,
							"maxLength": 2
						},
						"type": "string",
						"default": "",
						"placeholder": "ES",
						"required": false
					},
					{
						"name": "phone",
						"apiName": "phone",
						"displayName": "Phone",
						"description": "A phone number as this API accepts it: 9 to 20 characters, and only digits, spaces, dashes, parentheses and an optional leading `+` (min 9 characters, max 20 characters)",
						"validation": {
							"pattern": "^[+]?[0-9\\s\\-\\(\\)]+$",
							"minLength": 9,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"placeholder": "+34 612 345 678"
					},
					{
						"name": "email",
						"apiName": "email",
						"displayName": "Email",
						"description": "Email address (minimum valid email is 5 chars, e.g (min 5 characters, max 255 characters)",
						"validation": {
							"pattern": "^[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+@[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+\\.[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+$",
							"minLength": 5,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "user@example.com"
					}
				],
				"default": {}
			},
			{
				"name": "options",
				"apiName": "options",
				"displayName": "Options",
				"description": "Controls how the invoice is processed after creation",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "issue_directly",
						"apiName": "issue_directly",
						"displayName": "Issue Directly",
						"description": "If `true`, creates the invoice directly as **ISSUED** with a definitive number and PDF",
						"type": "boolean",
						"default": false
					},
					{
						"name": "wait_for_pdf",
						"apiName": "wait_for_pdf",
						"displayName": "Wait For PDF",
						"description": "Only applies when `issue_directly` is `true`",
						"type": "boolean",
						"default": false
					},
					{
						"name": "send_automatically",
						"apiName": "send_automatically",
						"displayName": "Send Automatically",
						"description": "Only applies when `issue_directly` is `true`",
						"type": "boolean",
						"default": false
					},
					{
						"name": "attach_source_invoices",
						"apiName": "attach_source_invoices",
						"displayName": "Attach Source Invoices",
						"description": "Only applies when `send_automatically` is `true`",
						"type": "boolean",
						"default": false
					},
					{
						"name": "email_config_recipients",
						"apiName": "email_config.recipients",
						"displayName": "Email Config Recipients",
						"description": "List of recipient emails (at least 1 required) (min 5 characters, max 255 characters)",
						"validation": {
							"pattern": "^[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+@[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+\\.[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+$",
							"minLength": 5,
							"maxLength": 255,
							"minItems": 1
						},
						"type": "string",
						"multipleValues": true,
						"default": [],
						"required": false,
						"groupRequired": true
					},
					{
						"name": "email_config_cc",
						"apiName": "email_config.cc",
						"displayName": "Email Config CC",
						"description": "List of CC emails (optional) (min 5 characters, max 255 characters)",
						"type": "string",
						"validation": {
							"pattern": "^[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+@[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+\\.[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+$",
							"minLength": 5,
							"maxLength": 255
						},
						"multipleValues": true,
						"default": [],
						"required": false
					},
					{
						"name": "email_config_subject",
						"apiName": "email_config.subject",
						"displayName": "Email Config Subject",
						"description": "Custom email subject (optional) (max 200 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 200
						},
						"type": "string",
						"default": "",
						"placeholder": "Invoice 2025/0001 - Web development services",
						"required": false
					},
					{
						"name": "email_config_message",
						"apiName": "email_config.message",
						"displayName": "Email Config Message",
						"description": "Body of the email for this invoice (max 2000 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 2000
						},
						"type": "string",
						"default": "",
						"placeholder": "Dear customer, please find attached the invoice for the services provided. Thank you for your trust.",
						"required": false
					}
				],
				"default": {}
			}
		],
		"filters": [],
		"optionalCollectionName": "additionalFields",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "invoice",
		"operation": "exchangeSimplified",
		"displayName": "Exchange Simplified",
		"action": "Exchange simplified invoices for a full invoice",
		"description": "Issues a full invoice in exchange for issued simplified invoices, when the customer asks for one with their details (RD 1619/2012, art",
		"operationId": "createCompanySimplifiedExchange",
		"method": "POST",
		"path": "/v1/companies/{company_id}/invoices/simplified-exchanges",
		"pathParams": [],
		"requiredFields": [
			{
				"name": "simplified_invoice_ids",
				"apiName": "simplified_invoice_ids",
				"displayName": "Simplified Invoice IDs",
				"description": "The simplified invoices the full invoice replaces, issued and not voided, exchanged or corrected (UUID)",
				"required": true,
				"validation": {
					"format": "uuid",
					"minItems": 1
				},
				"type": "string",
				"multipleValues": true,
				"default": []
			},
			{
				"name": "recipient",
				"apiName": "recipient",
				"displayName": "Recipient",
				"description": "The customer the full invoice goes to, identified as a standard invoice requires: a registered `customer_id` or inline data with a tax ID and address",
				"required": true,
				"type": "fixedCollection",
				"fields": [
					{
						"name": "customer_id",
						"apiName": "customer_id",
						"displayName": "Customer ID",
						"description": "UUID of a registered customer",
						"validation": {
							"format": "uuid"
						},
						"type": "options",
						"loadOptionsMethod": "getCustomers",
						"default": ""
					},
					{
						"name": "legal_name",
						"apiName": "legal_name",
						"displayName": "Legal Name",
						"description": "Recipient legal name (max 255 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "My Company Ltd"
					},
					{
						"name": "trade_name",
						"apiName": "trade_name",
						"displayName": "Trade Name",
						"description": "Recipient trade name (optional) (max 255 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "My Company"
					},
					{
						"name": "nif",
						"apiName": "nif",
						"displayName": "NIF",
						"description": "Spanish Tax ID (9 alphanumeric characters) (exactly 9 characters)",
						"validation": {
							"pattern": "^[A-Za-z0-9]{9}$",
							"minLength": 9,
							"maxLength": 9
						},
						"type": "string",
						"default": "",
						"placeholder": "B12345674"
					},
					{
						"name": "alternative_id_type",
						"apiName": "alternative_id.type",
						"displayName": "Alternative ID Type",
						"description": "Identifier type",
						"type": "options",
						"options": [
							{
								"name": "NIF IVA",
								"value": "NIF_IVA"
							},
							{
								"name": "PASSPORT",
								"value": "PASSPORT"
							},
							{
								"name": "COUNTRY ID",
								"value": "COUNTRY_ID"
							},
							{
								"name": "RESIDENCE CERTIFICATE",
								"value": "RESIDENCE_CERTIFICATE"
							},
							{
								"name": "OTHER DOCUMENT",
								"value": "OTHER_DOCUMENT"
							},
							{
								"name": "NOT REGISTERED",
								"value": "NOT_REGISTERED"
							},
							{
								"name": "02",
								"value": "02"
							},
							{
								"name": "03",
								"value": "03"
							},
							{
								"name": "04",
								"value": "04"
							},
							{
								"name": "05",
								"value": "05"
							},
							{
								"name": "06",
								"value": "06"
							},
							{
								"name": "07",
								"value": "07"
							}
						],
						"default": "NIF_IVA",
						"required": false,
						"groupRequired": true
					},
					{
						"name": "alternative_id_number",
						"apiName": "alternative_id.number",
						"displayName": "Alternative ID Number",
						"description": "Identifier number (max 20 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"required": false,
						"groupRequired": true
					},
					{
						"name": "alternative_id_country_code",
						"apiName": "alternative_id.country_code",
						"displayName": "Alternative ID Country Code",
						"description": "ISO 3166-1 alpha-2 code of the country that issued the document (exactly 2 characters)",
						"validation": {
							"pattern": "^[A-Z]{2}$",
							"minLength": 2,
							"maxLength": 2
						},
						"type": "string",
						"default": "",
						"required": false
					},
					{
						"name": "address_street",
						"apiName": "address.street",
						"displayName": "Address Street",
						"description": "Full address (street, number, floor, etc.) - Latin characters only (max 255 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "123 Main Street",
						"required": false,
						"groupRequired": true
					},
					{
						"name": "address_number",
						"apiName": "address.number",
						"displayName": "Address Number",
						"description": "Street number (max 20 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"placeholder": "123",
						"required": false
					},
					{
						"name": "address_floor",
						"apiName": "address.floor",
						"displayName": "Address Floor",
						"description": "Floor or level (max 10 characters)",
						"validation": {
							"maxLength": 10
						},
						"type": "string",
						"default": "",
						"placeholder": "2nd floor, Apt A",
						"required": false
					},
					{
						"name": "address_door",
						"apiName": "address.door",
						"displayName": "Address Door",
						"description": "Door or apartment (max 10 characters)",
						"validation": {
							"maxLength": 10
						},
						"type": "string",
						"default": "",
						"placeholder": "A",
						"required": false
					},
					{
						"name": "address_postal_code",
						"apiName": "address.postal_code",
						"displayName": "Address Postal Code",
						"description": "Postal code (5 digits for Spain, free format for other countries) (max 20 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"placeholder": "28001",
						"required": false,
						"groupRequired": true
					},
					{
						"name": "address_city",
						"apiName": "address.city",
						"displayName": "Address City",
						"description": "City or town - Latin characters only (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Madrid",
						"required": false,
						"groupRequired": true
					},
					{
						"name": "address_province",
						"apiName": "address.province",
						"displayName": "Address Province",
						"description": "Province or state - Latin characters only (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Madrid",
						"required": false
					},
					{
						"name": "address_country",
						"apiName": "address.country",
						"displayName": "Address Country",
						"description": "Country name (in English, Spanish or Catalan) or ISO code. Prefer Country Code; if both are set they must name the same country (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Spain",
						"required": false
					},
					{
						"name": "address_country_code",
						"apiName": "address.country_code",
						"displayName": "Address Country Code",
						"description": "ISO 3166-1 alpha-2 country code: the canonical field that decides the country of the address (exactly 2 characters)",
						"validation": {
							"pattern": "^[A-Z]{2}$",
							"minLength": 2,
							"maxLength": 2
						},
						"type": "string",
						"default": "",
						"placeholder": "ES",
						"required": false
					},
					{
						"name": "phone",
						"apiName": "phone",
						"displayName": "Phone",
						"description": "A phone number as this API accepts it: 9 to 20 characters, and only digits, spaces, dashes, parentheses and an optional leading `+` (min 9 characters, max 20 characters)",
						"validation": {
							"pattern": "^[+]?[0-9\\s\\-\\(\\)]+$",
							"minLength": 9,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"placeholder": "+34 612 345 678"
					},
					{
						"name": "email",
						"apiName": "email",
						"displayName": "Email",
						"description": "Email address (minimum valid email is 5 chars, e.g (min 5 characters, max 255 characters)",
						"validation": {
							"pattern": "^[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+@[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+\\.[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+$",
							"minLength": 5,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "user@example.com"
					}
				],
				"default": {}
			}
		],
		"optionalFields": [
			{
				"name": "series_id",
				"apiName": "series_id",
				"displayName": "Series ID",
				"description": "Series of the full invoice",
				"validation": {
					"format": "uuid"
				},
				"type": "options",
				"loadOptionsMethod": "getSeries",
				"default": ""
			},
			{
				"name": "notes",
				"apiName": "notes",
				"displayName": "Notes",
				"description": "Observations printed on the full invoice (max 1000 characters)",
				"validation": {
					"maxLength": 1000
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "options",
				"apiName": "options",
				"displayName": "Options",
				"description": "Controls how the invoice is processed after creation",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "issue_directly",
						"apiName": "issue_directly",
						"displayName": "Issue Directly",
						"description": "If `true`, creates the invoice directly as **ISSUED** with a definitive number and PDF",
						"type": "boolean",
						"default": false
					},
					{
						"name": "wait_for_pdf",
						"apiName": "wait_for_pdf",
						"displayName": "Wait For PDF",
						"description": "Only applies when `issue_directly` is `true`",
						"type": "boolean",
						"default": false
					},
					{
						"name": "send_automatically",
						"apiName": "send_automatically",
						"displayName": "Send Automatically",
						"description": "Only applies when `issue_directly` is `true`",
						"type": "boolean",
						"default": false
					},
					{
						"name": "attach_source_invoices",
						"apiName": "attach_source_invoices",
						"displayName": "Attach Source Invoices",
						"description": "Only applies when `send_automatically` is `true`",
						"type": "boolean",
						"default": false
					},
					{
						"name": "email_config_recipients",
						"apiName": "email_config.recipients",
						"displayName": "Email Config Recipients",
						"description": "List of recipient emails (at least 1 required) (min 5 characters, max 255 characters)",
						"validation": {
							"pattern": "^[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+@[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+\\.[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+$",
							"minLength": 5,
							"maxLength": 255,
							"minItems": 1
						},
						"type": "string",
						"multipleValues": true,
						"default": [],
						"required": false,
						"groupRequired": true
					},
					{
						"name": "email_config_cc",
						"apiName": "email_config.cc",
						"displayName": "Email Config CC",
						"description": "List of CC emails (optional) (min 5 characters, max 255 characters)",
						"type": "string",
						"validation": {
							"pattern": "^[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+@[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+\\.[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+$",
							"minLength": 5,
							"maxLength": 255
						},
						"multipleValues": true,
						"default": [],
						"required": false
					},
					{
						"name": "email_config_subject",
						"apiName": "email_config.subject",
						"displayName": "Email Config Subject",
						"description": "Custom email subject (optional) (max 200 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 200
						},
						"type": "string",
						"default": "",
						"placeholder": "Invoice 2025/0001 - Web development services",
						"required": false
					},
					{
						"name": "email_config_message",
						"apiName": "email_config.message",
						"displayName": "Email Config Message",
						"description": "Body of the email for this invoice (max 2000 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 2000
						},
						"type": "string",
						"default": "",
						"placeholder": "Dear customer, please find attached the invoice for the services provided. Thank you for your trust.",
						"required": false
					}
				],
				"default": {}
			}
		],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "invoice",
		"operation": "setStatus",
		"displayName": "Set Status",
		"action": "Set the status of an invoice",
		"description": "Sets the commercial status of an invoice: `PAID`, `SENT` or, to undo a `SENT` set by mistake, back to `ISSUED`",
		"operationId": "setCompanyInvoiceStatus",
		"method": "PUT",
		"path": "/v1/companies/{company_id}/invoices/{invoice_id}/status",
		"pathParams": [
			{
				"name": "invoiceId",
				"apiName": "invoice_id",
				"displayName": "Invoice ID",
				"description": "Invoice ID",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": "",
				"placeholder": "550e8400-e29b-41d4-a716-446655440000"
			}
		],
		"requiredFields": [
			{
				"name": "status",
				"apiName": "status",
				"displayName": "Status",
				"description": "Target status",
				"required": true,
				"type": "options",
				"options": [
					{
						"name": "ISSUED",
						"value": "ISSUED"
					},
					{
						"name": "SENT",
						"value": "SENT"
					},
					{
						"name": "PAID",
						"value": "PAID"
					}
				],
				"default": "ISSUED"
			}
		],
		"optionalFields": [
			{
				"name": "payment_date",
				"apiName": "payment_date",
				"displayName": "Payment Date",
				"description": "Payment date (YYYY-MM-DD)",
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": "",
				"placeholder": "2025-01-15"
			},
			{
				"name": "payment_method",
				"apiName": "payment_method",
				"displayName": "Payment Method",
				"description": "Payment details object",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "method",
						"apiName": "method",
						"displayName": "Method",
						"description": "Preferred payment method",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "NONE",
								"value": "NONE"
							},
							{
								"name": "BANK TRANSFER",
								"value": "BANK_TRANSFER"
							},
							{
								"name": "CARD",
								"value": "CARD"
							},
							{
								"name": "CASH",
								"value": "CASH"
							},
							{
								"name": "CHECK",
								"value": "CHECK"
							},
							{
								"name": "DIRECT DEBIT",
								"value": "DIRECT_DEBIT"
							},
							{
								"name": "BIZUM",
								"value": "BIZUM"
							},
							{
								"name": "OTHER",
								"value": "OTHER"
							}
						],
						"default": ""
					},
					{
						"name": "iban",
						"apiName": "iban",
						"displayName": "IBAN",
						"description": "IBAN (International Bank Account Number) (min 15 characters, max 34 characters)",
						"validation": {
							"pattern": "^[A-Z]{2}\\d{2}[A-Z0-9]{1,30}$",
							"minLength": 15,
							"maxLength": 34
						},
						"type": "string",
						"default": "",
						"placeholder": "ES1234567890123456789012"
					},
					{
						"name": "swift",
						"apiName": "swift",
						"displayName": "SWIFT",
						"description": "SWIFT/BIC code (min 8 characters, max 11 characters)",
						"validation": {
							"pattern": "^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$",
							"minLength": 8,
							"maxLength": 11
						},
						"type": "string",
						"default": "",
						"placeholder": "ABCDESMMXXX"
					},
					{
						"name": "payment_term_days",
						"apiName": "payment_term_days",
						"displayName": "Payment Term Days",
						"description": "Payment term in days (between 0 and 365)",
						"validation": {
							"minimum": 0,
							"maximum": 365
						},
						"type": "number",
						"default": 0,
						"numberPrecision": 0
					}
				],
				"default": {}
			},
			{
				"name": "sent_at",
				"apiName": "sent_at",
				"displayName": "Sent At",
				"description": "Timestamp for when the invoice was sent (ISO 8601 date-time)",
				"validation": {
					"format": "date-time"
				},
				"type": "string",
				"default": "",
				"placeholder": "2025-01-29T18:45:00Z"
			}
		],
		"filters": [],
		"optionalCollectionName": "updateFields",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "invoice",
		"operation": "getSchedule",
		"displayName": "Get Schedule",
		"action": "Get the scheduling of an invoice",
		"description": "Returns the date and generation mode currently scheduled for this invoice",
		"operationId": "getCompanyInvoiceSchedule",
		"method": "GET",
		"path": "/v1/companies/{company_id}/invoices/{invoice_id}/schedule",
		"pathParams": [
			{
				"name": "invoiceId",
				"apiName": "invoice_id",
				"displayName": "Invoice ID",
				"description": "Invoice ID",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": "",
				"placeholder": "550e8400-e29b-41d4-a716-446655440000"
			}
		],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "invoice",
		"operation": "schedule",
		"displayName": "Schedule",
		"action": "Schedule an invoice",
		"description": "Replaces the scheduling of a draft invoice, whether it had one or not, moving it to `SCHEDULED`",
		"operationId": "setCompanyInvoiceSchedule",
		"method": "PUT",
		"path": "/v1/companies/{company_id}/invoices/{invoice_id}/schedule",
		"pathParams": [
			{
				"name": "invoiceId",
				"apiName": "invoice_id",
				"displayName": "Invoice ID",
				"description": "Invoice ID",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": "",
				"placeholder": "550e8400-e29b-41d4-a716-446655440000"
			}
		],
		"requiredFields": [
			{
				"name": "scheduled_for",
				"apiName": "scheduled_for",
				"displayName": "Scheduled For",
				"description": "Date on which the invoice should be processed (YYYY-MM-DD)",
				"required": true,
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": "",
				"placeholder": "2025-02-15"
			},
			{
				"name": "generation_mode",
				"apiName": "generation_mode",
				"displayName": "Generation Mode",
				"description": "Action to perform when processing a scheduled invoice: - DRAFT: Create as draft for manual review - ISSUE_AND_SEND: Issue and send automatically via email, as `send_automatically` in `InvoiceProcessingOptions` explains",
				"required": true,
				"type": "options",
				"options": [
					{
						"name": "DRAFT",
						"value": "DRAFT",
						"description": "Create as draft for manual review"
					},
					{
						"name": "ISSUE AND SEND",
						"value": "ISSUE_AND_SEND",
						"description": "Issue and send automatically via email, as `send_automatically` in"
					}
				],
				"default": "DRAFT"
			}
		],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "updateFields",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "invoice",
		"operation": "unschedule",
		"displayName": "Unschedule",
		"action": "Remove the scheduling of an invoice",
		"description": "Removes the scheduling of an invoice, returning it to a plain draft",
		"operationId": "deleteCompanyInvoiceSchedule",
		"method": "DELETE",
		"path": "/v1/companies/{company_id}/invoices/{invoice_id}/schedule",
		"pathParams": [
			{
				"name": "invoiceId",
				"apiName": "invoice_id",
				"displayName": "Invoice ID",
				"description": "Invoice ID",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": "",
				"placeholder": "550e8400-e29b-41d4-a716-446655440000"
			}
		],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "invoice",
		"operation": "updateSchedule",
		"displayName": "Update Schedule",
		"action": "Update the scheduling of an invoice",
		"description": "Updates only the fields present in the body of the scheduling of an invoice that is already `SCHEDULED`; it never creates a scheduling",
		"operationId": "patchCompanyInvoiceSchedule",
		"method": "PATCH",
		"path": "/v1/companies/{company_id}/invoices/{invoice_id}/schedule",
		"pathParams": [
			{
				"name": "invoiceId",
				"apiName": "invoice_id",
				"displayName": "Invoice ID",
				"description": "Invoice ID",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": "",
				"placeholder": "550e8400-e29b-41d4-a716-446655440000"
			}
		],
		"requiredFields": [],
		"optionalFields": [
			{
				"name": "scheduled_for",
				"apiName": "scheduled_for",
				"displayName": "Scheduled For",
				"description": "New date on which the invoice should be processed (YYYY-MM-DD)",
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": "",
				"placeholder": "2025-02-15"
			},
			{
				"name": "generation_mode",
				"apiName": "generation_mode",
				"displayName": "Generation Mode",
				"description": "New generation mode",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "DRAFT",
						"value": "DRAFT"
					},
					{
						"name": "ISSUE AND SEND",
						"value": "ISSUE_AND_SEND"
					}
				],
				"default": ""
			}
		],
		"filters": [],
		"optionalCollectionName": "updateFields",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "invoice",
		"operation": "send",
		"displayName": "Send",
		"action": "Send an invoice by email",
		"description": "Sends the invoice by email, attaching its PDF by default",
		"operationId": "sendCompanyInvoice",
		"method": "POST",
		"path": "/v1/companies/{company_id}/invoices/{invoice_id}/send",
		"pathParams": [
			{
				"name": "invoiceId",
				"apiName": "invoice_id",
				"displayName": "Invoice ID",
				"description": "Invoice ID",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": "",
				"placeholder": "550e8400-e29b-41d4-a716-446655440000"
			}
		],
		"requiredFields": [],
		"optionalFields": [
			{
				"name": "recipients",
				"apiName": "recipients",
				"displayName": "Recipients",
				"description": "Recipients of the email (min 5 characters, max 255 characters)",
				"type": "string",
				"validation": {
					"pattern": "^[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+@[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+\\.[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+$",
					"minLength": 5,
					"maxLength": 255
				},
				"multipleValues": true,
				"default": []
			},
			{
				"name": "cc",
				"apiName": "cc",
				"displayName": "CC",
				"description": "CC recipients (min 5 characters, max 255 characters)",
				"type": "string",
				"validation": {
					"pattern": "^[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+@[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+\\.[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+$",
					"minLength": 5,
					"maxLength": 255
				},
				"multipleValues": true,
				"default": []
			},
			{
				"name": "subject",
				"apiName": "subject",
				"displayName": "Subject",
				"description": "Email subject (max 200 characters)",
				"validation": {
					"minLength": 1,
					"maxLength": 200
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "message",
				"apiName": "message",
				"displayName": "Message",
				"description": "Body of the email (max 2000 characters)",
				"validation": {
					"minLength": 1,
					"maxLength": 2000
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "attach_pdf",
				"apiName": "attach_pdf",
				"displayName": "Attach PDF",
				"type": "boolean",
				"default": true
			},
			{
				"name": "attach_source_invoices",
				"apiName": "attach_source_invoices",
				"displayName": "Attach Source Invoices",
				"description": "Attach a ZIP archive (`suplidos_<invoice-number>.zip`) containing the PDFs of the source invoices referenced by the invoice's SUPLIDO consolidation lines (`source_invoice_ids`)",
				"type": "boolean",
				"default": false
			},
			{
				"name": "language",
				"apiName": "language",
				"displayName": "Language",
				"description": "Language of the email",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "Es",
						"value": "es"
					},
					{
						"name": "En",
						"value": "en"
					},
					{
						"name": "Ca",
						"value": "ca"
					}
				],
				"default": ""
			}
		],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "invoice",
		"operation": "convertToInvoice",
		"displayName": "Convert To Invoice",
		"action": "Convert a proforma into an invoice",
		"description": "Converts an accepted proforma of this company into a `STANDARD` draft invoice, linked back through `source_proforma_id`, or issues it in the same call with `issue`",
		"operationId": "convertCompanyProformaToInvoice",
		"method": "POST",
		"path": "/v1/companies/{company_id}/invoices/{invoice_id}/convert-to-invoice",
		"pathParams": [
			{
				"name": "invoiceId",
				"apiName": "invoice_id",
				"displayName": "Invoice ID",
				"description": "Invoice ID",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": "",
				"placeholder": "550e8400-e29b-41d4-a716-446655440000"
			}
		],
		"requiredFields": [],
		"optionalFields": [
			{
				"name": "issue",
				"apiName": "issue",
				"displayName": "Issue",
				"description": "If `true`, emit the resulting invoice atomically in the same act (assigns a fiscal number and runs the quota/ledger/VeriFactu→PDF flow)",
				"type": "boolean",
				"default": false
			}
		],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "invoice",
		"operation": "getPreview",
		"displayName": "Get Preview",
		"action": "Get the preview image URL of an invoice",
		"description": "Returns a temporary pre-signed URL, valid for five minutes, to a PNG preview image of the invoice, suitable for inline rendering",
		"operationId": "getCompanyInvoicePreview",
		"method": "GET",
		"path": "/v1/companies/{company_id}/invoices/{invoice_id}/preview",
		"pathParams": [
			{
				"name": "invoiceId",
				"apiName": "invoice_id",
				"displayName": "Invoice ID",
				"description": "Invoice ID",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": "",
				"placeholder": "550e8400-e29b-41d4-a716-446655440000"
			}
		],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "invoice",
		"operation": "getVerifactuRecords",
		"displayName": "Get VeriFactu Records",
		"action": "List the VeriFactu records of an invoice",
		"description": "Returns the VeriFactu records of this invoice with their status, ordered by `registered_at`: the registration first and, if the invoice was voided, its cancellation",
		"operationId": "listCompanyInvoiceVerifactuRecords",
		"method": "GET",
		"path": "/v1/companies/{company_id}/invoices/{invoice_id}/verifactu-records",
		"pathParams": [
			{
				"name": "invoiceId",
				"apiName": "invoice_id",
				"displayName": "Invoice ID",
				"description": "Invoice ID",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": "",
				"placeholder": "550e8400-e29b-41d4-a716-446655440000"
			}
		],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "invoice",
		"operation": "getComplianceSubmissions",
		"displayName": "Get Compliance Submissions",
		"action": "List the compliance submissions of an invoice",
		"description": "Returns every submission of this invoice to the tax systems it is owed to, VeriFactu included, ordered by `submitted_at`, except an `SII` or `VERIFACTU` one replaced while in progress",
		"operationId": "listCompanyInvoiceComplianceSubmissions",
		"method": "GET",
		"path": "/v1/companies/{company_id}/invoices/{invoice_id}/compliance-submissions",
		"pathParams": [
			{
				"name": "invoiceId",
				"apiName": "invoice_id",
				"displayName": "Invoice ID",
				"description": "Invoice ID",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": "",
				"placeholder": "550e8400-e29b-41d4-a716-446655440000"
			}
		],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "customer",
		"operation": "getAll",
		"displayName": "Get Many",
		"action": "List the customers of a company",
		"description": "Returns a paginated list of the customers of this company, with optional filters",
		"operationId": "listCompanyCustomers",
		"method": "GET",
		"path": "/v1/companies/{company_id}/customers",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [
			{
				"name": "active",
				"apiName": "active",
				"displayName": "Active",
				"description": "Filter by active/inactive status",
				"type": "boolean",
				"default": false
			},
			{
				"name": "search",
				"apiName": "search",
				"displayName": "Search",
				"description": "Global search by name, NIF or email",
				"type": "string",
				"default": ""
			},
			{
				"name": "legal_name",
				"apiName": "legal_name",
				"displayName": "Legal Name",
				"description": "Filter by legal name (partial search case-insensitive)",
				"type": "string",
				"default": "",
				"placeholder": "My Company Ltd"
			},
			{
				"name": "nif",
				"apiName": "nif",
				"displayName": "NIF",
				"description": "Filter by NIF (partial search)",
				"type": "string",
				"default": ""
			},
			{
				"name": "email",
				"apiName": "email",
				"displayName": "Email",
				"description": "Filter by email (partial search)",
				"type": "string",
				"default": ""
			},
			{
				"name": "phone",
				"apiName": "phone",
				"displayName": "Phone",
				"description": "Filter by phone (partial search)",
				"type": "string",
				"default": ""
			},
			{
				"name": "city",
				"apiName": "city",
				"displayName": "City",
				"description": "Filter by city",
				"type": "string",
				"default": ""
			},
			{
				"name": "province",
				"apiName": "province",
				"displayName": "Province",
				"description": "Filter by province",
				"type": "string",
				"default": ""
			},
			{
				"name": "sort_by",
				"apiName": "sort_by",
				"displayName": "Sort By",
				"description": "Field to sort by",
				"type": "options",
				"options": [
					{
						"name": "Legal Name",
						"value": "legal_name",
						"description": "legal name."
					},
					{
						"name": "NIF",
						"value": "nif",
						"description": "tax identifier."
					},
					{
						"name": "Email",
						"value": "email",
						"description": "email address."
					},
					{
						"name": "Phone",
						"value": "phone",
						"description": "phone number."
					},
					{
						"name": "City",
						"value": "city",
						"description": "city of the address."
					},
					{
						"name": "Province",
						"value": "province",
						"description": "province of the address."
					},
					{
						"name": "Active",
						"value": "active",
						"description": "whether the customer is active."
					},
					{
						"name": "Created At",
						"value": "created_at",
						"description": "creation instant."
					}
				],
				"default": "legal_name"
			},
			{
				"name": "sort_order",
				"apiName": "sort_order",
				"displayName": "Sort Order",
				"description": "Sort order direction",
				"type": "options",
				"options": [
					{
						"name": "Asc",
						"value": "asc"
					},
					{
						"name": "Desc",
						"value": "desc"
					}
				],
				"default": "asc"
			}
		],
		"optionalCollectionName": "options",
		"queryParamNames": [
			"active",
			"search",
			"legal_name",
			"nif",
			"email",
			"phone",
			"city",
			"province",
			"sort_by",
			"sort_order"
		],
		"paginated": true,
		"isList": true,
		"listKey": "customers"
	},
	{
		"resource": "customer",
		"operation": "create",
		"displayName": "Create",
		"action": "Create a customer for a company",
		"description": "Creates a new customer under this company",
		"operationId": "createCompanyCustomer",
		"method": "POST",
		"path": "/v1/companies/{company_id}/customers",
		"pathParams": [],
		"requiredFields": [
			{
				"name": "legal_name",
				"apiName": "legal_name",
				"displayName": "Legal Name",
				"description": "Customer legal name (required) (max 120 characters)",
				"required": true,
				"validation": {
					"pattern": "^\\S.*$",
					"minLength": 1,
					"maxLength": 120
				},
				"type": "string",
				"default": "",
				"placeholder": "My Company Ltd"
			},
			{
				"name": "address",
				"apiName": "address",
				"displayName": "Address",
				"description": "Address you send when you create or update a company, a customer or an onboarding",
				"required": true,
				"type": "fixedCollection",
				"fields": [
					{
						"name": "street",
						"apiName": "street",
						"displayName": "Street",
						"description": "Full address (street, number, floor, etc.) - Latin characters only (max 255 characters)",
						"required": true,
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "123 Main Street"
					},
					{
						"name": "number",
						"apiName": "number",
						"displayName": "Number",
						"description": "Street number (max 20 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"placeholder": "123"
					},
					{
						"name": "floor",
						"apiName": "floor",
						"displayName": "Floor",
						"description": "Floor or level (max 10 characters)",
						"validation": {
							"maxLength": 10
						},
						"type": "string",
						"default": "",
						"placeholder": "2nd floor, Apt A"
					},
					{
						"name": "door",
						"apiName": "door",
						"displayName": "Door",
						"description": "Door or apartment (max 10 characters)",
						"validation": {
							"maxLength": 10
						},
						"type": "string",
						"default": "",
						"placeholder": "A"
					},
					{
						"name": "postal_code",
						"apiName": "postal_code",
						"displayName": "Postal Code",
						"description": "Postal code (5 digits for Spain, free format for other countries) (max 20 characters)",
						"required": true,
						"validation": {
							"minLength": 1,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"placeholder": "28001"
					},
					{
						"name": "city",
						"apiName": "city",
						"displayName": "City",
						"description": "City or town - Latin characters only (max 100 characters)",
						"required": true,
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Madrid"
					},
					{
						"name": "province",
						"apiName": "province",
						"displayName": "Province",
						"description": "Province or state - Latin characters only (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Madrid"
					},
					{
						"name": "country",
						"apiName": "country",
						"displayName": "Country",
						"description": "Country name (in English, Spanish or Catalan) or ISO code. Prefer Country Code; if both are set they must name the same country (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Spain"
					},
					{
						"name": "country_code",
						"apiName": "country_code",
						"displayName": "Country Code",
						"description": "ISO 3166-1 alpha-2 country code: the canonical field that decides the country of the address (exactly 2 characters)",
						"validation": {
							"pattern": "^[A-Z]{2}$",
							"minLength": 2,
							"maxLength": 2
						},
						"type": "string",
						"default": "",
						"placeholder": "ES"
					}
				],
				"default": {}
			}
		],
		"optionalFields": [
			{
				"name": "trade_name",
				"apiName": "trade_name",
				"displayName": "Trade Name",
				"description": "Customer trade name (max 120 characters)",
				"validation": {
					"maxLength": 120
				},
				"type": "string",
				"default": "",
				"placeholder": "My Company"
			},
			{
				"name": "nif",
				"apiName": "nif",
				"displayName": "NIF",
				"description": "Spanish Tax ID (required if id_otro is not provided) (exactly 9 characters)",
				"validation": {
					"pattern": "^(\\d{8}[A-Z]|[ABCDEFGHJKLMNPQRSUVW]\\d{7}[A-Z0-9]|[XYZ]\\d{7}[A-Z])$",
					"minLength": 9,
					"maxLength": 9
				},
				"type": "string",
				"default": "",
				"placeholder": "12345678A"
			},
			{
				"name": "alternative_id",
				"apiName": "alternative_id",
				"displayName": "Alternative ID",
				"description": "Alternative identifier for customers without Spanish Tax ID",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "type",
						"apiName": "type",
						"displayName": "Type",
						"description": "Identifier type",
						"required": true,
						"type": "options",
						"options": [
							{
								"name": "NIF IVA",
								"value": "NIF_IVA"
							},
							{
								"name": "PASSPORT",
								"value": "PASSPORT"
							},
							{
								"name": "COUNTRY ID",
								"value": "COUNTRY_ID"
							},
							{
								"name": "RESIDENCE CERTIFICATE",
								"value": "RESIDENCE_CERTIFICATE"
							},
							{
								"name": "OTHER DOCUMENT",
								"value": "OTHER_DOCUMENT"
							},
							{
								"name": "NOT REGISTERED",
								"value": "NOT_REGISTERED"
							},
							{
								"name": "02",
								"value": "02"
							},
							{
								"name": "03",
								"value": "03"
							},
							{
								"name": "04",
								"value": "04"
							},
							{
								"name": "05",
								"value": "05"
							},
							{
								"name": "06",
								"value": "06"
							},
							{
								"name": "07",
								"value": "07"
							}
						],
						"default": "NIF_IVA"
					},
					{
						"name": "number",
						"apiName": "number",
						"displayName": "Number",
						"description": "Identifier number (max 20 characters)",
						"required": true,
						"validation": {
							"minLength": 1,
							"maxLength": 20
						},
						"type": "string",
						"default": ""
					},
					{
						"name": "country_code",
						"apiName": "country_code",
						"displayName": "Country Code",
						"description": "ISO 3166-1 alpha-2 code of the country that issued the document (exactly 2 characters)",
						"validation": {
							"pattern": "^[A-Z]{2}$",
							"minLength": 2,
							"maxLength": 2
						},
						"type": "string",
						"default": ""
					}
				],
				"default": {}
			},
			{
				"name": "phone",
				"apiName": "phone",
				"displayName": "Phone",
				"description": "A phone number as this API accepts it: 9 to 20 characters, and only digits, spaces, dashes, parentheses and an optional leading `+` (min 9 characters, max 20 characters)",
				"validation": {
					"pattern": "^[+]?[0-9\\s\\-\\(\\)]+$",
					"minLength": 9,
					"maxLength": 20
				},
				"type": "string",
				"default": "",
				"placeholder": "+34 612 345 678"
			},
			{
				"name": "email",
				"apiName": "email",
				"displayName": "Email",
				"description": "Main contact address (minimum valid email is 5 chars, e.g (min 5 characters, max 255 characters)",
				"validation": {
					"pattern": "^[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+@[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+\\.[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+$",
					"minLength": 5,
					"maxLength": 255
				},
				"type": "string",
				"default": "",
				"placeholder": "user@example.com"
			},
			{
				"name": "website",
				"apiName": "website",
				"displayName": "Website",
				"description": "Website URL (max 255 characters)",
				"validation": {
					"pattern": "^(https?://.+|)$",
					"maxLength": 255
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "billing_emails",
				"apiName": "billing_emails",
				"displayName": "Billing Emails",
				"description": "Addresses that receive the customer's invoice emails (min 5 characters, max 255 characters)",
				"type": "string",
				"validation": {
					"pattern": "^[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+@[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+\\.[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+$",
					"minLength": 5,
					"maxLength": 255
				},
				"multipleValues": true,
				"default": []
			},
			{
				"name": "contact_person",
				"apiName": "contact_person",
				"displayName": "Contact Person",
				"description": "Contact person name (optional) (max 200 characters)",
				"validation": {
					"maxLength": 200
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "notes",
				"apiName": "notes",
				"displayName": "Notes",
				"description": "Additional notes about the customer (optional)",
				"type": "string",
				"default": ""
			},
			{
				"name": "preferred_payment_method",
				"apiName": "preferred_payment_method",
				"displayName": "Preferred Payment Method",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "method",
						"apiName": "method",
						"displayName": "Method",
						"description": "Preferred payment method",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "NONE",
								"value": "NONE"
							},
							{
								"name": "BANK TRANSFER",
								"value": "BANK_TRANSFER"
							},
							{
								"name": "CARD",
								"value": "CARD"
							},
							{
								"name": "CASH",
								"value": "CASH"
							},
							{
								"name": "CHECK",
								"value": "CHECK"
							},
							{
								"name": "DIRECT DEBIT",
								"value": "DIRECT_DEBIT"
							},
							{
								"name": "BIZUM",
								"value": "BIZUM"
							},
							{
								"name": "OTHER",
								"value": "OTHER"
							}
						],
						"default": ""
					},
					{
						"name": "iban",
						"apiName": "iban",
						"displayName": "IBAN",
						"description": "IBAN (International Bank Account Number) (min 15 characters, max 34 characters)",
						"validation": {
							"pattern": "^[A-Z]{2}\\d{2}[A-Z0-9]{1,30}$",
							"minLength": 15,
							"maxLength": 34
						},
						"type": "string",
						"default": "",
						"placeholder": "ES1234567890123456789012"
					},
					{
						"name": "swift",
						"apiName": "swift",
						"displayName": "SWIFT",
						"description": "SWIFT/BIC code (min 8 characters, max 11 characters)",
						"validation": {
							"pattern": "^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$",
							"minLength": 8,
							"maxLength": 11
						},
						"type": "string",
						"default": "",
						"placeholder": "ABCDESMMXXX"
					},
					{
						"name": "payment_term_days",
						"apiName": "payment_term_days",
						"displayName": "Payment Term Days",
						"description": "Payment term in days (between 0 and 365)",
						"validation": {
							"minimum": 0,
							"maximum": 365
						},
						"type": "number",
						"default": 0,
						"numberPrecision": 0
					}
				],
				"default": {}
			},
			{
				"name": "general_discount",
				"apiName": "general_discount",
				"displayName": "General Discount",
				"description": "General discount percentage (optional) (between 0 and 100)",
				"validation": {
					"minimum": 0,
					"maximum": 100
				},
				"type": "number",
				"default": 0
			}
		],
		"filters": [],
		"optionalCollectionName": "additionalFields",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "customer",
		"operation": "get",
		"displayName": "Get",
		"action": "Get a customer of a company",
		"description": "Retrieves the complete details of a customer of this company",
		"operationId": "getCompanyCustomer",
		"method": "GET",
		"path": "/v1/companies/{company_id}/customers/{customer_id}",
		"pathParams": [
			{
				"name": "customerId",
				"apiName": "customer_id",
				"displayName": "Customer ID",
				"description": "Customer ID",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "options",
				"loadOptionsMethod": "getCustomers",
				"default": ""
			}
		],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "customer",
		"operation": "update",
		"displayName": "Update",
		"action": "Update a customer of a company partially",
		"description": "Updates only the fields present in the body of a customer, leaving the rest as they are; `null` clears a field",
		"operationId": "patchCompanyCustomer",
		"method": "PATCH",
		"path": "/v1/companies/{company_id}/customers/{customer_id}",
		"pathParams": [
			{
				"name": "customerId",
				"apiName": "customer_id",
				"displayName": "Customer ID",
				"description": "Customer ID",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "options",
				"loadOptionsMethod": "getCustomers",
				"default": ""
			}
		],
		"requiredFields": [],
		"optionalFields": [
			{
				"name": "nif",
				"apiName": "nif",
				"displayName": "NIF",
				"description": "New Spanish Tax ID (exactly 9 characters)",
				"validation": {
					"pattern": "^(\\d{8}[A-Z]|[ABCDEFGHJKLMNPQRSUVW]\\d{7}[A-Z0-9]|[XYZ]\\d{7}[A-Z])$",
					"minLength": 9,
					"maxLength": 9
				},
				"type": "string",
				"default": "",
				"placeholder": "12345678A"
			},
			{
				"name": "alternative_id",
				"apiName": "alternative_id",
				"displayName": "Alternative ID",
				"description": "New alternative identifier (non-Spanish customers)",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "type",
						"apiName": "type",
						"displayName": "Type",
						"description": "Identifier type",
						"required": true,
						"type": "options",
						"options": [
							{
								"name": "NIF IVA",
								"value": "NIF_IVA"
							},
							{
								"name": "PASSPORT",
								"value": "PASSPORT"
							},
							{
								"name": "COUNTRY ID",
								"value": "COUNTRY_ID"
							},
							{
								"name": "RESIDENCE CERTIFICATE",
								"value": "RESIDENCE_CERTIFICATE"
							},
							{
								"name": "OTHER DOCUMENT",
								"value": "OTHER_DOCUMENT"
							},
							{
								"name": "NOT REGISTERED",
								"value": "NOT_REGISTERED"
							},
							{
								"name": "02",
								"value": "02"
							},
							{
								"name": "03",
								"value": "03"
							},
							{
								"name": "04",
								"value": "04"
							},
							{
								"name": "05",
								"value": "05"
							},
							{
								"name": "06",
								"value": "06"
							},
							{
								"name": "07",
								"value": "07"
							}
						],
						"default": "NIF_IVA"
					},
					{
						"name": "number",
						"apiName": "number",
						"displayName": "Number",
						"description": "Identifier number (max 20 characters)",
						"required": true,
						"validation": {
							"minLength": 1,
							"maxLength": 20
						},
						"type": "string",
						"default": ""
					},
					{
						"name": "country_code",
						"apiName": "country_code",
						"displayName": "Country Code",
						"description": "ISO 3166-1 alpha-2 code of the country that issued the document (exactly 2 characters)",
						"validation": {
							"pattern": "^[A-Z]{2}$",
							"minLength": 2,
							"maxLength": 2
						},
						"type": "string",
						"default": ""
					}
				],
				"default": {}
			},
			{
				"name": "legal_name",
				"apiName": "legal_name",
				"displayName": "Legal Name",
				"description": "Customer legal name (max 120 characters)",
				"validation": {
					"minLength": 1,
					"maxLength": 120
				},
				"type": "string",
				"default": "",
				"placeholder": "My Company Ltd"
			},
			{
				"name": "trade_name",
				"apiName": "trade_name",
				"displayName": "Trade Name",
				"description": "Customer trade name (max 120 characters)",
				"validation": {
					"maxLength": 120
				},
				"type": "string",
				"default": "",
				"placeholder": "My Company"
			},
			{
				"name": "address",
				"apiName": "address",
				"displayName": "Address",
				"description": "Full address",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "street",
						"apiName": "street",
						"displayName": "Street",
						"description": "Full address (street, number, floor, etc.) - Latin characters only (max 255 characters)",
						"required": true,
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "123 Main Street"
					},
					{
						"name": "number",
						"apiName": "number",
						"displayName": "Number",
						"description": "Street number (max 20 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"placeholder": "123"
					},
					{
						"name": "floor",
						"apiName": "floor",
						"displayName": "Floor",
						"description": "Floor or level (max 10 characters)",
						"validation": {
							"maxLength": 10
						},
						"type": "string",
						"default": "",
						"placeholder": "2nd floor, Apt A"
					},
					{
						"name": "door",
						"apiName": "door",
						"displayName": "Door",
						"description": "Door or apartment (max 10 characters)",
						"validation": {
							"maxLength": 10
						},
						"type": "string",
						"default": "",
						"placeholder": "A"
					},
					{
						"name": "postal_code",
						"apiName": "postal_code",
						"displayName": "Postal Code",
						"description": "Postal code (5 digits for Spain, free format for other countries) (max 20 characters)",
						"required": true,
						"validation": {
							"minLength": 1,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"placeholder": "28001"
					},
					{
						"name": "city",
						"apiName": "city",
						"displayName": "City",
						"description": "City or town - Latin characters only (max 100 characters)",
						"required": true,
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Madrid"
					},
					{
						"name": "province",
						"apiName": "province",
						"displayName": "Province",
						"description": "Province or state - Latin characters only (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Madrid"
					},
					{
						"name": "country",
						"apiName": "country",
						"displayName": "Country",
						"description": "Country name (in English, Spanish or Catalan) or ISO code. Prefer Country Code; if both are set they must name the same country (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Spain"
					},
					{
						"name": "country_code",
						"apiName": "country_code",
						"displayName": "Country Code",
						"description": "ISO 3166-1 alpha-2 country code: the canonical field that decides the country of the address (exactly 2 characters)",
						"validation": {
							"pattern": "^[A-Z]{2}$",
							"minLength": 2,
							"maxLength": 2
						},
						"type": "string",
						"default": "",
						"placeholder": "ES"
					}
				],
				"default": {}
			},
			{
				"name": "phone",
				"apiName": "phone",
				"displayName": "Phone",
				"description": "Phone number (min 9 characters, max 20 characters)",
				"validation": {
					"pattern": "^[+]?[0-9\\s\\-\\(\\)]+$",
					"minLength": 9,
					"maxLength": 20
				},
				"type": "string",
				"default": "",
				"placeholder": "+34 612 345 678"
			},
			{
				"name": "email",
				"apiName": "email",
				"displayName": "Email",
				"description": "Main contact address (min 5 characters, max 255 characters)",
				"validation": {
					"pattern": "^[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+@[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+\\.[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+$",
					"minLength": 5,
					"maxLength": 255
				},
				"type": "string",
				"default": "",
				"placeholder": "user@example.com"
			},
			{
				"name": "website",
				"apiName": "website",
				"displayName": "Website",
				"description": "Website URL (max 255 characters)",
				"validation": {
					"pattern": "^(https?://.+|)$",
					"maxLength": 255
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "billing_emails",
				"apiName": "billing_emails",
				"displayName": "Billing Emails",
				"description": "Addresses that receive the customer's invoice emails (min 5 characters, max 255 characters)",
				"type": "string",
				"validation": {
					"pattern": "^[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+@[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+\\.[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+$",
					"minLength": 5,
					"maxLength": 255
				},
				"multipleValues": true,
				"default": []
			},
			{
				"name": "contact_person",
				"apiName": "contact_person",
				"displayName": "Contact Person",
				"description": "Contact person name (max 200 characters)",
				"validation": {
					"maxLength": 200
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "notes",
				"apiName": "notes",
				"displayName": "Notes",
				"description": "Additional notes",
				"type": "string",
				"default": ""
			},
			{
				"name": "preferred_payment_method",
				"apiName": "preferred_payment_method",
				"displayName": "Preferred Payment Method",
				"description": "Default payment method",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "method",
						"apiName": "method",
						"displayName": "Method",
						"description": "Preferred payment method",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "NONE",
								"value": "NONE"
							},
							{
								"name": "BANK TRANSFER",
								"value": "BANK_TRANSFER"
							},
							{
								"name": "CARD",
								"value": "CARD"
							},
							{
								"name": "CASH",
								"value": "CASH"
							},
							{
								"name": "CHECK",
								"value": "CHECK"
							},
							{
								"name": "DIRECT DEBIT",
								"value": "DIRECT_DEBIT"
							},
							{
								"name": "BIZUM",
								"value": "BIZUM"
							},
							{
								"name": "OTHER",
								"value": "OTHER"
							}
						],
						"default": ""
					},
					{
						"name": "iban",
						"apiName": "iban",
						"displayName": "IBAN",
						"description": "IBAN (International Bank Account Number) (min 15 characters, max 34 characters)",
						"validation": {
							"pattern": "^[A-Z]{2}\\d{2}[A-Z0-9]{1,30}$",
							"minLength": 15,
							"maxLength": 34
						},
						"type": "string",
						"default": "",
						"placeholder": "ES1234567890123456789012"
					},
					{
						"name": "swift",
						"apiName": "swift",
						"displayName": "SWIFT",
						"description": "SWIFT/BIC code (min 8 characters, max 11 characters)",
						"validation": {
							"pattern": "^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$",
							"minLength": 8,
							"maxLength": 11
						},
						"type": "string",
						"default": "",
						"placeholder": "ABCDESMMXXX"
					},
					{
						"name": "payment_term_days",
						"apiName": "payment_term_days",
						"displayName": "Payment Term Days",
						"description": "Payment term in days (between 0 and 365)",
						"validation": {
							"minimum": 0,
							"maximum": 365
						},
						"type": "number",
						"default": 0,
						"numberPrecision": 0
					}
				],
				"default": {}
			},
			{
				"name": "general_discount",
				"apiName": "general_discount",
				"displayName": "General Discount",
				"description": "General discount percentage (between 0 and 100)",
				"validation": {
					"minimum": 0,
					"maximum": 100
				},
				"type": "number",
				"default": 0
			},
			{
				"name": "active",
				"apiName": "active",
				"displayName": "Active",
				"description": "Whether the customer is active or inactive",
				"type": "boolean",
				"default": false
			}
		],
		"filters": [],
		"optionalCollectionName": "updateFields",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "customer",
		"operation": "delete",
		"displayName": "Delete",
		"action": "Delete a customer of a company",
		"description": "Deletes a customer of this company that has no invoices, and frees its identifier",
		"operationId": "deleteCompanyCustomer",
		"method": "DELETE",
		"path": "/v1/companies/{company_id}/customers/{customer_id}",
		"pathParams": [
			{
				"name": "customerId",
				"apiName": "customer_id",
				"displayName": "Customer ID",
				"description": "Customer ID",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "options",
				"loadOptionsMethod": "getCustomers",
				"default": ""
			}
		],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "customer",
		"operation": "listCompanyCustomerDuplicates",
		"displayName": "List Company Customer Duplicates",
		"action": "List possible duplicate customers",
		"description": "Lists customers of the company that may be the same one",
		"operationId": "listCompanyCustomerDuplicates",
		"method": "GET",
		"path": "/v1/companies/{company_id}/customers/duplicates",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": true,
		"listKey": ""
	},
	{
		"resource": "product",
		"operation": "getAll",
		"displayName": "Get Many",
		"action": "List the products of a company",
		"description": "Returns a paginated list of the products and services of this company, with optional filters",
		"operationId": "listCompanyProducts",
		"method": "GET",
		"path": "/v1/companies/{company_id}/products",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [
			{
				"name": "q",
				"apiName": "q",
				"displayName": "Search Query",
				"description": "Search by name, code or description",
				"validation": {
					"maxLength": 100
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "category",
				"apiName": "category",
				"displayName": "Category",
				"description": "Filter by product category",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "PRODUCT",
						"value": "PRODUCT",
						"description": "Physical, tangible products"
					},
					{
						"name": "SERVICE",
						"value": "SERVICE",
						"description": "General services"
					},
					{
						"name": "CONSULTING",
						"value": "CONSULTING",
						"description": "Consulting and advisory services"
					},
					{
						"name": "SOFTWARE",
						"value": "SOFTWARE",
						"description": "Development, licenses, SaaS"
					},
					{
						"name": "TRAINING",
						"value": "TRAINING",
						"description": "Courses, workshops, training"
					},
					{
						"name": "OTHER",
						"value": "OTHER",
						"description": "Other unclassified types"
					}
				],
				"default": ""
			},
			{
				"name": "active",
				"apiName": "active",
				"displayName": "Active",
				"description": "Filter by active/inactive status",
				"type": "boolean",
				"default": false
			},
			{
				"name": "name",
				"apiName": "name",
				"displayName": "Name",
				"description": "Filter by name (partial search case-insensitive)",
				"type": "string",
				"default": ""
			},
			{
				"name": "code",
				"apiName": "code",
				"displayName": "Code",
				"description": "Filter by code (partial search)",
				"type": "string",
				"default": ""
			},
			{
				"name": "min_price",
				"apiName": "min_price",
				"displayName": "Min Price",
				"description": "Minimum price",
				"validation": {
					"minimum": 0
				},
				"type": "number",
				"default": 0
			},
			{
				"name": "max_price",
				"apiName": "max_price",
				"displayName": "Max Price",
				"description": "Maximum price",
				"validation": {
					"minimum": 0
				},
				"type": "number",
				"default": 0
			},
			{
				"name": "sort_by",
				"apiName": "sort_by",
				"displayName": "Sort By",
				"description": "Field to sort by",
				"type": "options",
				"options": [
					{
						"name": "Name",
						"value": "name",
						"description": "product name."
					},
					{
						"name": "Code",
						"value": "code",
						"description": "product code."
					},
					{
						"name": "Category",
						"value": "category",
						"description": "product category."
					},
					{
						"name": "Default Price",
						"value": "default_price",
						"description": "default unit price."
					},
					{
						"name": "Created At",
						"value": "created_at",
						"description": "creation instant."
					}
				],
				"default": "name"
			},
			{
				"name": "sort_order",
				"apiName": "sort_order",
				"displayName": "Sort Order",
				"description": "Sort order direction",
				"type": "options",
				"options": [
					{
						"name": "Asc",
						"value": "asc"
					},
					{
						"name": "Desc",
						"value": "desc"
					}
				],
				"default": "asc"
			}
		],
		"optionalCollectionName": "options",
		"queryParamNames": [
			"q",
			"category",
			"active",
			"name",
			"code",
			"min_price",
			"max_price",
			"sort_by",
			"sort_order"
		],
		"paginated": true,
		"isList": true,
		"listKey": "products"
	},
	{
		"resource": "product",
		"operation": "create",
		"displayName": "Create",
		"action": "Create a product for a company",
		"description": "Creates a product or service in this company's catalog and returns it with its `id`; only `name` is required",
		"operationId": "createCompanyProduct",
		"method": "POST",
		"path": "/v1/companies/{company_id}/products",
		"pathParams": [],
		"requiredFields": [
			{
				"name": "name",
				"apiName": "name",
				"displayName": "Name",
				"description": "Product/service name (max 255 characters)",
				"required": true,
				"validation": {
					"maxLength": 255
				},
				"type": "string",
				"default": "",
				"placeholder": "Technical consulting"
			}
		],
		"optionalFields": [
			{
				"name": "code",
				"apiName": "code",
				"displayName": "Code",
				"description": "Unique alphanumeric product code (optional) (max 50 characters)",
				"validation": {
					"pattern": "^[a-zA-Z0-9_-]*$",
					"maxLength": 50
				},
				"type": "string",
				"default": "",
				"placeholder": "SERV-001"
			},
			{
				"name": "description",
				"apiName": "description",
				"displayName": "Description",
				"description": "Detailed description (optional)",
				"type": "string",
				"default": "",
				"placeholder": "Specialized technical consulting services"
			},
			{
				"name": "category",
				"apiName": "category",
				"displayName": "Category",
				"description": "Product/service category: * PRODUCT - Physical, tangible products * SERVICE - General services * CONSULTING - Consulting and advisory services * SOFTWARE - Development, licenses, SaaS * TRAINING - Courses, workshops, training * OTHER - Other unclassified types",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "PRODUCT",
						"value": "PRODUCT",
						"description": "Physical, tangible products"
					},
					{
						"name": "SERVICE",
						"value": "SERVICE",
						"description": "General services"
					},
					{
						"name": "CONSULTING",
						"value": "CONSULTING",
						"description": "Consulting and advisory services"
					},
					{
						"name": "SOFTWARE",
						"value": "SOFTWARE",
						"description": "Development, licenses, SaaS"
					},
					{
						"name": "TRAINING",
						"value": "TRAINING",
						"description": "Courses, workshops, training"
					},
					{
						"name": "OTHER",
						"value": "OTHER",
						"description": "Other unclassified types"
					}
				],
				"default": ""
			},
			{
				"name": "default_price",
				"apiName": "default_price",
				"displayName": "Default Price",
				"description": "Suggested default price (optional) (min 0)",
				"validation": {
					"minimum": 0,
					"multipleOf": 0.0001
				},
				"type": "number",
				"default": 0
			},
			{
				"name": "unit",
				"apiName": "unit",
				"displayName": "Unit",
				"description": "Unit of measure (optional) (max 50 characters)",
				"validation": {
					"maxLength": 50
				},
				"type": "string",
				"default": "",
				"placeholder": "hours"
			},
			{
				"name": "main_tax",
				"apiName": "main_tax",
				"displayName": "Main Tax",
				"description": "Complete tax information with cross-validations: - IVA: real rates 4, 10, 21, and the temporary 2, 5 and 7.5 (see below for 0) - IGIC: 0, 3, 5, 7, 9.5, 15, 20 — here 0 is the real \"Tipo Cero\" - IPSI: real rates 0.5, 1, 2, 4, 8, 10 (see below for 0) - OTHER: any percentage between 0 and 100 **0 % ...",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "type",
						"apiName": "type",
						"displayName": "Type",
						"description": "Tax type by territory: - IVA: Iberian Peninsula and Balearic Islands (4%, 10%, 21%; 2%, 5% and 7.5% only on operations of their period) - IGIC: Canary Islands (0%, 3%, 5%, 7%, 9.5%, 15%, 20%) - IPSI: Ceuta and Melilla (0.5%, 1%, 2%, 4%, 8%, 10%) - OTHER: Configurable 0%-100% Under IVA and IPSI, 0...",
						"required": true,
						"type": "options",
						"options": [
							{
								"name": "IVA",
								"value": "IVA",
								"description": "Iberian Peninsula and Balearic Islands (4%, 10%, 21%; 2%, 5% and 7.5% only on operations of their period)"
							},
							{
								"name": "IGIC",
								"value": "IGIC",
								"description": "Canary Islands (0%, 3%, 5%, 7%, 9.5%, 15%, 20%)"
							},
							{
								"name": "IPSI",
								"value": "IPSI",
								"description": "Ceuta and Melilla (0.5%, 1%, 2%, 4%, 8%, 10%)"
							},
							{
								"name": "OTHER",
								"value": "OTHER",
								"description": "Configurable 0%-100%"
							}
						],
						"default": "IVA"
					},
					{
						"name": "percentage_IVA",
						"apiName": "percentage",
						"displayName": "Percentage",
						"description": "Tax percentage (between 0 and 100) — rates allowed for IVA",
						"required": true,
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "options",
						"default": 21,
						"options": [
							{
								"name": "0%",
								"value": 0
							},
							{
								"name": "2%",
								"value": 2
							},
							{
								"name": "4%",
								"value": 4
							},
							{
								"name": "5%",
								"value": 5
							},
							{
								"name": "7.5%",
								"value": 7.5
							},
							{
								"name": "10%",
								"value": 10
							},
							{
								"name": "21%",
								"value": 21
							}
						],
						"showWhen": {
							"field": "type",
							"values": [
								"IVA"
							]
						}
					},
					{
						"name": "percentage_IGIC",
						"apiName": "percentage",
						"displayName": "Percentage",
						"description": "Tax percentage (between 0 and 100) — rates allowed for IGIC",
						"required": true,
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "options",
						"default": 0,
						"options": [
							{
								"name": "0%",
								"value": 0
							},
							{
								"name": "3%",
								"value": 3
							},
							{
								"name": "5%",
								"value": 5
							},
							{
								"name": "7%",
								"value": 7
							},
							{
								"name": "9.5%",
								"value": 9.5
							},
							{
								"name": "15%",
								"value": 15
							},
							{
								"name": "20%",
								"value": 20
							}
						],
						"showWhen": {
							"field": "type",
							"values": [
								"IGIC"
							]
						}
					},
					{
						"name": "percentage_IPSI",
						"apiName": "percentage",
						"displayName": "Percentage",
						"description": "Tax percentage (between 0 and 100) — rates allowed for IPSI",
						"required": true,
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "options",
						"default": 0.5,
						"options": [
							{
								"name": "0%",
								"value": 0
							},
							{
								"name": "0.5%",
								"value": 0.5
							},
							{
								"name": "1%",
								"value": 1
							},
							{
								"name": "2%",
								"value": 2
							},
							{
								"name": "4%",
								"value": 4
							},
							{
								"name": "8%",
								"value": 8
							},
							{
								"name": "10%",
								"value": 10
							}
						],
						"showWhen": {
							"field": "type",
							"values": [
								"IPSI"
							]
						}
					},
					{
						"name": "percentage_OTHER",
						"apiName": "percentage",
						"displayName": "Percentage",
						"description": "Tax percentage (between 0 and 100)",
						"required": true,
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "number",
						"default": 0,
						"showWhen": {
							"field": "type",
							"values": [
								"OTHER"
							]
						}
					},
					{
						"name": "regime_key",
						"apiName": "regime_key",
						"displayName": "Regime Key",
						"description": "Regime key according to VeriFactu regulations",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "01",
								"value": "01",
								"description": "General regime operation"
							},
							{
								"name": "02",
								"value": "02",
								"description": "Export (IVA and IGIC; not IPSI, whose AEAT list is `01, 08, 11, 18, 19, 20`)"
							},
							{
								"name": "03",
								"value": "03",
								"description": "Used goods, art, antiques (not accepted, see below)"
							},
							{
								"name": "04",
								"value": "04",
								"description": "only reverse charge (an `ISP_ART_84_2_*` reason) or an exemption"
							},
							{
								"name": "05",
								"value": "05",
								"description": "Travel agencies"
							},
							{
								"name": "06",
								"value": "06",
								"description": "Group of entities (not accepted, see below)"
							},
							{
								"name": "07",
								"value": "07",
								"description": "Cash basis"
							},
							{
								"name": "08",
								"value": "08",
								"description": "only `exemption_reason: NO_SUJETA_LOCALIZACION`, at 0 %"
							},
							{
								"name": "09",
								"value": "09",
								"description": "Mediating agencies"
							},
							{
								"name": "10",
								"value": "10",
								"description": "only `exemption_reason: NO_SUJETA_ART_7_9`, on a `STANDARD` invoice whose"
							},
							{
								"name": "11",
								"value": "11",
								"description": "Local rental"
							},
							{
								"name": "14",
								"value": "14",
								"description": "VAT pending in certifications (not accepted, see below)"
							},
							{
								"name": "15",
								"value": "15",
								"description": "VAT pending successive tract"
							},
							{
								"name": "17",
								"value": "17",
								"description": "OSS and IOSS"
							},
							{
								"name": "18",
								"value": "18",
								"description": "Equivalence surcharge"
							},
							{
								"name": "19",
								"value": "19",
								"description": "REAGYP"
							},
							{
								"name": "20",
								"value": "20",
								"description": "Simplified regime"
							}
						],
						"default": ""
					}
				],
				"default": {}
			},
			{
				"name": "equivalence_surcharge_rate",
				"apiName": "equivalence_surcharge_rate",
				"displayName": "Equivalence Surcharge Rate",
				"description": "Equivalence surcharge percentage (optional) (between 0 and 100)",
				"validation": {
					"minimum": 0,
					"maximum": 100,
					"multipleOf": 0.01
				},
				"type": "number",
				"default": 0
			},
			{
				"name": "irpf_rate",
				"apiName": "irpf_rate",
				"displayName": "IRPF Rate",
				"description": "IRPF withholding percentage (optional) (between 0 and 100)",
				"validation": {
					"minimum": 0,
					"maximum": 100,
					"multipleOf": 0.01
				},
				"type": "number",
				"default": 0
			}
		],
		"filters": [],
		"optionalCollectionName": "additionalFields",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "product",
		"operation": "get",
		"displayName": "Get",
		"action": "Get a product of a company",
		"description": "Retrieves one product of the catalog of this company",
		"operationId": "getCompanyProduct",
		"method": "GET",
		"path": "/v1/companies/{company_id}/products/{product_id}",
		"pathParams": [
			{
				"name": "productId",
				"apiName": "product_id",
				"displayName": "Product ID",
				"description": "Product unique UUID",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": ""
			}
		],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "product",
		"operation": "update",
		"displayName": "Update",
		"action": "Update a product of a company partially",
		"description": "Updates only the fields present in the body of a product, leaving the rest as they are; a field sent as `null` is cleared",
		"operationId": "patchCompanyProduct",
		"method": "PATCH",
		"path": "/v1/companies/{company_id}/products/{product_id}",
		"pathParams": [
			{
				"name": "productId",
				"apiName": "product_id",
				"displayName": "Product ID",
				"description": "Product unique UUID",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": ""
			}
		],
		"requiredFields": [],
		"optionalFields": [
			{
				"name": "code",
				"apiName": "code",
				"displayName": "Code",
				"description": "Unique alphanumeric product code (max 50 characters)",
				"validation": {
					"pattern": "^[a-zA-Z0-9_-]*$",
					"maxLength": 50
				},
				"type": "string",
				"default": "",
				"placeholder": "SERV-001"
			},
			{
				"name": "name",
				"apiName": "name",
				"displayName": "Name",
				"description": "Product/service name (max 255 characters)",
				"validation": {
					"maxLength": 255
				},
				"type": "string",
				"default": "",
				"placeholder": "Technical consulting"
			},
			{
				"name": "description",
				"apiName": "description",
				"displayName": "Description",
				"description": "Detailed description",
				"type": "string",
				"default": "",
				"placeholder": "Specialized technical consulting services"
			},
			{
				"name": "category",
				"apiName": "category",
				"displayName": "Category",
				"description": "Product category",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "PRODUCT",
						"value": "PRODUCT"
					},
					{
						"name": "SERVICE",
						"value": "SERVICE"
					},
					{
						"name": "CONSULTING",
						"value": "CONSULTING"
					},
					{
						"name": "SOFTWARE",
						"value": "SOFTWARE"
					},
					{
						"name": "TRAINING",
						"value": "TRAINING"
					},
					{
						"name": "OTHER",
						"value": "OTHER"
					}
				],
				"default": ""
			},
			{
				"name": "default_price",
				"apiName": "default_price",
				"displayName": "Default Price",
				"description": "Suggested default price (min 0)",
				"validation": {
					"minimum": 0,
					"multipleOf": 0.0001
				},
				"type": "number",
				"default": 0
			},
			{
				"name": "unit",
				"apiName": "unit",
				"displayName": "Unit",
				"description": "Unit of measure (max 50 characters)",
				"validation": {
					"maxLength": 50
				},
				"type": "string",
				"default": "",
				"placeholder": "hours"
			},
			{
				"name": "main_tax",
				"apiName": "main_tax",
				"displayName": "Main Tax",
				"description": "Main tax",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "type",
						"apiName": "type",
						"displayName": "Type",
						"description": "Tax type by territory: - IVA: Iberian Peninsula and Balearic Islands (4%, 10%, 21%; 2%, 5% and 7.5% only on operations of their period) - IGIC: Canary Islands (0%, 3%, 5%, 7%, 9.5%, 15%, 20%) - IPSI: Ceuta and Melilla (0.5%, 1%, 2%, 4%, 8%, 10%) - OTHER: Configurable 0%-100% Under IVA and IPSI, 0...",
						"required": true,
						"type": "options",
						"options": [
							{
								"name": "IVA",
								"value": "IVA",
								"description": "Iberian Peninsula and Balearic Islands (4%, 10%, 21%; 2%, 5% and 7.5% only on operations of their period)"
							},
							{
								"name": "IGIC",
								"value": "IGIC",
								"description": "Canary Islands (0%, 3%, 5%, 7%, 9.5%, 15%, 20%)"
							},
							{
								"name": "IPSI",
								"value": "IPSI",
								"description": "Ceuta and Melilla (0.5%, 1%, 2%, 4%, 8%, 10%)"
							},
							{
								"name": "OTHER",
								"value": "OTHER",
								"description": "Configurable 0%-100%"
							}
						],
						"default": "IVA"
					},
					{
						"name": "percentage_IVA",
						"apiName": "percentage",
						"displayName": "Percentage",
						"description": "Tax percentage (between 0 and 100) — rates allowed for IVA",
						"required": true,
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "options",
						"default": 21,
						"options": [
							{
								"name": "0%",
								"value": 0
							},
							{
								"name": "2%",
								"value": 2
							},
							{
								"name": "4%",
								"value": 4
							},
							{
								"name": "5%",
								"value": 5
							},
							{
								"name": "7.5%",
								"value": 7.5
							},
							{
								"name": "10%",
								"value": 10
							},
							{
								"name": "21%",
								"value": 21
							}
						],
						"showWhen": {
							"field": "type",
							"values": [
								"IVA"
							]
						}
					},
					{
						"name": "percentage_IGIC",
						"apiName": "percentage",
						"displayName": "Percentage",
						"description": "Tax percentage (between 0 and 100) — rates allowed for IGIC",
						"required": true,
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "options",
						"default": 0,
						"options": [
							{
								"name": "0%",
								"value": 0
							},
							{
								"name": "3%",
								"value": 3
							},
							{
								"name": "5%",
								"value": 5
							},
							{
								"name": "7%",
								"value": 7
							},
							{
								"name": "9.5%",
								"value": 9.5
							},
							{
								"name": "15%",
								"value": 15
							},
							{
								"name": "20%",
								"value": 20
							}
						],
						"showWhen": {
							"field": "type",
							"values": [
								"IGIC"
							]
						}
					},
					{
						"name": "percentage_IPSI",
						"apiName": "percentage",
						"displayName": "Percentage",
						"description": "Tax percentage (between 0 and 100) — rates allowed for IPSI",
						"required": true,
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "options",
						"default": 0.5,
						"options": [
							{
								"name": "0%",
								"value": 0
							},
							{
								"name": "0.5%",
								"value": 0.5
							},
							{
								"name": "1%",
								"value": 1
							},
							{
								"name": "2%",
								"value": 2
							},
							{
								"name": "4%",
								"value": 4
							},
							{
								"name": "8%",
								"value": 8
							},
							{
								"name": "10%",
								"value": 10
							}
						],
						"showWhen": {
							"field": "type",
							"values": [
								"IPSI"
							]
						}
					},
					{
						"name": "percentage_OTHER",
						"apiName": "percentage",
						"displayName": "Percentage",
						"description": "Tax percentage (between 0 and 100)",
						"required": true,
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "number",
						"default": 0,
						"showWhen": {
							"field": "type",
							"values": [
								"OTHER"
							]
						}
					},
					{
						"name": "regime_key",
						"apiName": "regime_key",
						"displayName": "Regime Key",
						"description": "Regime key according to VeriFactu regulations",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "01",
								"value": "01",
								"description": "General regime operation"
							},
							{
								"name": "02",
								"value": "02",
								"description": "Export (IVA and IGIC; not IPSI, whose AEAT list is `01, 08, 11, 18, 19, 20`)"
							},
							{
								"name": "03",
								"value": "03",
								"description": "Used goods, art, antiques (not accepted, see below)"
							},
							{
								"name": "04",
								"value": "04",
								"description": "only reverse charge (an `ISP_ART_84_2_*` reason) or an exemption"
							},
							{
								"name": "05",
								"value": "05",
								"description": "Travel agencies"
							},
							{
								"name": "06",
								"value": "06",
								"description": "Group of entities (not accepted, see below)"
							},
							{
								"name": "07",
								"value": "07",
								"description": "Cash basis"
							},
							{
								"name": "08",
								"value": "08",
								"description": "only `exemption_reason: NO_SUJETA_LOCALIZACION`, at 0 %"
							},
							{
								"name": "09",
								"value": "09",
								"description": "Mediating agencies"
							},
							{
								"name": "10",
								"value": "10",
								"description": "only `exemption_reason: NO_SUJETA_ART_7_9`, on a `STANDARD` invoice whose"
							},
							{
								"name": "11",
								"value": "11",
								"description": "Local rental"
							},
							{
								"name": "14",
								"value": "14",
								"description": "VAT pending in certifications (not accepted, see below)"
							},
							{
								"name": "15",
								"value": "15",
								"description": "VAT pending successive tract"
							},
							{
								"name": "17",
								"value": "17",
								"description": "OSS and IOSS"
							},
							{
								"name": "18",
								"value": "18",
								"description": "Equivalence surcharge"
							},
							{
								"name": "19",
								"value": "19",
								"description": "REAGYP"
							},
							{
								"name": "20",
								"value": "20",
								"description": "Simplified regime"
							}
						],
						"default": ""
					}
				],
				"default": {}
			},
			{
				"name": "equivalence_surcharge_rate",
				"apiName": "equivalence_surcharge_rate",
				"displayName": "Equivalence Surcharge Rate",
				"description": "Equivalence surcharge percentage (between 0 and 100)",
				"validation": {
					"minimum": 0,
					"maximum": 100,
					"multipleOf": 0.01
				},
				"type": "number",
				"default": 0
			},
			{
				"name": "irpf_rate",
				"apiName": "irpf_rate",
				"displayName": "IRPF Rate",
				"description": "IRPF withholding percentage (between 0 and 100)",
				"validation": {
					"minimum": 0,
					"maximum": 100,
					"multipleOf": 0.01
				},
				"type": "number",
				"default": 0
			},
			{
				"name": "active",
				"apiName": "active",
				"displayName": "Active",
				"description": "Indicates whether the product is active",
				"type": "boolean",
				"default": false
			}
		],
		"filters": [],
		"optionalCollectionName": "updateFields",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "product",
		"operation": "delete",
		"displayName": "Delete",
		"action": "Delete a product of a company",
		"description": "Deletes a product from the catalog of this company",
		"operationId": "deleteCompanyProduct",
		"method": "DELETE",
		"path": "/v1/companies/{company_id}/products/{product_id}",
		"pathParams": [
			{
				"name": "productId",
				"apiName": "product_id",
				"displayName": "Product ID",
				"description": "Product unique UUID",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": ""
			}
		],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "series",
		"operation": "getAll",
		"displayName": "Get Many",
		"action": "List the invoice series of a company",
		"description": "Returns the invoice series of a company, filtered by `active`, `document_type`, `search` or invoice design",
		"operationId": "listCompanySeries",
		"method": "GET",
		"path": "/v1/companies/{company_id}/series",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [
			{
				"name": "active",
				"apiName": "active",
				"displayName": "Active",
				"description": "Filters by activity: `true` returns only active series, `false` only inactive ones",
				"type": "boolean",
				"default": false
			},
			{
				"name": "document_type",
				"apiName": "document_type",
				"displayName": "Document Type",
				"description": "Filter by document type",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "UNASSIGNED",
						"value": "UNASSIGNED",
						"description": "Legacy value of series created before types existed."
					},
					{
						"name": "STANDARD",
						"value": "STANDARD",
						"description": "Standard invoice"
					},
					{
						"name": "SIMPLIFIED",
						"value": "SIMPLIFIED",
						"description": "Simplified invoice"
					},
					{
						"name": "CORRECTIVE",
						"value": "CORRECTIVE",
						"description": "Corrects or cancels a previous standard invoice (R1–R4)"
					},
					{
						"name": "SIMPLIFIED CORRECTIVE",
						"value": "SIMPLIFIED_CORRECTIVE",
						"description": "Corrects a simplified invoice (R5)."
					},
					{
						"name": "PROFORMA",
						"value": "PROFORMA",
						"description": "Proforma (commercial document, non-fiscal numbering)"
					}
				],
				"default": ""
			},
			{
				"name": "search",
				"apiName": "search",
				"displayName": "Search",
				"description": "Filter on `code` or `name`, partial and case-insensitive",
				"validation": {
					"maxLength": 100
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "invoice_design_id",
				"apiName": "invoice_design_id",
				"displayName": "Invoice Design ID",
				"description": "Keep only the series assigned to this invoice design",
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "has_invoice_design",
				"apiName": "has_invoice_design",
				"displayName": "Has Invoice Design",
				"description": "`true` keeps the series assigned to an invoice design; `false` those without one, which use the default design of the company",
				"type": "boolean",
				"default": false
			}
		],
		"optionalCollectionName": "options",
		"queryParamNames": [
			"active",
			"document_type",
			"search",
			"invoice_design_id",
			"has_invoice_design"
		],
		"paginated": true,
		"isList": true,
		"listKey": "series"
	},
	{
		"resource": "series",
		"operation": "create",
		"displayName": "Create",
		"action": "Create an invoice series for a company",
		"description": "Creates an invoice series under a company",
		"operationId": "createCompanySeries",
		"method": "POST",
		"path": "/v1/companies/{company_id}/series",
		"pathParams": [],
		"requiredFields": [
			{
				"name": "document_type",
				"apiName": "document_type",
				"displayName": "Document Type",
				"description": "Document type associated with a series",
				"required": true,
				"type": "options",
				"options": [
					{
						"name": "UNASSIGNED",
						"value": "UNASSIGNED",
						"description": "Legacy value of series created before types existed."
					},
					{
						"name": "STANDARD",
						"value": "STANDARD",
						"description": "Standard invoice"
					},
					{
						"name": "SIMPLIFIED",
						"value": "SIMPLIFIED",
						"description": "Simplified invoice"
					},
					{
						"name": "CORRECTIVE",
						"value": "CORRECTIVE",
						"description": "Corrects or cancels a previous standard invoice (R1–R4)"
					},
					{
						"name": "SIMPLIFIED CORRECTIVE",
						"value": "SIMPLIFIED_CORRECTIVE",
						"description": "Corrects a simplified invoice (R5)."
					},
					{
						"name": "PROFORMA",
						"value": "PROFORMA",
						"description": "Proforma (commercial document, non-fiscal numbering)"
					}
				],
				"default": "STANDARD"
			},
			{
				"name": "name_series_create",
				"apiName": "name",
				"displayName": "Name",
				"description": "Descriptive name of the series (max 100 characters)",
				"required": true,
				"validation": {
					"minLength": 1,
					"maxLength": 100
				},
				"type": "string",
				"default": "",
				"placeholder": "Main Series"
			},
			{
				"name": "code",
				"apiName": "code",
				"displayName": "Code",
				"description": "Alphanumeric series code (used in {CODIGO} variable) (max 50 characters)",
				"required": true,
				"validation": {
					"pattern": "^[A-Z0-9\\-_]{1,50}$",
					"minLength": 1,
					"maxLength": 50
				},
				"type": "string",
				"default": "",
				"placeholder": "FAC"
			},
			{
				"name": "format",
				"apiName": "format",
				"displayName": "Format",
				"description": "Format template with available variables (UPPERCASE ONLY): - {CODIGO}: Series code (e.g., \"FAC\") - {YYYY}: Year with 4 digits (e.g., \"2025\") - {YY}: Year with 2 digits (e.g., \"25\") - {MM}: Month with 2 digits (e.g., \"01\") - {NUM}: Sequential number without padding (e.g., \"1\") - {NUM:X}: Sequentia... (max 255 characters)",
				"required": true,
				"validation": {
					"pattern": "^[A-Z0-9\\-_/{}:]*$",
					"minLength": 1,
					"maxLength": 255
				},
				"type": "string",
				"default": "",
				"placeholder": "{CODIGO}-{YYYY}-{NUM:4}"
			}
		],
		"optionalFields": [
			{
				"name": "invoice_design_id",
				"apiName": "invoice_design_id",
				"displayName": "Invoice Design ID",
				"description": "Invoice design of this series (UUID)",
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "description",
				"apiName": "description",
				"displayName": "Description",
				"description": "Optional series description (max 1000 characters)",
				"validation": {
					"maxLength": 1000
				},
				"type": "string",
				"default": "",
				"placeholder": "Series for standard invoices"
			},
			{
				"name": "counter_reset",
				"apiName": "counter_reset",
				"displayName": "Counter Reset",
				"description": "When this series' counter resets",
				"type": "options",
				"options": [
					{
						"name": "NEVER",
						"value": "NEVER"
					},
					{
						"name": "ANNUAL",
						"value": "ANNUAL"
					},
					{
						"name": "MONTHLY",
						"value": "MONTHLY"
					}
				],
				"default": "ANNUAL"
			},
			{
				"name": "initial_number",
				"apiName": "initial_number",
				"displayName": "Initial Number",
				"description": "Initial number for this series counter (between 1 and 999999)",
				"validation": {
					"minimum": 1,
					"maximum": 999999,
					"format": "int64"
				},
				"type": "number",
				"default": 1,
				"numberPrecision": 0
			},
			{
				"name": "active",
				"apiName": "active",
				"displayName": "Active",
				"description": "Whether the series is active",
				"type": "boolean",
				"default": true
			},
			{
				"name": "default_series",
				"apiName": "default_series",
				"displayName": "Default Series",
				"description": "Whether this is the default series for its document_type",
				"type": "boolean",
				"default": false
			}
		],
		"filters": [],
		"optionalCollectionName": "additionalFields",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "series",
		"operation": "get",
		"displayName": "Get",
		"action": "Get an invoice series",
		"description": "Returns one invoice series of a company, with its code, format, counter state, document type and whether it is the default of that type",
		"operationId": "getCompanySeries",
		"method": "GET",
		"path": "/v1/companies/{company_id}/series/{series_id}",
		"pathParams": [
			{
				"name": "seriesId",
				"apiName": "series_id",
				"displayName": "Series ID",
				"description": "Series ID",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "options",
				"loadOptionsMethod": "getSeries",
				"default": ""
			}
		],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "series",
		"operation": "update",
		"displayName": "Update",
		"action": "Update an invoice series",
		"description": "Updates only the fields present in the body of an invoice series, leaving every other field as it is",
		"operationId": "patchCompanySeries",
		"method": "PATCH",
		"path": "/v1/companies/{company_id}/series/{series_id}",
		"pathParams": [
			{
				"name": "seriesId",
				"apiName": "series_id",
				"displayName": "Series ID",
				"description": "Series ID",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "options",
				"loadOptionsMethod": "getSeries",
				"default": ""
			}
		],
		"requiredFields": [],
		"optionalFields": [
			{
				"name": "document_type",
				"apiName": "document_type",
				"displayName": "Document Type",
				"description": "Document type associated with a series",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "UNASSIGNED",
						"value": "UNASSIGNED",
						"description": "Legacy value of series created before types existed."
					},
					{
						"name": "STANDARD",
						"value": "STANDARD",
						"description": "Standard invoice"
					},
					{
						"name": "SIMPLIFIED",
						"value": "SIMPLIFIED",
						"description": "Simplified invoice"
					},
					{
						"name": "CORRECTIVE",
						"value": "CORRECTIVE",
						"description": "Corrects or cancels a previous standard invoice (R1–R4)"
					},
					{
						"name": "SIMPLIFIED CORRECTIVE",
						"value": "SIMPLIFIED_CORRECTIVE",
						"description": "Corrects a simplified invoice (R5)."
					},
					{
						"name": "PROFORMA",
						"value": "PROFORMA",
						"description": "Proforma (commercial document, non-fiscal numbering)"
					}
				],
				"default": ""
			},
			{
				"name": "name",
				"apiName": "name",
				"displayName": "Name",
				"description": "Descriptive name of the series (max 100 characters)",
				"validation": {
					"minLength": 1,
					"maxLength": 100
				},
				"type": "string",
				"default": "",
				"placeholder": "Main Series"
			},
			{
				"name": "invoice_design_id",
				"apiName": "invoice_design_id",
				"displayName": "Invoice Design ID",
				"description": "Invoice design of this series (UUID)",
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "code",
				"apiName": "code",
				"displayName": "Code",
				"description": "Alphanumeric series code (used in {CODIGO} variable) (max 50 characters)",
				"validation": {
					"pattern": "^[A-Z0-9\\-_]{1,50}$",
					"minLength": 1,
					"maxLength": 50
				},
				"type": "string",
				"default": "",
				"placeholder": "FAC"
			},
			{
				"name": "description",
				"apiName": "description",
				"displayName": "Description",
				"description": "Series description (max 1000 characters)",
				"validation": {
					"maxLength": 1000
				},
				"type": "string",
				"default": "",
				"placeholder": "Series for standard invoices"
			},
			{
				"name": "format",
				"apiName": "format",
				"displayName": "Format",
				"description": "Format template with available variables (UPPERCASE ONLY): - {CODIGO}: Series code (e.g., \"FAC\") - {YYYY}: Year with 4 digits (e.g., \"2025\") - {YY}: Year with 2 digits (e.g., \"25\") - {MM}: Month with 2 digits (e.g., \"01\") - {NUM}: Sequential number without padding (e.g., \"1\") - {NUM:X}: Sequentia... (max 255 characters)",
				"validation": {
					"pattern": "^[A-Z0-9\\-_/{}:]*$",
					"minLength": 1,
					"maxLength": 255
				},
				"type": "string",
				"default": "",
				"placeholder": "{CODIGO}-{YYYY}-{NUM:4}"
			},
			{
				"name": "counter_reset",
				"apiName": "counter_reset",
				"displayName": "Counter Reset",
				"description": "Counter reset policy: - NEVER: Counter never resets (continuous numbering) - ANNUAL: Counter resets yearly - MONTHLY: Counter resets monthly",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "NEVER",
						"value": "NEVER",
						"description": "Counter never resets (continuous numbering)"
					},
					{
						"name": "ANNUAL",
						"value": "ANNUAL",
						"description": "Counter resets yearly"
					},
					{
						"name": "MONTHLY",
						"value": "MONTHLY",
						"description": "Counter resets monthly"
					}
				],
				"default": ""
			},
			{
				"name": "initial_number",
				"apiName": "initial_number",
				"displayName": "Initial Number",
				"description": "Initial number for this series counter (between 1 and 999999)",
				"validation": {
					"minimum": 1,
					"maximum": 999999,
					"format": "int64"
				},
				"type": "number",
				"default": 0,
				"numberPrecision": 0
			},
			{
				"name": "active",
				"apiName": "active",
				"displayName": "Active",
				"description": "Whether the series is active",
				"type": "boolean",
				"default": false
			},
			{
				"name": "default_series",
				"apiName": "default_series",
				"displayName": "Default Series",
				"description": "Whether this is the default series",
				"type": "boolean",
				"default": false
			}
		],
		"filters": [],
		"optionalCollectionName": "updateFields",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "series",
		"operation": "delete",
		"displayName": "Delete",
		"action": "Delete an invoice series",
		"description": "Soft-deletes an invoice series, deactivating it first if it is active",
		"operationId": "deleteCompanySeries",
		"method": "DELETE",
		"path": "/v1/companies/{company_id}/series/{series_id}",
		"pathParams": [
			{
				"name": "seriesId",
				"apiName": "series_id",
				"displayName": "Series ID",
				"description": "Series ID",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "options",
				"loadOptionsMethod": "getSeries",
				"default": ""
			}
		],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "series",
		"operation": "setDefault",
		"displayName": "Set Default",
		"action": "Mark a series as default",
		"description": "Marks an invoice series as the default of its document type for this company, and unmarks the previous one",
		"operationId": "setCompanyDefaultSeries",
		"method": "PUT",
		"path": "/v1/companies/{company_id}/series/{series_id}/default",
		"pathParams": [
			{
				"name": "seriesId",
				"apiName": "series_id",
				"displayName": "Series ID",
				"description": "Series ID to mark as default",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "options",
				"loadOptionsMethod": "getSeries",
				"default": ""
			}
		],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "updateFields",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "series",
		"operation": "getDefaults",
		"displayName": "Get Defaults",
		"action": "Get the default series of a company",
		"description": "Reports, for each `DocumentType` used by automatic invoicing, whether the company has a default invoice series and which one",
		"operationId": "getCompanyDefaultSeries",
		"method": "GET",
		"path": "/v1/companies/{company_id}/series/defaults",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "series",
		"operation": "ensureDefaults",
		"displayName": "Ensure Defaults",
		"action": "Ensure a default series per document type",
		"description": "Ensures the company has a default invoice series for `STANDARD`, `SIMPLIFIED` and `CORRECTIVE` in the current environment, and returns the resulting set",
		"operationId": "ensureCompanyDefaultSeries",
		"method": "PUT",
		"path": "/v1/companies/{company_id}/series/defaults",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "updateFields",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "recurringInvoice",
		"operation": "getAll",
		"displayName": "Get Many",
		"action": "List recurring invoices",
		"description": "Lists the recurring invoice templates of this company, with filters and pagination",
		"operationId": "listCompanyRecurringInvoices",
		"method": "GET",
		"path": "/v1/companies/{company_id}/recurring-invoices",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [
			{
				"name": "status",
				"apiName": "status",
				"displayName": "Status",
				"description": "Keeps only the schedules in this lifecycle state",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "ACTIVE",
						"value": "ACTIVE",
						"description": "invoices are generated on schedule."
					},
					{
						"name": "PAUSED",
						"value": "PAUSED",
						"description": "automatic generation is stopped and the schedule is kept; `pause` says who"
					},
					{
						"name": "COMPLETED",
						"value": "COMPLETED",
						"description": "the schedule has ended for good and generates nothing more; `completion`"
					}
				],
				"default": ""
			},
			{
				"name": "customer_id",
				"apiName": "customer_id",
				"displayName": "Customer ID",
				"description": "Keeps only the schedules that invoice this customer of the company",
				"validation": {
					"format": "uuid"
				},
				"type": "options",
				"loadOptionsMethod": "getCustomers",
				"default": ""
			},
			{
				"name": "pause_reason",
				"apiName": "pause_reason",
				"displayName": "Pause Reason",
				"description": "Keeps only the schedules stopped for this reason — the same value the response returns in `pause.reason`",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "USER",
						"value": "USER"
					},
					{
						"name": "DOWNGRADE",
						"value": "DOWNGRADE"
					},
					{
						"name": "GENERATION FAILURE",
						"value": "GENERATION_FAILURE"
					}
				],
				"default": ""
			},
			{
				"name": "sort_by",
				"apiName": "sort_by",
				"displayName": "Sort By",
				"description": "Field to sort by",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "Name",
						"value": "name"
					},
					{
						"name": "Next Generation",
						"value": "next_generation"
					},
					{
						"name": "Status",
						"value": "status"
					},
					{
						"name": "Created At",
						"value": "created_at"
					}
				],
				"default": ""
			},
			{
				"name": "sort_order",
				"apiName": "sort_order",
				"displayName": "Sort Order",
				"description": "Sort direction",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "Asc",
						"value": "asc"
					},
					{
						"name": "Desc",
						"value": "desc"
					}
				],
				"default": ""
			}
		],
		"optionalCollectionName": "options",
		"queryParamNames": [
			"status",
			"customer_id",
			"pause_reason",
			"sort_by",
			"sort_order"
		],
		"paginated": true,
		"isList": true,
		"listKey": "recurring_invoices"
	},
	{
		"resource": "recurringInvoice",
		"operation": "create",
		"displayName": "Create",
		"action": "Create a recurring invoice",
		"description": "Creates a recurring invoice template under this company: the invoice data it repeats (lines, recipient, series, payment) plus the recurrence that drives it, with `frequency` of 1, 3 or 12 months and `draft_in_advance` for a review draft",
		"operationId": "createCompanyRecurringInvoice",
		"method": "POST",
		"path": "/v1/companies/{company_id}/recurring-invoices",
		"pathParams": [],
		"requiredFields": [
			{
				"name": "name",
				"apiName": "name",
				"displayName": "Name",
				"description": "Format: max 255 characters",
				"required": true,
				"validation": {
					"pattern": "^\\S.*$",
					"minLength": 1,
					"maxLength": 255
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "day_of_month",
				"apiName": "day_of_month",
				"displayName": "Day Of Month",
				"description": "Day of the month the invoices are issued (between 1 and 31)",
				"required": true,
				"validation": {
					"minimum": 1,
					"maximum": 31
				},
				"type": "number",
				"default": 0,
				"numberPrecision": 0
			},
			{
				"name": "start_date",
				"apiName": "start_date",
				"displayName": "Start Date",
				"description": "Date the subscription started (YYYY-MM-DD)",
				"required": true,
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "invoice_type",
				"apiName": "invoice_type",
				"displayName": "Invoice Type",
				"description": "Type of the invoices a recurring template generates: `STANDARD` for an identified recipient, `SIMPLIFIED` for a recipient that is not identified",
				"required": true,
				"type": "options",
				"options": [
					{
						"name": "STANDARD",
						"value": "STANDARD"
					},
					{
						"name": "SIMPLIFIED",
						"value": "SIMPLIFIED"
					}
				],
				"default": "STANDARD"
			},
			{
				"name": "lines_recurringInvoice_create",
				"apiName": "lines",
				"displayName": "Lines",
				"required": true,
				"validation": {
					"minItems": 1
				},
				"type": "fixedCollection",
				"fields": [
					{
						"name": "description",
						"apiName": "description",
						"displayName": "Description",
						"description": "Format: max 2000 characters",
						"required": true,
						"validation": {
							"maxLength": 2000
						},
						"type": "string",
						"default": ""
					},
					{
						"name": "quantity",
						"apiName": "quantity",
						"displayName": "Quantity",
						"description": "Format: min 0.01",
						"required": true,
						"validation": {
							"minimum": 0.01,
							"multipleOf": 0.0001
						},
						"type": "number",
						"default": 0
					},
					{
						"name": "unit",
						"apiName": "unit",
						"displayName": "Unit",
						"description": "Format: max 20 characters",
						"validation": {
							"maxLength": 20
						},
						"type": "string",
						"default": ""
					},
					{
						"name": "price_mode",
						"apiName": "price_mode",
						"displayName": "Price Given As",
						"description": "Which figure you are stating for this line. BeeL works the other two out.",
						"type": "options",
						"uiOnly": true,
						"options": [
							{
								"name": "Unit Price",
								"value": "unit_price",
								"description": "Price per unit, before taxes — the usual case"
							},
							{
								"name": "Line Total Without Tax",
								"value": "total_excluding_tax",
								"description": "You know the taxable base and want it respected exactly"
							},
							{
								"name": "Line Total With Tax",
								"value": "total_including_tax",
								"description": "You know what the customer pays and want the base worked back from it"
							}
						],
						"default": "unit_price"
					},
					{
						"name": "unit_price",
						"apiName": "unit_price",
						"displayName": "Unit Price",
						"description": "Unit price before taxes (between 0 and 999999.9999)",
						"validation": {
							"minimum": 0,
							"maximum": 999999.9999
						},
						"type": "number",
						"default": 0,
						"showWhen": {
							"field": "price_mode",
							"values": [
								"unit_price"
							]
						}
					},
					{
						"name": "total_excluding_tax",
						"apiName": "total_excluding_tax",
						"displayName": "Total Excluding Tax",
						"description": "Declared line total excluding taxes: this amount IS the taxable base, exactly, with no recalculation (between 0 and 99999999.99)",
						"validation": {
							"minimum": 0,
							"maximum": 99999999.99
						},
						"type": "number",
						"default": 0,
						"showWhen": {
							"field": "price_mode",
							"values": [
								"total_excluding_tax"
							]
						}
					},
					{
						"name": "total_including_tax",
						"apiName": "total_including_tax",
						"displayName": "Total Including Tax",
						"description": "Declared line total including taxes — what the customer pays (between 0 and 99999999.99)",
						"validation": {
							"minimum": 0,
							"maximum": 99999999.99
						},
						"type": "number",
						"default": 0,
						"showWhen": {
							"field": "price_mode",
							"values": [
								"total_including_tax"
							]
						}
					},
					{
						"name": "discount_percentage",
						"apiName": "discount_percentage",
						"displayName": "Discount Percentage",
						"description": "Format: between 0 and 100",
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "number",
						"default": 0
					},
					{
						"name": "tax_type",
						"apiName": "tax_type",
						"displayName": "Tax Type",
						"description": "Tax type",
						"type": "string",
						"default": ""
					},
					{
						"name": "vat_rate",
						"apiName": "vat_rate",
						"displayName": "Vat Rate",
						"required": true,
						"type": "number",
						"default": 0
					},
					{
						"name": "regime_key",
						"apiName": "regime_key",
						"displayName": "Regime Key",
						"description": "VeriFactu regime key",
						"type": "string",
						"default": ""
					},
					{
						"name": "equivalence_surcharge_rate",
						"apiName": "equivalence_surcharge_rate",
						"displayName": "Equivalence Surcharge Rate",
						"type": "number",
						"default": 0
					},
					{
						"name": "irpf_rate",
						"apiName": "irpf_rate",
						"displayName": "IRPF Rate",
						"type": "number",
						"default": 0
					},
					{
						"name": "exemption_reason",
						"apiName": "exemption_reason",
						"displayName": "Exemption Reason",
						"description": "Tax exemption reason code per the Spanish VAT Law (Ley 37/1992, LIVA), with the VeriFactu code each one is reported as",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "Exempt — Art. 20 LIVA",
								"value": "EXENTA_ART_20",
								"description": "exempt, art. 20 (domestic operations such as medical, educational,"
							},
							{
								"name": "Exempt — Art. 21 LIVA",
								"value": "EXENTA_ART_21",
								"description": "exempt, art. 21 (exports of goods). E2."
							},
							{
								"name": "Exempt — Art. 22 LIVA",
								"value": "EXENTA_ART_22",
								"description": "exempt, art. 22 (operations treated as exports). E3."
							},
							{
								"name": "Exempt — Art. 24 LIVA",
								"value": "EXENTA_ART_24",
								"description": "exempt, art. 24 (free zones, warehouses and customs regimes). E4."
							},
							{
								"name": "Exempt — Art. 25 LIVA",
								"value": "EXENTA_ART_25",
								"description": "exempt, art. 25 (intra-community supplies of goods). E5."
							},
							{
								"name": "Exempt — Art. 26 LIVA",
								"value": "EXENTA_ART_26",
								"description": "exempt, art. 26 (intra-community acquisitions of goods)."
							},
							{
								"name": "Exempt — Art. 140 LIVA",
								"value": "EXENTA_ART_140",
								"description": "investment gold exemption, art. 140 bis (usually with `regime_key`"
							},
							{
								"name": "Not Subject to VAT — Art. 7.9 LIVA",
								"value": "NO_SUJETA_ART_7_9",
								"description": "not subject under art. 7 (such as the transfer of a business as"
							},
							{
								"name": "Not Subject to VAT — Outside the Spanish VAT Territory",
								"value": "NO_SUJETA_LOCALIZACION",
								"description": "not subject by the place-of-supply rules (intra-community"
							},
							{
								"name": "Reverse Charge — Art. 84.2.a LIVA",
								"value": "ISP_ART_84_2_A"
							},
							{
								"name": "Reverse Charge — Art. 84.2.b LIVA",
								"value": "ISP_ART_84_2_B"
							},
							{
								"name": "Reverse Charge — Art. 84.2.c LIVA",
								"value": "ISP_ART_84_2_C"
							},
							{
								"name": "Reverse Charge — Art. 84.2.d LIVA",
								"value": "ISP_ART_84_2_D"
							},
							{
								"name": "Reverse Charge — Art. 84.2.e LIVA",
								"value": "ISP_ART_84_2_E"
							},
							{
								"name": "Reverse Charge — Art. 84.2.f LIVA",
								"value": "ISP_ART_84_2_F"
							},
							{
								"name": "Reverse Charge — Art. 84.2.g LIVA",
								"value": "ISP_ART_84_2_G",
								"description": "reverse charge of letter g) (silver, platinum, palladium, mobile phones,"
							},
							{
								"name": "Special Regime — Art. 129 LIVA",
								"value": "REGIMEN_ART_129"
							},
							{
								"name": "Special Regime — Art. 135 LIVA",
								"value": "REGIMEN_ART_135"
							},
							{
								"name": "Special Regime — Art. 141 LIVA",
								"value": "REGIMEN_ART_141"
							},
							{
								"name": "Special Regime — Art. 154 LIVA",
								"value": "REGIMEN_ART_154"
							},
							{
								"name": "Special Regime — Art. 163 Decies LIVA",
								"value": "REGIMEN_ART_163_DECIES"
							},
							{
								"name": "Other",
								"value": "OTRO",
								"description": "any other provision. Requires the text in `exemption_reason_text`. E6."
							}
						],
						"default": ""
					},
					{
						"name": "exemption_reason_text",
						"apiName": "exemption_reason_text",
						"displayName": "Exemption Reason Text",
						"description": "Custom exemption text (max 500 characters)",
						"validation": {
							"maxLength": 500
						},
						"type": "string",
						"default": ""
					},
					{
						"name": "nature",
						"apiName": "nature",
						"displayName": "Nature",
						"description": "Whether the line is a supply of goods or a provision of services, carried to every invoice the template generates",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "GOODS",
								"value": "GOODS"
							},
							{
								"name": "SERVICES",
								"value": "SERVICES"
							}
						],
						"default": ""
					}
				],
				"multipleValues": true,
				"default": {}
			}
		],
		"optionalFields": [
			{
				"name": "frequency",
				"apiName": "frequency",
				"displayName": "Frequency",
				"description": "Generation cadence: `MONTHLY` every month, `QUARTERLY` every 3 months, `YEARLY` every 12 months",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "MONTHLY",
						"value": "MONTHLY"
					},
					{
						"name": "QUARTERLY",
						"value": "QUARTERLY"
					},
					{
						"name": "YEARLY",
						"value": "YEARLY"
					}
				],
				"default": ""
			},
			{
				"name": "draft_in_advance",
				"apiName": "draft_in_advance",
				"displayName": "Draft In Advance",
				"description": "Whether the template prepares a draft for review before emitting",
				"type": "boolean",
				"default": false
			},
			{
				"name": "preview_days",
				"apiName": "preview_days",
				"displayName": "Preview Days",
				"description": "**Deprecated.** Superseded by `draft_in_advance`, because the review window is no longer a number you pick: it is fixed at 5 days (between 0 and 30)",
				"validation": {
					"minimum": 0,
					"maximum": 30
				},
				"type": "number",
				"default": 0,
				"numberPrecision": 0
			},
			{
				"name": "end_date",
				"apiName": "end_date",
				"displayName": "End Date",
				"description": "Format: YYYY-MM-DD",
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "series_id",
				"apiName": "series_id",
				"displayName": "Series ID",
				"description": "Series the generated invoices are numbered in",
				"validation": {
					"format": "uuid"
				},
				"type": "options",
				"loadOptionsMethod": "getSeries",
				"default": ""
			},
			{
				"name": "max_invoices",
				"apiName": "max_invoices",
				"displayName": "Max Invoices",
				"description": "Total number of invoices this template will generate before ending on its own, between 2 and 600",
				"type": "number",
				"default": 0,
				"numberPrecision": 0
			},
			{
				"name": "customer_id",
				"apiName": "customer_id",
				"displayName": "Customer ID",
				"validation": {
					"format": "uuid"
				},
				"type": "options",
				"loadOptionsMethod": "getCustomers",
				"default": ""
			},
			{
				"name": "payment_method",
				"apiName": "payment_method",
				"displayName": "Payment Method",
				"description": "Payment method",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "NONE",
						"value": "NONE"
					},
					{
						"name": "BANK TRANSFER",
						"value": "BANK_TRANSFER"
					},
					{
						"name": "CARD",
						"value": "CARD"
					},
					{
						"name": "CASH",
						"value": "CASH"
					},
					{
						"name": "CHECK",
						"value": "CHECK"
					},
					{
						"name": "DIRECT DEBIT",
						"value": "DIRECT_DEBIT"
					},
					{
						"name": "BIZUM",
						"value": "BIZUM"
					},
					{
						"name": "OTHER",
						"value": "OTHER"
					}
				],
				"default": ""
			},
			{
				"name": "payment_iban",
				"apiName": "payment_iban",
				"displayName": "Payment IBAN",
				"type": "string",
				"default": ""
			},
			{
				"name": "payment_swift",
				"apiName": "payment_swift",
				"displayName": "Payment SWIFT",
				"type": "string",
				"default": ""
			},
			{
				"name": "payment_term_days",
				"apiName": "payment_term_days",
				"displayName": "Payment Term Days",
				"type": "number",
				"default": 0,
				"numberPrecision": 0
			},
			{
				"name": "notes",
				"apiName": "notes",
				"displayName": "Notes",
				"type": "string",
				"default": ""
			},
			{
				"name": "custom_fields",
				"apiName": "custom_fields",
				"displayName": "Custom Fields",
				"description": "Values for the company's custom fields that every generated invoice copies, at most one per `key`; a repeated `key` answers `422 VALIDATION_ERROR`",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "key",
						"apiName": "key",
						"displayName": "Key",
						"description": "Identifier of the custom field within the company, chosen when the field is created: lowercase letters, digits and `_`, up to 64 characters (max 64 characters)",
						"required": true,
						"validation": {
							"pattern": "^[a-z0-9_]{1,64}$",
							"minLength": 1,
							"maxLength": 64
						},
						"type": "string",
						"default": "",
						"placeholder": "store"
					},
					{
						"name": "value",
						"apiName": "value",
						"displayName": "Value",
						"description": "Text of the value (max 255 characters)",
						"required": true,
						"validation": {
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "Main Street 12"
					}
				],
				"multipleValues": true,
				"default": {}
			},
			{
				"name": "send_automatically",
				"apiName": "send_automatically",
				"displayName": "Send Automatically",
				"type": "boolean",
				"default": false
			},
			{
				"name": "email_configuration",
				"apiName": "email_configuration",
				"displayName": "Email Configuration",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "recipients",
						"apiName": "recipients",
						"displayName": "Recipients",
						"description": "Format: min 5 characters, max 255 characters",
						"type": "string",
						"validation": {
							"pattern": "^[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+@[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+\\.[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+$",
							"minLength": 5,
							"maxLength": 255
						},
						"multipleValues": true,
						"default": []
					},
					{
						"name": "cc",
						"apiName": "cc",
						"displayName": "CC",
						"description": "Format: min 5 characters, max 255 characters",
						"type": "string",
						"validation": {
							"pattern": "^[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+@[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+\\.[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+$",
							"minLength": 5,
							"maxLength": 255
						},
						"multipleValues": true,
						"default": []
					},
					{
						"name": "subject",
						"apiName": "subject",
						"displayName": "Subject",
						"type": "string",
						"default": ""
					},
					{
						"name": "message",
						"apiName": "message",
						"displayName": "Message",
						"type": "string",
						"default": ""
					}
				],
				"default": {}
			}
		],
		"filters": [],
		"optionalCollectionName": "additionalFields",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "recurringInvoice",
		"operation": "get",
		"displayName": "Get",
		"action": "Get a recurring invoice",
		"description": "Retrieves the full details of a recurring invoice template of this company, including its schedule, template lines and next generation date",
		"operationId": "getCompanyRecurringInvoice",
		"method": "GET",
		"path": "/v1/companies/{company_id}/recurring-invoices/{recurring_invoice_id}",
		"pathParams": [
			{
				"name": "recurringInvoiceId",
				"apiName": "recurring_invoice_id",
				"displayName": "Recurring Invoice ID",
				"description": "Unique identifier (UUID) of the recurring invoice template, as returned when it is created or listed",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": ""
			}
		],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "recurringInvoice",
		"operation": "update",
		"displayName": "Update",
		"action": "Update a recurring invoice",
		"description": "Updates only the fields present in the body of a recurring invoice template, leaving the rest as they are",
		"operationId": "patchCompanyRecurringInvoice",
		"method": "PATCH",
		"path": "/v1/companies/{company_id}/recurring-invoices/{recurring_invoice_id}",
		"pathParams": [
			{
				"name": "recurringInvoiceId",
				"apiName": "recurring_invoice_id",
				"displayName": "Recurring Invoice ID",
				"description": "Unique identifier (UUID) of the recurring invoice template, as returned when it is created or listed",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": ""
			}
		],
		"requiredFields": [],
		"optionalFields": [
			{
				"name": "name",
				"apiName": "name",
				"displayName": "Name",
				"description": "Template name (max 255 characters)",
				"validation": {
					"pattern": "^\\S.*$",
					"minLength": 1,
					"maxLength": 255
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "frequency",
				"apiName": "frequency",
				"displayName": "Frequency",
				"description": "Generation cadence: `MONTHLY` every month, `QUARTERLY` every 3 months, `YEARLY` every 12 months",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "MONTHLY",
						"value": "MONTHLY"
					},
					{
						"name": "QUARTERLY",
						"value": "QUARTERLY"
					},
					{
						"name": "YEARLY",
						"value": "YEARLY"
					}
				],
				"default": ""
			},
			{
				"name": "day_of_month",
				"apiName": "day_of_month",
				"displayName": "Day Of Month",
				"description": "Day of the month the invoices are issued (between 1 and 31)",
				"validation": {
					"minimum": 1,
					"maximum": 31
				},
				"type": "number",
				"default": 0,
				"numberPrecision": 0
			},
			{
				"name": "start_date",
				"apiName": "start_date",
				"displayName": "Start Date",
				"description": "First issue date (YYYY-MM-DD)",
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "draft_in_advance",
				"apiName": "draft_in_advance",
				"displayName": "Draft In Advance",
				"description": "Whether the template prepares a draft for review before emitting",
				"type": "boolean",
				"default": false
			},
			{
				"name": "preview_days",
				"apiName": "preview_days",
				"displayName": "Preview Days",
				"description": "**Deprecated.** Superseded by `draft_in_advance` (between 0 and 30)",
				"validation": {
					"minimum": 0,
					"maximum": 30
				},
				"type": "number",
				"default": 0,
				"numberPrecision": 0
			},
			{
				"name": "end_date",
				"apiName": "end_date",
				"displayName": "End Date",
				"description": "Date the recurrence stops (YYYY-MM-DD)",
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "max_invoices",
				"apiName": "max_invoices",
				"displayName": "Max Invoices",
				"description": "Total number of invoices this template will generate before ending on its own, between 2 and 600",
				"type": "number",
				"default": 0,
				"numberPrecision": 0
			},
			{
				"name": "series_id",
				"apiName": "series_id",
				"displayName": "Series ID",
				"description": "Series the generated invoices are numbered in",
				"validation": {
					"format": "uuid"
				},
				"type": "options",
				"loadOptionsMethod": "getSeries",
				"default": ""
			},
			{
				"name": "invoice_type",
				"apiName": "invoice_type",
				"displayName": "Invoice Type",
				"description": "Type of the invoices the template generates",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "STANDARD",
						"value": "STANDARD"
					},
					{
						"name": "SIMPLIFIED",
						"value": "SIMPLIFIED"
					}
				],
				"default": ""
			},
			{
				"name": "customer_id",
				"apiName": "customer_id",
				"displayName": "Customer ID",
				"description": "Recipient of the generated invoices",
				"validation": {
					"format": "uuid"
				},
				"type": "options",
				"loadOptionsMethod": "getCustomers",
				"default": ""
			},
			{
				"name": "lines",
				"apiName": "lines",
				"displayName": "Lines",
				"description": "Template lines, replaced as a whole (they are not patched line by line)",
				"validation": {
					"minItems": 1
				},
				"type": "fixedCollection",
				"fields": [
					{
						"name": "description",
						"apiName": "description",
						"displayName": "Description",
						"description": "Format: max 2000 characters",
						"required": true,
						"validation": {
							"maxLength": 2000
						},
						"type": "string",
						"default": ""
					},
					{
						"name": "quantity",
						"apiName": "quantity",
						"displayName": "Quantity",
						"description": "Format: min 0.01",
						"required": true,
						"validation": {
							"minimum": 0.01,
							"multipleOf": 0.0001
						},
						"type": "number",
						"default": 0
					},
					{
						"name": "unit",
						"apiName": "unit",
						"displayName": "Unit",
						"description": "Format: max 20 characters",
						"validation": {
							"maxLength": 20
						},
						"type": "string",
						"default": ""
					},
					{
						"name": "price_mode",
						"apiName": "price_mode",
						"displayName": "Price Given As",
						"description": "Which figure you are stating for this line. BeeL works the other two out.",
						"type": "options",
						"uiOnly": true,
						"options": [
							{
								"name": "Unit Price",
								"value": "unit_price",
								"description": "Price per unit, before taxes — the usual case"
							},
							{
								"name": "Line Total Without Tax",
								"value": "total_excluding_tax",
								"description": "You know the taxable base and want it respected exactly"
							},
							{
								"name": "Line Total With Tax",
								"value": "total_including_tax",
								"description": "You know what the customer pays and want the base worked back from it"
							}
						],
						"default": "unit_price"
					},
					{
						"name": "unit_price",
						"apiName": "unit_price",
						"displayName": "Unit Price",
						"description": "Unit price before taxes (between 0 and 999999.9999)",
						"validation": {
							"minimum": 0,
							"maximum": 999999.9999
						},
						"type": "number",
						"default": 0,
						"showWhen": {
							"field": "price_mode",
							"values": [
								"unit_price"
							]
						}
					},
					{
						"name": "total_excluding_tax",
						"apiName": "total_excluding_tax",
						"displayName": "Total Excluding Tax",
						"description": "Declared line total excluding taxes: this amount IS the taxable base, exactly, with no recalculation (between 0 and 99999999.99)",
						"validation": {
							"minimum": 0,
							"maximum": 99999999.99
						},
						"type": "number",
						"default": 0,
						"showWhen": {
							"field": "price_mode",
							"values": [
								"total_excluding_tax"
							]
						}
					},
					{
						"name": "total_including_tax",
						"apiName": "total_including_tax",
						"displayName": "Total Including Tax",
						"description": "Declared line total including taxes — what the customer pays (between 0 and 99999999.99)",
						"validation": {
							"minimum": 0,
							"maximum": 99999999.99
						},
						"type": "number",
						"default": 0,
						"showWhen": {
							"field": "price_mode",
							"values": [
								"total_including_tax"
							]
						}
					},
					{
						"name": "discount_percentage",
						"apiName": "discount_percentage",
						"displayName": "Discount Percentage",
						"description": "Format: between 0 and 100",
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "number",
						"default": 0
					},
					{
						"name": "tax_type",
						"apiName": "tax_type",
						"displayName": "Tax Type",
						"description": "Tax type",
						"type": "string",
						"default": ""
					},
					{
						"name": "vat_rate",
						"apiName": "vat_rate",
						"displayName": "Vat Rate",
						"required": true,
						"type": "number",
						"default": 0
					},
					{
						"name": "regime_key",
						"apiName": "regime_key",
						"displayName": "Regime Key",
						"description": "VeriFactu regime key",
						"type": "string",
						"default": ""
					},
					{
						"name": "equivalence_surcharge_rate",
						"apiName": "equivalence_surcharge_rate",
						"displayName": "Equivalence Surcharge Rate",
						"type": "number",
						"default": 0
					},
					{
						"name": "irpf_rate",
						"apiName": "irpf_rate",
						"displayName": "IRPF Rate",
						"type": "number",
						"default": 0
					},
					{
						"name": "exemption_reason",
						"apiName": "exemption_reason",
						"displayName": "Exemption Reason",
						"description": "Tax exemption reason code per the Spanish VAT Law (Ley 37/1992, LIVA), with the VeriFactu code each one is reported as",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "Exempt — Art. 20 LIVA",
								"value": "EXENTA_ART_20",
								"description": "exempt, art. 20 (domestic operations such as medical, educational,"
							},
							{
								"name": "Exempt — Art. 21 LIVA",
								"value": "EXENTA_ART_21",
								"description": "exempt, art. 21 (exports of goods). E2."
							},
							{
								"name": "Exempt — Art. 22 LIVA",
								"value": "EXENTA_ART_22",
								"description": "exempt, art. 22 (operations treated as exports). E3."
							},
							{
								"name": "Exempt — Art. 24 LIVA",
								"value": "EXENTA_ART_24",
								"description": "exempt, art. 24 (free zones, warehouses and customs regimes). E4."
							},
							{
								"name": "Exempt — Art. 25 LIVA",
								"value": "EXENTA_ART_25",
								"description": "exempt, art. 25 (intra-community supplies of goods). E5."
							},
							{
								"name": "Exempt — Art. 26 LIVA",
								"value": "EXENTA_ART_26",
								"description": "exempt, art. 26 (intra-community acquisitions of goods)."
							},
							{
								"name": "Exempt — Art. 140 LIVA",
								"value": "EXENTA_ART_140",
								"description": "investment gold exemption, art. 140 bis (usually with `regime_key`"
							},
							{
								"name": "Not Subject to VAT — Art. 7.9 LIVA",
								"value": "NO_SUJETA_ART_7_9",
								"description": "not subject under art. 7 (such as the transfer of a business as"
							},
							{
								"name": "Not Subject to VAT — Outside the Spanish VAT Territory",
								"value": "NO_SUJETA_LOCALIZACION",
								"description": "not subject by the place-of-supply rules (intra-community"
							},
							{
								"name": "Reverse Charge — Art. 84.2.a LIVA",
								"value": "ISP_ART_84_2_A"
							},
							{
								"name": "Reverse Charge — Art. 84.2.b LIVA",
								"value": "ISP_ART_84_2_B"
							},
							{
								"name": "Reverse Charge — Art. 84.2.c LIVA",
								"value": "ISP_ART_84_2_C"
							},
							{
								"name": "Reverse Charge — Art. 84.2.d LIVA",
								"value": "ISP_ART_84_2_D"
							},
							{
								"name": "Reverse Charge — Art. 84.2.e LIVA",
								"value": "ISP_ART_84_2_E"
							},
							{
								"name": "Reverse Charge — Art. 84.2.f LIVA",
								"value": "ISP_ART_84_2_F"
							},
							{
								"name": "Reverse Charge — Art. 84.2.g LIVA",
								"value": "ISP_ART_84_2_G",
								"description": "reverse charge of letter g) (silver, platinum, palladium, mobile phones,"
							},
							{
								"name": "Special Regime — Art. 129 LIVA",
								"value": "REGIMEN_ART_129"
							},
							{
								"name": "Special Regime — Art. 135 LIVA",
								"value": "REGIMEN_ART_135"
							},
							{
								"name": "Special Regime — Art. 141 LIVA",
								"value": "REGIMEN_ART_141"
							},
							{
								"name": "Special Regime — Art. 154 LIVA",
								"value": "REGIMEN_ART_154"
							},
							{
								"name": "Special Regime — Art. 163 Decies LIVA",
								"value": "REGIMEN_ART_163_DECIES"
							},
							{
								"name": "Other",
								"value": "OTRO",
								"description": "any other provision. Requires the text in `exemption_reason_text`. E6."
							}
						],
						"default": ""
					},
					{
						"name": "exemption_reason_text",
						"apiName": "exemption_reason_text",
						"displayName": "Exemption Reason Text",
						"description": "Custom exemption text (max 500 characters)",
						"validation": {
							"maxLength": 500
						},
						"type": "string",
						"default": ""
					},
					{
						"name": "nature",
						"apiName": "nature",
						"displayName": "Nature",
						"description": "Whether the line is a supply of goods or a provision of services, carried to every invoice the template generates",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "GOODS",
								"value": "GOODS"
							},
							{
								"name": "SERVICES",
								"value": "SERVICES"
							}
						],
						"default": ""
					}
				],
				"multipleValues": true,
				"default": {}
			},
			{
				"name": "payment_method",
				"apiName": "payment_method",
				"displayName": "Payment Method",
				"description": "Payment method",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "NONE",
						"value": "NONE"
					},
					{
						"name": "BANK TRANSFER",
						"value": "BANK_TRANSFER"
					},
					{
						"name": "CARD",
						"value": "CARD"
					},
					{
						"name": "CASH",
						"value": "CASH"
					},
					{
						"name": "CHECK",
						"value": "CHECK"
					},
					{
						"name": "DIRECT DEBIT",
						"value": "DIRECT_DEBIT"
					},
					{
						"name": "BIZUM",
						"value": "BIZUM"
					},
					{
						"name": "OTHER",
						"value": "OTHER"
					}
				],
				"default": ""
			},
			{
				"name": "payment_iban",
				"apiName": "payment_iban",
				"displayName": "Payment IBAN",
				"type": "string",
				"default": ""
			},
			{
				"name": "payment_swift",
				"apiName": "payment_swift",
				"displayName": "Payment SWIFT",
				"type": "string",
				"default": ""
			},
			{
				"name": "payment_term_days",
				"apiName": "payment_term_days",
				"displayName": "Payment Term Days",
				"type": "number",
				"default": 0,
				"numberPrecision": 0
			},
			{
				"name": "notes",
				"apiName": "notes",
				"displayName": "Notes",
				"description": "Notes printed on the generated invoices",
				"type": "string",
				"default": ""
			},
			{
				"name": "custom_fields",
				"apiName": "custom_fields",
				"displayName": "Custom Fields",
				"description": "Replaces the custom fields of the template as a whole: the list sent becomes the new list",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "key",
						"apiName": "key",
						"displayName": "Key",
						"description": "Identifier of the custom field within the company, chosen when the field is created: lowercase letters, digits and `_`, up to 64 characters (max 64 characters)",
						"required": true,
						"validation": {
							"pattern": "^[a-z0-9_]{1,64}$",
							"minLength": 1,
							"maxLength": 64
						},
						"type": "string",
						"default": "",
						"placeholder": "store"
					},
					{
						"name": "value",
						"apiName": "value",
						"displayName": "Value",
						"description": "Text of the value (max 255 characters)",
						"required": true,
						"validation": {
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "Main Street 12"
					}
				],
				"multipleValues": true,
				"default": {}
			},
			{
				"name": "send_automatically",
				"apiName": "send_automatically",
				"displayName": "Send Automatically",
				"type": "boolean",
				"default": false
			},
			{
				"name": "email_configuration",
				"apiName": "email_configuration",
				"displayName": "Email Configuration",
				"description": "Email delivery settings, replaced as a whole",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "recipients",
						"apiName": "recipients",
						"displayName": "Recipients",
						"description": "Format: min 5 characters, max 255 characters",
						"type": "string",
						"validation": {
							"pattern": "^[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+@[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+\\.[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+$",
							"minLength": 5,
							"maxLength": 255
						},
						"multipleValues": true,
						"default": []
					},
					{
						"name": "cc",
						"apiName": "cc",
						"displayName": "CC",
						"description": "Format: min 5 characters, max 255 characters",
						"type": "string",
						"validation": {
							"pattern": "^[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+@[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+\\.[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+$",
							"minLength": 5,
							"maxLength": 255
						},
						"multipleValues": true,
						"default": []
					},
					{
						"name": "subject",
						"apiName": "subject",
						"displayName": "Subject",
						"type": "string",
						"default": ""
					},
					{
						"name": "message",
						"apiName": "message",
						"displayName": "Message",
						"type": "string",
						"default": ""
					}
				],
				"default": {}
			}
		],
		"filters": [],
		"optionalCollectionName": "updateFields",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "recurringInvoice",
		"operation": "delete",
		"displayName": "Delete",
		"action": "Delete a recurring invoice",
		"description": "Permanently deletes a recurring invoice template of this company and cancels any pending scheduled generations",
		"operationId": "deleteCompanyRecurringInvoice",
		"method": "DELETE",
		"path": "/v1/companies/{company_id}/recurring-invoices/{recurring_invoice_id}",
		"pathParams": [
			{
				"name": "recurringInvoiceId",
				"apiName": "recurring_invoice_id",
				"displayName": "Recurring Invoice ID",
				"description": "Unique identifier (UUID) of the recurring invoice template, as returned when it is created or listed",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": ""
			}
		],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "recurringInvoice",
		"operation": "setStatus",
		"displayName": "Set Status",
		"action": "Set the status of a recurring invoice",
		"description": "Sets the lifecycle status of a recurring invoice template: `PAUSED` pauses generation, `ACTIVE` resumes it and `COMPLETED` ends it for good",
		"operationId": "setCompanyRecurringInvoiceStatus",
		"method": "PUT",
		"path": "/v1/companies/{company_id}/recurring-invoices/{recurring_invoice_id}/status",
		"pathParams": [
			{
				"name": "recurringInvoiceId",
				"apiName": "recurring_invoice_id",
				"displayName": "Recurring Invoice ID",
				"description": "Unique identifier (UUID) of the recurring invoice template, as returned when it is created or listed",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": ""
			}
		],
		"requiredFields": [
			{
				"name": "status_recurringInvoice_setStatus",
				"apiName": "status",
				"displayName": "Status",
				"description": "Target status",
				"required": true,
				"type": "options",
				"options": [
					{
						"name": "ACTIVE",
						"value": "ACTIVE"
					},
					{
						"name": "PAUSED",
						"value": "PAUSED"
					},
					{
						"name": "COMPLETED",
						"value": "COMPLETED"
					}
				],
				"default": "ACTIVE"
			}
		],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "updateFields",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "recurringInvoice",
		"operation": "skipNext",
		"displayName": "Skip Next",
		"action": "Skip the next generation of a recurring invoice",
		"description": "Skips the next scheduled invoice generation and advances the generation date to the following period",
		"operationId": "skipCompanyRecurringInvoice",
		"method": "POST",
		"path": "/v1/companies/{company_id}/recurring-invoices/{recurring_invoice_id}/skip",
		"pathParams": [
			{
				"name": "recurringInvoiceId",
				"apiName": "recurring_invoice_id",
				"displayName": "Recurring Invoice ID",
				"description": "Unique identifier (UUID) of the recurring invoice template, as returned when it is created or listed",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": ""
			}
		],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "recurringInvoice",
		"operation": "generateNow",
		"displayName": "Generate Now",
		"action": "Generate an invoice now from a recurring template",
		"description": "Runs the generation of this recurring template immediately, out of its schedule",
		"operationId": "generateCompanyRecurringInvoiceNow",
		"method": "POST",
		"path": "/v1/companies/{company_id}/recurring-invoices/{recurring_invoice_id}/generate",
		"pathParams": [
			{
				"name": "recurringInvoiceId",
				"apiName": "recurring_invoice_id",
				"displayName": "Recurring Invoice ID",
				"description": "Unique identifier (UUID) of the recurring invoice template, as returned when it is created or listed",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": ""
			}
		],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "recurringInvoice",
		"operation": "getNextOccurrence",
		"displayName": "Get Next Occurrence",
		"action": "Get the next occurrence of a recurring invoice",
		"description": "Returns the invoice the next generation of this recurring template would produce, from the current issuer, recipient and series data",
		"operationId": "getCompanyRecurringInvoiceNextOccurrence",
		"method": "GET",
		"path": "/v1/companies/{company_id}/recurring-invoices/{recurring_invoice_id}/next-occurrence",
		"pathParams": [
			{
				"name": "recurringInvoiceId",
				"apiName": "recurring_invoice_id",
				"displayName": "Recurring Invoice ID",
				"description": "Unique identifier (UUID) of the recurring invoice template, as returned when it is created or listed",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": ""
			}
		],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "recurringInvoice",
		"operation": "getHistory",
		"displayName": "Get History",
		"action": "Get the generation history of a recurring invoice",
		"description": "Returns every entry of this schedule's history, newest first: the invoices it generated and the periods it did not, such as a failed run, a skipped slot or a pause",
		"operationId": "getCompanyRecurringInvoiceHistory",
		"method": "GET",
		"path": "/v1/companies/{company_id}/recurring-invoices/{recurring_invoice_id}/history",
		"pathParams": [
			{
				"name": "recurringInvoiceId",
				"apiName": "recurring_invoice_id",
				"displayName": "Recurring Invoice ID",
				"description": "Unique identifier (UUID) of the recurring invoice template, as returned when it is created or listed",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": ""
			}
		],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": true,
		"isList": true,
		"listKey": "history"
	},
	{
		"resource": "recurringInvoice",
		"operation": "getStats",
		"displayName": "Get Stats",
		"action": "Get recurring invoice stats",
		"description": "Returns how many recurring schedules this company has alive, what they add up to per month, and how much invoicing is stopped because unattended generation broke",
		"operationId": "getCompanyRecurringInvoiceStats",
		"method": "GET",
		"path": "/v1/companies/{company_id}/recurring-invoices/stats",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "recurringInvoice",
		"operation": "createFromInvoice",
		"displayName": "Create From Invoice",
		"action": "Derive a recurring invoice from an existing invoice",
		"description": "Creates a recurring invoice template of this company taking lines, recipient, series, payment data and custom fields from an existing invoice, so only the recurrence has to be described",
		"operationId": "createCompanyRecurringInvoiceDerivation",
		"method": "POST",
		"path": "/v1/companies/{company_id}/recurring-invoices/derivations",
		"pathParams": [],
		"requiredFields": [
			{
				"name": "from_invoice_id",
				"apiName": "from_invoice_id",
				"displayName": "From Invoice ID",
				"description": "Invoice the template is derived from (UUID)",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "name",
				"apiName": "name",
				"displayName": "Name",
				"description": "Format: max 255 characters",
				"required": true,
				"validation": {
					"pattern": "^\\S.*$",
					"minLength": 1,
					"maxLength": 255
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "day_of_month",
				"apiName": "day_of_month",
				"displayName": "Day Of Month",
				"description": "Day of the month the invoices are issued (between 1 and 31)",
				"required": true,
				"validation": {
					"minimum": 1,
					"maximum": 31
				},
				"type": "number",
				"default": 0,
				"numberPrecision": 0
			},
			{
				"name": "start_date",
				"apiName": "start_date",
				"displayName": "Start Date",
				"description": "Date the subscription started (YYYY-MM-DD)",
				"required": true,
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": ""
			}
		],
		"optionalFields": [
			{
				"name": "frequency",
				"apiName": "frequency",
				"displayName": "Frequency",
				"description": "Generation cadence: `MONTHLY` every month, `QUARTERLY` every 3 months, `YEARLY` every 12 months",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "MONTHLY",
						"value": "MONTHLY"
					},
					{
						"name": "QUARTERLY",
						"value": "QUARTERLY"
					},
					{
						"name": "YEARLY",
						"value": "YEARLY"
					}
				],
				"default": ""
			},
			{
				"name": "draft_in_advance",
				"apiName": "draft_in_advance",
				"displayName": "Draft In Advance",
				"description": "Whether the template prepares a draft for review before emitting",
				"type": "boolean",
				"default": false
			},
			{
				"name": "end_date",
				"apiName": "end_date",
				"displayName": "End Date",
				"description": "Format: YYYY-MM-DD",
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "send_automatically",
				"apiName": "send_automatically",
				"displayName": "Send Automatically",
				"type": "boolean",
				"default": false
			},
			{
				"name": "email_configuration",
				"apiName": "email_configuration",
				"displayName": "Email Configuration",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "recipients",
						"apiName": "recipients",
						"displayName": "Recipients",
						"description": "Format: min 5 characters, max 255 characters",
						"type": "string",
						"validation": {
							"pattern": "^[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+@[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+\\.[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+$",
							"minLength": 5,
							"maxLength": 255
						},
						"multipleValues": true,
						"default": []
					},
					{
						"name": "cc",
						"apiName": "cc",
						"displayName": "CC",
						"description": "Format: min 5 characters, max 255 characters",
						"type": "string",
						"validation": {
							"pattern": "^[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+@[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+\\.[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+$",
							"minLength": 5,
							"maxLength": 255
						},
						"multipleValues": true,
						"default": []
					},
					{
						"name": "subject",
						"apiName": "subject",
						"displayName": "Subject",
						"type": "string",
						"default": ""
					},
					{
						"name": "message",
						"apiName": "message",
						"displayName": "Message",
						"type": "string",
						"default": ""
					}
				],
				"default": {}
			}
		],
		"filters": [],
		"optionalCollectionName": "additionalFields",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "configuration",
		"operation": "getTaxConfiguration",
		"displayName": "Get Tax Configuration",
		"action": "Get the tax configuration of a company",
		"description": "Returns the tax configuration of a company: its default main tax, exemption reason, IRPF and equivalence surcharge settings, and default payment method and term",
		"operationId": "getCompanyTaxConfiguration",
		"method": "GET",
		"path": "/v1/companies/{company_id}/tax-configuration",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "configuration",
		"operation": "getVerifactu",
		"displayName": "Get VeriFactu",
		"action": "Get the VeriFactu configuration of a company",
		"description": "Retrieves the VeriFactu configuration of this company",
		"operationId": "getCompanyVeriFactuConfiguration",
		"method": "GET",
		"path": "/v1/companies/{company_id}/verifactu-configuration",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "configuration",
		"operation": "getTaxTypes",
		"displayName": "Get Tax Types",
		"action": "List the tax types allowed in Spain",
		"description": "Returns the tax regimes and percentages BeeL accepts on an invoice, to validate a rate before sending it or to build your own picker",
		"operationId": "listTaxTypes",
		"method": "GET",
		"path": "/v1/tax-types",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "configuration",
		"operation": "getInvoiceCustomization",
		"displayName": "Get Invoice Customization",
		"action": "List the invoice PDF templates",
		"description": "Returns the PDF templates a NIF can be rendered with, with the `code` to send as `template_type` in `PUT …/invoice-customization` and a translated name and description",
		"operationId": "listInvoiceCustomizationOptions",
		"method": "GET",
		"path": "/v1/invoice-customization-options",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "configuration",
		"operation": "getCompliance",
		"displayName": "Get Compliance",
		"action": "Get the compliance systems of a company",
		"description": "Returns the tax systems this company reports its invoices through in the environment of the request: those that apply today (`ACTIVE`) and those scheduled to start later (`SCHEDULED`), each with its period and `settings`",
		"operationId": "getCompanyCompliance",
		"method": "GET",
		"path": "/v1/companies/{company_id}/compliance",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "nif",
		"operation": "validate",
		"displayName": "Validate",
		"action": "Validate a NIF against the AEAT register",
		"description": "Checks a NIF or CIF against the AEAT register through VeriFactu and returns what the register says about it",
		"operationId": "validateNif",
		"method": "POST",
		"path": "/v1/nif/validate",
		"pathParams": [],
		"requiredFields": [
			{
				"name": "nif",
				"apiName": "nif",
				"displayName": "NIF",
				"description": "NIF/CIF to validate against the AEAT census (exactly 9 characters)",
				"required": true,
				"validation": {
					"pattern": "^(\\d{8}[A-Z]|[ABCDEFGHJKLMNPQRSUVW]\\d{7}[A-Z0-9]|[XYZ]\\d{7}[A-Z])$",
					"minLength": 9,
					"maxLength": 9
				},
				"type": "string",
				"default": "",
				"placeholder": "12345678A"
			}
		],
		"optionalFields": [
			{
				"name": "legal_name",
				"apiName": "legal_name",
				"displayName": "Legal Name",
				"description": "Last name and first name (individual) or business name (legal entity) (max 255 characters)",
				"validation": {
					"minLength": 1,
					"maxLength": 255
				},
				"type": "string",
				"default": "",
				"placeholder": "My Company Ltd"
			}
		],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "company",
		"operation": "create",
		"displayName": "Create",
		"action": "Create a company",
		"description": "Creates a company under the account the request resolves to; the NIF is registered in the name of that account's holder, never of the caller",
		"operationId": "createCompany",
		"method": "POST",
		"path": "/v1/accounts/{account_id}/companies",
		"pathParams": [],
		"requiredFields": [
			{
				"name": "nif_company_create",
				"apiName": "nif",
				"displayName": "NIF",
				"description": "NIF/CIF of the business",
				"required": true,
				"type": "string",
				"default": "",
				"placeholder": "B12345674"
			},
			{
				"name": "legal_name_company_create",
				"apiName": "legal_name",
				"displayName": "Legal Name",
				"description": "Legal/fiscal name",
				"required": true,
				"type": "string",
				"default": "",
				"placeholder": "My Company Ltd"
			},
			{
				"name": "entity_type",
				"apiName": "entity_type",
				"displayName": "Entity Type",
				"description": "Taxpayer type",
				"required": true,
				"type": "options",
				"options": [
					{
						"name": "INDIVIDUAL",
						"value": "INDIVIDUAL"
					},
					{
						"name": "LEGAL ENTITY",
						"value": "LEGAL_ENTITY"
					}
				],
				"default": "INDIVIDUAL"
			},
			{
				"name": "address",
				"apiName": "address",
				"displayName": "Address",
				"description": "Address you send when you create or update a company, a customer or an onboarding",
				"required": true,
				"type": "fixedCollection",
				"fields": [
					{
						"name": "street",
						"apiName": "street",
						"displayName": "Street",
						"description": "Full address (street, number, floor, etc.) - Latin characters only (max 255 characters)",
						"required": true,
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "123 Main Street"
					},
					{
						"name": "number",
						"apiName": "number",
						"displayName": "Number",
						"description": "Street number (max 20 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"placeholder": "123"
					},
					{
						"name": "floor",
						"apiName": "floor",
						"displayName": "Floor",
						"description": "Floor or level (max 10 characters)",
						"validation": {
							"maxLength": 10
						},
						"type": "string",
						"default": "",
						"placeholder": "2nd floor, Apt A"
					},
					{
						"name": "door",
						"apiName": "door",
						"displayName": "Door",
						"description": "Door or apartment (max 10 characters)",
						"validation": {
							"maxLength": 10
						},
						"type": "string",
						"default": "",
						"placeholder": "A"
					},
					{
						"name": "postal_code",
						"apiName": "postal_code",
						"displayName": "Postal Code",
						"description": "Postal code (5 digits for Spain, free format for other countries) (max 20 characters)",
						"required": true,
						"validation": {
							"minLength": 1,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"placeholder": "28001"
					},
					{
						"name": "city",
						"apiName": "city",
						"displayName": "City",
						"description": "City or town - Latin characters only (max 100 characters)",
						"required": true,
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Madrid"
					},
					{
						"name": "province",
						"apiName": "province",
						"displayName": "Province",
						"description": "Province or state - Latin characters only (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Madrid"
					},
					{
						"name": "country",
						"apiName": "country",
						"displayName": "Country",
						"description": "Country name (in English, Spanish or Catalan) or ISO code. Prefer Country Code; if both are set they must name the same country (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Spain"
					},
					{
						"name": "country_code",
						"apiName": "country_code",
						"displayName": "Country Code",
						"description": "ISO 3166-1 alpha-2 country code: the canonical field that decides the country of the address (exactly 2 characters)",
						"validation": {
							"pattern": "^[A-Z]{2}$",
							"minLength": 2,
							"maxLength": 2
						},
						"type": "string",
						"default": "",
						"placeholder": "ES"
					}
				],
				"default": {}
			}
		],
		"optionalFields": [
			{
				"name": "legal_form",
				"apiName": "legal_form",
				"displayName": "Legal Form",
				"description": "Legal form (SL, SA, ...)",
				"type": "string",
				"default": "",
				"placeholder": "SL"
			},
			{
				"name": "legal_representative",
				"apiName": "legal_representative",
				"displayName": "Legal Representative",
				"description": "Legal representative data for a legal entity",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "full_name",
						"apiName": "full_name",
						"displayName": "Full Name",
						"description": "Full name of the legal representative (max 255 characters)",
						"required": true,
						"validation": {
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "Jane Smith"
					},
					{
						"name": "nif",
						"apiName": "nif",
						"displayName": "NIF",
						"description": "Tax ID of the legal representative (DNI/CIF/NIE) (exactly 9 characters)",
						"required": true,
						"validation": {
							"pattern": "^(\\d{8}[A-Z]|[ABCDEFGHJKLMNPQRSUVW]\\d{7}[A-Z0-9]|[XYZ]\\d{7}[A-Z])$",
							"minLength": 9,
							"maxLength": 9
						},
						"type": "string",
						"default": "",
						"placeholder": "12345678A"
					},
					{
						"name": "address_street",
						"apiName": "address.street",
						"displayName": "Address Street",
						"description": "Full address (street, number, floor, etc.) - Latin characters only (max 255 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "123 Main Street",
						"required": true,
						"groupRequired": true
					},
					{
						"name": "address_number",
						"apiName": "address.number",
						"displayName": "Address Number",
						"description": "Street number (max 20 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"placeholder": "123",
						"required": false
					},
					{
						"name": "address_floor",
						"apiName": "address.floor",
						"displayName": "Address Floor",
						"description": "Floor or level (max 10 characters)",
						"validation": {
							"maxLength": 10
						},
						"type": "string",
						"default": "",
						"placeholder": "2nd floor, Apt A",
						"required": false
					},
					{
						"name": "address_door",
						"apiName": "address.door",
						"displayName": "Address Door",
						"description": "Door or apartment (max 10 characters)",
						"validation": {
							"maxLength": 10
						},
						"type": "string",
						"default": "",
						"placeholder": "A",
						"required": false
					},
					{
						"name": "address_postal_code",
						"apiName": "address.postal_code",
						"displayName": "Address Postal Code",
						"description": "Postal code (5 digits for Spain, free format for other countries) (max 20 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"placeholder": "28001",
						"required": true,
						"groupRequired": true
					},
					{
						"name": "address_city",
						"apiName": "address.city",
						"displayName": "Address City",
						"description": "City or town - Latin characters only (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Madrid",
						"required": true,
						"groupRequired": true
					},
					{
						"name": "address_province",
						"apiName": "address.province",
						"displayName": "Address Province",
						"description": "Province or state - Latin characters only (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Madrid",
						"required": false
					},
					{
						"name": "address_country",
						"apiName": "address.country",
						"displayName": "Address Country",
						"description": "Country name (in English, Spanish or Catalan) or ISO code. Prefer Country Code; if both are set they must name the same country (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Spain",
						"required": false
					},
					{
						"name": "address_country_code",
						"apiName": "address.country_code",
						"displayName": "Address Country Code",
						"description": "ISO 3166-1 alpha-2 country code: the canonical field that decides the country of the address (exactly 2 characters)",
						"validation": {
							"pattern": "^[A-Z]{2}$",
							"minLength": 2,
							"maxLength": 2
						},
						"type": "string",
						"default": "",
						"placeholder": "ES",
						"required": false
					}
				],
				"default": {}
			},
			{
				"name": "trade_name",
				"apiName": "trade_name",
				"displayName": "Trade Name",
				"description": "Commercial/trade name (optional)",
				"type": "string",
				"default": "",
				"placeholder": "My Company"
			},
			{
				"name": "default_main_tax",
				"apiName": "default_main_tax",
				"displayName": "Default Main Tax",
				"description": "Complete tax information with cross-validations: - IVA: real rates 4, 10, 21, and the temporary 2, 5 and 7.5 (see below for 0) - IGIC: 0, 3, 5, 7, 9.5, 15, 20 — here 0 is the real \"Tipo Cero\" - IPSI: real rates 0.5, 1, 2, 4, 8, 10 (see below for 0) - OTHER: any percentage between 0 and 100 **0 % ...",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "type",
						"apiName": "type",
						"displayName": "Type",
						"description": "Tax type by territory: - IVA: Iberian Peninsula and Balearic Islands (4%, 10%, 21%; 2%, 5% and 7.5% only on operations of their period) - IGIC: Canary Islands (0%, 3%, 5%, 7%, 9.5%, 15%, 20%) - IPSI: Ceuta and Melilla (0.5%, 1%, 2%, 4%, 8%, 10%) - OTHER: Configurable 0%-100% Under IVA and IPSI, 0...",
						"required": true,
						"type": "options",
						"options": [
							{
								"name": "IVA",
								"value": "IVA",
								"description": "Iberian Peninsula and Balearic Islands (4%, 10%, 21%; 2%, 5% and 7.5% only on operations of their period)"
							},
							{
								"name": "IGIC",
								"value": "IGIC",
								"description": "Canary Islands (0%, 3%, 5%, 7%, 9.5%, 15%, 20%)"
							},
							{
								"name": "IPSI",
								"value": "IPSI",
								"description": "Ceuta and Melilla (0.5%, 1%, 2%, 4%, 8%, 10%)"
							},
							{
								"name": "OTHER",
								"value": "OTHER",
								"description": "Configurable 0%-100%"
							}
						],
						"default": "IVA"
					},
					{
						"name": "percentage_IVA",
						"apiName": "percentage",
						"displayName": "Percentage",
						"description": "Tax percentage (between 0 and 100) — rates allowed for IVA",
						"required": true,
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "options",
						"default": 21,
						"options": [
							{
								"name": "0%",
								"value": 0
							},
							{
								"name": "2%",
								"value": 2
							},
							{
								"name": "4%",
								"value": 4
							},
							{
								"name": "5%",
								"value": 5
							},
							{
								"name": "7.5%",
								"value": 7.5
							},
							{
								"name": "10%",
								"value": 10
							},
							{
								"name": "21%",
								"value": 21
							}
						],
						"showWhen": {
							"field": "type",
							"values": [
								"IVA"
							]
						}
					},
					{
						"name": "percentage_IGIC",
						"apiName": "percentage",
						"displayName": "Percentage",
						"description": "Tax percentage (between 0 and 100) — rates allowed for IGIC",
						"required": true,
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "options",
						"default": 0,
						"options": [
							{
								"name": "0%",
								"value": 0
							},
							{
								"name": "3%",
								"value": 3
							},
							{
								"name": "5%",
								"value": 5
							},
							{
								"name": "7%",
								"value": 7
							},
							{
								"name": "9.5%",
								"value": 9.5
							},
							{
								"name": "15%",
								"value": 15
							},
							{
								"name": "20%",
								"value": 20
							}
						],
						"showWhen": {
							"field": "type",
							"values": [
								"IGIC"
							]
						}
					},
					{
						"name": "percentage_IPSI",
						"apiName": "percentage",
						"displayName": "Percentage",
						"description": "Tax percentage (between 0 and 100) — rates allowed for IPSI",
						"required": true,
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "options",
						"default": 0.5,
						"options": [
							{
								"name": "0%",
								"value": 0
							},
							{
								"name": "0.5%",
								"value": 0.5
							},
							{
								"name": "1%",
								"value": 1
							},
							{
								"name": "2%",
								"value": 2
							},
							{
								"name": "4%",
								"value": 4
							},
							{
								"name": "8%",
								"value": 8
							},
							{
								"name": "10%",
								"value": 10
							}
						],
						"showWhen": {
							"field": "type",
							"values": [
								"IPSI"
							]
						}
					},
					{
						"name": "percentage_OTHER",
						"apiName": "percentage",
						"displayName": "Percentage",
						"description": "Tax percentage (between 0 and 100)",
						"required": true,
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "number",
						"default": 0,
						"showWhen": {
							"field": "type",
							"values": [
								"OTHER"
							]
						}
					},
					{
						"name": "regime_key",
						"apiName": "regime_key",
						"displayName": "Regime Key",
						"description": "Regime key according to VeriFactu regulations",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "01",
								"value": "01",
								"description": "General regime operation"
							},
							{
								"name": "02",
								"value": "02",
								"description": "Export (IVA and IGIC; not IPSI, whose AEAT list is `01, 08, 11, 18, 19, 20`)"
							},
							{
								"name": "03",
								"value": "03",
								"description": "Used goods, art, antiques (not accepted, see below)"
							},
							{
								"name": "04",
								"value": "04",
								"description": "only reverse charge (an `ISP_ART_84_2_*` reason) or an exemption"
							},
							{
								"name": "05",
								"value": "05",
								"description": "Travel agencies"
							},
							{
								"name": "06",
								"value": "06",
								"description": "Group of entities (not accepted, see below)"
							},
							{
								"name": "07",
								"value": "07",
								"description": "Cash basis"
							},
							{
								"name": "08",
								"value": "08",
								"description": "only `exemption_reason: NO_SUJETA_LOCALIZACION`, at 0 %"
							},
							{
								"name": "09",
								"value": "09",
								"description": "Mediating agencies"
							},
							{
								"name": "10",
								"value": "10",
								"description": "only `exemption_reason: NO_SUJETA_ART_7_9`, on a `STANDARD` invoice whose"
							},
							{
								"name": "11",
								"value": "11",
								"description": "Local rental"
							},
							{
								"name": "14",
								"value": "14",
								"description": "VAT pending in certifications (not accepted, see below)"
							},
							{
								"name": "15",
								"value": "15",
								"description": "VAT pending successive tract"
							},
							{
								"name": "17",
								"value": "17",
								"description": "OSS and IOSS"
							},
							{
								"name": "18",
								"value": "18",
								"description": "Equivalence surcharge"
							},
							{
								"name": "19",
								"value": "19",
								"description": "REAGYP"
							},
							{
								"name": "20",
								"value": "20",
								"description": "Simplified regime"
							}
						],
						"default": ""
					}
				],
				"default": {}
			},
			{
				"name": "default_irpf_rate",
				"apiName": "default_irpf_rate",
				"displayName": "Default IRPF Rate",
				"description": "Default IRPF retention rate for this company's invoices (between 0 and 100)",
				"validation": {
					"minimum": 0,
					"maximum": 100
				},
				"type": "number",
				"default": 0
			},
			{
				"name": "numbering",
				"apiName": "numbering",
				"displayName": "Numbering",
				"description": "Configuration of the invoice series the company is born with",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "code",
						"apiName": "code",
						"displayName": "Code",
						"description": "Alphanumeric series code (used in {CODIGO} variable) (max 50 characters)",
						"validation": {
							"pattern": "^[A-Z0-9\\-_]{1,50}$",
							"minLength": 1,
							"maxLength": 50
						},
						"type": "string",
						"default": "",
						"placeholder": "FAC"
					},
					{
						"name": "initial_number",
						"apiName": "initial_number",
						"displayName": "Initial Number",
						"description": "Number the ordinary series counter starts at (between 1 and 999999)",
						"validation": {
							"minimum": 1,
							"maximum": 999999,
							"format": "int64"
						},
						"type": "number",
						"default": 0,
						"numberPrecision": 0
					},
					{
						"name": "format",
						"apiName": "format",
						"displayName": "Format",
						"description": "Format template the ordinary series' invoice numbers are printed with (`{CODIGO}`, `{YYYY}`/`{YY}`, `{MM}`, `{NUM}`/`{NUM:X}` — must contain `{NUM}` or `{NUM:X}`) (max 255 characters)",
						"validation": {
							"pattern": "^[A-Z0-9\\-_/{}:]*$",
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "{CODIGO}-{YYYY}-{NUM:4}"
					},
					{
						"name": "counter_reset",
						"apiName": "counter_reset",
						"displayName": "Counter Reset",
						"description": "When the ordinary series' counter resets (`NEVER`/`ANNUAL`/`MONTHLY`)",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "NEVER",
								"value": "NEVER"
							},
							{
								"name": "ANNUAL",
								"value": "ANNUAL"
							},
							{
								"name": "MONTHLY",
								"value": "MONTHLY"
							}
						],
						"default": ""
					},
					{
						"name": "simplified_code",
						"apiName": "simplified.code",
						"displayName": "Simplified Code",
						"description": "Alphanumeric series code (used in {CODIGO} variable) (max 50 characters)",
						"validation": {
							"pattern": "^[A-Z0-9\\-_]{1,50}$",
							"minLength": 1,
							"maxLength": 50
						},
						"type": "string",
						"default": "",
						"placeholder": "FAC",
						"required": false
					},
					{
						"name": "simplified_initial_number",
						"apiName": "simplified.initial_number",
						"displayName": "Simplified Initial Number",
						"description": "Number this series' counter starts at, to continue the numbering already used elsewhere (between 1 and 999999)",
						"validation": {
							"minimum": 1,
							"maximum": 999999,
							"format": "int64"
						},
						"type": "number",
						"default": 0,
						"numberPrecision": 0,
						"required": false
					},
					{
						"name": "simplified_format",
						"apiName": "simplified.format",
						"displayName": "Simplified Format",
						"description": "Format template this series' invoice numbers are printed with (max 255 characters)",
						"validation": {
							"pattern": "^[A-Z0-9\\-_/{}:]*$",
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "{CODIGO}-{YYYY}-{NUM:4}",
						"required": false
					},
					{
						"name": "simplified_counter_reset",
						"apiName": "simplified.counter_reset",
						"displayName": "Simplified Counter Reset",
						"description": "When this series' counter resets (`NEVER`/`ANNUAL`/`MONTHLY`)",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "NEVER",
								"value": "NEVER"
							},
							{
								"name": "ANNUAL",
								"value": "ANNUAL"
							},
							{
								"name": "MONTHLY",
								"value": "MONTHLY"
							}
						],
						"default": "",
						"required": false
					},
					{
						"name": "corrective_code",
						"apiName": "corrective.code",
						"displayName": "Corrective Code",
						"description": "Alphanumeric series code (used in {CODIGO} variable) (max 50 characters)",
						"validation": {
							"pattern": "^[A-Z0-9\\-_]{1,50}$",
							"minLength": 1,
							"maxLength": 50
						},
						"type": "string",
						"default": "",
						"placeholder": "FAC",
						"required": false
					},
					{
						"name": "corrective_initial_number",
						"apiName": "corrective.initial_number",
						"displayName": "Corrective Initial Number",
						"description": "Number this series' counter starts at, to continue the numbering already used elsewhere (between 1 and 999999)",
						"validation": {
							"minimum": 1,
							"maximum": 999999,
							"format": "int64"
						},
						"type": "number",
						"default": 0,
						"numberPrecision": 0,
						"required": false
					},
					{
						"name": "corrective_format",
						"apiName": "corrective.format",
						"displayName": "Corrective Format",
						"description": "Format template this series' invoice numbers are printed with (max 255 characters)",
						"validation": {
							"pattern": "^[A-Z0-9\\-_/{}:]*$",
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "{CODIGO}-{YYYY}-{NUM:4}",
						"required": false
					},
					{
						"name": "corrective_counter_reset",
						"apiName": "corrective.counter_reset",
						"displayName": "Corrective Counter Reset",
						"description": "When this series' counter resets (`NEVER`/`ANNUAL`/`MONTHLY`)",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "NEVER",
								"value": "NEVER"
							},
							{
								"name": "ANNUAL",
								"value": "ANNUAL"
							},
							{
								"name": "MONTHLY",
								"value": "MONTHLY"
							}
						],
						"default": "",
						"required": false
					}
				],
				"default": {}
			},
			{
				"name": "aeat_environment",
				"apiName": "aeat_environment",
				"displayName": "Aeat Environment",
				"description": "AEAT/VeriFactu environment to register this NIF against",
				"type": "options",
				"options": [
					{
						"name": "TEST",
						"value": "TEST"
					},
					{
						"name": "PROD",
						"value": "PROD"
					}
				],
				"default": "TEST"
			},
			{
				"name": "activate",
				"apiName": "activate",
				"displayName": "Activate",
				"description": "Whether to **switch the company on** in `aeat_environment` as part of this call",
				"type": "boolean",
				"default": true
			}
		],
		"filters": [],
		"optionalCollectionName": "additionalFields",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "company",
		"operation": "getAll",
		"displayName": "Get Many",
		"action": "List the companies of an account",
		"description": "Returns the companies (NIFs) of the account in the path, primary company first",
		"operationId": "listCompanies",
		"method": "GET",
		"path": "/v1/accounts/{account_id}/companies",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [
			{
				"name": "search",
				"apiName": "search",
				"displayName": "Search",
				"description": "Case-insensitive filter on NIF, legal name or trade name",
				"type": "string",
				"default": ""
			},
			{
				"name": "include",
				"apiName": "include",
				"displayName": "Include",
				"description": "Include derived data",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "Readiness",
						"value": "readiness"
					}
				],
				"default": ""
			},
			{
				"name": "in_prod",
				"apiName": "in_prod",
				"displayName": "In Prod",
				"description": "Filter by whether the company is activated in Live, the same fact published as `in_prod` on each company",
				"type": "boolean",
				"default": false
			}
		],
		"optionalCollectionName": "options",
		"queryParamNames": [
			"search",
			"include",
			"in_prod"
		],
		"paginated": true,
		"isList": true,
		"listKey": "companies"
	},
	{
		"resource": "company",
		"operation": "get",
		"displayName": "Get",
		"action": "Get a company",
		"description": "Returns the identity and activation state of a company: its fiscal data, whether it is switched on in Test and in Live, and its VeriFactu registration state",
		"operationId": "getCompanyById",
		"method": "GET",
		"path": "/v1/companies/{company_id}",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "company",
		"operation": "update",
		"displayName": "Update",
		"action": "Update a company",
		"description": "Updates the editable fields of a company, the set `UpdateCompanyRequest` declares, and returns `CompanyData` with the stored values",
		"operationId": "patchCompanyById",
		"method": "PATCH",
		"path": "/v1/companies/{company_id}",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [
			{
				"name": "entity_type",
				"apiName": "entity_type",
				"displayName": "Entity Type",
				"description": "Entity type",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "INDIVIDUAL",
						"value": "INDIVIDUAL"
					},
					{
						"name": "LEGAL ENTITY",
						"value": "LEGAL_ENTITY"
					}
				],
				"default": ""
			},
			{
				"name": "legal_name",
				"apiName": "legal_name",
				"displayName": "Legal Name",
				"description": "Legal/fiscal name (max 255 characters)",
				"validation": {
					"minLength": 1,
					"maxLength": 255
				},
				"type": "string",
				"default": "",
				"placeholder": "My Company Ltd"
			},
			{
				"name": "nif",
				"apiName": "nif",
				"displayName": "NIF",
				"description": "NIF/CIF (exactly 9 characters)",
				"validation": {
					"pattern": "^(\\d{8}[A-Z]|[ABCDEFGHJKLMNPQRSUVW]\\d{7}[A-Z0-9]|[XYZ]\\d{7}[A-Z])$",
					"minLength": 9,
					"maxLength": 9
				},
				"type": "string",
				"default": "",
				"placeholder": "12345678A"
			},
			{
				"name": "legal_form",
				"apiName": "legal_form",
				"displayName": "Legal Form",
				"description": "Legal form (SL, SA, ...) (max 100 characters)",
				"validation": {
					"minLength": 1,
					"maxLength": 100
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "trade_name",
				"apiName": "trade_name",
				"displayName": "Trade Name",
				"description": "Commercial/trade name for the company (max 255 characters)",
				"validation": {
					"minLength": 1,
					"maxLength": 255
				},
				"type": "string",
				"default": "",
				"placeholder": "My Company"
			},
			{
				"name": "address",
				"apiName": "address",
				"displayName": "Address",
				"description": "Address you send when you create or update a company, a customer or an onboarding",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "street",
						"apiName": "street",
						"displayName": "Street",
						"description": "Full address (street, number, floor, etc.) - Latin characters only (max 255 characters)",
						"required": true,
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "123 Main Street"
					},
					{
						"name": "number",
						"apiName": "number",
						"displayName": "Number",
						"description": "Street number (max 20 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"placeholder": "123"
					},
					{
						"name": "floor",
						"apiName": "floor",
						"displayName": "Floor",
						"description": "Floor or level (max 10 characters)",
						"validation": {
							"maxLength": 10
						},
						"type": "string",
						"default": "",
						"placeholder": "2nd floor, Apt A"
					},
					{
						"name": "door",
						"apiName": "door",
						"displayName": "Door",
						"description": "Door or apartment (max 10 characters)",
						"validation": {
							"maxLength": 10
						},
						"type": "string",
						"default": "",
						"placeholder": "A"
					},
					{
						"name": "postal_code",
						"apiName": "postal_code",
						"displayName": "Postal Code",
						"description": "Postal code (5 digits for Spain, free format for other countries) (max 20 characters)",
						"required": true,
						"validation": {
							"minLength": 1,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"placeholder": "28001"
					},
					{
						"name": "city",
						"apiName": "city",
						"displayName": "City",
						"description": "City or town - Latin characters only (max 100 characters)",
						"required": true,
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Madrid"
					},
					{
						"name": "province",
						"apiName": "province",
						"displayName": "Province",
						"description": "Province or state - Latin characters only (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Madrid"
					},
					{
						"name": "country",
						"apiName": "country",
						"displayName": "Country",
						"description": "Country name (in English, Spanish or Catalan) or ISO code. Prefer Country Code; if both are set they must name the same country (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Spain"
					},
					{
						"name": "country_code",
						"apiName": "country_code",
						"displayName": "Country Code",
						"description": "ISO 3166-1 alpha-2 country code: the canonical field that decides the country of the address (exactly 2 characters)",
						"validation": {
							"pattern": "^[A-Z]{2}$",
							"minLength": 2,
							"maxLength": 2
						},
						"type": "string",
						"default": "",
						"placeholder": "ES"
					}
				],
				"default": {}
			},
			{
				"name": "legal_representative",
				"apiName": "legal_representative",
				"displayName": "Legal Representative",
				"description": "Legal representative data for a legal entity",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "full_name",
						"apiName": "full_name",
						"displayName": "Full Name",
						"description": "Full name of the legal representative (max 255 characters)",
						"required": true,
						"validation": {
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "Jane Smith"
					},
					{
						"name": "nif",
						"apiName": "nif",
						"displayName": "NIF",
						"description": "Tax ID of the legal representative (DNI/CIF/NIE) (exactly 9 characters)",
						"required": true,
						"validation": {
							"pattern": "^(\\d{8}[A-Z]|[ABCDEFGHJKLMNPQRSUVW]\\d{7}[A-Z0-9]|[XYZ]\\d{7}[A-Z])$",
							"minLength": 9,
							"maxLength": 9
						},
						"type": "string",
						"default": "",
						"placeholder": "12345678A"
					},
					{
						"name": "address_street",
						"apiName": "address.street",
						"displayName": "Address Street",
						"description": "Full address (street, number, floor, etc.) - Latin characters only (max 255 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "123 Main Street",
						"required": true,
						"groupRequired": true
					},
					{
						"name": "address_number",
						"apiName": "address.number",
						"displayName": "Address Number",
						"description": "Street number (max 20 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"placeholder": "123",
						"required": false
					},
					{
						"name": "address_floor",
						"apiName": "address.floor",
						"displayName": "Address Floor",
						"description": "Floor or level (max 10 characters)",
						"validation": {
							"maxLength": 10
						},
						"type": "string",
						"default": "",
						"placeholder": "2nd floor, Apt A",
						"required": false
					},
					{
						"name": "address_door",
						"apiName": "address.door",
						"displayName": "Address Door",
						"description": "Door or apartment (max 10 characters)",
						"validation": {
							"maxLength": 10
						},
						"type": "string",
						"default": "",
						"placeholder": "A",
						"required": false
					},
					{
						"name": "address_postal_code",
						"apiName": "address.postal_code",
						"displayName": "Address Postal Code",
						"description": "Postal code (5 digits for Spain, free format for other countries) (max 20 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"placeholder": "28001",
						"required": true,
						"groupRequired": true
					},
					{
						"name": "address_city",
						"apiName": "address.city",
						"displayName": "Address City",
						"description": "City or town - Latin characters only (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Madrid",
						"required": true,
						"groupRequired": true
					},
					{
						"name": "address_province",
						"apiName": "address.province",
						"displayName": "Address Province",
						"description": "Province or state - Latin characters only (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Madrid",
						"required": false
					},
					{
						"name": "address_country",
						"apiName": "address.country",
						"displayName": "Address Country",
						"description": "Country name (in English, Spanish or Catalan) or ISO code. Prefer Country Code; if both are set they must name the same country (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Spain",
						"required": false
					},
					{
						"name": "address_country_code",
						"apiName": "address.country_code",
						"displayName": "Address Country Code",
						"description": "ISO 3166-1 alpha-2 country code: the canonical field that decides the country of the address (exactly 2 characters)",
						"validation": {
							"pattern": "^[A-Z]{2}$",
							"minLength": 2,
							"maxLength": 2
						},
						"type": "string",
						"default": "",
						"placeholder": "ES",
						"required": false
					}
				],
				"default": {}
			},
			{
				"name": "phone",
				"apiName": "phone",
				"displayName": "Phone",
				"description": "A phone number as this API accepts it: 9 to 20 characters, and only digits, spaces, dashes, parentheses and an optional leading `+` (min 9 characters, max 20 characters)",
				"validation": {
					"pattern": "^[+]?[0-9\\s\\-\\(\\)]+$",
					"minLength": 9,
					"maxLength": 20
				},
				"type": "string",
				"default": "",
				"placeholder": "+34 612 345 678"
			},
			{
				"name": "email",
				"apiName": "email",
				"displayName": "Email",
				"description": "Email address (minimum valid email is 5 chars, e.g (min 5 characters, max 255 characters)",
				"validation": {
					"pattern": "^[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+@[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+\\.[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+$",
					"minLength": 5,
					"maxLength": 255
				},
				"type": "string",
				"default": "",
				"placeholder": "user@example.com"
			},
			{
				"name": "website",
				"apiName": "website",
				"displayName": "Website",
				"description": "Website (max 500 characters)",
				"validation": {
					"minLength": 1,
					"maxLength": 500
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "logo_url",
				"apiName": "logo_url",
				"displayName": "Logo URL",
				"description": "Logo URL (max 500 characters)",
				"validation": {
					"minLength": 1,
					"maxLength": 500
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "additional_info",
				"apiName": "additional_info",
				"displayName": "Additional Info",
				"description": "Free note printed on the invoice (max 500 characters)",
				"validation": {
					"maxLength": 500
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "default_iban",
				"apiName": "default_iban",
				"displayName": "Default IBAN",
				"description": "IBAN (International Bank Account Number) (min 15 characters, max 34 characters)",
				"validation": {
					"pattern": "^[A-Z]{2}\\d{2}[A-Z0-9]{1,30}$",
					"minLength": 15,
					"maxLength": 34
				},
				"type": "string",
				"default": "",
				"placeholder": "ES1234567890123456789012"
			},
			{
				"name": "default_swift",
				"apiName": "default_swift",
				"displayName": "Default SWIFT",
				"description": "SWIFT/BIC code (min 8 characters, max 11 characters)",
				"validation": {
					"pattern": "^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$",
					"minLength": 8,
					"maxLength": 11
				},
				"type": "string",
				"default": "",
				"placeholder": "ABCDESMMXXX"
			},
			{
				"name": "account_holder",
				"apiName": "account_holder",
				"displayName": "Account Holder",
				"description": "Bank account holder (max 255 characters)",
				"validation": {
					"minLength": 1,
					"maxLength": 255
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "iae",
				"apiName": "iae",
				"displayName": "Iae",
				"description": "IAE code (max 20 characters)",
				"validation": {
					"minLength": 1,
					"maxLength": 20
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "activity_start_date",
				"apiName": "activity_start_date",
				"displayName": "Activity Start Date",
				"description": "Activity start date (YYYY-MM-DD)",
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "default_payment_term",
				"apiName": "default_payment_term",
				"displayName": "Default Payment Term",
				"description": "Default payment term in days (between 0 and 365)",
				"validation": {
					"minimum": 0,
					"maximum": 365
				},
				"type": "number",
				"default": 0,
				"numberPrecision": 0
			},
			{
				"name": "invoice_template_type",
				"apiName": "invoice_template_type",
				"displayName": "Invoice Template Type",
				"description": "**Deprecated**: use `template_type` of the default invoice design of the company (`/v1/companies/{company_id}/invoice-designs`)",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "MODERN TABLE",
						"value": "MODERN_TABLE"
					},
					{
						"name": "PROFESSIONAL SERVICE",
						"value": "PROFESSIONAL_SERVICE"
					},
					{
						"name": "MINIMAL",
						"value": "MINIMAL"
					},
					{
						"name": "CLASSIC",
						"value": "CLASSIC"
					},
					{
						"name": "PAYMENT",
						"value": "PAYMENT"
					}
				],
				"default": ""
			},
			{
				"name": "invoice_accent_color",
				"apiName": "invoice_accent_color",
				"displayName": "Invoice Accent Color",
				"description": "**Deprecated**: use `accent_color` of the default invoice design of the company (`/v1/companies/{company_id}/invoice-designs`)",
				"validation": {
					"pattern": "^#[0-9A-Fa-f]{6}$"
				},
				"type": "string",
				"default": "",
				"placeholder": "#fc481d"
			},
			{
				"name": "invoice_language",
				"apiName": "invoice_language",
				"displayName": "Invoice Language",
				"description": "**Deprecated**: use `language` of the default invoice design of the company (`/v1/companies/{company_id}/invoice-designs`)",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "Es",
						"value": "es"
					},
					{
						"name": "En",
						"value": "en"
					},
					{
						"name": "Ca",
						"value": "ca"
					}
				],
				"default": ""
			},
			{
				"name": "email_language",
				"apiName": "email_language",
				"displayName": "Email Language",
				"description": "Language for emails",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "Es",
						"value": "es"
					},
					{
						"name": "En",
						"value": "en"
					},
					{
						"name": "Ca",
						"value": "ca"
					}
				],
				"default": ""
			}
		],
		"filters": [],
		"optionalCollectionName": "updateFields",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "company",
		"operation": "delete",
		"displayName": "Delete",
		"action": "Delete a company",
		"description": "Removes a company from the account: it stops appearing and stops being billed",
		"operationId": "deleteCompanyById",
		"method": "DELETE",
		"path": "/v1/companies/{company_id}",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "company",
		"operation": "generateRepresentation",
		"displayName": "Generate Representation",
		"action": "Generate the representation document",
		"description": "Generates the unsigned AEAT representation PDF of a company, the first step of the representation flow",
		"operationId": "generateCompanyRepresentation",
		"method": "POST",
		"path": "/v1/companies/{company_id}/representation",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "company",
		"operation": "downloadRepresentation",
		"displayName": "Download Representation",
		"action": "Download the representation document",
		"description": "Returns a presigned URL, valid for 5 minutes, to download the representation PDF of a company",
		"operationId": "downloadCompanyRepresentationDocument",
		"method": "GET",
		"path": "/v1/companies/{company_id}/representation/document",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "company",
		"operation": "getRepresentationStatus",
		"displayName": "Get Representation Status",
		"action": "Get the fiscal representation",
		"description": "Returns the state of the AEAT fiscal representation of a company: whether the document has been generated, signed and submitted, and whether the AEAT accepted it or it was cancelled",
		"operationId": "getCompanyRepresentation",
		"method": "GET",
		"path": "/v1/companies/{company_id}/representation",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "company",
		"operation": "cancelRepresentation",
		"displayName": "Cancel Representation",
		"action": "Cancel the fiscal representation",
		"description": "Cancels the active AEAT representation of this company",
		"operationId": "cancelCompanyRepresentation",
		"method": "DELETE",
		"path": "/v1/companies/{company_id}/representation",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "company",
		"operation": "getIssuingReadiness",
		"displayName": "Get Issuing Readiness",
		"action": "Get the issuing readiness of a company",
		"description": "Returns whether a company can issue its `STANDARD` invoice right now in the environment of the request, and the `blockers` that stop it otherwise",
		"operationId": "getCompanyIssuingReadiness",
		"method": "GET",
		"path": "/v1/companies/{company_id}/issuing-readiness",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "company",
		"operation": "getStats",
		"displayName": "Get Stats",
		"action": "Get invoice stats per company",
		"description": "Returns, for each company of the account, how many fiscal documents it has issued and when it last issued one",
		"operationId": "listCompanyStats",
		"method": "GET",
		"path": "/v1/accounts/{account_id}/companies/stats",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [
			{
				"name": "search",
				"apiName": "search",
				"displayName": "Search",
				"description": "Case-insensitive filter on NIF, legal name or trade name — the same filter, over the same universe, as the one `GET /v1/accounts/{account_id}/companies` applies",
				"type": "string",
				"default": ""
			}
		],
		"optionalCollectionName": "options",
		"queryParamNames": [
			"search"
		],
		"paginated": true,
		"isList": true,
		"listKey": "stats"
	},
	{
		"resource": "company",
		"operation": "getFiscalSummary",
		"displayName": "Get Fiscal Summary",
		"action": "Get the fiscal summary of a company",
		"description": "Returns the VAT and IRPF summary of the invoices issued under this company over a period, with the annual IRPF projection and its progressive bracket breakdown",
		"operationId": "getCompanyFiscalSummary",
		"method": "GET",
		"path": "/v1/companies/{company_id}/fiscal-summary",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [
			{
				"name": "from",
				"apiName": "from",
				"displayName": "From",
				"description": "First day of the period, inclusive, as `YYYY-MM-DD` (a day in Europe/Madrid); the response returns it as `queried_period.start_date`",
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "to",
				"apiName": "to",
				"displayName": "To",
				"description": "Last day of the period, inclusive, as `YYYY-MM-DD`; the response returns it as `queried_period.end_date`",
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "start_date",
				"apiName": "start_date",
				"displayName": "Start Date",
				"description": "Replaced by `from`, which takes precedence when both are sent",
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "end_date",
				"apiName": "end_date",
				"displayName": "End Date",
				"description": "Replaced by `to`, which takes precedence when both are sent",
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "include",
				"apiName": "include",
				"displayName": "Include",
				"description": "Adds data that is left out by default",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "Invoices",
						"value": "invoices"
					}
				],
				"default": ""
			}
		],
		"optionalCollectionName": "options",
		"queryParamNames": [
			"from",
			"to",
			"start_date",
			"end_date",
			"include"
		],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "company",
		"operation": "getMetrics",
		"displayName": "Get Metrics",
		"action": "Get the metrics of a company",
		"description": "Returns what a company invoiced and collected over a period, in total and over time",
		"operationId": "getCompanyMetrics",
		"method": "GET",
		"path": "/v1/companies/{company_id}/metrics",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [
			{
				"name": "from",
				"apiName": "from",
				"displayName": "From",
				"description": "First day of the period, inclusive, as `YYYY-MM-DD` (a day in Europe/Madrid); the response returns it as `queried_period.start_date`",
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "to",
				"apiName": "to",
				"displayName": "To",
				"description": "Last day of the period, inclusive, as `YYYY-MM-DD`; the response returns it as `queried_period.end_date`",
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "granularity",
				"apiName": "granularity",
				"displayName": "Granularity",
				"description": "Length of each entry of `points`; the first and last points are cut to the period you asked for",
				"type": "options",
				"options": [
					{
						"name": "Day",
						"value": "day"
					},
					{
						"name": "Week",
						"value": "week"
					},
					{
						"name": "Month",
						"value": "month"
					}
				],
				"default": "month"
			},
			{
				"name": "group_by",
				"apiName": "group_by",
				"displayName": "Group By",
				"description": "Dimension that splits the figures into `groups`",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "Company",
						"value": "company"
					},
					{
						"name": "Customer",
						"value": "customer"
					},
					{
						"name": "Series",
						"value": "series"
					},
					{
						"name": "Currency",
						"value": "currency"
					}
				],
				"multipleValues": true,
				"default": []
			},
			{
				"name": "metrics",
				"apiName": "metrics",
				"displayName": "Metrics",
				"description": "Figures to return, separated by commas (`metrics=total_invoiced,total_collected`)",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "Total Invoiced",
						"value": "total_invoiced"
					},
					{
						"name": "Total Invoiced With Disbursements",
						"value": "total_invoiced_with_disbursements"
					},
					{
						"name": "Total Invoices",
						"value": "total_invoices"
					},
					{
						"name": "Total Customers",
						"value": "total_customers"
					},
					{
						"name": "Total Collected",
						"value": "total_collected"
					},
					{
						"name": "Amount Pending Collection",
						"value": "amount_pending_collection"
					},
					{
						"name": "Amount Overdue",
						"value": "amount_overdue"
					},
					{
						"name": "Total Money Returned",
						"value": "total_money_returned"
					},
					{
						"name": "Total Fee Amount",
						"value": "total_fee_amount"
					}
				],
				"multipleValues": true,
				"default": []
			}
		],
		"optionalCollectionName": "options",
		"queryParamNames": [
			"from",
			"to",
			"granularity",
			"group_by",
			"metrics"
		],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "account",
		"operation": "provision",
		"displayName": "Provision",
		"action": "Provision an account",
		"description": "Provisions a new account and, when it is born with a holder, returns a single-use `claim_token` to deliver so they can set a password and take ownership",
		"operationId": "provisionAccount",
		"method": "POST",
		"path": "/v1/accounts",
		"pathParams": [],
		"requiredFields": [
			{
				"name": "display_name",
				"apiName": "display_name",
				"displayName": "Display Name",
				"description": "Human-readable name for the account (max 255 characters)",
				"required": true,
				"validation": {
					"minLength": 1,
					"maxLength": 255
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "external_ref",
				"apiName": "external_ref",
				"displayName": "External Ref",
				"description": "Your own identifier for this account in your system",
				"required": true,
				"type": "string",
				"default": ""
			}
		],
		"optionalFields": [
			{
				"name": "email",
				"apiName": "email",
				"displayName": "Email",
				"description": "Optional (min 5 characters, max 255 characters)",
				"validation": {
					"pattern": "^[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+@[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+\\.[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+$",
					"minLength": 5,
					"maxLength": 255
				},
				"type": "string",
				"default": "",
				"placeholder": "user@example.com"
			},
			{
				"name": "language",
				"apiName": "language",
				"displayName": "Language",
				"description": "Preferred language for the account holder",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "Es",
						"value": "es"
					},
					{
						"name": "En",
						"value": "en"
					},
					{
						"name": "Ca",
						"value": "ca"
					}
				],
				"default": ""
			},
			{
				"name": "access_level",
				"apiName": "access_level",
				"displayName": "Access Level",
				"description": "Optional",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "NONE",
						"value": "NONE"
					},
					{
						"name": "VIEW",
						"value": "VIEW"
					},
					{
						"name": "OPERATE",
						"value": "OPERATE"
					}
				],
				"default": ""
			},
			{
				"name": "tax_profile",
				"apiName": "tax_profile",
				"displayName": "Tax Profile",
				"description": "Optional fiscal identity",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "nif",
						"apiName": "nif",
						"displayName": "NIF",
						"description": "Spanish tax id (NIF/CIF)",
						"required": true,
						"type": "string",
						"default": ""
					},
					{
						"name": "legal_name",
						"apiName": "legal_name",
						"displayName": "Legal Name",
						"description": "Registered fiscal name",
						"required": true,
						"type": "string",
						"default": "",
						"placeholder": "My Company Ltd"
					},
					{
						"name": "entity_type",
						"apiName": "entity_type",
						"displayName": "Entity Type",
						"description": "Taxpayer type",
						"required": true,
						"type": "options",
						"options": [
							{
								"name": "INDIVIDUAL",
								"value": "INDIVIDUAL"
							},
							{
								"name": "LEGAL ENTITY",
								"value": "LEGAL_ENTITY"
							}
						],
						"default": "INDIVIDUAL"
					},
					{
						"name": "address_street",
						"apiName": "address.street",
						"displayName": "Address Street",
						"description": "Full address (street, number, floor, etc.) - Latin characters only (max 255 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "123 Main Street",
						"required": true,
						"groupRequired": true
					},
					{
						"name": "address_number",
						"apiName": "address.number",
						"displayName": "Address Number",
						"description": "Street number (max 20 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"placeholder": "123",
						"required": false
					},
					{
						"name": "address_floor",
						"apiName": "address.floor",
						"displayName": "Address Floor",
						"description": "Floor or level (max 10 characters)",
						"validation": {
							"maxLength": 10
						},
						"type": "string",
						"default": "",
						"placeholder": "2nd floor, Apt A",
						"required": false
					},
					{
						"name": "address_door",
						"apiName": "address.door",
						"displayName": "Address Door",
						"description": "Door or apartment (max 10 characters)",
						"validation": {
							"maxLength": 10
						},
						"type": "string",
						"default": "",
						"placeholder": "A",
						"required": false
					},
					{
						"name": "address_postal_code",
						"apiName": "address.postal_code",
						"displayName": "Address Postal Code",
						"description": "Postal code (5 digits for Spain, free format for other countries) (max 20 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"placeholder": "28001",
						"required": true,
						"groupRequired": true
					},
					{
						"name": "address_city",
						"apiName": "address.city",
						"displayName": "Address City",
						"description": "City or town - Latin characters only (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Madrid",
						"required": true,
						"groupRequired": true
					},
					{
						"name": "address_province",
						"apiName": "address.province",
						"displayName": "Address Province",
						"description": "Province or state - Latin characters only (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Madrid",
						"required": false
					},
					{
						"name": "address_country",
						"apiName": "address.country",
						"displayName": "Address Country",
						"description": "Country name (in English, Spanish or Catalan) or ISO code. Prefer Country Code; if both are set they must name the same country (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Spain",
						"required": false
					},
					{
						"name": "address_country_code",
						"apiName": "address.country_code",
						"displayName": "Address Country Code",
						"description": "ISO 3166-1 alpha-2 country code: the canonical field that decides the country of the address (exactly 2 characters)",
						"validation": {
							"pattern": "^[A-Z]{2}$",
							"minLength": 2,
							"maxLength": 2
						},
						"type": "string",
						"default": "",
						"placeholder": "ES",
						"required": false
					},
					{
						"name": "legal_form",
						"apiName": "legal_form",
						"displayName": "Legal Form",
						"description": "Legal form (e.g",
						"type": "string",
						"default": ""
					},
					{
						"name": "legal_representative_full_name",
						"apiName": "legal_representative.full_name",
						"displayName": "Legal Representative Full Name",
						"description": "Full name of the legal representative (max 255 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "Jane Smith",
						"required": false,
						"groupRequired": true
					},
					{
						"name": "legal_representative_nif",
						"apiName": "legal_representative.nif",
						"displayName": "Legal Representative NIF",
						"description": "Tax ID of the legal representative (DNI/CIF/NIE) (exactly 9 characters)",
						"validation": {
							"pattern": "^(\\d{8}[A-Z]|[ABCDEFGHJKLMNPQRSUVW]\\d{7}[A-Z0-9]|[XYZ]\\d{7}[A-Z])$",
							"minLength": 9,
							"maxLength": 9
						},
						"type": "string",
						"default": "",
						"placeholder": "12345678A",
						"required": false,
						"groupRequired": true
					},
					{
						"name": "legal_representative_address_street",
						"apiName": "legal_representative.address.street",
						"displayName": "Legal Representative Address Street",
						"description": "Full address (street, number, floor, etc.) - Latin characters only (max 255 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "123 Main Street",
						"required": false,
						"groupRequired": true
					},
					{
						"name": "legal_representative_address_number",
						"apiName": "legal_representative.address.number",
						"displayName": "Legal Representative Address Number",
						"description": "Street number (max 20 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"placeholder": "123",
						"required": false
					},
					{
						"name": "legal_representative_address_floor",
						"apiName": "legal_representative.address.floor",
						"displayName": "Legal Representative Address Floor",
						"description": "Floor or level (max 10 characters)",
						"validation": {
							"maxLength": 10
						},
						"type": "string",
						"default": "",
						"placeholder": "2nd floor, Apt A",
						"required": false
					},
					{
						"name": "legal_representative_address_door",
						"apiName": "legal_representative.address.door",
						"displayName": "Legal Representative Address Door",
						"description": "Door or apartment (max 10 characters)",
						"validation": {
							"maxLength": 10
						},
						"type": "string",
						"default": "",
						"placeholder": "A",
						"required": false
					},
					{
						"name": "legal_representative_address_postal_code",
						"apiName": "legal_representative.address.postal_code",
						"displayName": "Legal Representative Address Postal Code",
						"description": "Postal code (5 digits for Spain, free format for other countries) (max 20 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 20
						},
						"type": "string",
						"default": "",
						"placeholder": "28001",
						"required": false,
						"groupRequired": true
					},
					{
						"name": "legal_representative_address_city",
						"apiName": "legal_representative.address.city",
						"displayName": "Legal Representative Address City",
						"description": "City or town - Latin characters only (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Madrid",
						"required": false,
						"groupRequired": true
					},
					{
						"name": "legal_representative_address_province",
						"apiName": "legal_representative.address.province",
						"displayName": "Legal Representative Address Province",
						"description": "Province or state - Latin characters only (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Madrid",
						"required": false
					},
					{
						"name": "legal_representative_address_country",
						"apiName": "legal_representative.address.country",
						"displayName": "Legal Representative Address Country",
						"description": "Country name (in English, Spanish or Catalan) or ISO code. Prefer Country Code; if both are set they must name the same country (max 100 characters)",
						"validation": {
							"pattern": "^[a-zA-Z0-9À-ÿ\\u0100-\\u017F\\u00B7\\u2018\\u2019\\u0060\\u00B4\\s\\.,\\-\\/'ºª°:;\"()&#]+$",
							"minLength": 1,
							"maxLength": 100
						},
						"type": "string",
						"default": "",
						"placeholder": "Spain",
						"required": false
					},
					{
						"name": "legal_representative_address_country_code",
						"apiName": "legal_representative.address.country_code",
						"displayName": "Legal Representative Address Country Code",
						"description": "ISO 3166-1 alpha-2 country code: the canonical field that decides the country of the address (exactly 2 characters)",
						"validation": {
							"pattern": "^[A-Z]{2}$",
							"minLength": 2,
							"maxLength": 2
						},
						"type": "string",
						"default": "",
						"placeholder": "ES",
						"required": false
					},
					{
						"name": "trade_name",
						"apiName": "trade_name",
						"displayName": "Trade Name",
						"description": "Commercial/trade name shown on invoices (defaults to `legal_name`)",
						"type": "string",
						"default": "",
						"placeholder": "My Company"
					},
					{
						"name": "default_main_tax_type",
						"apiName": "default_main_tax.type",
						"displayName": "Default Main Tax Type",
						"description": "Tax type by territory: - IVA: Iberian Peninsula and Balearic Islands (4%, 10%, 21%; 2%, 5% and 7.5% only on operations of their period) - IGIC: Canary Islands (0%, 3%, 5%, 7%, 9.5%, 15%, 20%) - IPSI: Ceuta and Melilla (0.5%, 1%, 2%, 4%, 8%, 10%) - OTHER: Configurable 0%-100% Under IVA and IPSI, 0...",
						"type": "options",
						"options": [
							{
								"name": "IVA",
								"value": "IVA",
								"description": "Iberian Peninsula and Balearic Islands (4%, 10%, 21%; 2%, 5% and 7.5% only on operations of their period)"
							},
							{
								"name": "IGIC",
								"value": "IGIC",
								"description": "Canary Islands (0%, 3%, 5%, 7%, 9.5%, 15%, 20%)"
							},
							{
								"name": "IPSI",
								"value": "IPSI",
								"description": "Ceuta and Melilla (0.5%, 1%, 2%, 4%, 8%, 10%)"
							},
							{
								"name": "OTHER",
								"value": "OTHER",
								"description": "Configurable 0%-100%"
							}
						],
						"default": "IVA",
						"required": false,
						"groupRequired": true
					},
					{
						"name": "default_main_tax_percentage_IVA",
						"apiName": "default_main_tax.percentage",
						"displayName": "Default Main Tax Percentage",
						"description": "Tax percentage (between 0 and 100) — rates allowed for IVA",
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "options",
						"default": 21,
						"required": false,
						"groupRequired": true,
						"options": [
							{
								"name": "0%",
								"value": 0
							},
							{
								"name": "2%",
								"value": 2
							},
							{
								"name": "4%",
								"value": 4
							},
							{
								"name": "5%",
								"value": 5
							},
							{
								"name": "7.5%",
								"value": 7.5
							},
							{
								"name": "10%",
								"value": 10
							},
							{
								"name": "21%",
								"value": 21
							}
						],
						"showWhen": {
							"field": "default_main_tax_type",
							"values": [
								"IVA"
							]
						}
					},
					{
						"name": "default_main_tax_percentage_IGIC",
						"apiName": "default_main_tax.percentage",
						"displayName": "Default Main Tax Percentage",
						"description": "Tax percentage (between 0 and 100) — rates allowed for IGIC",
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "options",
						"default": 0,
						"required": false,
						"groupRequired": true,
						"options": [
							{
								"name": "0%",
								"value": 0
							},
							{
								"name": "3%",
								"value": 3
							},
							{
								"name": "5%",
								"value": 5
							},
							{
								"name": "7%",
								"value": 7
							},
							{
								"name": "9.5%",
								"value": 9.5
							},
							{
								"name": "15%",
								"value": 15
							},
							{
								"name": "20%",
								"value": 20
							}
						],
						"showWhen": {
							"field": "default_main_tax_type",
							"values": [
								"IGIC"
							]
						}
					},
					{
						"name": "default_main_tax_percentage_IPSI",
						"apiName": "default_main_tax.percentage",
						"displayName": "Default Main Tax Percentage",
						"description": "Tax percentage (between 0 and 100) — rates allowed for IPSI",
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "options",
						"default": 0.5,
						"required": false,
						"groupRequired": true,
						"options": [
							{
								"name": "0%",
								"value": 0
							},
							{
								"name": "0.5%",
								"value": 0.5
							},
							{
								"name": "1%",
								"value": 1
							},
							{
								"name": "2%",
								"value": 2
							},
							{
								"name": "4%",
								"value": 4
							},
							{
								"name": "8%",
								"value": 8
							},
							{
								"name": "10%",
								"value": 10
							}
						],
						"showWhen": {
							"field": "default_main_tax_type",
							"values": [
								"IPSI"
							]
						}
					},
					{
						"name": "default_main_tax_percentage_OTHER",
						"apiName": "default_main_tax.percentage",
						"displayName": "Default Main Tax Percentage",
						"description": "Tax percentage (between 0 and 100)",
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "number",
						"default": 0,
						"required": false,
						"groupRequired": true,
						"showWhen": {
							"field": "default_main_tax_type",
							"values": [
								"OTHER"
							]
						}
					},
					{
						"name": "default_main_tax_regime_key",
						"apiName": "default_main_tax.regime_key",
						"displayName": "Default Main Tax Regime Key",
						"description": "Regime key according to VeriFactu regulations",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "01",
								"value": "01",
								"description": "General regime operation"
							},
							{
								"name": "02",
								"value": "02",
								"description": "Export (IVA and IGIC; not IPSI, whose AEAT list is `01, 08, 11, 18, 19, 20`)"
							},
							{
								"name": "03",
								"value": "03",
								"description": "Used goods, art, antiques (not accepted, see below)"
							},
							{
								"name": "04",
								"value": "04",
								"description": "only reverse charge (an `ISP_ART_84_2_*` reason) or an exemption"
							},
							{
								"name": "05",
								"value": "05",
								"description": "Travel agencies"
							},
							{
								"name": "06",
								"value": "06",
								"description": "Group of entities (not accepted, see below)"
							},
							{
								"name": "07",
								"value": "07",
								"description": "Cash basis"
							},
							{
								"name": "08",
								"value": "08",
								"description": "only `exemption_reason: NO_SUJETA_LOCALIZACION`, at 0 %"
							},
							{
								"name": "09",
								"value": "09",
								"description": "Mediating agencies"
							},
							{
								"name": "10",
								"value": "10",
								"description": "only `exemption_reason: NO_SUJETA_ART_7_9`, on a `STANDARD` invoice whose"
							},
							{
								"name": "11",
								"value": "11",
								"description": "Local rental"
							},
							{
								"name": "14",
								"value": "14",
								"description": "VAT pending in certifications (not accepted, see below)"
							},
							{
								"name": "15",
								"value": "15",
								"description": "VAT pending successive tract"
							},
							{
								"name": "17",
								"value": "17",
								"description": "OSS and IOSS"
							},
							{
								"name": "18",
								"value": "18",
								"description": "Equivalence surcharge"
							},
							{
								"name": "19",
								"value": "19",
								"description": "REAGYP"
							},
							{
								"name": "20",
								"value": "20",
								"description": "Simplified regime"
							}
						],
						"default": "",
						"required": false
					},
					{
						"name": "default_irpf_rate",
						"apiName": "default_irpf_rate",
						"displayName": "Default IRPF Rate",
						"description": "Default IRPF withholding percentage (use `0` for exempt)",
						"type": "number",
						"default": 0
					}
				],
				"default": {}
			},
			{
				"name": "send_email",
				"apiName": "send_email",
				"displayName": "Send Email",
				"description": "Optional",
				"type": "boolean",
				"default": false
			}
		],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "account",
		"operation": "getAll",
		"displayName": "Get Many",
		"action": "List the accounts you provisioned",
		"description": "Returns the accounts you provisioned, newest first, each with its lifecycle `status` (`PROVISIONED`, `CLAIMED`, `ACTIVE`), the `access_level` you hold and the state of its claim link",
		"operationId": "listAccounts",
		"method": "GET",
		"path": "/v1/accounts",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [
			{
				"name": "status",
				"apiName": "status",
				"displayName": "Status",
				"description": "Keeps only the accounts at this lifecycle stage",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "PROVISIONED",
						"value": "PROVISIONED"
					},
					{
						"name": "CLAIMED",
						"value": "CLAIMED"
					},
					{
						"name": "ACTIVE",
						"value": "ACTIVE"
					}
				],
				"default": ""
			},
			{
				"name": "external_ref",
				"apiName": "external_ref",
				"displayName": "External Ref",
				"description": "Your own id for the account; returns the 0..1 matching accounts",
				"type": "string",
				"default": ""
			},
			{
				"name": "limit",
				"apiName": "limit",
				"displayName": "Limit",
				"description": "Maximum number of accounts to return per page (1–200)",
				"validation": {
					"minimum": 1,
					"maximum": 200
				},
				"type": "number",
				"default": 50,
				"numberPrecision": 0
			},
			{
				"name": "cursor",
				"apiName": "cursor",
				"displayName": "Cursor",
				"description": "Opaque pagination cursor from a previous response's `next_cursor`",
				"type": "string",
				"default": ""
			}
		],
		"optionalCollectionName": "options",
		"queryParamNames": [
			"status",
			"external_ref",
			"limit",
			"cursor"
		],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "account",
		"operation": "get",
		"displayName": "Get",
		"action": "Retrieve a provisioned account",
		"description": "Returns one account you provisioned, with the same shape the list returns: its lifecycle `status`, the `access_level` you hold, the state of its claim link and its `company_id` when the account holds exactly one company",
		"operationId": "getAccount",
		"method": "GET",
		"path": "/v1/accounts/{account_id}",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "account",
		"operation": "getUsage",
		"displayName": "Get Usage",
		"action": "Get your provisioning usage",
		"description": "Returns how many accounts you have provisioned and the billable count that follows, the figure behind your offline B2B invoice",
		"operationId": "getAccountUsage",
		"method": "GET",
		"path": "/v1/accounts/{account_id}/usage",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "account",
		"operation": "getMetrics",
		"displayName": "Get Metrics",
		"action": "Get the metrics of an account",
		"description": "Returns the company operation's invoice figures, added up over every company of the account you reach (per company with `group_by=company`); payment figures answer `501`",
		"operationId": "getAccountMetrics",
		"method": "GET",
		"path": "/v1/accounts/{account_id}/metrics",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [
			{
				"name": "from",
				"apiName": "from",
				"displayName": "From",
				"description": "First day of the period, inclusive, as `YYYY-MM-DD` (a day in Europe/Madrid); the response returns it as `queried_period.start_date`",
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "to",
				"apiName": "to",
				"displayName": "To",
				"description": "Last day of the period, inclusive, as `YYYY-MM-DD`; the response returns it as `queried_period.end_date`",
				"validation": {
					"format": "date"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "granularity",
				"apiName": "granularity",
				"displayName": "Granularity",
				"description": "Length of each entry of `points`; the first and last points are cut to the period you asked for",
				"type": "options",
				"options": [
					{
						"name": "Day",
						"value": "day"
					},
					{
						"name": "Week",
						"value": "week"
					},
					{
						"name": "Month",
						"value": "month"
					}
				],
				"default": "month"
			},
			{
				"name": "group_by",
				"apiName": "group_by",
				"displayName": "Group By",
				"description": "Dimension that splits the figures into `groups`",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "Company",
						"value": "company"
					},
					{
						"name": "Customer",
						"value": "customer"
					},
					{
						"name": "Series",
						"value": "series"
					},
					{
						"name": "Currency",
						"value": "currency"
					}
				],
				"multipleValues": true,
				"default": []
			},
			{
				"name": "metrics",
				"apiName": "metrics",
				"displayName": "Metrics",
				"description": "Figures to return, separated by commas (`metrics=total_invoiced,total_collected`)",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "Total Invoiced",
						"value": "total_invoiced"
					},
					{
						"name": "Total Invoiced With Disbursements",
						"value": "total_invoiced_with_disbursements"
					},
					{
						"name": "Total Invoices",
						"value": "total_invoices"
					},
					{
						"name": "Total Customers",
						"value": "total_customers"
					},
					{
						"name": "Total Collected",
						"value": "total_collected"
					},
					{
						"name": "Amount Pending Collection",
						"value": "amount_pending_collection"
					},
					{
						"name": "Amount Overdue",
						"value": "amount_overdue"
					},
					{
						"name": "Total Money Returned",
						"value": "total_money_returned"
					},
					{
						"name": "Total Fee Amount",
						"value": "total_fee_amount"
					}
				],
				"multipleValues": true,
				"default": []
			}
		],
		"optionalCollectionName": "options",
		"queryParamNames": [
			"from",
			"to",
			"granularity",
			"group_by",
			"metrics"
		],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "account",
		"operation": "createClaimToken",
		"displayName": "Create Claim Token",
		"action": "Issue a claim token",
		"description": "Issues a single-use `claim_token`, and the `claim_url` built from it, so the account's holder can set a password and take ownership",
		"operationId": "createAccountClaimToken",
		"method": "POST",
		"path": "/v1/accounts/{account_id}/claim-tokens",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [
			{
				"name": "email",
				"apiName": "email",
				"displayName": "Email",
				"description": "The holder's email address, used as their login (min 5 characters, max 255 characters)",
				"validation": {
					"pattern": "^[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+@[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+\\.[^@ \\t\\n\\x0B\\f\\r\\u00A0\\u1680\\u2000-\\u200A\\u2028\\u2029\\u202F\\u205F\\u3000\\uFEFF()<>,;:\"\\\\]+$",
					"minLength": 5,
					"maxLength": 255
				},
				"type": "string",
				"default": "",
				"placeholder": "user@example.com"
			},
			{
				"name": "language",
				"apiName": "language",
				"displayName": "Language",
				"description": "Preferred language for a holder created by this call",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "Es",
						"value": "es"
					},
					{
						"name": "En",
						"value": "en"
					},
					{
						"name": "Ca",
						"value": "ca"
					}
				],
				"default": ""
			}
		],
		"filters": [],
		"optionalCollectionName": "additionalFields",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "paymentConnection",
		"operation": "getAll",
		"displayName": "Get Many",
		"action": "List the payment connections of a NIF",
		"description": "Returns the payment provider connections of a company your account owns or manages, with the provider-side account and `status` of each",
		"operationId": "listCompanyPaymentConnections",
		"method": "GET",
		"path": "/v1/companies/{company_id}/payment-connections",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "paymentConnection",
		"operation": "initiate",
		"displayName": "Initiate",
		"action": "Open an authorization to connect a payment provider",
		"description": "Opens an authorization session so the holder of a company your account manages can connect a payment provider (`stripe`), and returns the `authorization_url` where they authorize it",
		"operationId": "initiatePaymentConnection",
		"method": "POST",
		"path": "/v1/companies/{company_id}/payment-connections/authorizations",
		"pathParams": [],
		"requiredFields": [
			{
				"name": "provider",
				"apiName": "provider",
				"displayName": "Provider",
				"description": "Payment provider slug in **lowercase**",
				"required": true,
				"type": "string",
				"default": "",
				"placeholder": "stripe"
			}
		],
		"optionalFields": [
			{
				"name": "return_url",
				"apiName": "return_url",
				"displayName": "Return URL",
				"description": "URL of your portal to redirect the account holder back to after the OAuth callback completes",
				"validation": {
					"pattern": "^https://.*"
				},
				"type": "string",
				"default": "",
				"placeholder": "https://your-platform.example.com/connections/stripe/return"
			}
		],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "paymentConnection",
		"operation": "update",
		"displayName": "Update",
		"action": "Update the payment connection settings of a NIF",
		"description": "Updates the auto-invoicing settings of a payment connection of a company your account owns or manages; omitted fields keep their value",
		"operationId": "updateCompanyPaymentConnection",
		"method": "PATCH",
		"path": "/v1/companies/{company_id}/payment-connections/{connection_id}",
		"pathParams": [
			{
				"name": "connectionId",
				"apiName": "connection_id",
				"displayName": "Connection ID",
				"description": "Unique identifier (UUID) of the payment connection the operation acts on, as returned by `GET /v1/companies/{company_id}/payment-connections`",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "options",
				"loadOptionsMethod": "getPaymentConnections",
				"default": ""
			}
		],
		"requiredFields": [],
		"optionalFields": [
			{
				"name": "auto_invoice_enabled",
				"apiName": "auto_invoice_enabled",
				"displayName": "Auto Invoice Enabled",
				"description": "Whether incoming charges are auto-invoiced",
				"type": "boolean",
				"default": false
			},
			{
				"name": "event_source",
				"apiName": "event_source",
				"displayName": "Event Source",
				"description": "Which family of Stripe events this connection acts on",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "PAYMENTS",
						"value": "PAYMENTS"
					},
					{
						"name": "INVOICES",
						"value": "INVOICES"
					},
					{
						"name": "BOTH",
						"value": "BOTH"
					}
				],
				"default": ""
			},
			{
				"name": "auto_create_customer",
				"apiName": "auto_create_customer",
				"displayName": "Auto Create Customer",
				"description": "Whether customers are created from the fiscal data the provider supplies",
				"type": "boolean",
				"default": false
			},
			{
				"name": "send_invoice_by_email",
				"apiName": "send_invoice_by_email",
				"displayName": "Send Invoice By Email",
				"description": "Whether the auto-issued invoice is emailed to the payer",
				"type": "boolean",
				"default": false
			},
			{
				"name": "tax_inclusive_tax",
				"apiName": "tax_inclusive_tax",
				"displayName": "Tax Inclusive Tax",
				"description": "Optional",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "type",
						"apiName": "type",
						"displayName": "Type",
						"description": "Tax type by territory: - IVA: Iberian Peninsula and Balearic Islands (4%, 10%, 21%; 2%, 5% and 7.5% only on operations of their period) - IGIC: Canary Islands (0%, 3%, 5%, 7%, 9.5%, 15%, 20%) - IPSI: Ceuta and Melilla (0.5%, 1%, 2%, 4%, 8%, 10%) - OTHER: Configurable 0%-100% Under IVA and IPSI, 0...",
						"required": true,
						"type": "options",
						"options": [
							{
								"name": "IVA",
								"value": "IVA",
								"description": "Iberian Peninsula and Balearic Islands (4%, 10%, 21%; 2%, 5% and 7.5% only on operations of their period)"
							},
							{
								"name": "IGIC",
								"value": "IGIC",
								"description": "Canary Islands (0%, 3%, 5%, 7%, 9.5%, 15%, 20%)"
							},
							{
								"name": "IPSI",
								"value": "IPSI",
								"description": "Ceuta and Melilla (0.5%, 1%, 2%, 4%, 8%, 10%)"
							},
							{
								"name": "OTHER",
								"value": "OTHER",
								"description": "Configurable 0%-100%"
							}
						],
						"default": "IVA"
					},
					{
						"name": "percentage_IVA",
						"apiName": "percentage",
						"displayName": "Percentage",
						"description": "Tax percentage (between 0 and 100) — rates allowed for IVA",
						"required": true,
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "options",
						"default": 21,
						"options": [
							{
								"name": "0%",
								"value": 0
							},
							{
								"name": "2%",
								"value": 2
							},
							{
								"name": "4%",
								"value": 4
							},
							{
								"name": "5%",
								"value": 5
							},
							{
								"name": "7.5%",
								"value": 7.5
							},
							{
								"name": "10%",
								"value": 10
							},
							{
								"name": "21%",
								"value": 21
							}
						],
						"showWhen": {
							"field": "type",
							"values": [
								"IVA"
							]
						}
					},
					{
						"name": "percentage_IGIC",
						"apiName": "percentage",
						"displayName": "Percentage",
						"description": "Tax percentage (between 0 and 100) — rates allowed for IGIC",
						"required": true,
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "options",
						"default": 0,
						"options": [
							{
								"name": "0%",
								"value": 0
							},
							{
								"name": "3%",
								"value": 3
							},
							{
								"name": "5%",
								"value": 5
							},
							{
								"name": "7%",
								"value": 7
							},
							{
								"name": "9.5%",
								"value": 9.5
							},
							{
								"name": "15%",
								"value": 15
							},
							{
								"name": "20%",
								"value": 20
							}
						],
						"showWhen": {
							"field": "type",
							"values": [
								"IGIC"
							]
						}
					},
					{
						"name": "percentage_IPSI",
						"apiName": "percentage",
						"displayName": "Percentage",
						"description": "Tax percentage (between 0 and 100) — rates allowed for IPSI",
						"required": true,
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "options",
						"default": 0.5,
						"options": [
							{
								"name": "0%",
								"value": 0
							},
							{
								"name": "0.5%",
								"value": 0.5
							},
							{
								"name": "1%",
								"value": 1
							},
							{
								"name": "2%",
								"value": 2
							},
							{
								"name": "4%",
								"value": 4
							},
							{
								"name": "8%",
								"value": 8
							},
							{
								"name": "10%",
								"value": 10
							}
						],
						"showWhen": {
							"field": "type",
							"values": [
								"IPSI"
							]
						}
					},
					{
						"name": "percentage_OTHER",
						"apiName": "percentage",
						"displayName": "Percentage",
						"description": "Tax percentage (between 0 and 100)",
						"required": true,
						"validation": {
							"minimum": 0,
							"maximum": 100
						},
						"type": "number",
						"default": 0,
						"showWhen": {
							"field": "type",
							"values": [
								"OTHER"
							]
						}
					},
					{
						"name": "regime_key",
						"apiName": "regime_key",
						"displayName": "Regime Key",
						"description": "Regime key according to VeriFactu regulations",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "01",
								"value": "01",
								"description": "General regime operation"
							},
							{
								"name": "02",
								"value": "02",
								"description": "Export (IVA and IGIC; not IPSI, whose AEAT list is `01, 08, 11, 18, 19, 20`)"
							},
							{
								"name": "03",
								"value": "03",
								"description": "Used goods, art, antiques (not accepted, see below)"
							},
							{
								"name": "04",
								"value": "04",
								"description": "only reverse charge (an `ISP_ART_84_2_*` reason) or an exemption"
							},
							{
								"name": "05",
								"value": "05",
								"description": "Travel agencies"
							},
							{
								"name": "06",
								"value": "06",
								"description": "Group of entities (not accepted, see below)"
							},
							{
								"name": "07",
								"value": "07",
								"description": "Cash basis"
							},
							{
								"name": "08",
								"value": "08",
								"description": "only `exemption_reason: NO_SUJETA_LOCALIZACION`, at 0 %"
							},
							{
								"name": "09",
								"value": "09",
								"description": "Mediating agencies"
							},
							{
								"name": "10",
								"value": "10",
								"description": "only `exemption_reason: NO_SUJETA_ART_7_9`, on a `STANDARD` invoice whose"
							},
							{
								"name": "11",
								"value": "11",
								"description": "Local rental"
							},
							{
								"name": "14",
								"value": "14",
								"description": "VAT pending in certifications (not accepted, see below)"
							},
							{
								"name": "15",
								"value": "15",
								"description": "VAT pending successive tract"
							},
							{
								"name": "17",
								"value": "17",
								"description": "OSS and IOSS"
							},
							{
								"name": "18",
								"value": "18",
								"description": "Equivalence surcharge"
							},
							{
								"name": "19",
								"value": "19",
								"description": "REAGYP"
							},
							{
								"name": "20",
								"value": "20",
								"description": "Simplified regime"
							}
						],
						"default": ""
					}
				],
				"default": {}
			},
			{
				"name": "series",
				"apiName": "series",
				"displayName": "Series",
				"description": "Series to number auto-issued invoices in",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "ordinary",
						"apiName": "ordinaria",
						"displayName": "Ordinary Invoice Series",
						"description": "Series for auto-issued ordinary invoices (UUID)",
						"validation": {
							"format": "uuid"
						},
						"type": "string",
						"default": ""
					},
					{
						"name": "simplified",
						"apiName": "simplificada",
						"displayName": "Simplified Invoice Series",
						"description": "Series for auto-issued simplified invoices (UUID)",
						"validation": {
							"format": "uuid"
						},
						"type": "string",
						"default": ""
					},
					{
						"name": "corrective",
						"apiName": "rectificativa",
						"displayName": "Corrective Invoice Series",
						"description": "Series for auto-issued corrective invoices (refunds) (UUID)",
						"validation": {
							"format": "uuid"
						},
						"type": "string",
						"default": ""
					}
				],
				"default": {}
			},
			{
				"name": "simplified_threshold",
				"apiName": "simplificada_threshold",
				"displayName": "Simplified Invoice Threshold",
				"description": "Amount in EUR up to which a charge whose buyer has no complete fiscal data (tax ID, name and address) is invoiced as a simplified invoice (between 0.01 and 3000)",
				"validation": {
					"minimum": 0.01,
					"maximum": 3000,
					"format": "double"
				},
				"type": "number",
				"default": 0
			},
			{
				"name": "filter_config",
				"apiName": "filter_config",
				"displayName": "Filter Config",
				"description": "Omit to keep the current filter configuration untouched",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "min_amount",
						"apiName": "min_amount",
						"displayName": "Min Amount",
						"description": "Charges below this amount are skipped (min 0)",
						"validation": {
							"minimum": 0,
							"format": "double"
						},
						"type": "number",
						"default": 0
					},
					{
						"name": "max_amount",
						"apiName": "max_amount",
						"displayName": "Max Amount",
						"description": "Charges above this amount are skipped (min 0)",
						"validation": {
							"minimum": 0,
							"format": "double"
						},
						"type": "number",
						"default": 0
					},
					{
						"name": "only_mapped_customers",
						"apiName": "only_mapped_customers",
						"displayName": "Only Mapped Customers",
						"description": "When true, only charges from customers already mapped to a BeeL customer are invoiced",
						"type": "boolean",
						"default": false
					},
					{
						"name": "allowed_customer_ids",
						"apiName": "allowed_customer_ids",
						"displayName": "Allowed Customer IDs",
						"description": "Provider-side customer ids (e.g",
						"type": "string",
						"multipleValues": true,
						"default": []
					},
					{
						"name": "excluded_description_patterns",
						"apiName": "excluded_description_patterns",
						"displayName": "Excluded Description Patterns",
						"description": "Regular expressions matched against the charge description",
						"type": "string",
						"multipleValues": true,
						"default": []
					},
					{
						"name": "required_description_patterns",
						"apiName": "required_description_patterns",
						"displayName": "Required Description Patterns",
						"description": "Regular expressions matched against the charge description",
						"type": "string",
						"multipleValues": true,
						"default": []
					},
					{
						"name": "disabled_categories",
						"apiName": "disabled_categories",
						"displayName": "Disabled Categories",
						"description": "Charge categories opted out of auto-invoicing",
						"type": "options",
						"options": [
							{
								"name": "— Not set —",
								"value": ""
							},
							{
								"name": "DIRECT PAYMENT",
								"value": "DIRECT_PAYMENT",
								"description": "a one-off charge"
							},
							{
								"name": "SUBSCRIPTION",
								"value": "SUBSCRIPTION",
								"description": "a charge produced by a recurring subscription"
							},
							{
								"name": "REFUND",
								"value": "REFUND",
								"description": "money given back"
							},
							{
								"name": "CREDIT NOTE",
								"value": "CREDIT_NOTE",
								"description": "a credit note issued on the provider's side"
							}
						],
						"multipleValues": true,
						"default": []
					}
				],
				"default": {}
			}
		],
		"filters": [],
		"optionalCollectionName": "updateFields",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "paymentConnection",
		"operation": "disconnect",
		"displayName": "Disconnect",
		"action": "Disconnect the payment provider of a NIF",
		"description": "Disconnects a payment connection of a company your account owns or manages: auto-invoicing stops at once",
		"operationId": "disconnectCompanyPaymentConnection",
		"method": "DELETE",
		"path": "/v1/companies/{company_id}/payment-connections/{connection_id}",
		"pathParams": [
			{
				"name": "connectionId",
				"apiName": "connection_id",
				"displayName": "Connection ID",
				"description": "Unique identifier (UUID) of the payment connection the operation acts on, as returned by `GET /v1/companies/{company_id}/payment-connections`",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "options",
				"loadOptionsMethod": "getPaymentConnections",
				"default": ""
			}
		],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "paymentEvent",
		"operation": "getAll",
		"displayName": "Get Many",
		"action": "List the payment events of a company's connection",
		"description": "Lists the payment events received through the payment provider connection of a NIF, most recent first, to audit the charges that have an invoice and find the ones that do not",
		"operationId": "listCompanyPaymentEvents",
		"method": "GET",
		"path": "/v1/companies/{company_id}/payment-connections/{connection_id}/events",
		"pathParams": [
			{
				"name": "connectionId",
				"apiName": "connection_id",
				"displayName": "Connection ID",
				"description": "Unique identifier (UUID) of the payment connection the operation acts on, as returned by `GET /v1/companies/{company_id}/payment-connections`",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "options",
				"loadOptionsMethod": "getPaymentConnections",
				"default": ""
			}
		],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [
			{
				"name": "status",
				"apiName": "status",
				"displayName": "Status",
				"description": "Keep only the events in these processing states",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "RECEIVED",
						"value": "RECEIVED",
						"description": "queued, awaiting processing"
					},
					{
						"name": "PROCESSING",
						"value": "PROCESSING",
						"description": "in flight"
					},
					{
						"name": "PROCESSED",
						"value": "PROCESSED",
						"description": "invoiced, from the event or with your API invoice (`invoice_id` is set)"
					},
					{
						"name": "FAILED",
						"value": "FAILED",
						"description": "processing failed (see failure_reason / failure_message)"
					},
					{
						"name": "SKIPPED",
						"value": "SKIPPED",
						"description": "filtered out by user rules (see skip_reason)"
					},
					{
						"name": "MANUALLY RESOLVED",
						"value": "MANUALLY_RESOLVED",
						"description": "operator marked it as resolved outside BeeL — terminal"
					}
				],
				"multipleValues": true,
				"default": []
			},
			{
				"name": "failure_reason",
				"apiName": "failure_reason",
				"displayName": "Failure Reason",
				"description": "Keep only the events that did not complete for these reasons",
				"type": "string",
				"multipleValues": true,
				"default": []
			},
			{
				"name": "failure_category",
				"apiName": "failure_category",
				"displayName": "Failure Category",
				"description": "Keep only the events that did not complete for a cause in these categories",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "USER CONFIGURATION",
						"value": "USER_CONFIGURATION",
						"description": "your configuration stopped it (filters, missing series)"
					},
					{
						"name": "PROVIDER DATA",
						"value": "PROVIDER_DATA",
						"description": "the provider data was insufficient or inconsistent"
					},
					{
						"name": "DOMAIN RULE",
						"value": "DOMAIN_RULE",
						"description": "an invoicing rule forbade it — permanent, retrying changes nothing"
					},
					{
						"name": "INFRASTRUCTURE",
						"value": "INFRASTRUCTURE",
						"description": "a transient failure; retrying may work"
					},
					{
						"name": "SYSTEM ERROR",
						"value": "SYSTEM_ERROR",
						"description": "a defect on our side"
					}
				],
				"multipleValues": true,
				"default": []
			},
			{
				"name": "event_kind",
				"apiName": "event_kind",
				"displayName": "Event Kind",
				"description": "Keep only the events of these kinds",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "PAYMENT COMPLETED",
						"value": "PAYMENT_COMPLETED",
						"description": "a charge went through"
					},
					{
						"name": "PAYMENT FAILED",
						"value": "PAYMENT_FAILED",
						"description": "a charge was attempted and did not go through"
					},
					{
						"name": "REFUND COMPLETED",
						"value": "REFUND_COMPLETED",
						"description": "money was returned (refund or credit note)"
					},
					{
						"name": "DISPUTE OPENED",
						"value": "DISPUTE_OPENED",
						"description": "the payer disputed a charge"
					},
					{
						"name": "DISPUTE CLOSED",
						"value": "DISPUTE_CLOSED",
						"description": "a dispute was settled, in favour of either party"
					},
					{
						"name": "UNKNOWN",
						"value": "UNKNOWN",
						"description": "the provider event does not fall in any of the above"
					}
				],
				"multipleValues": true,
				"default": []
			},
			{
				"name": "min_amount",
				"apiName": "min_amount",
				"displayName": "Min Amount",
				"description": "Replaced by `amount_min`, which takes precedence",
				"validation": {
					"minimum": 0
				},
				"type": "number",
				"default": 0
			},
			{
				"name": "max_amount",
				"apiName": "max_amount",
				"displayName": "Max Amount",
				"description": "Replaced by `amount_max`, which takes precedence",
				"validation": {
					"minimum": 0
				},
				"type": "number",
				"default": 0
			},
			{
				"name": "needs_action",
				"apiName": "needs_action",
				"displayName": "Needs Action",
				"description": "`true` keeps only the events still worth acting on; `false`, only the ones that are not",
				"type": "boolean",
				"default": false
			},
			{
				"name": "from",
				"apiName": "from",
				"displayName": "From",
				"description": "Keep only the events received at or after this instant",
				"validation": {
					"format": "date-time"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "to",
				"apiName": "to",
				"displayName": "To",
				"description": "Keep only the events received at or before this instant",
				"validation": {
					"format": "date-time"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "q",
				"apiName": "q",
				"displayName": "Search Query",
				"description": "Free-text search over the payer name and the provider identifiers of the charge (`pi_`, `ch_`, `cs_`, `evt_`)",
				"validation": {
					"minLength": 1,
					"maxLength": 200
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "include_discarded",
				"apiName": "include_discarded",
				"displayName": "Include Discarded",
				"description": "Include the events you discarded",
				"type": "boolean",
				"default": false
			},
			{
				"name": "charges_only",
				"apiName": "charges_only",
				"displayName": "Charges Only",
				"description": "Return one row per money movement instead of one row per event",
				"type": "boolean",
				"default": false
			},
			{
				"name": "amount_min",
				"apiName": "amount_min",
				"displayName": "Amount Min",
				"description": "Keep only the events whose `amount` is at or above this value",
				"validation": {
					"minimum": 0
				},
				"type": "number",
				"default": 0
			},
			{
				"name": "amount_max",
				"apiName": "amount_max",
				"displayName": "Amount Max",
				"description": "Keep only the events whose `amount` is at or below this value",
				"validation": {
					"minimum": 0
				},
				"type": "number",
				"default": 0
			}
		],
		"optionalCollectionName": "options",
		"queryParamNames": [
			"status",
			"failure_reason",
			"failure_category",
			"event_kind",
			"min_amount",
			"max_amount",
			"needs_action",
			"from",
			"to",
			"q",
			"include_discarded",
			"charges_only",
			"amount_min",
			"amount_max"
		],
		"paginated": true,
		"isList": true,
		"listKey": "events"
	},
	{
		"resource": "paymentEvent",
		"operation": "get",
		"displayName": "Get",
		"action": "Get a payment event of a company's connection",
		"description": "Retrieves a single payment event of the NIF's connection, with the outcome of its automatic invoicing and, when it failed, the stable failure code you can act on",
		"operationId": "getCompanyPaymentEvent",
		"method": "GET",
		"path": "/v1/companies/{company_id}/payment-connections/{connection_id}/events/{event_id}",
		"pathParams": [
			{
				"name": "connectionId",
				"apiName": "connection_id",
				"displayName": "Connection ID",
				"description": "Unique identifier (UUID) of the payment connection the operation acts on, as returned by `GET /v1/companies/{company_id}/payment-connections`",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "options",
				"loadOptionsMethod": "getPaymentConnections",
				"default": ""
			},
			{
				"name": "eventId",
				"apiName": "event_id",
				"displayName": "Event ID",
				"description": "Identifier of the payment event, as returned by the list operation",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": ""
			}
		],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "paymentEvent",
		"operation": "getAllInCompany",
		"displayName": "Get All In Company",
		"action": "List the payment events of a company",
		"description": "Lists the payment events a company received through all its payment connections: each money movement in at most two rows, its outcome and, when any of its events requires action, its incident",
		"operationId": "listAllCompanyPaymentEvents",
		"method": "GET",
		"path": "/v1/companies/{company_id}/payment-events",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [
			{
				"name": "status",
				"apiName": "status",
				"displayName": "Status",
				"description": "Keep only the events in these processing states",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "RECEIVED",
						"value": "RECEIVED",
						"description": "queued, awaiting processing"
					},
					{
						"name": "PROCESSING",
						"value": "PROCESSING",
						"description": "in flight"
					},
					{
						"name": "PROCESSED",
						"value": "PROCESSED",
						"description": "invoiced, from the event or with your API invoice (`invoice_id` is set)"
					},
					{
						"name": "FAILED",
						"value": "FAILED",
						"description": "processing failed (see failure_reason / failure_message)"
					},
					{
						"name": "SKIPPED",
						"value": "SKIPPED",
						"description": "filtered out by user rules (see skip_reason)"
					},
					{
						"name": "MANUALLY RESOLVED",
						"value": "MANUALLY_RESOLVED",
						"description": "operator marked it as resolved outside BeeL — terminal"
					}
				],
				"multipleValues": true,
				"default": []
			},
			{
				"name": "failure_reason",
				"apiName": "failure_reason",
				"displayName": "Failure Reason",
				"description": "Keep only the events that did not complete for these reasons",
				"type": "string",
				"multipleValues": true,
				"default": []
			},
			{
				"name": "failure_category",
				"apiName": "failure_category",
				"displayName": "Failure Category",
				"description": "Keep only the events that did not complete for a cause in these categories",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "USER CONFIGURATION",
						"value": "USER_CONFIGURATION",
						"description": "your configuration stopped it (filters, missing series)"
					},
					{
						"name": "PROVIDER DATA",
						"value": "PROVIDER_DATA",
						"description": "the provider data was insufficient or inconsistent"
					},
					{
						"name": "DOMAIN RULE",
						"value": "DOMAIN_RULE",
						"description": "an invoicing rule forbade it — permanent, retrying changes nothing"
					},
					{
						"name": "INFRASTRUCTURE",
						"value": "INFRASTRUCTURE",
						"description": "a transient failure; retrying may work"
					},
					{
						"name": "SYSTEM ERROR",
						"value": "SYSTEM_ERROR",
						"description": "a defect on our side"
					}
				],
				"multipleValues": true,
				"default": []
			},
			{
				"name": "connection_id",
				"apiName": "connection_id",
				"displayName": "Connection ID",
				"description": "Keeps only the payment events received through this payment connection",
				"validation": {
					"format": "uuid"
				},
				"type": "options",
				"loadOptionsMethod": "getPaymentConnections",
				"default": ""
			},
			{
				"name": "amount_min",
				"apiName": "amount_min",
				"displayName": "Amount Min",
				"description": "Keep only the events whose `amount` is at or above this value",
				"validation": {
					"minimum": 0
				},
				"type": "number",
				"default": 0
			},
			{
				"name": "amount_max",
				"apiName": "amount_max",
				"displayName": "Amount Max",
				"description": "Keep only the events whose `amount` is at or below this value",
				"validation": {
					"minimum": 0
				},
				"type": "number",
				"default": 0
			},
			{
				"name": "needs_action",
				"apiName": "needs_action",
				"displayName": "Needs Action",
				"description": "`true` keeps only the events still worth acting on; `false`, only the ones that are not",
				"type": "boolean",
				"default": false
			},
			{
				"name": "outcome",
				"apiName": "outcome",
				"displayName": "Outcome",
				"description": "Keep only the payment events with these `outcome` values",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "INVOICED",
						"value": "INVOICED",
						"description": "the payment has its invoice, generated from the event or created with the API for"
					},
					{
						"name": "IN PROGRESS",
						"value": "IN_PROGRESS",
						"description": "the payment can still change, because the event is being processed or"
					},
					{
						"name": "NOT INVOICED",
						"value": "NOT_INVOICED",
						"description": "the event is closed without generating an invoice and asks nothing of you, for"
					},
					{
						"name": "RESOLVED",
						"value": "RESOLVED",
						"description": "marked as resolved outside BeeL"
					},
					{
						"name": "INCIDENT",
						"value": "INCIDENT",
						"description": "needs your action (`needs_action` is `true`), including a charge kept as a"
					},
					{
						"name": "NO CHANGE",
						"value": "NO_CHANGE",
						"description": "the event does not change the tax position of the payment, such as a refund"
					}
				],
				"multipleValues": true,
				"default": []
			},
			{
				"name": "from",
				"apiName": "from",
				"displayName": "From",
				"description": "Keep only the events received at or after this instant",
				"validation": {
					"format": "date-time"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "to",
				"apiName": "to",
				"displayName": "To",
				"description": "Keep only the events received at or before this instant",
				"validation": {
					"format": "date-time"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "q",
				"apiName": "q",
				"displayName": "Search Query",
				"description": "Free-text search over the payer name and the provider identifiers of the charge (`pi_`, `ch_`, `cs_`, `evt_`)",
				"validation": {
					"minLength": 1,
					"maxLength": 200
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "include_discarded",
				"apiName": "include_discarded",
				"displayName": "Include Discarded",
				"description": "Include the events you discarded",
				"type": "boolean",
				"default": false
			},
			{
				"name": "sort_by",
				"apiName": "sort_by",
				"displayName": "Sort By",
				"description": "Field to sort by",
				"type": "options",
				"options": [
					{
						"name": "Received At",
						"value": "received_at"
					},
					{
						"name": "Amount",
						"value": "amount"
					}
				],
				"default": "received_at"
			},
			{
				"name": "sort_order",
				"apiName": "sort_order",
				"displayName": "Sort Order",
				"description": "Sort order direction",
				"type": "options",
				"options": [
					{
						"name": "Asc",
						"value": "asc"
					},
					{
						"name": "Desc",
						"value": "desc"
					}
				],
				"default": "desc"
			},
			{
				"name": "limit",
				"apiName": "limit",
				"displayName": "Limit",
				"description": "Maximum number of payment events per page (1-100)",
				"validation": {
					"minimum": 1,
					"maximum": 100
				},
				"type": "number",
				"default": 20,
				"numberPrecision": 0
			},
			{
				"name": "cursor",
				"apiName": "cursor",
				"displayName": "Cursor",
				"description": "Opaque cursor from the `next_cursor` of the previous page",
				"type": "string",
				"default": ""
			}
		],
		"optionalCollectionName": "options",
		"queryParamNames": [
			"status",
			"failure_reason",
			"failure_category",
			"connection_id",
			"amount_min",
			"amount_max",
			"needs_action",
			"outcome",
			"from",
			"to",
			"q",
			"include_discarded",
			"sort_by",
			"sort_order",
			"limit",
			"cursor"
		],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "paymentEvent",
		"operation": "getAllInAccount",
		"displayName": "Get All In Account",
		"action": "List the payment events of an account",
		"description": "Lists the payment events received by every company of the account you reach, through all their payment connections, with the same filters and statistics as the company operation",
		"operationId": "listAccountPaymentEvents",
		"method": "GET",
		"path": "/v1/accounts/{account_id}/payment-events",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [
			{
				"name": "company_id",
				"apiName": "company_id",
				"displayName": "Company ID",
				"description": "Keeps only the payment events of this company",
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "status",
				"apiName": "status",
				"displayName": "Status",
				"description": "Keep only the events in these processing states",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "RECEIVED",
						"value": "RECEIVED",
						"description": "queued, awaiting processing"
					},
					{
						"name": "PROCESSING",
						"value": "PROCESSING",
						"description": "in flight"
					},
					{
						"name": "PROCESSED",
						"value": "PROCESSED",
						"description": "invoiced, from the event or with your API invoice (`invoice_id` is set)"
					},
					{
						"name": "FAILED",
						"value": "FAILED",
						"description": "processing failed (see failure_reason / failure_message)"
					},
					{
						"name": "SKIPPED",
						"value": "SKIPPED",
						"description": "filtered out by user rules (see skip_reason)"
					},
					{
						"name": "MANUALLY RESOLVED",
						"value": "MANUALLY_RESOLVED",
						"description": "operator marked it as resolved outside BeeL — terminal"
					}
				],
				"multipleValues": true,
				"default": []
			},
			{
				"name": "failure_reason",
				"apiName": "failure_reason",
				"displayName": "Failure Reason",
				"description": "Keep only the events that did not complete for these reasons",
				"type": "string",
				"multipleValues": true,
				"default": []
			},
			{
				"name": "failure_category",
				"apiName": "failure_category",
				"displayName": "Failure Category",
				"description": "Keep only the events that did not complete for a cause in these categories",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "USER CONFIGURATION",
						"value": "USER_CONFIGURATION",
						"description": "your configuration stopped it (filters, missing series)"
					},
					{
						"name": "PROVIDER DATA",
						"value": "PROVIDER_DATA",
						"description": "the provider data was insufficient or inconsistent"
					},
					{
						"name": "DOMAIN RULE",
						"value": "DOMAIN_RULE",
						"description": "an invoicing rule forbade it — permanent, retrying changes nothing"
					},
					{
						"name": "INFRASTRUCTURE",
						"value": "INFRASTRUCTURE",
						"description": "a transient failure; retrying may work"
					},
					{
						"name": "SYSTEM ERROR",
						"value": "SYSTEM_ERROR",
						"description": "a defect on our side"
					}
				],
				"multipleValues": true,
				"default": []
			},
			{
				"name": "connection_id",
				"apiName": "connection_id",
				"displayName": "Connection ID",
				"description": "Keeps only the payment events received through this payment connection",
				"validation": {
					"format": "uuid"
				},
				"type": "options",
				"loadOptionsMethod": "getPaymentConnections",
				"default": ""
			},
			{
				"name": "amount_min",
				"apiName": "amount_min",
				"displayName": "Amount Min",
				"description": "Keep only the events whose `amount` is at or above this value",
				"validation": {
					"minimum": 0
				},
				"type": "number",
				"default": 0
			},
			{
				"name": "amount_max",
				"apiName": "amount_max",
				"displayName": "Amount Max",
				"description": "Keep only the events whose `amount` is at or below this value",
				"validation": {
					"minimum": 0
				},
				"type": "number",
				"default": 0
			},
			{
				"name": "needs_action",
				"apiName": "needs_action",
				"displayName": "Needs Action",
				"description": "`true` keeps only the events still worth acting on; `false`, only the ones that are not",
				"type": "boolean",
				"default": false
			},
			{
				"name": "outcome",
				"apiName": "outcome",
				"displayName": "Outcome",
				"description": "Keep only the payment events with these `outcome` values",
				"type": "options",
				"options": [
					{
						"name": "— Not set —",
						"value": ""
					},
					{
						"name": "INVOICED",
						"value": "INVOICED",
						"description": "the payment has its invoice, generated from the event or created with the API for"
					},
					{
						"name": "IN PROGRESS",
						"value": "IN_PROGRESS",
						"description": "the payment can still change, because the event is being processed or"
					},
					{
						"name": "NOT INVOICED",
						"value": "NOT_INVOICED",
						"description": "the event is closed without generating an invoice and asks nothing of you, for"
					},
					{
						"name": "RESOLVED",
						"value": "RESOLVED",
						"description": "marked as resolved outside BeeL"
					},
					{
						"name": "INCIDENT",
						"value": "INCIDENT",
						"description": "needs your action (`needs_action` is `true`), including a charge kept as a"
					},
					{
						"name": "NO CHANGE",
						"value": "NO_CHANGE",
						"description": "the event does not change the tax position of the payment, such as a refund"
					}
				],
				"multipleValues": true,
				"default": []
			},
			{
				"name": "from",
				"apiName": "from",
				"displayName": "From",
				"description": "Keep only the events received at or after this instant",
				"validation": {
					"format": "date-time"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "to",
				"apiName": "to",
				"displayName": "To",
				"description": "Keep only the events received at or before this instant",
				"validation": {
					"format": "date-time"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "q",
				"apiName": "q",
				"displayName": "Search Query",
				"description": "Free-text search over the payer name and the provider identifiers of the charge (`pi_`, `ch_`, `cs_`, `evt_`)",
				"validation": {
					"minLength": 1,
					"maxLength": 200
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "include_discarded",
				"apiName": "include_discarded",
				"displayName": "Include Discarded",
				"description": "Include the events you discarded",
				"type": "boolean",
				"default": false
			},
			{
				"name": "sort_by",
				"apiName": "sort_by",
				"displayName": "Sort By",
				"description": "Field to sort by",
				"type": "options",
				"options": [
					{
						"name": "Received At",
						"value": "received_at"
					},
					{
						"name": "Amount",
						"value": "amount"
					}
				],
				"default": "received_at"
			},
			{
				"name": "sort_order",
				"apiName": "sort_order",
				"displayName": "Sort Order",
				"description": "Sort order direction",
				"type": "options",
				"options": [
					{
						"name": "Asc",
						"value": "asc"
					},
					{
						"name": "Desc",
						"value": "desc"
					}
				],
				"default": "desc"
			},
			{
				"name": "limit",
				"apiName": "limit",
				"displayName": "Limit",
				"description": "Maximum number of payment events per page (1-100)",
				"validation": {
					"minimum": 1,
					"maximum": 100
				},
				"type": "number",
				"default": 20,
				"numberPrecision": 0
			},
			{
				"name": "cursor",
				"apiName": "cursor",
				"displayName": "Cursor",
				"description": "Opaque cursor from the `next_cursor` of the previous page",
				"type": "string",
				"default": ""
			}
		],
		"optionalCollectionName": "options",
		"queryParamNames": [
			"company_id",
			"status",
			"failure_reason",
			"failure_category",
			"connection_id",
			"amount_min",
			"amount_max",
			"needs_action",
			"outcome",
			"from",
			"to",
			"q",
			"include_discarded",
			"sort_by",
			"sort_order",
			"limit",
			"cursor"
		],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "paymentEvent",
		"operation": "retry",
		"displayName": "Retry",
		"action": "Retry a payment event of a company's connection",
		"description": "Reprocesses a payment event whose automatic invoicing did not complete, with the configuration of the NIF as it stands now",
		"operationId": "retryCompanyPaymentEvent",
		"method": "POST",
		"path": "/v1/companies/{company_id}/payment-connections/{connection_id}/events/{event_id}/retry",
		"pathParams": [
			{
				"name": "connectionId",
				"apiName": "connection_id",
				"displayName": "Connection ID",
				"description": "Unique identifier (UUID) of the payment connection the operation acts on, as returned by `GET /v1/companies/{company_id}/payment-connections`",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "options",
				"loadOptionsMethod": "getPaymentConnections",
				"default": ""
			},
			{
				"name": "eventId",
				"apiName": "event_id",
				"displayName": "Event ID",
				"description": "Identifier of the payment event, as returned by the list operation",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": ""
			}
		],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "paymentEvent",
		"operation": "generateDraft",
		"displayName": "Generate Draft",
		"action": "Create a draft invoice from a payment event",
		"description": "Builds a draft invoice from a payment event that could not be invoiced automatically, with the recipient resolution and tax treatment the automatic flow would have applied, under the NIF in the path",
		"operationId": "generateCompanyPaymentEventDraft",
		"method": "POST",
		"path": "/v1/companies/{company_id}/payment-connections/{connection_id}/events/{event_id}/draft",
		"pathParams": [
			{
				"name": "connectionId",
				"apiName": "connection_id",
				"displayName": "Connection ID",
				"description": "Unique identifier (UUID) of the payment connection the operation acts on, as returned by `GET /v1/companies/{company_id}/payment-connections`",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "options",
				"loadOptionsMethod": "getPaymentConnections",
				"default": ""
			},
			{
				"name": "eventId",
				"apiName": "event_id",
				"displayName": "Event ID",
				"description": "Identifier of the payment event, as returned by the list operation",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": ""
			}
		],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "paymentEvent",
		"operation": "resolve",
		"displayName": "Resolve",
		"action": "Mark a payment event as manually resolved",
		"description": "Marks a payment event as resolved outside BeeL, for example when the invoice was issued through another tool, so it leaves the events that need action without generating any invoice",
		"operationId": "resolveCompanyPaymentEvent",
		"method": "POST",
		"path": "/v1/companies/{company_id}/payment-connections/{connection_id}/events/{event_id}/resolve",
		"pathParams": [
			{
				"name": "connectionId",
				"apiName": "connection_id",
				"displayName": "Connection ID",
				"description": "Unique identifier (UUID) of the payment connection the operation acts on, as returned by `GET /v1/companies/{company_id}/payment-connections`",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "options",
				"loadOptionsMethod": "getPaymentConnections",
				"default": ""
			},
			{
				"name": "eventId",
				"apiName": "event_id",
				"displayName": "Event ID",
				"description": "Identifier of the payment event, as returned by the list operation",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": ""
			}
		],
		"requiredFields": [],
		"optionalFields": [
			{
				"name": "invoice_id",
				"apiName": "invoice_id",
				"displayName": "Invoice ID",
				"description": "Issued invoice of this company and environment that already covers the payment, for example one made by hand (UUID)",
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": "",
				"placeholder": "7c9e6679-7425-40de-944b-e07fc1f90ae7"
			}
		],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "paymentEvent",
		"operation": "discard",
		"displayName": "Discard",
		"action": "Discard a payment event",
		"description": "Removes a payment event from the default list (soft delete)",
		"operationId": "discardCompanyPaymentEvent",
		"method": "POST",
		"path": "/v1/companies/{company_id}/payment-connections/{connection_id}/events/{event_id}/discard",
		"pathParams": [
			{
				"name": "connectionId",
				"apiName": "connection_id",
				"displayName": "Connection ID",
				"description": "Unique identifier (UUID) of the payment connection the operation acts on, as returned by `GET /v1/companies/{company_id}/payment-connections`",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "options",
				"loadOptionsMethod": "getPaymentConnections",
				"default": ""
			},
			{
				"name": "eventId",
				"apiName": "event_id",
				"displayName": "Event ID",
				"description": "Identifier of the payment event, as returned by the list operation",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": ""
			}
		],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "paymentEvent",
		"operation": "restore",
		"displayName": "Restore",
		"action": "Restore a discarded payment event",
		"description": "Reverses a previous discard, bringing a payment event back into the default list",
		"operationId": "restoreCompanyPaymentEvent",
		"method": "POST",
		"path": "/v1/companies/{company_id}/payment-connections/{connection_id}/events/{event_id}/restore",
		"pathParams": [
			{
				"name": "connectionId",
				"apiName": "connection_id",
				"displayName": "Connection ID",
				"description": "Unique identifier (UUID) of the payment connection the operation acts on, as returned by `GET /v1/companies/{company_id}/payment-connections`",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "options",
				"loadOptionsMethod": "getPaymentConnections",
				"default": ""
			},
			{
				"name": "eventId",
				"apiName": "event_id",
				"displayName": "Event ID",
				"description": "Identifier of the payment event, as returned by the list operation",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": ""
			}
		],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "invoiceReply",
		"operation": "getAll",
		"displayName": "Get Many",
		"action": "List invoice replies",
		"description": "Returns the replies of the customers of the company about its invoices, on every channel, most recent first, each with a masked `excerpt`",
		"operationId": "listCompanyInvoiceReplies",
		"method": "GET",
		"path": "/v1/companies/{company_id}/invoice-replies",
		"pathParams": [],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [
			{
				"name": "invoice_id",
				"apiName": "invoice_id",
				"displayName": "Invoice ID",
				"description": "Keep only the replies about this invoice",
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "connection_id",
				"apiName": "connection_id",
				"displayName": "Connection ID",
				"description": "Keep only the replies that arrived through this connection",
				"validation": {
					"format": "uuid"
				},
				"type": "options",
				"loadOptionsMethod": "getPaymentConnections",
				"default": ""
			},
			{
				"name": "customer_id",
				"apiName": "customer_id",
				"displayName": "Customer ID",
				"description": "Keep only the replies about invoices of this customer",
				"validation": {
					"format": "uuid"
				},
				"type": "options",
				"loadOptionsMethod": "getCustomers",
				"default": ""
			},
			{
				"name": "channel",
				"apiName": "channel",
				"displayName": "Channel",
				"description": "Keep only the replies received on these channels",
				"type": "string",
				"multipleValues": true,
				"default": []
			},
			{
				"name": "from",
				"apiName": "from",
				"displayName": "From",
				"description": "Keep only the replies received at or after this instant",
				"validation": {
					"format": "date-time"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "to",
				"apiName": "to",
				"displayName": "To",
				"description": "Keep only the replies received at or before this instant",
				"validation": {
					"format": "date-time"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "sort_order",
				"apiName": "sort_order",
				"displayName": "Sort Order",
				"description": "Direction of the sort by `received_at`",
				"type": "options",
				"options": [
					{
						"name": "Asc",
						"value": "asc"
					},
					{
						"name": "Desc",
						"value": "desc"
					}
				],
				"default": "desc"
			}
		],
		"optionalCollectionName": "options",
		"queryParamNames": [
			"invoice_id",
			"connection_id",
			"customer_id",
			"channel",
			"from",
			"to",
			"sort_order"
		],
		"paginated": true,
		"isList": true,
		"listKey": "replies"
	},
	{
		"resource": "invoiceReply",
		"operation": "get",
		"displayName": "Get",
		"action": "Get an invoice reply",
		"description": "Returns a reply with its full `text`, without masking and without the quoted original message",
		"operationId": "getCompanyInvoiceReply",
		"method": "GET",
		"path": "/v1/companies/{company_id}/invoice-replies/{reply_id}",
		"pathParams": [
			{
				"name": "replyId",
				"apiName": "reply_id",
				"displayName": "Reply ID",
				"description": "Unique identifier (UUID) of the reply, as returned by the list or by `POST .../invoice-replies`",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": ""
			}
		],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "invoiceReply",
		"operation": "create",
		"displayName": "Create",
		"action": "Register an invoice reply",
		"description": "Registers a message that a customer sent you on a channel of your own about an invoice of the company",
		"operationId": "createCompanyInvoiceReply",
		"method": "POST",
		"path": "/v1/companies/{company_id}/invoice-replies",
		"pathParams": [],
		"requiredFields": [
			{
				"name": "invoice_id",
				"apiName": "invoice_id",
				"displayName": "Invoice ID",
				"description": "An invoice or proforma of the company that is not a draft or scheduled, in the environment of the credential (UUID)",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": "",
				"placeholder": "b71d5e2a-9c3f-4a7b-8e10-2f6d4c8a9b13"
			},
			{
				"name": "channel",
				"apiName": "channel",
				"displayName": "Channel",
				"description": "Where the customer wrote: the medium, not the `provider` of the connection that brought it (an email is `EMAIL` whatever received it)",
				"required": true,
				"type": "string",
				"default": "",
				"placeholder": "EMAIL"
			},
			{
				"name": "external_id",
				"apiName": "external_id",
				"displayName": "External ID",
				"description": "Identifier of the message on its channel: the `Message-ID` for `EMAIL`, the message identifier of the provider for messaging channels, your own for `OTHER` (max 998 characters)",
				"required": true,
				"validation": {
					"minLength": 1,
					"maxLength": 998
				},
				"type": "string",
				"default": "",
				"placeholder": "wamid.EXAMPLE0001"
			},
			{
				"name": "sender",
				"apiName": "sender",
				"displayName": "Sender",
				"required": true,
				"type": "fixedCollection",
				"fields": [
					{
						"name": "address",
						"apiName": "address",
						"displayName": "Address",
						"description": "Identifier of the sender on the channel (max 320 characters)",
						"required": true,
						"validation": {
							"minLength": 1,
							"maxLength": 320
						},
						"type": "string",
						"default": "",
						"placeholder": "+34600123456"
					},
					{
						"name": "name",
						"apiName": "name",
						"displayName": "Name",
						"description": "Display name of the sender (max 255 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "Jane Smith"
					}
				],
				"default": {}
			}
		],
		"optionalFields": [
			{
				"name": "received_at",
				"apiName": "received_at",
				"displayName": "Received At",
				"description": "When you received the message (ISO 8601 date-time)",
				"validation": {
					"format": "date-time"
				},
				"type": "string",
				"default": "",
				"placeholder": "2026-11-03T09:12:44Z"
			},
			{
				"name": "subject",
				"apiName": "subject",
				"displayName": "Subject",
				"description": "Subject of the message (max 998 characters)",
				"validation": {
					"minLength": 1,
					"maxLength": 998
				},
				"type": "string",
				"default": "",
				"placeholder": "RE: Invoice F2026-0142"
			},
			{
				"name": "text",
				"apiName": "text",
				"displayName": "Text",
				"description": "Text of the message, without the quoted messages it answers (max 20000 characters)",
				"validation": {
					"minLength": 1,
					"maxLength": 20000
				},
				"type": "string",
				"default": "",
				"placeholder": "Hi, could you issue the invoice to Example Distribution Ltd?"
			},
			{
				"name": "attachments",
				"apiName": "attachments",
				"displayName": "Attachments",
				"description": "Attachments to describe",
				"type": "fixedCollection",
				"fields": [
					{
						"name": "filename",
						"apiName": "filename",
						"displayName": "Filename",
						"description": "Name of the file (max 255 characters)",
						"validation": {
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "justificante-transferencia.pdf"
					},
					{
						"name": "content_type",
						"apiName": "content_type",
						"displayName": "Content Type",
						"description": "Media type of the file (max 255 characters)",
						"required": true,
						"validation": {
							"minLength": 1,
							"maxLength": 255
						},
						"type": "string",
						"default": "",
						"placeholder": "application/pdf"
					},
					{
						"name": "size_bytes",
						"apiName": "size_bytes",
						"displayName": "Size Bytes",
						"description": "Size of the file (min 0)",
						"validation": {
							"minimum": 0,
							"format": "int64"
						},
						"type": "number",
						"default": 0,
						"numberPrecision": 0
					}
				],
				"multipleValues": true,
				"default": {}
			}
		],
		"filters": [],
		"optionalCollectionName": "additionalFields",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "invoiceReply",
		"operation": "delete",
		"displayName": "Delete",
		"action": "Delete an invoice reply",
		"description": "Erases the text, subject, sender, attachments, `external_id` and `connection_id` and delivers `invoice.reply.deleted`",
		"operationId": "deleteCompanyInvoiceReply",
		"method": "DELETE",
		"path": "/v1/companies/{company_id}/invoice-replies/{reply_id}",
		"pathParams": [
			{
				"name": "replyId",
				"apiName": "reply_id",
				"displayName": "Reply ID",
				"description": "Unique identifier (UUID) of the reply, as returned by the list or by `POST .../invoice-replies`",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": ""
			}
		],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	},
	{
		"resource": "invoiceReply",
		"operation": "getAttachment",
		"displayName": "Get Attachment",
		"action": "Get an attachment of an invoice reply",
		"description": "Returns the attachment of a reply with a temporary `download_url` for its file, valid for about an hour",
		"operationId": "getCompanyInvoiceReplyAttachment",
		"method": "GET",
		"path": "/v1/companies/{company_id}/invoice-replies/{reply_id}/attachments/{attachment_id}",
		"pathParams": [
			{
				"name": "replyId",
				"apiName": "reply_id",
				"displayName": "Reply ID",
				"description": "Unique identifier (UUID) of the reply, as returned by the list or by `POST .../invoice-replies`",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": ""
			},
			{
				"name": "attachmentId",
				"apiName": "attachment_id",
				"displayName": "Attachment ID",
				"description": "Unique identifier (UUID) of the attachment, as returned in `attachments` by the reply",
				"required": true,
				"validation": {
					"format": "uuid"
				},
				"type": "string",
				"default": ""
			}
		],
		"requiredFields": [],
		"optionalFields": [],
		"filters": [],
		"optionalCollectionName": "options",
		"queryParamNames": [],
		"paginated": false,
		"isList": false,
		"listKey": ""
	}
];

/**
 * Paths of the endpoints the hand-written code calls directly, straight from the
 * contract — the dropdown loaders, the identity lookup and the Trigger node's
 * subscription. Declared in `REFERENCED_OPERATION_IDS`; generation fails if the
 * contract drops one, so a retired route can never be left hardcoded in a caller.
 */
export const CONTRACT_PATHS: Record<string, string> = {
	"createAccountWebhookSubscription": "/v1/accounts/{account_id}/webhooks",
	"deleteAccountWebhookSubscription": "/v1/accounts/{account_id}/webhooks/{webhook_id}",
	"getCompanyInvoicePdf": "/v1/companies/{company_id}/invoices/{invoice_id}/pdf",
	"getMyIdentity": "/v1/me/identity",
	"listAccountWebhookSubscriptions": "/v1/accounts/{account_id}/webhooks",
	"listAccounts": "/v1/accounts",
	"listCompanies": "/v1/accounts/{account_id}/companies",
	"listCompanyCustomers": "/v1/companies/{company_id}/customers",
	"listCompanyPaymentConnections": "/v1/companies/{company_id}/payment-connections",
	"listCompanyProducts": "/v1/companies/{company_id}/products",
	"listCompanySeries": "/v1/companies/{company_id}/series",
	"patchAccountWebhookSubscription": "/v1/accounts/{account_id}/webhooks/{webhook_id}",
	"previewCompanyInvoicePdf": "/v1/companies/{company_id}/invoices/{invoice_id}/pdf/preview",
	"submitCompanyRepresentation": "/v1/companies/{company_id}/representation/submit"
};

/** Every event a subscription can listen to, in contract order. */
export const WEBHOOK_EVENTS: INodePropertyOptions[] = [
	{
		"name": "VeriFactu Status Updated",
		"value": "verifactu.status.updated",
		"description": "VeriFactu public status changed (see VeriFactuSubmissionStatus)"
	},
	{
		"name": "Invoice Compliance Updated",
		"value": "invoice.compliance.updated",
		"description": "The standing of an invoice with one tax system changed (its status, system_status or stamps in compliance), for every system, VeriFactu included"
	},
	{
		"name": "Invoice Draft Created",
		"value": "invoice.draft.created",
		"description": "An invoice was created as a draft, also when it is copied from another invoice or prepared in advance by a recurring invoice"
	},
	{
		"name": "Invoice Draft Updated",
		"value": "invoice.draft.updated",
		"description": "A draft invoice was edited and is still a draft"
	},
	{
		"name": "Invoice Draft Deleted",
		"value": "invoice.draft.deleted",
		"description": "A draft invoice was deleted, also when it was scheduled"
	},
	{
		"name": "Invoice Issued",
		"value": "invoice.issued",
		"description": "Invoice issued and finalized"
	},
	{
		"name": "Invoice Email Sent",
		"value": "invoice.email.sent",
		"description": "Invoice sent by email"
	},
	{
		"name": "Invoice Sent",
		"value": "invoice.sent",
		"description": "Invoice became SENT, marked by hand or sent by email"
	},
	{
		"name": "Invoice Paid",
		"value": "invoice.paid",
		"description": "Invoice marked as paid"
	},
	{
		"name": "Invoice Overdue",
		"value": "invoice.overdue",
		"description": "Unpaid invoice became OVERDUE after its due_date"
	},
	{
		"name": "Invoice Voided",
		"value": "invoice.voided",
		"description": "Invoice voided on request"
	},
	{
		"name": "Invoice PDF Generated",
		"value": "invoice.pdf.generated",
		"description": "The PDF of an invoice was (re)rendered, so any copy you cached is stale"
	},
	{
		"name": "Recurring Invoice Paused",
		"value": "recurring_invoice.paused",
		"description": "A schedule stopped generating on its own (downgrade or a permanent generation failure)"
	},
	{
		"name": "Invoice Schedule Failed",
		"value": "invoice.schedule_failed",
		"description": "A scheduled invoice could not be issued on its date and BeeL gave up retrying"
	},
	{
		"name": "Account Claimed",
		"value": "account.claimed",
		"description": "A provisioned account was claimed by its holder"
	},
	{
		"name": "Company Created",
		"value": "company.created",
		"description": "A company was created inside a provisioned account"
	},
	{
		"name": "Representation Signed",
		"value": "representation.signed",
		"description": "Fiscal representation signed for a NIF (production invoicing enabled)"
	},
	{
		"name": "Email Domain Verified",
		"value": "email_domain.verified",
		"description": "A sending domain of the account became VERIFIED"
	},
	{
		"name": "Email Domain Failed",
		"value": "email_domain.failed",
		"description": "A sending domain of the account became FAILED"
	},
	{
		"name": "Email Domain Removed",
		"value": "email_domain.removed",
		"description": "A sending domain of the account was removed, with a reason (EXPIRED, DELETED_BY_USER or DELETED_AT_PROVIDER)"
	},
	{
		"name": "Invoice Email Bounced",
		"value": "invoice.email.bounced",
		"description": "The email of an invoice bounced or was marked as spam, with a reason (BOUNCED or COMPLAINED)"
	},
	{
		"name": "Connection Connected",
		"value": "connection.connected",
		"description": "A service of a company was connected"
	},
	{
		"name": "Connection Disconnected",
		"value": "connection.disconnected",
		"description": "A service of a company was disconnected"
	},
	{
		"name": "Payment Event Payment Completed",
		"value": "payment_event.payment_completed",
		"description": "A payment of the company was received, with or without an invoice"
	},
	{
		"name": "Payment Event Needs Action",
		"value": "payment_event.needs_action",
		"description": "A payment movement asks you to act (needs_action is true)"
	},
	{
		"name": "Payment Event Money Returned",
		"value": "payment_event.money_returned",
		"description": "Money went back to the payer through a completed refund (not for the credit note that settles it)"
	},
	{
		"name": "Automation Approval Requested",
		"value": "automation.approval.requested",
		"description": "An automation run waits for a person to approve what it does next"
	},
	{
		"name": "Automation Approval Expiring",
		"value": "automation.approval.expiring",
		"description": "A pending approval is about to expire"
	},
	{
		"name": "Automation Approval Resolved",
		"value": "automation.approval.resolved",
		"description": "An approval was closed (approved, rejected, expired, stale or cancelled)"
	},
	{
		"name": "Automation Run Failed",
		"value": "automation.run.failed",
		"description": "An automation run failed"
	},
	{
		"name": "Automation Run Incomplete",
		"value": "automation.run.incomplete",
		"description": "An automation run ended and reported work it could not do, or a step that may be half done"
	},
	{
		"name": "Automation Run Access Denied",
		"value": "automation.run.access_denied",
		"description": "Before issuing invoices, an automation run found that BeeL denied it access to a company"
	},
	{
		"name": "Automation Run Not Started",
		"value": "automation.run.not_started",
		"description": "A scheduled automation run did not start on time, or was skipped because another run of the automation had not finished"
	},
	{
		"name": "Automation Run Quota Exceeded",
		"value": "automation.run.quota_exceeded",
		"description": "The account reached the runs that events can start in one hour"
	},
	{
		"name": "Invoice Reply Received",
		"value": "invoice.reply.received",
		"description": "A customer replied about an invoice, on any channel"
	},
	{
		"name": "Invoice Reply Deleted",
		"value": "invoice.reply.deleted",
		"description": "The company deleted a reply about an invoice"
	}
];
