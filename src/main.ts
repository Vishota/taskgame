import Game from './Game'
import App from './App';
import { Assets, Container, Sprite } from 'pixi.js';
import Level from './Level';
import assets from './assets'
import Character from './Character';

export default async () => {
    const app = new App();
    const game = new Game(app);

    await Assets.init({ manifest: assets, basePath: './assets' })
    const bundles = await Assets.loadBundle(['skyBackground', 'ground', 'characters'])

    const maxBlocks = 9
    const blockSize = Math.min(app.pixiApplication.renderer.width, app.pixiApplication.renderer.height) / (maxBlocks + 0.5);

    const character = new Character({
        blockSize,
        blockTexture: bundles.ground.gold,
        characterTexture: bundles.characters.sheep,
        dropDelay: .05,
        dropTime: .3,
        initialHeight: maxBlocks + 1,
        maxBlocks,
    })

    const level = new Level({
        blockSize: blockSize,
        characterLeftBlocksOffset: 3,
        generator: (container: Container) => {
            const blocks: Sprite[] = [];
            blocks.push(new Sprite(bundles.ground.dirt2))
            blocks.push(new Sprite(bundles.ground.dirt2))
            if (Math.random() > .8) {
                blocks.push(new Sprite(bundles.ground.dirt1))
                blocks.push(new Sprite(bundles.ground.dirt1))
                blocks.push(new Sprite(bundles.ground.dirt2))
                blocks.push(new Sprite(bundles.ground.dirt2))
            }
            return blocks
        },
        background: bundles.skyBackground.sky,
        secondsForBlock: .5,
        character,
        parallaxObjects: [
            {
                screenTimeS: 13,
                texture: bundles.skyBackground.cloud1,
                yAnchor: .5,
                yRelativePosition: 1 / 3,
                spriteTransformer: sprite => {
                    sprite.alpha = .7;
                    sprite.scale = { x: .9, y: .9 }
                    return sprite
                }
            },
            {
                screenTimeS: 11,
                texture: bundles.skyBackground.mountain1,
                yAnchor: .5,
                yRelativePosition: 1 / 3
            },
            {
                screenTimeS: 9,
                texture: bundles.skyBackground.mountain2,
                yAnchor: .5,
                yRelativePosition: 1 / 3
            },
            {
                screenTimeS: 8,
                texture: bundles.skyBackground.mountain3,
                yAnchor: .5,
                yRelativePosition: 1 / 3
            },
            {
                screenTimeS: 7,
                texture: bundles.skyBackground.mountain4,
                yAnchor: .5,
                yRelativePosition: 1 / 3
            },
            {
                screenTimeS: 6,
                texture: bundles.skyBackground.cloud2,
                yAnchor: .5,
                yRelativePosition: 1 / 4,
                spriteTransformer: sprite => {
                    sprite.alpha = .8;
                    sprite.scale = { x: .9, y: .9 }
                    return sprite
                }
            },
            {
                screenTimeS: 5,
                texture: bundles.skyBackground.cloud3,
                yAnchor: .5,
                yRelativePosition: 1 / 2.5,
                spriteTransformer: sprite => {
                    sprite.alpha = .6;
                    return sprite
                }
            }
        ]
    })

    game.load(level)
    level.start()
}
