/**
 * bug: pits 1 block wide (and any in which the blocks do not have time to fall) do not work correctly for now
 */

import gsap, { Power2 } from "gsap";
import { Container, DisplayObject, Sprite, Texture, ColorMatrixFilter } from "pixi.js"

type CharacterSettings = {
    characterTexture: Texture,
    blockTexture: Texture,
    blockSize: number,
    dropTime: number,
    dropDelay: number,
    initialHeight: number,
    maxBlocks: number
}

export default class Character {
    private _container: Container
    private settings: CharacterSettings;
    private _height: number;
    private blocks: DisplayObject[] = [];
    private gameOverListeners: (() => any)[] = []
    private animationRunning = new Promise(r => { r(1) })

    constructor(settings: CharacterSettings) {
        this._container = new Container
        this.settings = settings

        this._height = settings.initialHeight
    }

    addBlock() {
        this.animationRunning.then(() => {
            const block = new Sprite(this.settings.blockTexture)
            block.height = block.width = this.settings.blockSize
            block.anchor.y = 1
            block.y = -this.settings.blockSize * (this.blocks.length + this._height)
            this._container.addChild(block)
            this.blocks.push(block)
        })
    }
    subsscribeOnGameOver(listener: () => any) {
        this.gameOverListeners.push(listener);
    }

    get container() {
        return this._container
    }
    moveToHeight(height: number) {
        if (height == this._height) return
        if (this._height > height) {
            console.log('falling', this._height, height);

            this._height = height
            this.animatedDrop()
        }
    }
    collide(height: number, currentColumn: Container) {
        if (this._height < height) {
            console.log('rising', this._height, height);

            for (let i = this._height; i < height; i++) {
                // bug: if block is destroyed while falling, game freezes
                const shifted = this.blocks.shift()
                if (!shifted) {
                    this.onGameOver();
                    return
                }
                let filter = new ColorMatrixFilter()
                filter.matrix = [
                    1, 0, 0, 0, 1,
                    0, 1, 0, 0, 1,
                    0, 0, 1, 0, 1,
                    0, 0, 0, 1, 0
                ];
                currentColumn.addChild(shifted)
                shifted.filters = [filter]
                gsap.to(filter.matrix, {
                    4: 0,
                    9: 0,
                    14: 0,
                    duration: .2,
                    stagger: {
                        onComplete: () => { shifted.filters = [] }
                    }
                })
            }

            this._height = height
            // set character y also
        }

    }

    private animatedDrop() {
        let onAnimationCompleted: (whatever: any) => any
        this.animationRunning = Promise.all([this.animationRunning, new Promise(r => onAnimationCompleted = r)])
        this.blocks.forEach((block, i) => {
            setTimeout(() => {
                gsap.to(block, {
                    y: -this.settings.blockSize * (i + this._height),
                    ease: Power2.easeInOut,
                    duration: this.settings.dropTime,
                    stagger: {
                        onComplete: () => {
                            onAnimationCompleted(0)
                        }
                    }
                })
            }, i * this.settings.dropDelay)
        })
    }
    private onGameOver() {
        this.gameOverListeners.forEach(listener => listener())
    }
}