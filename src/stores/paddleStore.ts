import {defineStore} from "pinia"
import {ref, computed} from "vue"
import { useSceneStore } from "./sceneStore"

export const usePaddleStore = defineStore('paddle', () => {
  const sceneStore = useSceneStore()

  const widthMultiplier = ref(0)
  const width = ref(0)
  const height = ref(0)
  const x = ref(0)
  const y = ref(0)

  const makeReady = () => {
    widthMultiplier.value = 3
    width.value = sceneStore.sideLength
    height.value = sceneStore.sideLength
    x.value = (sceneStore.sideLength * sceneStore.colCount) / 2
    y.value = sceneStore.sideLength

    console.log(x.value)
  }

  const currentWidth = computed(() => width.value * widthMultiplier.value)

  return { currentWidth, height, x, y, makeReady}
})
