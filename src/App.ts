import { Application } from "pixi.js";

export default class App {
    private _app: Application
    constructor() {
        this._app = new Application()
        this._appendCanvas()
        this._applyResize()
    }
    get pixiApplication() {
        return this._app
    }

    private _appendCanvas() {
        document.body.appendChild(this._app.view as any);
    }
    private _applyResize () {
        this._app.renderer.resize(window.innerWidth, window.innerHeight)
        window.addEventListener('resize', (ev) => {
            this._app.renderer.resize(window.innerWidth, window.innerHeight)
        })
    }
}