import { Application, Sprite, Texture } from "pixi.js"

export async function addBackground(app: Application, texture: Texture) {
    const background = new Sprite(texture)
    background.x = background.y = 0

    background.height = window.innerHeight;
    background.width = window.innerWidth;

    window.addEventListener('resize', () => {
        background.height = window.innerHeight;
        background.width = window.innerWidth;
    })

    app.stage.addChild(background)
}