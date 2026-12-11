class LootCatalog {
    static items = [
        {
            id: "blue_boat",
            name: "Blue Boat",
            type: "boatSkin",
            rarity: "common",
            color: "rgb(26, 218, 215)",
            weight: 60
        },
        {
            id: "coral_boat",
            name: "Coral Boat",
            type: "boatSkin",
            rarity: "uncommon",
            color: "rgb(172, 78, 212)",
            weight: 17
        },
        {
            id: "gold_rod",
            name: "Golden Rod",
            type: "rodSkin",
            rarity: "rare",
            color: "rgb(224, 222, 122)",
            weight: 3
        },
        {
            id: "red_rod",
            name: "Red Rod",
            type: "rodSkin",
            rarity: "common",
            color: "rgb(215, 46, 46)",
            weight:5
        },
        {
            id: "blue_character",
            name: "Blue Character",
            type: "characterSkin",
            rarity: "common",
            color: "rgb(76, 156, 255)",
            weight: 30
        },
        {
            id: "pink_character",
            name: "Pink Character",
            type: "characterSkin",
            rarity: "uncommon",
            color: "rgb(255, 120, 184)",
            weight: 15
        },
        {
            id: "gold_hook",
            name: "Golden Hook",
            type: "hookSkin",
            rarity: "rare",
            color: "rgb(255, 202, 64)",
            weight: 5
        },
        {
            id: "purple_hook",
            name: "Purple Hook",
            type: "hookSkin",
            rarity: "uncommon",
            color: "rgb(164, 92, 255)",
            weight: 12
        }
    ]

    static getRandomItem() {
        let total = 0
        for (const item of this.items) {
            total += item.weight
        }
        let randomNum = Math.random() * total + 0
        for (const item of this.items) {
            randomNum -= item.weight
            if (randomNum < 0) {
                return item
            }

        }
    }
}
