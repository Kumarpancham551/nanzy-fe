<template>
    <div class="progress-line">
        <circle-progress :percent="percent" :empty-color="emptycolor" background="#F7F7F7" :border-width="border"
            :border-bg-width="borderbg" :size="size" :fill-color="fill" :stroke="stroke" :show-percent="showpercent" />
    </div>
</template>

<script>
import "vue3-circle-progress/dist/circle-progress.css";
import CircleProgress from "vue3-circle-progress";

export default {
    props: ['percent', 'fill', 'stroke', 'showpercent', 'size', 'border', 'borderbg'],
    components: { CircleProgress }
}
</script>
