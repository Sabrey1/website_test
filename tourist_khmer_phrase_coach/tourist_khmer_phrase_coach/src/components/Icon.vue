<script setup>
defineProps({name:String,size:{type:Number,default:20}})
const paths={
 coach:'M21 11a8 8 0 0 1-8 8H8l-5 3 1-6a8 8 0 1 1 17-5Z M8 10h8 M8 13h5',
 book:'M3 4q5-2 9 1 4-3 9-1v15q-5-2-9 1-4-3-9-1Z M12 5v15',
 saved:'M6 3h12v18l-6-4-6 4Z',practice:'m3 8 9-5 9 5-9 5Z M6 10v6q6 5 12 0v-6 M21 8v7',
 speaker:'M3 9h4l5-4v14l-5-4H3Z M16 8q4 4 0 8 M19 5q7 7 0 14',
 search:'M16 16l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
 transport:'M3 16V9h12l4 3h2v5h-2 M7 17h7 M3 6h12 M7 9v5h6V9 M7 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z M19 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
 food:'M2 12h20q-1 8-10 8T2 12Z M7 22h10 M11 10l7-8 M15 10l7-7',
 shopping:'M4 8h16l1 13H3Z M8 9V7a4 4 0 1 1 8 0v2',
 greetings:'M3 5h14v10H9l-4 3v-3H3Z M19 9h2v10h-2v2l-4-2h-4',
 hotels:'M3 20V5 M3 15h18v5 M7 10h3v3H7Z M13 9h5q3 0 3 4H13Z',
 help:'M12 2 21 6v6q0 6-9 10-9-4-9-10V6Z M12 7v9 M8 11h8',
 sun:'M12 2v2 M12 20v2 M2 12h2 M20 12h2 M5 5l2 2 M17 17l2 2 M5 19l2-2 M17 7l2-2 M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z',
 expand:'M3 9V3h6 M15 3h6v6 M21 15v6h-6 M9 21H3v-6',copy:'M8 8h12v13H8Z M5 16H3V3h12v2',
 close:'m5 5 14 14 M19 5 5 19',chevron:'m9 5 7 7-7 7',pin:'M19 9q0 6-7 13Q5 15 5 9a7 7 0 1 1 14 0Z M14 9a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z',
 language:'M2 5h12 M8 2v3 M4 8q2 5 8 8 M12 5q0 7-9 12 M13 21l4-12 5 12 M15 17h5',
 temple:'M2 21h20 M4 18h16 M5 16v-4l2-3 2 3v4 M10 16V8l2-6 2 6v8 M15 16v-4l2-3 2 3v4 M3 17h18'
}
</script><template><svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="paths[name]"/></svg></template>
