import { Assets, Sprite, Texture } from 'pixi.js';
import { BlocksGenerator } from './Level';
import RandomPool from './RandomPool';


const createGenerator = (bundle: any) => {
    let generationQueue = new Array(15).fill(3)


    const pool = new RandomPool<number[]>([
        { weight: 1, value: [2, 2, 2, 2] },
        { weight: 1, value: [4, 4, 4, 4, 4] },
        { weight: 1, value: [3, 3, 3] },
        { weight: .3, value: [4, 4, 6, 3, 3, 3, 3] },
        { weight: .5, value: [1, 1, 1, 2, 3, 4, 5, 6, 7, 1, 1, 1, 1, 1] },
        { weight: .1, value: [6, 6, 6, 5, 5, 4, 4, 3, 3, 2, 2, 1, 1, 1, 1] }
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
        let i = 0
        while (number--) {
            if (number == 0) {
                textures.push(bundle.dirtTop);
                break;
            }
            textures.push(i % 2 ? bundle.dirt1 : bundle.dirt2)
            i++
        }
        const sprites = textures.map(t => new Sprite(t))
        sprites[sprites.length - 1].scale = {
            x: 1.04,
            y: 1.2
        }
        sprites[sprites.length - 1].x = -1
        return sprites
    }

    return generator
}

export default createGenerator