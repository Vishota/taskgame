import Loadable from './Loadable';
import gsap from 'gsap';
import App from './App';

export default class Game {
    private _app: App;

    constructor(app: App) {
        this._app = app
        this.useGsapTicker()
    }

    load(target: Loadable) {
        target.load(this._app)
    }

    get app() {
        return this._app;
    }

    private useGsapTicker() {
        this._app.pixiApplication.ticker.stop()
        gsap.ticker.add(() => {
            this._app.pixiApplication.ticker.update();
        });
    }
}