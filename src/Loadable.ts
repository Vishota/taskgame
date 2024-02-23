import App from "./App";

export default interface Loadable {
    load(app: App): void;
}