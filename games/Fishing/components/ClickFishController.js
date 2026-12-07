class ClickFishController extends Component {
    start() {
        this.timeRemaining = 3
        this.finished = false
        this.spawnPosition = new Vector2(Math.random() * 1000 + -500, Math.random() * 500 + -200)
        this.mouseFish = instantiate(new MouseFish(), this.spawnPosition)
        this.countdown = instantiate(new Countdown(), new Vector2(0, -150))

        this.text = new GameObject("ClickFishText", [], "minigame")
        this.text.addComponent(new TextLabel(), {
            text: "Click the fish!",
            font: "28px Fredoka"
        })
        instantiate(this.text, new Vector2(0, -200))
    }

    update() {
        if (this.finished) {
            return
        }

        this.timeRemaining -= Time.deltaTime
        this.countdown.getComponent(TextLabel).text = Math.ceil(this.timeRemaining) + " seconds"

        if (this.mouseFish.getComponent(MouseFishController).clicked) {
            this.finish(true)
        } else if (this.timeRemaining <= 0) {
            this.finish(false)
        }
    }

    finish(success) {
        this.finished = true
        this.gameObject.destroy()
        this.mouseFish.destroy()
        this.countdown.destroy()
        this.text.destroy()

        if (success) {
            Globals.money += this.gameObject.fishObject.value
            this.gameObject.fishObject.destroy()
            this.gameObject.hookController.fishingState = true

            let winText = instantiate(new WinText(), new Vector2(0, 0))
            winText.getComponent(TextLabel).text = winText.phrase + " +$" + this.gameObject.fishObject.value
        } else {
            this.gameObject.fishObject.getComponent(FishController).caught = false
            this.gameObject.hookController.fishingState = true
            instantiate(new LoseText(), new Vector2(0, 0))
        }
    }
}
