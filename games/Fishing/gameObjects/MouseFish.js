class MouseFish extends GameObject {
    constructor() {
        super("MouseFish", [], "minigame")
        this.addComponent(new Polygon(), {
            fillStyle: "orange",
            points: [
                new Vector2(-20, 0),
                new Vector2(0, -15),
                new Vector2(20, 0),
                new Vector2(0, 15)
            ]
        })
        this.addComponent(new Collider())
        this.addComponent(new MouseFishController())
    }
}
