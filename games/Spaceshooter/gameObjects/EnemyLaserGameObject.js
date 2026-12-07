class EnemyLaserGameObject extends GameObject {
    constructor() {
        super("EnemyLaser", [], "lasers")
        this.addComponent(new EnemyLaserController())
        this.addComponent(new Polygon(), {
            fillStyle: "white", points: Assets.triangle
        })
        this.transform.scale = new Vector2(.5, .5)
        this.addComponent(new Collider())
    }
}