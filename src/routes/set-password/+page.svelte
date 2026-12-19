<!-- Implements: AUTH-09 -->
<script lang="ts">
	import TextInput from '$lib/components/TextInput.svelte';
	import {secondaryButton, mediumGlass, smallTitle, primaryButton, primarySurface} from '$lib/styles/styles.js';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	let newPassword = $state('');
	let newPasswordConfirm = $state('');
	let loading = $state(false);
	let message = $state('Set Password');

	const setPassword = async (e: Event) => {
		const form = document.getElementById('set-password-form') as HTMLFormElement;
		if (!form.reportValidity()) return;

		e.preventDefault();
		loading = true;
		message = 'Loading...';

		try {
			if (newPassword !== newPasswordConfirm) {
				message = 'New Passwords Must Match';
				loading = false;
				return;
			}

			const res = await fetch('/api/extauth/set-password', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({
					newPassword: newPasswordConfirm
				})
			});

			if (!res.ok) {
				message = 'Password Set Failed';
				loading = false;
				form.reset();
			} else {
				message = 'Password Set Successful';
				loading = false;
				await goto(resolve('/'));
			}
		} catch {
			message = 'Password Set Failed';
			loading = false;
			await goto(resolve('/'));
		}
	};
</script>

<img class="h-[100vh] w-[100%]" src="/pixels.jpeg" alt="background" />
<div
	class="fixed top-0 left-0 w-full md:top-[50%] md:left-[50%] md:w-lg md:translate-x-[-50%] md:translate-y-[-50%]"
>
	<div class="{primarySurface} m-5 p-5">
		<form id="set-password-form" autocomplete="off">
			<h1 class={smallTitle}>{message}</h1>

			<div class="my-5">
				<TextInput
					bind:value={newPassword}
					tag="new_password"
					label="New Password"
					color="blue"
					type="password"
					required
				/>
				<TextInput
					bind:value={newPasswordConfirm}
					tag="new_password_confirm"
					label="Confirm Password"
					color="red"
					type="password"
					required
				/>
			</div>

			<div class="flex items-center justify-between">
				<button type="reset" class={secondaryButton} onclick={async () => await goto(resolve('/'))}
					>Cancel</button
				>
				<button
					type="submit"
					class="{primaryButton} {loading ? 'animate-bounce' : ''}"
					disabled={loading}
					onclick={setPassword}>Set Password</button
				>
			</div>
		</form>
	</div>
</div>
