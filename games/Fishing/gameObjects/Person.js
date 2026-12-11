class Person extends GameObject {
    constructor() {
        super("Person", [], "player")
        this.addComponent(new PersonController())
        let characterColor = "rgb(222, 217, 187)"

        for (const item of LootCatalog.items) {
            if (item.id == Globals.equippedCharacterSkinId) {
                characterColor = item.color
            }
        }

        this.addComponent(new Polygon(), {
            fillStyle: characterColor, points: [
                new Vector2(-15, 20),
                new Vector2(15, 20),
                new Vector2(15, -20),
            ]
        })
    }
}
