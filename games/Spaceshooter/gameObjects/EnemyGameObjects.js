class BTDoNothing {
    update(gameObject) {
        return BehaviorTree.RUNNING
    }
    reset() { }
}

class BTFire {
    update(gameObject) {
        instantiate(new EnemyLaserGameObject(), gameObject.transform.position.clone())
        return BehaviorTree.SUCCEEDED
    }
    reset() { }
}

class BTFireBurst {
    constructor(numberOfShots, delayBetweenShots) {
        this.numberOfShots = numberOfShots
        this.delayBetweenShots = delayBetweenShots
        this.reset()
    }

    update(gameObject) {
        if (Time.time < this.nextShotTime) {
            return BehaviorTree.RUNNING
        }

        instantiate(new EnemyLaserGameObject(), gameObject.transform.position.clone())
        this.shotsFired++
        this.nextShotTime = Time.time + this.delayBetweenShots

        if (this.shotsFired >= this.numberOfShots) {
            return BehaviorTree.SUCCEEDED
        }

        return BehaviorTree.RUNNING
    }

    reset() {
        this.shotsFired = 0
        this.nextShotTime = Time.time
    }
}

class BTFireSpread {
    constructor(numberOfShots, horizontalSpread, delayBetweenShots) {
        this.numberOfShots = numberOfShots
        this.horizontalSpread = horizontalSpread
        this.delayBetweenShots = delayBetweenShots
        this.reset()
    }

    update(gameObject) {
        if (Time.time < this.nextShotTime) {
            return BehaviorTree.RUNNING
        }

        const laser = instantiate(new EnemyLaserGameObject(), gameObject.transform.position.clone())
        const middleShot = (this.numberOfShots - 1) / 2
        laser.getComponent(EnemyLaserController).horizontalSpeed =
            (this.shotsFired - middleShot) * this.horizontalSpread

        this.shotsFired++
        this.nextShotTime = Time.time + this.delayBetweenShots

        if (this.shotsFired >= this.numberOfShots) {
            return BehaviorTree.SUCCEEDED
        }

        return BehaviorTree.RUNNING
    }

    reset() {
        this.shotsFired = 0
        this.nextShotTime = Time.time
    }
}

class BTMove {
    constructor(speed, duration) {
        this.speed = speed
        this.duration = duration
        this.reset()
    }

    update(gameObject) {
        if (Time.time > this.startTime + this.duration) {
            return BehaviorTree.SUCCEEDED
        }

        gameObject.transform.position.x += this.speed * Time.deltaTime
        return BehaviorTree.RUNNING
    }
    reset() {
        this.startTime = Time.time
    }
}

class EnemyGameObject extends GameObject {
    constructor() {
        super("Enemy", ["Enemy"], "ships")
        this.addComponent(new Polygon(), { fillStyle: "green", points: Assets.triangle })
        this.addComponent(new Health(), { health: 2 })
        this.addComponent(new Collider())

        const behaviorTree = new BehaviorTree()


        const movementSequence = new BTSequence([
            new BTMove(-180, 1.4),
            new BTMove(360, 2.8),
            new BTMove(-180, 1.4),
            new BTWait(0.4)
        ])

        const attackSequence = new BTSequence([
            new BTWait(0.6),
            new BTFireBurst(3, 0.15),
            new BTWait(0.8),
            new BTFireBurst(5, 0.08),
            new BTWait(1.1)
        ])

        behaviorTree.root = new BTParellel([movementSequence, attackSequence])

        this.addComponent(behaviorTree)
    }
}

class BossController extends Component {
    update() {
        if (this.gameObject.getComponent(Health).health <= 0) {
            this.gameObject.destroy()
        }
    }
}

class BossEnemyGameObject extends GameObject {
    constructor() {
        // Keeping the name "Enemy" lets the existing LevelController know the boss is alive.
        super("Enemy", ["Enemy", "Boss"], "ships")
        this.addComponent(new Polygon(), { fillStyle: "purple", points: Assets.triangle })
        this.transform.scale = new Vector2(3, 3)
        this.addComponent(new Health(), { health: 25 })
        this.addComponent(new Collider())
        this.addComponent(new BossController())

        const behaviorTree = new BehaviorTree()

        const movementSequence = new BTSequence([
            new BTMove(-110, 0.8),
            new BTMove(220, 1.6),
            new BTMove(-220, 1.6),
            new BTMove(110, 0.8),
            new BTWait(0.25)
        ])

        const attackSequence = new BTSequence([
            new BTWait(0.7),
            new BTFireSpread(5, 90, 0.07),
            new BTWait(0.5),
            new BTFireBurst(6, 0.08),
            new BTWait(0.7),
            new BTFireSpread(7, 60, 0.1),
            new BTWait(1.1)
        ])

        behaviorTree.root = new BTParellel([movementSequence, attackSequence])
        this.addComponent(behaviorTree)
    }
}
