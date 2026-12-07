class Level02 extends Scene {
    constructor() {
        super("black")
        this.instantiate(new BossEnemyGameObject(), new Vector2(150, 50), Math.PI)
        this.instantiate(new LevelControllerGameobject())
    }
}
