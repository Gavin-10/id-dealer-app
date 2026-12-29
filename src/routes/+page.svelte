<script lang="ts">
    import { resolve } from "$app/paths"
    import {Package, Headset, Pencil, ChevronRight} from "@lucide/svelte";
    import {
        secondaryButton,
        mediumGlass,
        mediumGlassButton,
        medTitle,
        smallTitle,
        transitionSizeLarge,
        transitionSizeSmall,
        link, primaryButton, secondarySurface, primarySurface, primaryButtonDisabled
    } from "$lib/styles/styles";
    import { AlertDialog, Label, RadioGroup } from "bits-ui";
    import TextInput from "$lib/components/TextInput.svelte";
    import SubmissionDialog from "$lib/components/SubmissionDialog.svelte";
    import { enhance } from "$app/forms";
    import SelectInput from "$lib/components/SelectInput.svelte";

    let { data } = $props();
    let address = $derived(typeof(data.user?.address) === 'string' ? data.user?.address.split(',') : [undefined, undefined, undefined, undefined]);
    let tierDialog = $state(false);
    let tierFormSubmitted = $state(false);
    let selectedTier = $derived(data.user?.tier);

    let editInfo = $state(false);
    let showDialog = $state(false);
    let formSuccess = $state(false);

    const actionButton = `bg-(--site-real-blue) text-white rounded-2xl h-full flex items-center justify-between font-normal text-left text-4xl py-5 px-12 hover:cursor-pointer ${transitionSizeSmall}`

    const US_STATES = [
        "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "FL", "GA",
        "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD",
        "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ",
        "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC",
        "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY"
    ];

    const submitTier = async () => {
        tierFormSubmitted = true;
        const submission = new FormData();
        submission.append('tier', selectedTier);
        const res = await fetch("?/updateTier", { method: "POST", body: submission });
        tierFormSubmitted = false;
        tierDialog = false;
        formSuccess = (await res.json()).type === 'success';
        showDialog = true;
        selectedTier = data.user?.tier;
    }
</script>

<!--Snippet for space-separated text with optional horizontal rule underneath-->
{#snippet simple_data(title: string, text: string, has_div: boolean)}
    <div class="flex justify-between items-center">
        <p>{title}:</p>
        <p>{text}</p>
    </div>
    {#if has_div}
        <hr class="my-3"/>
    {/if}
{/snippet}

<!--Snippet for each of product categories, includes image, description, and navigation button-->
{#snippet product_module(src: string, alt: string, title: string, text: string, button: string, href: string, reverse: boolean, bg: string)}
    <div class="{bg} p-3 relative">
        <div class="flex flex-col items-stretch justify-between {reverse ? 'md:flex-row-reverse' : 'md:flex-row' } md:w-4/5 sm:w-full m-auto">
            <img class="rounded-xl w-full {reverse ? 'md:ml-2' : 'md:mr-2' }" src="{src}" alt="{alt}" />

            <div class="w-full {reverse ? 'md:mr-2' : 'md:ml-2' } relative mt-3 md:mt-0">
                <div class="p-2 backdrop-blur-md bg-gray-700/40 rounded-xl mb-3 md:mb-15">
                    <h3 class="{smallTitle} {reverse ? 'text-start' : 'md:text-end' }">{title}</h3>
                    <hr class="my-3"/>
                    <p>{text}</p>
                </div>
                <a href={href} class="{mediumGlassButton} md:absolute bottom-0 {reverse ? 'left-0' : 'right-0' } flex justify-center">{button} <ChevronRight /></a>
            </div>
        </div>
    </div>
{/snippet}

<SubmissionDialog bind:isOpen={showDialog} success={formSuccess}/>

<AlertDialog.Root bind:open={tierDialog}>
    <AlertDialog.Portal>
        <AlertDialog.Overlay class=" bg-black/40 backdrop-blur-md fixed inset-0 z-50"/>
        <AlertDialog.Content class="{primarySurface} p-4 w-[90%] md:w-[400px] fixed left-[5%] md:left-[50%] md:translate-x-[-200px] top-[25%] z-50">
            <AlertDialog.Title class="text-center text-3xl font-medium">Select Tier</AlertDialog.Title>
            <RadioGroup.Root bind:value={selectedTier} class="flex flex-col gap-4 mb-3">
                <div class="text-foreground group flex select-none items-center transition-all">
                    <RadioGroup.Item
                            value="tier1"
                            class="mr-2 border-border-input bg-background hover:border-dark-40 data-[state=checked]:border-(--site-blue) data-[state=checked]:border-6 size-5 shrink-0 cursor-default rounded-full border transition-all duration-100 ease-in-out"
                    />
                    <Label.Root>Tier 1</Label.Root>
                </div>
                <div class="text-foreground group flex select-none items-center transition-all">
                    <RadioGroup.Item
                            value="tier2"
                            class="mr-2 border-border-input bg-background hover:border-dark-40 data-[state=checked]:border-(--site-blue) data-[state=checked]:border-6 size-5 shrink-0 cursor-default rounded-full border transition-all duration-100 ease-in-out"
                    />
                    <Label.Root>Tier 2</Label.Root>
                </div>
                <div class="text-foreground group flex select-none items-center transition-all">
                    <RadioGroup.Item
                            value="tier3"
                            class="mr-2 border-border-input bg-background hover:border-dark-40 data-[state=checked]:border-(--site-blue) data-[state=checked]:border-6 size-5 shrink-0 cursor-default rounded-full border transition-all duration-100 ease-in-out"
                    />
                    <Label.Root>Tier 3</Label.Root>
                </div>
                <div class="text-foreground group flex select-none items-center transition-all">
                    <RadioGroup.Item
                            value="preferred"
                            class="mr-2 border-border-input bg-background hover:border-dark-40 data-[state=checked]:border-(--site-blue) data-[state=checked]:border-6 size-5 shrink-0 cursor-default rounded-full border transition-all duration-100 ease-in-out"
                    />
                    <Label.Root>Preferred Tier</Label.Root>
                </div>
            </RadioGroup.Root>
            <div class="flex justify-between align-center mt-4">
                <button onclick={submitTier} class="{transitionSizeLarge} text-center {tierFormSubmitted ? 'animate-bounce' : ''}">Request</button>
                <AlertDialog.Cancel class="{transitionSizeLarge} text-center">Cancel</AlertDialog.Cancel>
            </div>
        </AlertDialog.Content>
    </AlertDialog.Portal>
</AlertDialog.Root>

<div class="">
    <div class="m-auto md:w-4/5 sm:w-full p-3 backdrop-blur-xs">
        <!--Dealer profile segment-->
        <h2 class="{medTitle}">Your Profile</h2>
        <div class="flex flex-col md:flex-row items-stretch justify-between mt-3">
            <!--Profile Information-->
            <div class="w-full p-3 mr-0 md:mr-3 {secondarySurface}">
                <div class="flex justify-between items-center">
                    <h3 class="font-semibold text-2xl inline">{data.user?.tier} {#if data.user?.tier !== "Admin"}Dealer{/if}</h3>
                    <button disabled={data.user?.tier === "Admin"} onclick={() => tierDialog = true} class="{data.user?.tier === "Admin" ? primaryButtonDisabled : primaryButton} backdrop-hue-rotate-30">Change Tier</button>
                </div>
                <hr class="my-3"/>

                {#if !editInfo}
                {@render simple_data("Name", data.user?.name, true)}
                {@render simple_data("Business Name", data.user?.business, false)}
                {@render simple_data("DBA", data.user?.dba, true)}

                {@render simple_data("Address", address[0], false)}
                {@render simple_data("City State", address[1] + ", " + address[2], false)}
                {@render simple_data("Zip Code", address[3], true)}

                {@render simple_data("Total Orders", data.user?.totalOrders, false)}
                {@render simple_data("Active Orders", data.user?.activeOrders, false)}
                {@render simple_data("Pending Orders", data.user?.pendingOrders, false)}
                {:else}
                <form method="POST" action="?/updateInfo" use:enhance={() => {
                    return ({ result }) => {
                        if (result.type === 'success') {
                            data.user = result.data ?? null;
                            address = typeof(result.data?.address) === 'string' ? result.data?.address.split(',') : [undefined, undefined, undefined, undefined];
                            formSuccess = true;
                        } else {
                            formSuccess = false;
                        }
                        editInfo = false;
                        showDialog = true;
                    }
                }}>
                    <TextInput value={data.user?.name ?? ""} tag="name" label="Name" required color/>
                    <TextInput value={data.user?.business ?? ""} tag="businessName" label="Business Name" required color/>
                    <TextInput value={data.user?.dba ?? ""} tag="dba" label="DBA" required={false} color/>
                    <hr class="mt-3"/>

                    <TextInput value={address[0]} tag="street" label="Street Address" required color/>
                    <div class="flex justify-between">
                        <div class="w-full mr-1.5">
                            <TextInput value={address[1]} tag="city" label="City" required color/>
                        </div>
                        <div class="w-full ml-1.5">
                            <SelectInput selectedOption={address[2]} options={US_STATES} defaultVal="Select State" tag="state" label="State" required/>
                        </div>
                    </div>
                    <TextInput value={address[3]} tag="zip" label="Zip Code" required color/>
                    <hr class="mt-3"/>
                    <div class="pt-3">
                        <a class="{link}" href={resolve('/change-password')}>Change Password</a>
                    </div>

                    <div class="flex justify-between mt-3">
                        <button type="submit" class="{secondaryButton}">Update</button>
                        <button onclick={() => editInfo = false} class="{secondaryButton}">Cancel</button>
                    </div>
                </form>
                {/if}
            </div>
            <!--Profile Actions-->
            <div class="w-full h-auto ml-0 md:ml-3 mt-3 md:mt-0 flex flex-col justify-between">
                <a href={resolve("/orders")} class="mb-3 {actionButton}">
                    Manage Orders
                    <Package size="64"/>
                </a>
                <a href={resolve("/contact-us")} class="{actionButton}">
                    Contact Us
                    <Headset size="64"/>
                </a>
                <button onclick={() => editInfo = true} class="mt-3 {actionButton}">
                    Edit Account
                    <Pencil size="64"/>
                </button>
            </div>
        </div>
    </div>
</div>

{#snippet large_link(title: string, description: string, route: string, src: string, alt: string)}
    <a href="{route}" class="{transitionSizeLarge} mb-3 md:m-5 bg-gray-300 shadow-sm rounded-2xl md:w-full">
        <img class="rounded-2xl shadow-md" src={src} alt={alt}/>
        <div class="p-3">
            <h4 class="font-semibold text-2xl">{title}</h4>
            <hr />
            <p>{description}</p>
        </div>
    </a>
{/snippet}

<!--Product categories-->
<div class="m-auto px-5">
    <h2 class="{medTitle} mb-5">Get Started</h2>
    <div class="flex flex-col md:flex-row justify-between md:justify-items-stretch">
        {@render large_link("Panels", "Get technical specs, information pamphlets, and pricing on the LED panels we offer", "/panels", "abstract_panels.jpeg", "abstract video wall panels")}
        {@render large_link("Solutions", "Text about solutions here", "/solutions", "solutions.jpeg", "video wall solution")}
        {@render large_link("Accessories", "Accessories information here", "/accessories", "accessories.jpeg", "abstract video wall accessories")}
    </div>
</div>


<style>
    .display-background {
        background-image: url(/shapes.jpeg);
        background-position: center;
        backdrop-filter: blur(10px);
    }
</style>