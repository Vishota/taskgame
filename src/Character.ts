/**
 * bug: pits 1 block wide (and any in which the blocks do not have time to fall) do not work correctly for now
 */

import gsap, { Power2, Elastic } from "gsap";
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
    private character = new Container();
    private gameOverListeners: (() => any)[] = []
    private animationRunning = new Promise(r => { r(1) })

    constructor(settings: CharacterSettings) {
        this._container = new Container
        this.settings = settings
        this.initCharacter()
        this._height = settings.initialHeight
    }

    addBlock() {
        if(this.blocks.length + this._height >= this.settings.maxBlocks - 1) return
        this.animationRunning.then(() => {
            const block = new Sprite(this.settings.blockTexture)
            block.height = block.width = this.settings.blockSize
            block.anchor.y = 1
            block.y = -this.settings.blockSize * (this.blocks.length + this._height)
            this._container.addChild(block)
            gsap.fromTo(block, { height: 0 }, { height: this.settings.blockSize, duration: .3, ease: Elastic.easeOut })
            this.blocks.push(block)
            this.updateCharacterPosition()
        })
    }
    subsscribeOnGameOver(listener: () => any) {
        this.gameOverListeners.push(listener);
    }

    get container() {
        return this._container
    }
    moveToHeight(height: number) {
        this.updateCharacterPosition()
        if (height == this._height) return
        if (this._height > height) {
            this._height = height
            this.animatedDrop()
        }
    }
    collide(height: number, currentColumn: Container) {
        if (this._height < height) {
            for (let i = this._height; i < height; i++) {
                // bug: if block is destroyed while falling, game freezes
                const shifted = this.blocks.shift()
                if (!shifted) {
                    console.log('game over :(');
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
                shifted.zIndex = -1
                shifted.parent.sortChildren()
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
        }

    }

    private animatedDrop() {
        let animationPromises: Promise<any>[] = [];
        ([...this.blocks, this.character]).forEach((block, i) => {
            let currentAnimationCompleted: (whatever: any) => any;
            const animationPromise = new Promise(r => { currentAnimationCompleted = r })
            animationPromises.push(animationPromise)
            setTimeout(() => {
                gsap.to(block, {
                    y: -this.settings.blockSize * (i + this._height),
                    ease: Power2.easeInOut,
                    duration: this.settings.dropTime,
                    stagger: {
                        onComplete: () => {
                            currentAnimationCompleted(0)
                        }
                    }
                })
            }, i * this.settings.dropDelay * 1000)
        })
        this.animationRunning = Promise.all([this.animationRunning, ...animationPromises])
    }
    private initCharacter() {
        const sprite = new Sprite(this.settings.characterTexture)
        console.log(this.settings.characterTexture);
        
        sprite.anchor.y = 1
        sprite.height = sprite.width = this.settings.blockSize
        gsap.fromTo(sprite, {
            y: 0
        }, {
            y: -this.settings.blockSize / 5,
            repeat: -1,
            yoyo: true,
            duration: .2
        })
        this.character.addChild(sprite)
        this.container.addChild(this.character)
        console.log(this.character);
    }
    private onGameOver() {
        this.gameOverListeners.forEach(listener => listener())
    }
    private updateCharacterPosition() {
        gsap.to(this.character, {
            y: -this.settings.blockSize * (this.blocks.length + this._height),
            ease: 'none',
            duration: .02
        })
    }
}