import { Application } from "pixi.js";

export default class App {
    private app: Application
    constructor() {
        this.app = new Application()
        this.appendCanvas()
        this.applyResize()
    }
    get pixiApplication() {
        return this.app
    }

    private appendCanvas() {
        document.body.appendChild(this.app.view as any);
    }
    private applyResize() {
        this.app.renderer.resize(window.innerWidth, window.innerHeight)
        window.addEventListener('resize', (ev) => {
            this.app.renderer.resize(window.innerWidth, window.innerHeight)
        })
    }
}