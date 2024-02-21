import { Application, Sprite, Container, Texture } from 'pixi.js';
import gsap from 'gsap';
import { BLOCK_BASIC_SIZE } from './common'

export async function initGround(app: Application, generator: GroundGenerator, moveDuration: number) {
    let ground = new Container()
    fillScreen(app, ground, generator)
    ground.x = 0;
    ground.y = app.renderer.height + .5 * BLOCK_BASIC_SIZE
    app.stage.addChild(ground)

    return makeMovement(ground, moveDuration, generator)
}


let state = {
    loadedColumns: 0
}

function loadGroundColumn(ground: Container, generator: GroundGenerator) {
    const column = ground.addChild(makeGroundColumnContainer(generator()))
    column.x = state.loadedColumns++ * BLOCK_BASIC_SIZE
}

function makeGroundColumnContainer(column: GroundColumnDescription): Container {
    const container = new Container()

    column.blocks.forEach((block, i) => {
        let sprite = new Sprite(block.texture)
        sprite.setTransform(0, -i * BLOCK_BASIC_SIZE)
        sprite.anchor.y = 1
        sprite.height = sprite.width = BLOCK_BASIC_SIZE
    if (block.transformSprite) sprite = block.transformSprite(sprite)
        container.addChild(sprite);
    })

    return container
}

function makeMovement(ground: Container, moveDuration: number, generator: GroundGenerator): {
    resume: () => any,
    pause: () => any
} {
    let animation: ReturnType<typeof gsap.to> = null as any

    const move = () => {
        animation = gsap.to(ground, {
            duration: moveDuration,
            x: ground.x - BLOCK_BASIC_SIZE,
            ease: 'none',
            stagger: {
                onComplete: () => {
                    console.log('completed');
                    ground.children.shift()
                    loadGroundColumn(ground, generator)
                    move()
                }
            }
        });
    }
    move()
    animation.pause()

    return {
        resume: () => { animation.resume() },
        pause: () => { animation.pause() }
    }
}

function fillScreen(app: Application, ground: Container, generator: GroundGenerator) {
    const target = calculateVisibleBlocks(app)
    while (ground.children.length < target) loadGroundColumn(ground, generator)
}

function calculateVisibleBlocks(app: Application) {
    return Math.ceil(app.renderer.width / BLOCK_BASIC_SIZE) + 1
}

type GroundBlockDescription = {
    solid: boolean,
    texture: Texture,
    transformSprite?: (sprite: Sprite) => Sprite
}
type GroundColumnDescription = {
    blocks: GroundBlockDescription[]
}
type GroundGenerator = () => GroundColumnDescription