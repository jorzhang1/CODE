class ShopItemController extends Component {
    onMouseOver() {
        if (!Input.mouseButtonsDownThisFrame.includes(0)) {
            return
        }

        const shopControllerObject = GameObject.findGameObjectsByType(ShopController)[0]
        const shopController = shopControllerObject.getComponent(ShopController)

        if (!shopController.opening) {
            shopController.cycleEquipment(this.type, this.equippedIdName)
        }
    }
}
