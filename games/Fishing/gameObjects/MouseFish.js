class MouseFish extends GameObject {
    constructor() {
        super("MouseFish", [], "minigame")
        this.addComponent(new Polygon(), {
            fillStyle: "orange",
            points: [
                new Vector2(-30, 0),
                new Vector2(0, -20),
                new Vector2(30, 0),
                new Vector2(0, 20)
            ]
        })
        this.addComponent(new Collider())
        this.addComponent(new MouseFishController())
    }
}
