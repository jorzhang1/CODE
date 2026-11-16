class ClickFishController extends Component {
    start() {
        this.timeRemaining = 5
        this.finished = false
        this.mouseFish = instantiate(new MouseFish(), new Vector2(-200, -50))
        this.countdown = instantiate(new Countdown(), new Vector2(-80, -150))

        this.text = new GameObject("ClickFishText", [], "minigame")
        this.text.addComponent(new Textlabel(), {
            text: "Click the fish!",
            font: "28px Fredoka"
        })
        instantiate(this.text, new Vector2(-100, -200))
    }

    update() {
        if (this.finished) {
            return
        }

        this.timeRemaining -= Time.deltaTime
        this.countdown.getComponent(Textlabel).text =
            Math.ceil(this.timeRemaining) + " seconds"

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
            winText.getComponent(Textlabel).text =
                winText.phrase + " +$" + this.gameObject.fishObject.value
        } else {
            this.gameObject.fishObject.getComponent(FishController).caught = false
            this.gameObject.hookController.fishingState = true
            instantiate(new LoseText(), new Vector2(0, 0))
        }
    }
}
