import Game from './Game'
import App from './App';
import { Application, Assets, Container, DisplayObject, Sprite } from 'pixi.js';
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
        dropDelay: .1,
        dropTime: .3,
        initialHeight: maxBlocks + 1,
        maxBlocks
    })

    const level = new Level({
        blockSize: blockSize,
        characterLeftBlocksOffset: 3,
        generator: (container: Container) => {
            const blocks: Sprite[] = [];
            blocks.push(new Sprite(bundles.ground.dirt2))
            blocks.push(new Sprite(bundles.ground.dirt2))
            if(Math.random()>.8) {
                blocks.push(new Sprite(bundles.ground.dirt1))
                blocks.push(new Sprite(bundles.ground.dirt1))
                blocks.push(new Sprite(bundles.ground.dirt2))
                blocks.push(new Sprite(bundles.ground.dirt2))
            }
            // for (let i = 0; i < 3; i++) {
            //     const block = new Sprite(bundles.ground.dirt1);
            //     block.x = 0;
            //     blocks.push(block)
            // }
            return blocks
        },
        background: bundles.skyBackground.sky,
        secondsForBlock: .5,
        character
    })

    game.load(level)
    level.start()
}
