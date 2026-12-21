<script lang="ts">
	import './layout.css';

	import { asset, resolve } from '$app/paths';
	import { page } from '$app/state';

	import { NavigationMenu } from 'bits-ui';
	import { ChevronDown, House, Headset, Package, Layers, LogOut } from '@lucide/svelte';
	import {
		secondaryButton,
		glassMenu,
		glassMenuItem,
		transitionSizeLarge
	} from '$lib/styles/styles.js';
	import { authClient } from '$lib/client.js';
	import { goto } from '$app/navigation';

	const { children } = $props();

	let mobileOpen = $state(false);

	const solutions = [{ title: 'All Solutions', href: '/solutions' }];
	const accessories = [{ title: 'All Accessories', href: '/accessories' }];
	const panels = [
		{ title: 'All Panels', href: '/panels?market=All Markets&group=All Groups' },
		{ title: 'Indoor', href: '/panels?market=All Markets&group=Indoor' },
		{ title: 'Outdoor', href: '/panels?market=All Markets&group=Outdoor' },
		{ title: 'Commercial', href: '/panels?market=Commercial&group=All Groups' },
		{ title: 'Education', href: '/panels?market=Education&group=All Groups' },
		{ title: 'Government', href: '/panels?market=Government&group=All Groups' },
		{ title: 'House of Worship', href: '/panels?market=House of Worship&group=All Groups' },
		{ title: 'Residential', href: '/panels?market=Residential&group=All Groups' },
		{ title: 'Visitor Experience', href: '/panels?market=Visitor Experience&group=All Groups' },
		{
			title: 'Virtual Production/Cinema',
			href: '/panels?market=Virtual Production/Cinema&group=All Groups'
		}
	];

	//A helper function to check if the current URL includes a specific search string
	const includes = (search: string) => {
		return page.url.href.includes(search);
	};

	//styles
	const navButtons = `relative flex mx-3 p-3 ${secondaryButton}`;
	const navTrigger = 'relative flex mx-3 p-3 hover:cursor-pointer';

	const logout = async () => {
		await authClient.signOut({});
		await goto(resolve('/login'));
	};
</script>

<!--Snippet for nav bar drop down menu-->
{#snippet content(items: { title: string; href: string }[])}
	<NavigationMenu.Content class="absolute z-60 top-16 w-full sm:w-auto">
		<ul class={glassMenu}>
			{#each items as item (item.title)}
				<li class={glassMenuItem}>
					<NavigationMenu.Link href={item.href}>{item.title}</NavigationMenu.Link>
				</li>
			{/each}
		</ul>
	</NavigationMenu.Content>
{/snippet}

<!--Desktop navigation-->
<header
	class={includes('login') || includes('forgot-password') || includes('set-password')
		? 'hidden'
		: ''}
>
	<div
		class="w-full h-[80px] px-4 py-3 hidden md:flex justify-between items-center shadow-lg bg-slate-100 z-50"
	>
		<a
			href={resolve('/')}
			class="logo {transitionSizeLarge} inset-shadow-sm inset-shadow-slate-300 bg-slate-200 hover:cursor-pointer rounded-md text-slate-700"
		>
			<img class="logo" src={asset('/logo_clear.png')} alt="Imagine Display Logo" />
		</a>

		<NavigationMenu.Root>
			<NavigationMenu.List class="flex h-full justify-between">
				<NavigationMenu.Item value="Solutions">
					<NavigationMenu.Trigger
						class="{navTrigger} {includes('solutions') ? 'text-gray-500' : ''}"
						disabled={includes('solutions')}
					>
						Solutions
						<ChevronDown class="mt-1" />
					</NavigationMenu.Trigger>
					{@render content(solutions)}
				</NavigationMenu.Item>
				<NavigationMenu.Item value="Panels">
					<NavigationMenu.Trigger
						class="{navTrigger} {includes('panels') ? 'text-gray-500' : ''}"
						disabled={includes('panels')}
					>
						Panels
						<ChevronDown class="mt-1" />
					</NavigationMenu.Trigger>
					{@render content(panels)}
				</NavigationMenu.Item>
				<NavigationMenu.Item value="accessories">
					<NavigationMenu.Trigger
						class="{navTrigger} {includes('accessories') ? 'text-gray-500' : ''}"
						disabled={includes('accessories')}
					>
						Accessories
						<ChevronDown class="mt-1" />
					</NavigationMenu.Trigger>
					{@render content(accessories)}
				</NavigationMenu.Item>

				<NavigationMenu.Item class={navButtons + ' ml-5'}>
					<NavigationMenu.Link href="/orders">Orders</NavigationMenu.Link>
				</NavigationMenu.Item>
				<NavigationMenu.Item class={navButtons}>
					<NavigationMenu.Link href="/contact-us">Contact Us</NavigationMenu.Link>
				</NavigationMenu.Item>
				<NavigationMenu.Item class={navButtons}>
					<button onclick={logout} class="flex items-center justify-between hover:cursor-pointer"
						>Log Out <LogOut class="ml-1.5" /></button
					>
				</NavigationMenu.Item>
			</NavigationMenu.List>
		</NavigationMenu.Root>
	</div>
</header>

<!--Mobile navigation-->
<div
	class="{includes('login') || includes('forgot-password') || includes('set-password')
		? 'hidden'
		: ''} fixed top-5 right-5 z-10 md:hidden"
>
	<button
		onclick={logout}
		class="glare border border-gray-500/40 border-b-gray-400/40 backdrop-blur-md {transitionSizeLarge} rounded-full p-3 hover:cursor-pointer"
		><LogOut /></button
	>
</div>
<div
	class="{includes('login') || includes('forgot-password') || includes('set-password')
		? 'hidden'
		: ''} fixed bottom-0 left-0 z-10 flex w-full items-center justify-between p-3 backdrop-blur-md md:hidden"
>
	<a
		href={resolve('/')}
		class="flex w-20 flex-col items-center rounded-full border p-2 backdrop-blur-md transition select-none active:scale-110 {page.url.href.endsWith(
			'/'
		)
			? 'border-cyan-300/15 border-b-cyan-500/30 shadow-lg shadow-cyan-500/20'
			: 'border-gray-300/10 border-b-gray-200/15'}"
	>
		<House class="m-0" size="18" />
		<p class="text-xs">Home</p>
	</a>

	<button
		onclick={() => (mobileOpen = !mobileOpen)}
		class="flex w-20 flex-col items-center rounded-full border p-2 text-xs backdrop-blur-md transition select-none active:scale-110 {includes(
			'/panels'
		) ||
		includes('/solutions') ||
		includes('/accessories')
			? 'border-cyan-300/15 border-b-cyan-500/30 shadow-lg shadow-cyan-500/20'
			: 'border-gray-300/10 border-b-gray-200/15'}"
	>
		<Layers class="m-0" size="18" />
		Products
	</button>

	<a
		href={resolve('/orders')}
		class="flex w-20 flex-col items-center rounded-full border p-2 backdrop-blur-md transition select-none active:scale-110 {includes(
			'/orders'
		)
			? 'border-cyan-300/15 border-b-cyan-500/30 shadow-lg shadow-cyan-500/20'
			: 'border-gray-300/10 border-b-gray-200/15'}"
	>
		<Package class="m-0" size="18" />
		<p class="text-xs">Orders</p>
	</a>

	<a
		href={resolve('/contact-us')}
		class="flex w-20 flex-col items-center rounded-full border p-2 backdrop-blur-md transition select-none active:scale-110 {includes(
			'/contact-us'
		)
			? 'border-cyan-300/15 border-b-cyan-500/30 shadow-lg shadow-cyan-500/20'
			: 'border-gray-300/10 border-b-gray-200/15'}"
	>
		<Headset class="m-0" size="18" />
		<p class="text-xs">Contact</p>
	</a>
</div>

<!--Mobile product drawer-->
{#if mobileOpen}
	<div class="fixed bottom-25 left-0 z-10 w-full p-5">
		<ul class={glassMenu}>
			<li class={glassMenuItem}>
				<a href={resolve('/solutions')} onclick={() => (mobileOpen = false)}>Solutions</a>
			</li>
			<li class={glassMenuItem}>
				<a href={resolve('/panels')} onclick={() => (mobileOpen = false)}>Panels</a>
			</li>
			<li class={glassMenuItem}>
				<a href={resolve('/accessories')} onclick={() => (mobileOpen = false)}>Accessories</a>
			</li>
		</ul>
	</div>
{/if}

<main class="min-h-screen">
	{@render children()}
</main>

<footer
	class="{includes('login') || includes('forgot-password') || includes('set-password')
		? 'hidden'
		: ''} relative z-5"
>
	<div class="bg-slate-400 p-10">
		<p class="text-center">&copy Copyright Imagine Displays. All rights reserved.</p>
	</div>
</footer>

<style>
	.logo {
		height: 100%;
	}
</style>
