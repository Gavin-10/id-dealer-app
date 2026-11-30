// Implements: AUTH-08, AUTH-09
import { page } from 'vitest/browser';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render } from 'vitest-browser-svelte';

const { magicLinkMock, gotoMock } = vi.hoisted(() => ({
	magicLinkMock: vi.fn(),
	gotoMock: vi.fn()
}));

vi.mock('$lib/client.js', () => ({
	authClient: {
		signIn: {
			magicLink: magicLinkMock,
			email: vi.fn()
		}
	}
}));

vi.mock('$app/navigation', () => ({
	goto: gotoMock
}));

import ForgotPasswordPage from './+page.svelte';
import SetPasswordPage from '../set-password/+page.svelte';
import LoginPage from '../login/+page.svelte';

describe('Forgot Password and Set Password flows', () => {
	beforeEach(() => {
		magicLinkMock.mockReset();
		gotoMock.mockReset();
	});

	it('renders a left-justified Forgot Password? link on /login pointing to /forgot-password', async () => {
		render(LoginPage);

		const link = page.getByRole('link', { name: 'Forgot Password?' });
		await expect.element(link).toBeInTheDocument();
		await expect.element(link).toHaveAttribute('href', '/forgot-password');
	});

	it('submits email on /forgot-password and requests magic link with /set-password callbackURL', async () => {
		magicLinkMock.mockResolvedValue({ data: { status: true }, error: null });
		render(ForgotPasswordPage);

		await expect
			.element(page.getByRole('heading', { level: 1 }))
			.toHaveTextContent('Forgot Password');

		const emailInput = page.getByLabelText('Email');
		await emailInput.fill('dealer@imagine-displays.com');

		const submitBtn = page.getByRole('button', { name: 'Send Reset Link' });
		await submitBtn.click();

		expect(magicLinkMock).toHaveBeenCalledWith({
			email: 'dealer@imagine-displays.com',
			callbackURL: `${window.location.origin}/set-password`
		});
		await expect
			.element(page.getByRole('heading', { level: 1 }))
			.toHaveTextContent('Check Your Email For Reset Link');
	});

	it('validates matching passwords and calls /api/extauth/set-password on /set-password', async () => {
		const fetchSpy = vi
			.spyOn(window, 'fetch')
			.mockResolvedValue(new Response(null, { status: 204 }));

		render(SetPasswordPage);

		await expect.element(page.getByRole('heading', { level: 1 })).toHaveTextContent('Set Password');

		const newPassInput = page.getByLabelText('New Password');
		const confirmPassInput = page.getByLabelText('Confirm Password');
		const submitBtn = page.getByRole('button', { name: 'Set Password' });

		await newPassInput.fill('password123');
		await confirmPassInput.fill('mismatch123');
		await submitBtn.click();

		await expect
			.element(page.getByRole('heading', { level: 1 }))
			.toHaveTextContent('New Passwords Must Match');
		expect(fetchSpy).not.toHaveBeenCalled();

		await confirmPassInput.fill('password123');
		await submitBtn.click();

		expect(fetchSpy).toHaveBeenCalledWith('/api/extauth/set-password', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify({ newPassword: 'password123' })
		});
		expect(gotoMock).toHaveBeenCalledWith('/');

		fetchSpy.mockRestore();
	});
});
