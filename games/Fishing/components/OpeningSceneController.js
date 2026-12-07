class OpeningSceneController extends Component {
    start() {
        this.isTransitioning = false
    }

    update() {
        if (!this.isTransitioning && Input.keysDownThisFrame.includes("Space")) {
            this.isTransitioning = true
            this.gameObject.titleCard.destroy()
        }

        if (this.isTransitioning) {
            this.gameObject.boat.transform.position.x += 500 * Time.deltaTime
            this.gameObject.rod.transform.position.x += 500 * Time.deltaTime
            this.gameObject.person.transform.position.x += 500 * Time.deltaTime

            if (this.gameObject.boat.transform.position.x > 700) {
                SceneManager.loadScene(OceanScene)
            }
        }
    }
}
