class Arrow extends GameObject {
    constructor() {
        super("Arrow", [], "minigame")
        this.addComponent(new Polygon(), {
            fillStyle: "rgb(0,0,0)",
            points: [
                new Vector2(0, 0),
                new Vector2(0, -50),
                new Vector2(-20, -50),
                new Vector2(10, -70),
                new Vector2(40, -50),
                new Vector2(20, -50),
                new Vector2(20, 0),
                new Vector2(0, 0),
            ]
        })
    }
}