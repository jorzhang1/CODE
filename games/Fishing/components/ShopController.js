class ShopController extends Component {
    start() {
        this.opening = false
        this.refreshEquipped()
    }

    refreshEquipped() {
        let shop = SceneManager.currentScene
        let characterColor = "rgb(222, 217, 187)"
        let boatColor = "rgb(139, 89, 51)"
        let rodColor = "rgba(114, 205, 134, 0.9)"
        let hookColor = "rgb(0, 0, 0)"

        for (const item of LootCatalog.items) {
            if (item.id == Globals.equippedCharacterSkinId) {
                characterColor = item.color
            }
            if (item.id == Globals.equippedBoatSkinId) {
                boatColor = item.color
            }
            if (item.id == Globals.equippedRodSkinId) {
                rodColor = item.color
            }
            if (item.id == Globals.equippedHookSkinId) {
                hookColor = item.color
            }
        }
        shop.character.getComponent(Polygon).fillStyle = characterColor
        shop.boat.getComponent(Polygon).fillStyle = boatColor
        shop.rod.getComponent(Polygon).fillStyle = rodColor
        shop.hook.getComponent(Polygon).fillStyle = hookColor
    }
    
    getAvailableItems(type) {
        let availableItems = [null]
        for (const item of LootCatalog.items) {
            if (item.type == type && Globals.lootObtained.includes(item.id)) {
                availableItems.push(item.id)
            }
        }
        return availableItems
    }

    cycleEquipment(type, equippedIdName) {
        let availableItems = this.getAvailableItems(type)
        let currentIndex = availableItems.indexOf(Globals[equippedIdName])
        let nextIndex = (currentIndex + 1) % availableItems.length
        Globals[equippedIdName] = availableItems[nextIndex]

        console.log("Equipped " + type + ": " + Globals[equippedIdName])
        this.refreshEquipped()
    }

    update() {
        if (Globals.crateCount > 0) {
            if (Input.keysDownThisFrame.includes("KeyO") && this.opening == false) {
                this.opening = true
                instantiate(new LootBoxGameObject())
                Globals.crateCount -= 1
                let crateCountText = GameObject.find("crateCount")
                crateCountText.getComponent(TextLabel).text = Globals.crateCount + " crates"
            }
        }

        if (Input.keysDownThisFrame.includes("KeyB") && this.opening == false) {
            if (Globals.money >= Globals.cratePrice) {
                Globals.money -= Globals.cratePrice
                Globals.crateCount += 1
                let crateCountText = GameObject.find("crateCount")
                crateCountText.getComponent(TextLabel).text = Globals.crateCount + " crates"
            } else {

            }
        }
    }
}
