<!-- Implements: AUTH-08 -->
<script lang="ts">
	import TextInput from '$lib/components/TextInput.svelte';
	import {secondaryButton, primaryButton, smallTitle, primarySurface} from '$lib/styles/styles.js';
	import { authClient } from '$lib/client.js';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	let email = $state('');
	let loading = $state(false);
	let linkSent = $state(false);
	let message = $state('Forgot Password');

	const sendResetLink = async (e: Event) => {
		const form = document.getElementById('forgot-password-form') as HTMLFormElement;
		if (!form.reportValidity()) return;

		e.preventDefault();
		loading = true;
		message = 'Loading...';

		try {
			const { error } = await authClient.signIn.magicLink({
				email,
				callbackURL: `${window.location.origin}/set-password`
			});

			if (error) {
				message = error.message || 'Reset Request Failed';
				loading = false;
				form.reset();
			} else {
				message = 'Check Your Email For Reset Link';
				loading = false;
				form.reset();
				linkSent = true;
			}
		} catch {
			message = 'Reset Request Failed';
			loading = false;
		}
	};
</script>

<img class="h-[100vh] w-[100%]" src="/pixels.jpeg" alt="background" />
<div
	class="fixed top-0 left-0 w-full md:top-[50%] md:left-[50%] md:w-lg md:translate-x-[-50%] md:translate-y-[-50%]"
>
	<div class="{primarySurface} m-5 p-5">
		<form id="forgot-password-form" autocomplete="off">
			<h1 class={smallTitle}>{message}</h1>

			{#if !linkSent}
				<div class="my-5">
					<TextInput
						bind:value={email}
						tag="email"
						label="Email"
						color="blue"
						type="email"
						required
					/>
				</div>

				<div class="flex items-center justify-between">
					<button
						type="button"
						class={secondaryButton}
						onclick={async () => await goto(resolve('/login'))}>Cancel</button
					>
					<button
						type="submit"
						class="{primaryButton} {loading ? 'animate-bounce' : ''}"
						disabled={loading}
						onclick={sendResetLink}>Send Reset Link</button
					>
				</div>
			{/if}
		</form>
	</div>
</div>
