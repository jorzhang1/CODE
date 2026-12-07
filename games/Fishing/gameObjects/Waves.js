class Waves extends GameObject {
    constructor() {
        super("Waves", [], "fish")

        this.addComponent(new Polygon(), {
            fillStyle: "rgba(255, 255, 255, 0.7)",
            points: [
                new Vector2(20, 160), new Vector2(170, 145),
                new Vector2(320, 160), new Vector2(170, 175)
            ]
        })

        this.addComponent(new Polygon(), {
            fillStyle: "rgba(255, 255, 255, 0.55)",
            points: [
                new Vector2(420, 290), new Vector2(560, 275),
                new Vector2(700, 290), new Vector2(560, 305)
            ]
        })

        this.addComponent(new Polygon(), {
            fillStyle: "rgba(255, 255, 255, 0.45)",
            points: [
                new Vector2(920, 210), new Vector2(1060, 195),
                new Vector2(1200, 210), new Vector2(1060, 225)
            ]
        })
    }
}
