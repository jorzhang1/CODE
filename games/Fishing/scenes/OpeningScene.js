class OpeningScene extends Scene {
    constructor() {
        super()
        const openingSceneGameObject = new GameObject("Opening Scene Controller")
        openingSceneGameObject.addComponent(new OpeningSceneController())
        this.instantiate(openingSceneGameObject)

        const titleCard = new GameObject("Title Card", [], "UI")
        titleCard.addComponent(new TextLabel(), {
            text: "FISHING GAME",
            font: "72px Fredoka",
            fillStyle: "rgb(20, 78, 120)"
        })
        titleCard.addComponent(new TextLabel(), {
            text: "Press Space to play",
            font: "30px Fredoka",
            fillStyle: "rgb(20, 78, 120)",
            offset: new Vector2(75, 55)
        })
        this.instantiate(titleCard, new Vector2(500, 100))
        openingSceneGameObject.titleCard = titleCard

        let person = this.instantiate(new Person(), new Vector2(-400, -250))
        let rod = this.instantiate(new FishingRod(), new Vector2(-410, -250))
        let boat = this.instantiate(new Boat(), new Vector2(-400, -200))
        openingSceneGameObject.person = person
        openingSceneGameObject.rod = rod
        openingSceneGameObject.boat = boat
        this.instantiate(new Decoration())
        this.instantiate(new Water(), new Vector2(-750, -150))
        this.instantiate(new Sun(), new Vector2(450, -300))
        
        this.instantiate(new Wind(), new Vector2(-750, -150))
        this.instantiate(new Waves(), new Vector2(-750, -150))
    }
}
