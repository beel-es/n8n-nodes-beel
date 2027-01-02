import { execFileSync } from 'child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';

import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { parse, stringify } from 'yaml';

import { GENERATED_OPERATIONS } from '../nodes/Beel/descriptions/generated/operations.generated';
import type { GeneratedOperation } from '../nodes/Beel/descriptions/generated/types';
import names from '../scripts/operation-names.json';

/**
 * `npm run contrato` on a copy of the repo, with the contract of a future release:
 * everything here has to come in without editing anything by hand.
 */
const ROOT = join(__dirname, '..');
const copy = mkdtempSync(join(tmpdir(), 'n8n-nodes-beel-'));
let operations: GeneratedOperation[];
let events: Array<{ name: string; value: string; description: string }>;
let recorded: Record<string, string>;

const find = (operationId: string) => operations.find((operation) => operation.operationId === operationId);

beforeAll(async () => {
	for (const folder of ['scripts', 'nodes', 'openapi']) cpSync(join(ROOT, folder), join(copy, folder), { recursive: true });
	symlinkSync(join(ROOT, 'node_modules'), join(copy, 'node_modules'));

	const spec = parse(readFileSync(join(ROOT, 'openapi', 'public-api.yaml'), 'utf8'));
	const ok = (type: string) => ({ 200: { description: 'OK', content: { [type]: { schema: { type: 'object' } } } } });

	// A new operation, with a field whose example is Spanish and another with no form control.
	// Its `name` differs from the field of the same name already published.
	spec.paths['/v1/companies/{company_id}/invoices/invented'] = {
		post: {
			operationId: 'createCompanyInvented',
			tags: ['CompanyInvoices'],
			summary: 'Create something new',
			requestBody: {
				content: {
					'application/json': {
						schema: {
							type: 'object',
							required: ['name', 'street_line', 'groups'],
							properties: {
								name: { type: 'integer' },
								street_line: { type: 'string', example: 'Calle Mayor, 1' },
								groups: {
									type: 'array',
									items: {
										type: 'object',
										properties: { rows: { type: 'array', items: { type: 'object', properties: { a: { type: 'string' } } } } },
									},
								},
							},
						},
					},
				},
			},
			responses: ok('application/json'),
		},
		get: { operationId: 'downloadInvented', tags: ['CompanyInvoices'], summary: 'A file', responses: ok('application/pdf') },
	};
	spec.paths['/v1/companies/{company_id}/unlisted'] = {
		get: { operationId: 'getUnlisted', tags: ['SomethingElse'], summary: 'Not for workflows', responses: ok('application/json') },
	};

	// An operation that is gone, and a published field whose definition changed.
	delete spec.paths['/v1/companies/{company_id}/customers'].post;
	spec.components.schemas.CreateProductRequest.properties.name.type = 'integer';

	const event = spec.components.schemas.WebhookEventTypeEnum;
	event.enum.push('invoice.pdf.invented');
	event.description = `- \`invoice.pdf.invented\` — Something new\n  happened; sent once\n${event.description}`;

	mkdirSync(join(copy, 'incoming'));
	writeFileSync(join(copy, 'incoming', 'public-api.yaml'), stringify(spec));
	execFileSync('npx', ['tsx', join(copy, 'scripts', 'generate.ts'), join(copy, 'incoming')], { cwd: copy, stdio: 'pipe' });

	({ GENERATED_OPERATIONS: operations, WEBHOOK_EVENTS: events } = await import(
		join(copy, 'nodes/Beel/descriptions/generated/operations.generated.ts')
	));
	recorded = JSON.parse(readFileSync(join(copy, 'scripts', 'operation-names.json'), 'utf8'));
}, 60_000);

afterAll(() => rmSync(copy, { recursive: true, force: true }));

describe('a new contract comes in on its own', () => {
	it('offers a new operation of an exposed tag, and only that', () => {
		expect(find('createCompanyInvented')).toMatchObject({ resource: 'invoice', operation: 'createCompanyInvented' });
		expect(recorded.createCompanyInvented).toBe('createCompanyInvented');
		expect(find('getUnlisted')).toBeUndefined();
		expect(find('downloadInvented')).toBeUndefined();
	});

	it('leaves out a Spanish example and edits as JSON what has no form control', () => {
		const fields = find('createCompanyInvented')!.requiredFields;

		expect(fields.find((field) => field.apiName === 'street_line')).not.toHaveProperty('placeholder');
		expect(fields.find((field) => field.apiName === 'groups')).toMatchObject({ type: 'json', default: '[]' });
	});

	it('offers a new webhook event, described as the contract does', () => {
		expect(events.at(-1)).toEqual({
			name: 'Invoice PDF Invented',
			value: 'invoice.pdf.invented',
			description: 'Something new happened',
		});
	});

	it('keeps the name of an operation that is gone, so nothing else takes it', () => {
		expect(find('createCompanyCustomer')).toBeUndefined();
		expect(recorded).toMatchObject(names);
	});

	it('renames no published field, so saved workflows keep their values', () => {
		const fieldNames = (list: GeneratedOperation[]) =>
			Object.fromEntries(
				list
					.filter(({ operationId }) => operationId in names && operationId !== 'createCompanyCustomer')
					.map((operation) => [
						operation.operationId,
						[...operation.pathParams, ...operation.requiredFields].map((field) => field.name),
					]),
			);

		expect(fieldNames(operations)).toEqual(fieldNames(GENERATED_OPERATIONS));
	});
});
