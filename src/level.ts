import { Application, Container, DisplayObject, Sprite, Texture } from "pixi.js";
import Loadable from "./Loadable";
import App from './App';
import gsap from 'gsap'
import Character from './Character';
import main from "./main";

export type BlocksGenerator = (container: Container) => Sprite[];
type LevelSettings = {
    generator: BlocksGenerator,
    parallaxObjects?: {
        texture: Texture,
        screenTimeS: number,
        yRelativePosition: number,
        yAnchor: number,
        spriteTransformer?: (sprite: Sprite) => Sprite
    }[]
    characterLeftBlocksOffset: number,
    blockSize: number,
    background: Texture,
    secondsForBlock: number,
    character: Character
}

export default class Level implements Loadable {
    private app?: App;

    private readonly settings: LevelSettings;

    private stageElements: {
        blocks: DisplayObject[][],
        columns: Container[],
        ground: Container,
        background: Container
    } = {
            blocks: [],
            columns: [],
            ground: new Container,
            background: new Container
        }

    private movement?: ReturnType<typeof gsap.to>;

    constructor(settings: LevelSettings) {
        this.settings = settings
    }

    fillScreen() {
        this.fill(Math.ceil(this.app?.pixiApplication.renderer.width || 0 / this.settings.blockSize));
    }
    fill(minCount: number) {
        // filling with 1 extra block 
        while (this.stageElements.columns.length <= minCount) {
            this.spawnGroundColumn();
        }
    }

    load(app: App) {
        this.app = app

        this.applyResize()
        this.addBackground()
        this.initParallax()
        this.initCharacter()
        this.spawnGroundContainer()

        const background = this.settings.background

        this.fillScreen()
        this.initMovement()


        window.addEventListener('click', this.onClickAuxiliary)
    }

    unload() {
        // here must be destroyed all stage elements

        window.removeEventListener('click', this.onClickAuxiliary)
    }

    start() {
        this.movement?.resume()
    }
    stop() {
        this.movement?.pause()
    }

    private initParallax() {
        if (!this.settings.parallaxObjects) return
        this.settings.parallaxObjects.forEach(p => {
            let sprite = new Sprite(p.texture)
            if (p.spriteTransformer) sprite = p.spriteTransformer(sprite)
            sprite.anchor.y = p.yAnchor
            sprite.y = (this.app?.pixiApplication.renderer.height || 0) * p.yRelativePosition
            gsap.fromTo(sprite, {
                x: this.app?.pixiApplication.renderer.width
            }, {
                x: -sprite.width,
                ease: 'none',
                duration: p.screenTimeS,
                repeat: -1
            })
            this.app?.pixiApplication.stage.addChild(sprite)
        })
    }
    private initCharacter() {
        this.app?.pixiApplication.stage.addChild(this.settings.character.container)
        this.settings.character.container.x = this.settings.characterLeftBlocksOffset * this.settings.blockSize
        this.settings.character.container.y = this.app?.pixiApplication.renderer.height || 0 + this.settings.blockSize / 2
        this.settings.character.subsscribeOnGameOver(() => {
            this.stop()
            alert('Game Over')
            document.location.reload()
        })
    }
    private onClickAuxiliary = () => { this.onClick() };
    private onClick() {
        this.settings.character.addBlock()
    }
    private onMoved() {
        // moving to current height and colliding with the next one
        this.settings.character.moveToHeight(this.stageElements.columns[this.settings.characterLeftBlocksOffset].children.length)
        this.settings.character.collide(this.stageElements.columns[this.settings.characterLeftBlocksOffset + 1].children.length, this.stageElements.columns[this.settings.characterLeftBlocksOffset])
    }
    private initMovement() {
        this.move()
        this.stop()
    }
    private move() {
        this.movement = gsap.to(this.stageElements.ground, {
            duration: this.settings.secondsForBlock,
            x: this.stageElements.ground.x - this.settings.blockSize,
            ease: 'none',
            stagger: {
                onComplete: () => {
                    this.stageElements.ground.children.shift()
                    this.stageElements.columns.shift()
                    this.spawnGroundColumn()
                    this.move()
                    this.onMoved()
                }
            }
        });
    }
    private spawnedColumnsCount = 0
    private spawnGroundColumn() {
        const container = new Container();
        const generatedBlocks = this.settings.generator(container)
        this.stageElements.blocks.push([])
        this.stageElements.ground.addChild(container)
        container.x = this.spawnedColumnsCount++ * this.settings.blockSize
        generatedBlocks.forEach((block, i) => {
            block.y = - i * this.settings.blockSize + block.y
            block.x = 0 + block.x
            block.anchor.y = 1
            block.width = this.settings.blockSize * block.scale.x
            block.height = this.settings.blockSize * block.scale.y
            container.addChild(block)
        })
        this.stageElements.columns.push(container)
    }
    private spawnGroundContainer() {
        this.stageElements.ground.x = 0;
        this.stageElements.ground.y = this.app?.pixiApplication.renderer.height || 0 + this.settings.blockSize / 2
        this.app?.pixiApplication.stage.addChild(this.stageElements.ground)
    }
    private addBackground() {
        const background = new Sprite(this.settings.background)
        background.x = background.y = 0

        background.height = window.innerHeight;
        background.width = window.innerWidth;

        this.app?.pixiApplication.stage.addChild(background)
    }
    private lastSize = { width: window.innerWidth, height: window.innerHeight };
    private applyResize() {
        window.addEventListener('resize', () => {
            window.location.reload()
        })
    }
}