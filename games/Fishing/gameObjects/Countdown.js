class Countdown extends GameObject {
    constructor() {
        super("Countdown", [], "minigame")
        this.addComponent(new TextLabel(), { fillStyle: "black", font: "32px Fredoka" })
    }
}