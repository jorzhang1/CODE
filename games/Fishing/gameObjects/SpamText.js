class SpamText extends GameObject {
    constructor() {
        super("SpamText", [], "minigame")
        this.addComponent(new TextLabel(), {text:"TAP SPACE!"})
        this.addComponent(new SpamTextController())
    }
}