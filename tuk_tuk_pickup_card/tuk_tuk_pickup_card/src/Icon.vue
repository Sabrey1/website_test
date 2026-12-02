<script setup>
defineProps({name:String})
const paths={pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2c6 6 6 14 0 20-6-6-6-14 0-20Z',edit:'m4 16 12-12 4 4L8 20l-5 1 1-5ZM14 6l4 4',card:'M3 6h18v13H3zM3 10h18M6 15h5',expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',map:'m2 5 6-2 8 3 6-3v16l-6 3-8-3-6 3V5Zm6-2v16m8-13v16',copy:'M8 8h12v13H8zM16 5V2H3v14h2',link:'m10 13 4-4M8 16l-2 2a4 4 0 0 1-5-5l5-5a4 4 0 0 1 6 0m0 8a4 4 0 0 0 6 0l4-5a4 4 0 0 0-6-6l-2 2',close:'m5 5 14 14M19 5 5 19',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z'}
</script>
<template><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path :d="paths[name]"/></svg></template>
