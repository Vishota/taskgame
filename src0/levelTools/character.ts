import { Application, Container, DisplayObject, Sprite, Texture } from "pixi.js";
import gsap, { Power2, Elastic } from 'gsap';
import { BLOCKS_ON_SCREEN, BLOCK_BASIC_SIZE } from "./common";
import { delay } from '../misc'

type CharacterDescription = {
    characterTexture: Texture,
    placedBlockTexture: Texture,
    ongameover: () => any,
    xBlock: number,
    initialHeight: number
}

export function initCharacter(app: Application, characterDescription: CharacterDescription): {
    addBlock: () => any,
    //pause: () => any,
    //resume: () => any,
    updateHeight: (height: number) => any
} {
    const characterElements = createCharacter(characterDescription)
    const { container, character, characterContainer } = characterElements
    const { updateHeight, addBlock } = initCharacterPhysics(characterElements, characterDescription)
    addCharacterAnimation(character)

    app.stage.addChild(container)

    updateHeight(characterDescription.initialHeight)

    return {
        addBlock,
        updateHeight
    }
}

function createCharacter(characterDescription: CharacterDescription) {
    const container = new Container();
    const character = new Sprite(characterDescription.characterTexture);
    const characterContainer = new Container()

    container.addChild(characterContainer)
    characterContainer.addChild(character)

    character.anchor.y = 1
    container.x = characterDescription.xBlock * BLOCK_BASIC_SIZE
    character.height = character.width = BLOCK_BASIC_SIZE

    return {
        container,
        character,
        characterContainer
    }
}

function initCharacterPhysics(characterElements: ReturnType<typeof createCharacter>, characterDescription: CharacterDescription) {
    const { container, character, characterContainer } = characterElements
    let blocksUnderCharacter:DisplayObject[] = [];
    let height = characterDescription.initialHeight;
    container.y = window.innerHeight + .5 * BLOCK_BASIC_SIZE

    characterContainer.y = - (height + blocksUnderCharacter.length) * BLOCK_BASIC_SIZE

    function updateHeight(newHeight: number) {
        const delta = newHeight - height;
        if (!delta) return
        height = newHeight
        if (delta < 0) {
            const fallingContainers = container.children.sort((a, b) => b.y - a.y)
            fallingContainers.forEach(async (c, i) => {
                await delay(i * 100)
                gsap.to(c, {
                    y: c.y - BLOCK_BASIC_SIZE * delta,
                    duration: .5,
                    ease: Power2.easeInOut
                }) // should be cancelled if block added while falling
            })
        }
        else {
            if(delta > blocksUnderCharacter.length) {
                characterDescription.ongameover()
                return;
            }
            container.removeChild()
            for(let i = 0; i < delta; i++) {
                container.removeChild(blocksUnderCharacter[0])
                blocksUnderCharacter.shift()
            }
        }
    }
    function addBlock() {
        if (blocksUnderCharacter.length + height >= BLOCKS_ON_SCREEN - 2) return
        const newBlock = new Sprite(characterDescription.placedBlockTexture)
        newBlock.width = BLOCK_BASIC_SIZE
        newBlock.y = - (height + blocksUnderCharacter.length) * BLOCK_BASIC_SIZE
        newBlock.anchor.y = 1
        blocksUnderCharacter.push(newBlock)
        characterContainer.y = - (height + blocksUnderCharacter.length) * BLOCK_BASIC_SIZE
        gsap.fromTo(newBlock, { height: 0 }, { height: BLOCK_BASIC_SIZE, duration: .3, ease: Elastic.easeOut })
        container.addChild(newBlock)
    }
    
    return {
        addBlock,
        updateHeight
    }
}

function addCharacterAnimation(character: Sprite) {
    gsap.fromTo(character, {
        y: 0
    }, {
        y: - BLOCK_BASIC_SIZE / 5,
        repeat: -1,
        yoyo: true,
        duration: .2
    })
}