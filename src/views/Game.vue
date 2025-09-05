<template>
    <ion-page>
        <ion-content>
            <div
                style="display: grid; grid-template-rows: max-content auto max-content; height: 100%; box-shadow: 2px 4px 12px rgba(0,0,0,0.2);">
                <div style="padding: 1rem 1rem; background-color: cadetblue; color: white;">
                    <div style="margin: 0; padding: 0;">
                        <b style="font-size: 1rem;">SCORE:</b>
                        <span style="font-size: 1rem;">100</span>
                    </div>
                </div>
                <div id="gameContainer" style="height: 100%; background-color: beige;">
                    <div id="gameArea"
                        style="position: relative; margin-left: auto; margin-right: auto; margin-top: 1rem; border: 2px black dashed; background-color: azure;"
                        :style="{
                            height: `${sceneStore.sideLength * sceneStore.rowCount}px`,
                            width: `${sceneStore.sideLength * sceneStore.colCount}px`
                        }">
                        <div v-for="i in sceneStore.colCount" :key="i"
                            style="position: absolute; width: 1px; background-color: lightslategray; transform: translate(-50%, 0);"
                            :style="{ height: `${sceneStore.sideLength * sceneStore.rowCount}px`, left: `${i * sceneStore.sideLength - 1}px` }">
                        </div>
                        <div v-for="i in sceneStore.rowCount" :key="i"
                            style="position: absolute; height: 1px; background-color: lightslategray; transform: translate(0, -50%);"
                            :style="{ width: `${sceneStore.sideLength * sceneStore.colCount}px`, top: `${i * sceneStore.sideLength - 1}px` }">
                        </div>
                        <Paddle></Paddle>
                    </div>
                </div>
                <div style="text-align: center; padding: 1rem 0; background-color: cadetblue; color: white;">
                    Furkan
                </div>
            </div>
        </ion-content>
    </ion-page>
</template>

<script lang="ts" setup>
import { IonContent, IonPage, IonGrid, IonButton, IonRow, IonCol, IonTitle, IonText, IonHeader } from '@ionic/vue';
import Paddle from '@/components/Paddle.vue';
import { onMounted } from 'vue';
import { useSceneStore } from '@/stores/sceneStore';
import { usePaddleStore } from '@/stores/paddleStore';

const sceneStore = useSceneStore()
const paddleStore = usePaddleStore()

onMounted(() => {
    setTimeout(() => {
        sceneStore.makeReady("gameContainer")
        paddleStore.makeReady()
    }, 10);
})
</script>