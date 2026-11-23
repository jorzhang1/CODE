class MouseFishController extends Component {
    start() {
        this.clicked = false
        this.direction = 1
        this.size = 0
        this.scaleX = 1
        this.scaleY = 1
        this.growing = false
        this.speed = 1000
    }

    update() {
        this.transform.position.x += this.speed * this.direction * Time.deltaTime

        if (this.growing = false) {
            this.growing = true
            while (this.size < 1) {
                this.size += 0.1
                this.scaleX += 0.1
                this.scaleY += 0.1
                this.gameObject.transform.scale = new Vector2(this.scaleX, this.scaleY)
            }
        }

        if (this.growing = true) {
            this.growing = false
            while (this.size < 1) {
                this.size += 0.1
                this.scaleX += 0.1
                this.scaleY += 0.1
                this.gameObject.transform.scale = new Vector2(this.scaleX, this.scaleY)
            }
        }


        if (this.transform.position.x > 200) {
            this.direction = -1
        }

        if (this.transform.position.x < -200) {
            this.direction = 1
        }
    }

    onMouseOver() {
        if (Input.mouseButtonsDownThisFrame.includes(0)) {
            this.clicked = true
        }
    }
}
