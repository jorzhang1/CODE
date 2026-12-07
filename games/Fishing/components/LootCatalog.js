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
        /* {
            id: "hook",
            name:,
            type:,
            rarity:,
            color:,
            weight:5
        },
        {
            id:,
            name:,
            type:,
            rarity:,
            color:,
            weight:10
        } */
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