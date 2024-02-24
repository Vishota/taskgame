import { Assets, Sprite, Texture } from 'pixi.js';
import { BlocksGenerator } from './Level';
import RandomPool from './RandomPool';


const createGenerator = (bundle: any) => {
    let generationQueue = new Array(7).fill(3)


    const pool = new RandomPool<number[]>([
        { weight: 1, value: [2, 2, 2, 2] },
        { weight: 1, value: [4, 4, 4, 4, 4] },
        { weight: 1, value: [3, 3, 3] },
        { weight: .3, value: [4, 6, 3, 3, 3, 3] },
        { weight: .5, value: [7, 6, 5, 4, 3, 2, 1, 1, 1] },
        { weight: .5, value: [7, 6, 5, 4, 3, 2, 1, 1, 1].reverse() }
    ])

    const generator: BlocksGenerator = () => {
        const next = generationQueue.shift()
        if (generationQueue.length <= 1) {
            generationQueue = [...generationQueue, ...pool.value]
        }

        return toSprites(next);
    }

    function toSprites(number: number): Sprite[] {
        const textures: Texture[] = []
        while (number--) {
            if (number == 0) {
                textures.push(bundle.dirtTop);
                break;
            }
            textures.push(number % 2 ? bundle.dirt1 : bundle.dirt2)
        }

        return textures.map(t => new Sprite(t))
    }

    return generator
}

export default createGenerator