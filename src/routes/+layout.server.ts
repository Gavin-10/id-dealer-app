import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types.js';

export const load: LayoutServerLoad = async ({ locals, url }) => {
	const isPublicAuthRoute = url.pathname === '/login' || url.pathname === '/forgot-password';

	if (!locals.session && !isPublicAuthRoute) {
		throw redirect(302, '/login');
	}

	if (locals.session && isPublicAuthRoute) {
		throw redirect(302, '/');
	}

	return {
		session: locals.session,
		user: locals.user
	};
};
