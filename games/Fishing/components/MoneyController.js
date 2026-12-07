class MoneyController extends Component {
    update() { 
        this.gameObject.getComponent(TextLabel).text = "$" + Globals.money
    }
}