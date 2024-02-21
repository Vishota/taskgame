import { Application } from "pixi.js";
import exampleLevel from "./levels/exampleLevel";
import gsap from 'gsap';

export default async () => {
    const app = new Application();
    useGsap(app)
    appendCanvas(app);
    applyResize(app);
    exampleLevel(app);
}


function useGsap(app: Application) {
    app.ticker.stop();
    gsap.ticker.add(() => {
        app.ticker.update();
    });
}
function appendCanvas(app: Application) {
    document.body.appendChild(app.view as any);
}
function applyResize (app: Application) {
    app.renderer.resize(window.innerWidth, window.innerHeight)
    window.addEventListener('resize', (ev) => {
        app.renderer.resize(window.innerWidth, window.innerHeight)
    })
}