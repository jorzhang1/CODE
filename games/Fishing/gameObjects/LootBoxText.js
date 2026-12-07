class LootBoxText extends GameObject {
    constructor() {
        super("LootBoxText", [], "UI")

        this.addComponent(new TextLabel(), { text: "Press J to unlock", fillStyle: "black", font: "32px Fredoka" })
    }
}