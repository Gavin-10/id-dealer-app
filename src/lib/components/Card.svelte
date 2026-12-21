
<script lang="ts">
    import {mediumGlass, primarySurface} from "$lib/styles/styles.ts";

    let { title, subtitle, src, alt, children, to } = $props();
</script>

<a href={to}>
    <div class="{primarySurface} bg-slate-200 hover:cursor-pointer transition duration-300 ease-in-out hover:-translate-y-1 h-full">
        <img class="w-full h-[280px] rounded-t-md" src={src} alt={alt} />
        <div class="p-3">
            <h2 class="font-semibold text-2xl">{title}</h2>
            <h3 class="font-semibold text-lg">{subtitle}</h3>
            <hr />
            {@render children()}
        </div>
    </div>
</a>