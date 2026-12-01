
<script lang="ts">
    import {medTitle, smallTitle} from "$lib/styles/styles.ts";
    import ProductCard from "$lib/components/ProductCard.svelte";

    import { Building, House, School } from '@lucide/svelte'
    import type {CostCalculation, ProductRetrieval} from "$lib/model/ledPanels.ts";

    let { data } = $props();
    let descriptions = $derived(data.panelData.description.filter(d => !d.isVerticalMarket));
    let markets = $derived(data.panelData.description.filter(d => d.isVerticalMarket));
    let activeProducts = $derived(data.panelData.products.filter(p => p.status.status === "Active"));
    let otherProducts = $derived(data.panelData.products.filter(p => p.status.status !== "Active"));

    const getIcon = (market: string) => {
        switch (market) {
            case "Commercial":
                return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-building preview-icon w-[25%]"><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M12 6h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M16 6h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/><path d="M8 6h.01"/><path d="M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"/><rect x="4" y="2" width="16" height="20" rx="2"/></svg>`;
            case "Residential":
                return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-house preview-icon w-[25%]"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>`
            case "Government":
                return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-landmark preview-icon w-[25%]"><path d="M10 18v-7"/><path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M3 22h18"/><path d="M6 18v-7"/></svg>`
            case "Virtual Production / Cinema":
                return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clapperboard preview-icon w-[25%]"><path d="m12.296 3.464 3.02 3.956"/><path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="m6.18 5.276 3.1 3.899"/></svg>`;
            case "Education":
                return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-school preview-icon w-[25%]"><path d="M14 21v-3a2 2 0 0 0-4 0v3"/><path d="M18 4.933V21"/><path d="m4 6 7.106-3.79a2 2 0 0 1 1.788 0L20 6"/><path d="m6 11-3.52 2.147a1 1 0 0 0-.48.854V19a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a1 1 0 0 0-.48-.853L18 11"/><path d="M6 4.933V21"/><circle cx="12" cy="9" r="2"/></svg>`
            case "Retail":
            case "Retail / Experience":
                return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shopping-bag preview-icon w-[25%]"><path d="M16 10a4 4 0 0 1-8 0"/><path d="M3.103 6.034h17.794"/><path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"/></svg>`;
            case "Visitor Experience":
                return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-globe preview-icon w-[25%]"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`;
            case "Architectural Applications":
                return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-drafting-compass preview-icon w-[25%]"><path d="m12.99 6.74 1.93 3.44"/><path d="M19.136 12a10 10 0 0 1-14.271 0"/><path d="m21 21-2.16-3.84"/><path d="m3 21 8.02-14.26"/><circle cx="12" cy="5" r="2"/></svg>`;
            case "Outdoor Public Spaces":
                return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-park preview-icon w-[25%]"><path d="M12 18h10"/><path d="M13.248 9.998A4.5 4.5 0 0 0 11.75 8.6V8a1 1 0 0 0-7.5 0 4.9 4.9 0 0 0 2.25 9H8"/><path d="m15 14-2 6"/><path d="m19 14 2 6"/><path d="M21 14h-8"/><path d="M8 20v-5.922a2 2 0 0 0-.586-1.414L6.5 11.75"/><path d="M9.205 12.795 8 14"/><circle cx="19" cy="6" r="2"/></svg>`;
            default:
                return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-tv-minimal preview-icon w-[25%]"><path d="M7 21h10"/><rect width="20" height="14" x="2" y="3" rx="2"/></svg>`
        }
    }

    //Future adjustment: mt-[-116px]
</script>

<!--Snippet for each of the series information paragraphs-->
{#snippet seriesInfo(title: string, text: string)}
    <div class="my-3 z-10">
        <h3 class="{smallTitle}">{title}</h3>
        <p>{text}</p>
    </div>
{/snippet}

<!--Snippet for each of the series market blurbs-->
{#snippet market(market: string, text: string)}
    <div class="text-blue-500 flex lg:w-1/2 my-3">
        {@html getIcon(market)}
        <div class="border border-white rounded-full mx-3"></div>
        <div class="w-[70%] text-white">
            <h3 class="{smallTitle}">{market}</h3>
            <hr />
            <p>{text}</p>
        </div>
    </div>
{/snippet}

<!--Product card wrapper-->
{#snippet product(product: ProductRetrieval, costCalculation: CostCalculation)}
    <div class="w-full md:w-1/2 lg:w-1/3 p-1.5">
        <ProductCard product={product} costCalculation={costCalculation}></ProductCard>
    </div>
{/snippet}

<img class="w-full h-[250px] md:h-[620px] min-z mt-0 md:mt-[80px]" src={data.panelData.photoUrl} alt={data.panelData.series}/>
<!--Series information-->
<div class="relative md:w-4/5 sm:w-full m-auto p-3 z-5">
    <!--Information blurbs-->
    <div class="bg-(--site-background) p-5 rounded-2xl">
        <h1 class="my-3 {medTitle}">{ data.series }</h1>
        <hr class="mb-3"/>

        {#each descriptions as description (description.title.title)}
            {@render seriesInfo(description.title.title, description.text) }
        {/each}
    </div>

    <h2 class="mt-6 {medTitle}">Ideal Applications In:</h2>
    <hr class="my-3"/>

    <!--Market Blurbs-->
    <div class="flex flex-wrap justify-between">
        {#each markets as mark (mark.title.title)}
            {@render market(mark.title.title, mark.text)}
        {/each}
    </div>
</div>

<!--Series product cards-->
<div class="bg-dots py-5">
    {#if activeProducts.length > 0}
        <h2 class="mt-6 {medTitle}">Available Panels:</h2>
        <div class="flex flex-wrap align-stretch m-auto md:w-4/5 sm:w-full py-3">
            {#each activeProducts as prod (prod.partNumber)}
                {@render product(prod, data.panelData.costCalculation)}
            {/each}
        </div>
    {/if}

    {#if otherProducts.length > 0}
        <h2 class="mt-6 {medTitle}">Legacy Panels:</h2>
        <div class="flex flex-wrap align-stretch m-auto md:w-4/5 sm:w-full py-3">
            {#each otherProducts as prod (prod.partNumber)}
                {@render product(prod, data.panelData.costCalculation)}
            {/each}
        </div>
    {/if}
</div>

<style>
    .min-z {
        z-index: 0;
    }

    .bg-dots {
        background-image: url('/dots2.jpg');
        background-size: cover;
        background-repeat: no-repeat;
        background-position: center;
    }
</style>