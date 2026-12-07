class ClosingScene extends Scene {
    constructor() {
        super("white")
        const closingSceneGameObject = new GameObject("Closing Scene Controller")
        closingSceneGameObject.addComponent(new ClosingSceneController())

    }
}
