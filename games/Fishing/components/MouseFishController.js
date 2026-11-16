class MouseFishController extends Component {
    start() {
        this.clicked = false
        this.direction = 1
    }

    update() {
        this.transform.position.x += 150 * this.direction * Time.deltaTime

        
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
