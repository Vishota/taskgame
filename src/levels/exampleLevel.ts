import { Application, Assets, Sprite } from "pixi.js"
import assets from "../assets"
import { addBackground } from '../levelTools/background'
import { initGround } from '../levelTools/ground'
import { initCharacter } from '../levelTools/character';

export default async (app: Application) => {
    console.log('loading example level');
    await Assets.init({ manifest: assets, basePath: './assets' })
    await addSky(app);
    await addCharacter(app);
    await addGround(app);
}

async function addSky(app: Application) {
    const bundle = await Assets.loadBundle('skyBackground')
    await addBackground(app, bundle.sky)
}

async function addGround (app: Application) {
    const bundle = await Assets.loadBundle('ground')

    const ground = await initGround(app, () => {
        return {
            blocks: [
                {
                    solid: true,
                    texture: bundle.dirt1
                }, {
                    solid: true,
                    texture: bundle.dirt2
                }, {
                    solid: true,
                    texture: bundle.dirtTop,
                    transformSprite: sprite => {
                        sprite.scale.x *= 1.05
                        sprite.scale.y *= 1.2
                        sprite.zIndex = 10
                        return sprite
                    }
                }
            ]
        }
    }, .3)
    ground.resume()
}

async function addCharacter(app: Application) {
    const bundles = await Assets.loadBundle(['characters', 'ground'])
    const character = initCharacter(app, {
        characterTexture: bundles.characters.sheep,
        placedBlockTexture: bundles.ground.gold,
        ongameover: function () {
            throw new Error("Function not implemented.");
        },
        xBlock: 3,
        initialHeight: 10
    })
    setTimeout(()=>{
        character.updateHeight(5)
    }, 2000)
    setTimeout(()=>{
        character.updateHeight(3)
    }, 4000)
    setTimeout(()=>{
        character.updateHeight(6)
    }, 8000)
    document.body.addEventListener('click', ()=>{character.addBlock()})
}