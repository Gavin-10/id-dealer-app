// Implements: AUTH-01, AUTH-08, AUTH-09
import { describe, expect, it, vi, beforeEach } from 'vitest';

const { getSessionMock } = vi.hoisted(() => ({
	getSessionMock: vi.fn()
}));

vi.mock('$lib/client.js', () => ({
	authClient: {
		getSession: getSessionMock
	}
}));

import { handle } from './hooks.server.js';

function createMockEvent(pathname: string, routeId: string | null) {
	return {
		url: new URL(`http://localhost:5173${pathname}`),
		route: { id: routeId },
		request: new Request(`http://localhost:5173${pathname}`, {
			headers: { cookie: 'session=abc' }
		}),
		locals: {} as App.Locals
	} as unknown as Parameters<typeof handle>[0]['event'];
}

describe('hooks.server.ts authentication guard', () => {
	beforeEach(() => {
		getSessionMock.mockReset();
	});

	it('allows unauthenticated access to /login and /forgot-password', async () => {
		getSessionMock.mockResolvedValue({ data: null, error: null });
		const resolve = vi.fn().mockResolvedValue(new Response('ok'));

		const loginEvent = createMockEvent('/login', '/login');
		const loginRes = await handle({ event: loginEvent, resolve });
		expect(loginRes.status).toBe(200);

		const forgotEvent = createMockEvent('/forgot-password', '/forgot-password');
		const forgotRes = await handle({ event: forgotEvent, resolve });
		expect(forgotRes.status).toBe(200);
	});

	it('redirects unauthenticated requests to protected routes (including /set-password) to /login', async () => {
		getSessionMock.mockResolvedValue({ data: null, error: null });
		const resolve = vi.fn();

		const setPasswordEvent = createMockEvent('/set-password', '/set-password');
		await expect(handle({ event: setPasswordEvent, resolve })).rejects.toMatchObject({
			status: 302,
			location: '/login'
		});
	});

	it('redirects authenticated requests from /login and /forgot-password to / and allows /set-password', async () => {
		getSessionMock.mockResolvedValue({
			data: {
				user: { id: 'u1', email: 'dealer@example.com' },
				session: { id: 's1' }
			},
			error: null
		});
		const resolve = vi.fn().mockResolvedValue(new Response('ok'));

		const forgotEvent = createMockEvent('/forgot-password', '/forgot-password');
		await expect(handle({ event: forgotEvent, resolve })).rejects.toMatchObject({
			status: 302,
			location: '/'
		});

		const setPasswordEvent = createMockEvent('/set-password', '/set-password');
		const res = await handle({ event: setPasswordEvent, resolve });
		expect(res.status).toBe(200);
	});
});
