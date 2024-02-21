import { Application, Sprite, Container, Texture } from 'pixi.js';
import gsap from 'gsap';

export type GroundBlockDescription = {
    solid: boolean,
    texture: Texture
}
export type GroundColumnDescription = {
    blocks: GroundBlockDescription[]
}
export type GroundGenerator = () => GroundColumnDescription


const BLOCK_BASIC_SIZE = Math.min(window.innerWidth, window.innerHeight) / 9.5;

export async function initGround(app: Application, generator: GroundGenerator, moveDuration: number) {
    const calculateVisibleBlocks = () => Math.ceil(app.renderer.width / BLOCK_BASIC_SIZE) + 1
    const move = () => {
        gsap.to(ground, {
            duration: moveDuration,
            x: ground.x - BLOCK_BASIC_SIZE,
            ease: 'none',
            stagger: {
                onComplete: () => {
                    // ground.x = 0;
                    ground.children.shift()
                    move()

                }
            }
        });
    }

    let preloaded = []
    for (let i = 0; i < calculateVisibleBlocks(); i++) preloaded.push(makeGroundColumnContainer(generator()))
    let ground = makeGroundContainer(preloaded)

    move()


    ground.x = 0;
    ground.y = app.renderer.height + .5 * BLOCK_BASIC_SIZE
    setInterval(() => console.log(ground.children), 100);

    app.stage.addChild(ground)
}

function loadGroundColumn(ground: Container, generator: GroundGenerator) {
    ground.addChild(makeGroundColumnContainer(generator()))
}

function makeGroundContainer(columns: Container[]): Container {
    const container = new Container()

    columns.forEach((column, i) => {
        column.x = i * BLOCK_BASIC_SIZE
        container.addChild(column);
    })

    return container
}

function makeGroundColumnContainer(column: GroundColumnDescription): Container {
    const container = new Container()

    column.blocks.forEach((block, i) => {
        const sprite = new Sprite(block.texture)
        sprite.setTransform(0, -i * BLOCK_BASIC_SIZE)
        sprite.anchor.y = 1
        sprite.height = sprite.width = BLOCK_BASIC_SIZE
        container.addChild(sprite);
    })

    return container
}