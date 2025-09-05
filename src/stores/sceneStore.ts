import {defineStore} from "pinia"
import {ref, computed} from "vue"

export const useSceneStore = defineStore('scene', () => {
  const sideLength = ref(0)
  const rowCount = ref(0)
  const colCount = ref(0)

  const makeReady = (elementId:string) => {
    const result = calculateSize(elementId)

    console.log(result)

    sideLength.value = result.sideLength
    rowCount.value = result.rowCount
    colCount.value = result.colCount
  }

  return { sideLength, rowCount, colCount, makeReady}
})

function calculateSize(elementId:string) {
    const el = document.querySelector(`#${elementId}`)

    const screenWidth = el!.clientWidth - 20;
    const screenHeight = el!.clientHeight;
    const totalTiles = 540;

    const ratio = screenWidth / screenHeight;

    // Ekran oranına göre satır ve sütun sayısı
    const colCount = Math.ceil(Math.sqrt(totalTiles * ratio));
    const rowCount = Math.ceil(totalTiles / colCount);

    // Bir karenin kenar uzunluğu
    const tileWidth = Math.floor(screenWidth / colCount);
    const tileHeight = Math.floor(screenHeight / rowCount);

    const sideLength = Math.min(tileWidth, tileHeight);

    return { sideLength, rowCount, colCount };
}