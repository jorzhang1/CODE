class UiButton extends RectGameObject {
    constructor() {
        super("UiButton", [], "UI")
        this.addComponent(new Polygon(), {fillStyle: 'green', points: Assets.square, alpha: 0.5})
        //this.addComponent(new Collider())
        //this.addComponent(new RigidBody())
        //this.addComponent(new UiButtonController)
        //this.transform.scale = new Vector2(1,1)
        this.transform.useLetterBoxing = true
    }
}
