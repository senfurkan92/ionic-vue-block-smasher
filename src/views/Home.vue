<template>
  <ion-page>
    <ion-content>
      <div style="display: flex; justify-content: center; align-items: center; height: 100%; flex-direction: column; gap: 2rem;">
        <ion-text style="font-size: 2rem;">Block Smasher</ion-text>
        <ion-button expand="block" class="ion-margin-top" color="tertiary" style="width: clamp(200px, 50%, 300px)" href="/game">
          Start
        </ion-button>
      </div>
    </ion-content>
  </ion-page>
</template>

<script lang="ts" setup>
import { IonContent, IonPage, IonGrid, IonButton, IonRow, IonCol, IonTitle, IonText, IonHeader } from '@ionic/vue';
</script>