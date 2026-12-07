class Wind extends GameObject {
    constructor() {
        super("Wind", [], "fish")

        this.addComponent(new Polygon(), {
            fillStyle: "rgba(255, 255, 255, 0.45)",
            points: [
                new Vector2(130, 45), new Vector2(300, 45),
                new Vector2(270, 55), new Vector2(180, 55)
            ]
        })

        this.addComponent(new Polygon(), {
            fillStyle: "rgba(255, 255, 255, 0.35)",
            points: [
                new Vector2(830, 110), new Vector2(1050, 110),
                new Vector2(1015, 120), new Vector2(875, 120)
            ]
        })
    }
}
