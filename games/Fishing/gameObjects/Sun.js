class Sun extends GameObject {
    constructor() {
        super("Sun", [], "background")
        this.addComponent(new Polygon(), {
            fillStyle: "rgb(251, 255, 0)",
            points: [
                new Vector2(0, -10),
                new Vector2(6, -8),
                new Vector2(9, -3),
                new Vector2(10, 3),
                new Vector2(6, 8),
                new Vector2(1, 10),
                new Vector2(-5, 8),
                new Vector2(-9, 4),
                new Vector2(-10, -2),
                new Vector2(-6, -8),
                new Vector2(0, -10)
            ]
        })        
        //this.addComponent(new Collider())
        //this.addComponent(new RigidBody())
        //this.addComponent(new SunController)
        this.transform.scale = new Vector2(10,10)
    }
}
