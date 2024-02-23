import { Application, Container, DisplayObject, Sprite } from "pixi.js";
import Loadable from "./Loadable";
import App from './App';

type BlocksGenerator = (container: Container) => Sprite[];
type LevelSettings = {
    generator: BlocksGenerator,
    characterLeftBlocksOffset: number,
    blockSize: number
}

export default class Level implements Loadable {
    private app: App = undefined as any;
    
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

    constructor(settings: LevelSettings) {
        this.settings = settings
        setInterval(() => console.log(this.app.pixiApplication.stage), 1000)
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
        //this.blockSize = this.app.pixiApplication.renderer.width / (this.settings.blocksOnScreen + 0.5)
        this.spawnGroundContainer()
        
        this.fill(Math.ceil(this.app.pixiApplication.renderer.width / this.settings.blockSize));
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
        this.stageElements.ground.y = this.app.pixiApplication.renderer.height + this.settings.blockSize / 2
        this.app.pixiApplication.stage.addChild(this.stageElements.ground)
    }
}