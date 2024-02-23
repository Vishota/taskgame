import { Application, Container, DisplayObject, Sprite, Texture } from "pixi.js";
import Loadable from "./Loadable";
import App from './App';
import gsap from 'gsap'

type BlocksGenerator = (container: Container) => Sprite[];
type LevelSettings = {
    generator: BlocksGenerator,
    characterLeftBlocksOffset: number,
    blockSize: number,
    background: Texture,
    secondsForBlock: number
}

export default class Level implements Loadable {
    private app?: App;
    
    private settings: LevelSettings;
    
    private stageElements: {
        blocks: DisplayObject[][],
        columns: Container[],
        ground: Container
    } = {
        blocks: [],
        columns: [],
        ground: new Container
    }

    private movement?: ReturnType<typeof gsap.to>;

    constructor(settings: LevelSettings) {
        this.settings = settings
        setInterval(() => console.log(this.app?.pixiApplication.stage), 1000)
    }

    fill(minCount: number) {
        // filling with 1 extra block 
        while (this.stageElements.columns.length <= minCount) {
            console.log('asdsdds', minCount);
            this.spawnGroundColumn();
        }
    }

    load(app: App) {
        console.log('loading');
        
        this.app = app
        
        this.addBackground()
        this.spawnGroundContainer()

        const background = this.settings.background

        this.fill(Math.ceil(this.app.pixiApplication.renderer.width / this.settings.blockSize));
        this.initMovement()
    }
    
    start() {
        this.movement?.resume()
    }
    stop() {
        this.movement?.pause()
    }
    
    private initMovement() {
        this.move()
        //this.stop()
    }
    private move() {
        this.movement = gsap.to(this.stageElements.ground, {
            duration: this.settings.secondsForBlock,
            x: this.stageElements.ground.x - this.settings.blockSize,
            ease: 'none',
            stagger: {
                onComplete: () => {
                    console.log('completed');
                    this.stageElements.ground.children.shift()
                    this.stageElements.columns.shift()
                    this.spawnGroundColumn()
                    this.move()
                }
            }
        });
    }
    private spawnedColumnsCount = 0
    private spawnGroundColumn() {
        console.log('Spawning ground column');
        
        const container = new Container();
        const generatedBlocks = this.settings.generator(container)
        this.stageElements.blocks.push([])
        this.stageElements.ground.addChild(container)
        container.x = this.spawnedColumnsCount++ * this.settings.blockSize
        generatedBlocks.forEach((block, i) => {
            block.y = - i * this.settings.blockSize
            block.x = 0
            block.anchor.y = 1
            block.height = block.width = this.settings.blockSize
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
    
        window.addEventListener('resize', () => {
            background.height = window.innerHeight;
            background.width = window.innerWidth;
        })
    
        this.app?.pixiApplication.stage.addChild(background)
    }
}