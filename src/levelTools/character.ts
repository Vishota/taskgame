import { Application, Container, Sprite, Texture } from "pixi.js";
import gsap, { Expo, Elastic } from 'gsap';
import { BLOCKS_ON_SCREEN, BLOCK_BASIC_SIZE } from "./common";

type CharacterDescription = {
    characterTexture: Texture,
    placedBlockTexture: Texture,
    ongameover: () => any,
    xBlock: number,
    initialHeight: number
}

export function initCharacter(app: Application, characterDescription: CharacterDescription): {
    addBlock: () => any,
    pause: () => any,
    resume: () => any,
    updateHeight: (height: number) => any
} {
    const characterElements = createCharacter(characterDescription)
    const { container, moved, character, characterContainer } = characterElements
    const { updateHeight, addBlock } = initCharacterPhysics(characterElements, characterDescription)
    addCharacterAnimation(character)

    app.stage.addChild(container)

    updateHeight(characterDescription.initialHeight)

    return {
        addBlock
    } as any
}

function createCharacter(characterDescription: CharacterDescription) {
    const container = new Container();
    const moved = new Container();
    const character = new Sprite(characterDescription.characterTexture);
    const characterContainer = new Container()

    container.addChild(moved);
    moved.addChild(characterContainer)
    characterContainer.addChild(character)

    character.anchor.y = 1
    container.x = characterDescription.xBlock * BLOCK_BASIC_SIZE
    character.height = character.width = BLOCK_BASIC_SIZE

    return {
        container,
        moved,
        character,
        characterContainer
    }
}

function initCharacterPhysics(characterElements: ReturnType<typeof createCharacter>, characterDescription: CharacterDescription) {
    const { container, moved, character, characterContainer } = characterElements
    let blocksUnderCharacter = 0;
    let height = characterDescription.initialHeight;
    container.y = window.innerHeight + .5 * BLOCK_BASIC_SIZE
    function updateHeight(height: number) {
        moved.y = - BLOCK_BASIC_SIZE * height
    }
    function addBlock() {
        if (blocksUnderCharacter + height == BLOCKS_ON_SCREEN - 2) return
        const newBlock = new Sprite(characterDescription.placedBlockTexture)
        newBlock.width = BLOCK_BASIC_SIZE
        newBlock.y = - blocksUnderCharacter * BLOCK_BASIC_SIZE
        newBlock.anchor.y = 1
        blocksUnderCharacter++
        characterContainer.y = - blocksUnderCharacter * BLOCK_BASIC_SIZE
        gsap.fromTo(newBlock, { height: 0 }, { height: BLOCK_BASIC_SIZE, duration: .3, ease: Elastic.easeOut })
        moved.addChild(newBlock)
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