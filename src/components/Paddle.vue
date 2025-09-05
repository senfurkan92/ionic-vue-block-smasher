<template>
    <div style="position: absolute; background-color: purple; transform: translate(-50%,0);" :style="{
        bottom: `${paddleStore.y}px`,
        left: `${paddleStore.x}px`,
        height: `${paddleStore.height}px`,
        width: `${paddleStore.currentWidth}px`,
    }">

    </div>
</template>

<script lang="ts" setup>
import { usePaddleStore } from '@/stores/paddleStore';
import { ref, computed, onMounted } from 'vue'

const paddleStore = usePaddleStore()
</script>