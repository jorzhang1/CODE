class HookController extends Component {
    start() {
        this.fishingState = true
    }

    onTriggerStay(other, minimumTransformVector) {
        if (other.name == "Crate") {
            if (this.fishingState == true) {
                let text = instantiate(new HookText(), this.transform.position)
                text.getComponent(TextLabel).text = "Press T to catch crate!"
            }

            if (Input.keysDownThisFrame.includes("KeyT") && this.fishingState == true) {
                other.getComponent(CrateController).caught = true
                Globals.crateCount += 1
                other.destroy()
            }
        }
        
        if (other.name == "Fish") {
            if (this.fishingState == true) {
                instantiate(new HookText(), this.transform.position)
            }

            if (Input.keysDown.includes("KeyT") && this.fishingState == true) {
                this.fishingState = false
                let minigames = [QuickTime, ClickFish, Spam]

                let randomIndex = Math.floor(Math.random() * minigames.length)
                let MinigameType = minigames[randomIndex]

                let minigame = instantiate(new MinigameType(), new Vector2(0, 0))
                minigame.fishObject = other
                minigame.hookController = this

                other.getComponent(FishController).caught = true
            }
        }
    }

    update() {
        if (SceneManager.currentScene instanceof ShopScene) {
            return
        }

        if (this.transform.position.y < -100) {
            this.transform.position.y += 300 * Time.deltaTime
        }
        if (this.fishingState == true) {
            if (Input.keysDown.includes("ArrowUp") && this.transform.position.y > -500)
                this.transform.position.y -= 300 * Time.deltaTime
            if (Input.keysDown.includes("ArrowDown") && this.transform.position.y < 300)
                this.transform.position.y += 300 * Time.deltaTime
            if (Input.keysDown.includes("ArrowRight") && this.transform.position.x < 700)
                this.transform.position.x += 300 * Time.deltaTime
            if (Input.keysDown.includes("ArrowLeft") && this.transform.position.x > -700)
                this.transform.position.x -= 300 * Time.deltaTime
        }
    }
}
