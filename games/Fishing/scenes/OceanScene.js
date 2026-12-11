class OceanScene extends Scene {
    constructor() {
        super()
        this.instantiate(new Person(), new Vector2(-550, -250))
        this.instantiate(new FishingRod(), new Vector2(-540, -250))
        this.instantiate(new FishSpawner())
        this.instantiate(new Boat(), new Vector2(-550, -200))
        this.instantiate(new Decoration())
        this.instantiate(new MoneyGameObject(), new Vector2(600, -300))
        this.instantiate(new Instructions(), new Vector2(350, 80))
        this.instantiate(new Water(), new Vector2(-750, -150))
        this.instantiate(new Wind(), new Vector2(-750, -150))
        this.instantiate(new Waves(), new Vector2(-750, -150))
        this.instantiate(new Sun(), new Vector2(450, -300))
        this.instantiate(new SceneControllerGameobject(), new Vector2(0, 0))
    }
}
