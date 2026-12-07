class EnemyLaserController extends Component {
    horizontalSpeed = 0

    update() {
        this.transform.position.x += Time.deltaTime * this.horizontalSpeed
        this.transform.position.y += Time.deltaTime * 400
        
        if (this.transform.position.y > 1000) {
            this.gameObject.destroy()
        }
    }
}
