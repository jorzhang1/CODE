class QuickTimeController extends Component {
    start() {
        this.finished = false
        this.currentIndex = 0
        this.arrowKeys = [
            "ArrowUp",
            "ArrowDown",
            "ArrowLeft",
            "ArrowRight"
        ]
        this.code = []

        // generates a random sequence of arrow key inputs
        for (let i = 0; i < 5; i++) {
            let randomIndex = Math.floor(Math.random() * this.arrowKeys.length)
            this.code.push(this.arrowKeys[randomIndex])
        }

        // generates the physical arrows for said inputs
        this.arrows = []
        for (let i = 0; i < this.code.length; i++) {
            let arrow = instantiate(new Arrow(), new Vector2(-200 + i * 100, 0))
            arrow.transform.rotation = this.getArrowRotation(this.code[i])
            this.arrows.push(arrow)
        }
    }

    update() {
        if (this.finished) {
            return
        }
        for (const key of Input.keysDownThisFrame) {
            if (!this.arrowKeys.includes(key)) {
                continue
            }
            if (key == this.code[this.currentIndex]) {
                this.arrows[this.currentIndex]
                    .getComponent(Polygon).fillStyle = "green"
                this.currentIndex++
                if (this.currentIndex == this.code.length) {
                    this.finish(true)
                }
            } else {
                this.finish(false)
            }
            return
        }
    }

    getArrowRotation(key) {
        if (key == "ArrowUp") return 0
        if (key == "ArrowRight") return 90 * Math.PI
        if (key == "ArrowDown") return 180 * Math.PI
        if (key == "ArrowLeft") return 270 * Math.PI
    }

    finish(success) {
        this.finished = true
        this.gameObject.destroy()

        for (const arrow of this.arrows) {
            arrow.destroy()
        }

        if (success) {
            Globals.money += this.gameObject.fishObject.value
            this.gameObject.fishObject.destroy()
            this.gameObject.hookController.fishingState = true

            let winText = instantiate(new WinText(), new Vector2(0, 0))
            winText.getComponent(TextLabel).text =
                winText.phrase + " +$" + this.gameObject.fishObject.value
        } else {
            this.gameObject.fishObject.getComponent(FishController).caught = false
            this.gameObject.hookController.fishingState = true
            instantiate(new LoseText(), new Vector2(0, 0))
        }
    }
}
