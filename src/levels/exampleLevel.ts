import { Application, Assets, Sprite } from "pixi.js"
import assets from "../assets"
import { addBackground } from '../levelTools/background'
import { initGround } from '../levelTools/ground'

export default async (app: Application) => {
    console.log('loading example level');
    await Assets.init({ manifest: assets, basePath: './assets' })
    await addSky(app);
}

async function addSky(app: Application) {
    const bundles = await Assets.loadBundle(['skyBackground', 'ground'])
    await addBackground(app, bundles.skyBackground.sky)
    const ground = await initGround(app, () => {
        return {
            blocks: [
                {
                    solid: true,
                    texture: bundles.ground.dirt1
                }, {
                    solid: true,
                    texture: bundles.ground.dirt2
                }, {
                    solid: true,
                    texture: bundles.ground.dirt1
                }, {
                    solid: true,
                    texture: bundles.ground.dirt2
                }, {
                    solid: true,
                    texture: bundles.ground.dirt1
                }, {
                    solid: true,
                    texture: bundles.ground.dirt2
                }, {
                    solid: true,
                    texture: Math.random() > .5 ? bundles.ground.water : bundles.ground.dirt1
                }, {
                    solid: true,
                    texture: bundles.ground.waterTop
                }
            ]
        }
    }, .3)
    setTimeout(()=>ground.resume(), 2000)
    setTimeout(()=>ground.pause(), 4000)
    setTimeout(()=>ground.resume(), 6000)
}