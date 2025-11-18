export default class Player extends Phaser.Physics.Matter.Sprite {

    constructor(data) {
        // Récupération des paramètres dans des variables
        let{scene, x, y, texture, frame} = data;
        // Appel au constructeur de la classe parent "Sprite"
        super(scene.matter.world, x, y, texture, frame);
        
        this.setScale(0.25);
        
        // Ajouter le sprite dans la scène
        this.scene.add.existing(this);

        // Création d'un collisionneur circulaire
        const {Body, Bodies} = Phaser.Physics.Matter.Matter;
        let playerCollider = Bodies.circle(this.x,this.y,12,{isSensor:false, label:'playerCollider'});
        let playerSensor = Bodies.circle(this.x,this.y,24,{isSensor:true, label:'playerSensor'});
        const compoundBody = Body.create({
            parts: [playerCollider, playerSensor],
            frictionAir: 0.35,
        });
        this.setExistingBody(compoundBody);

        /*
         * Création d'une propriété "direction"
         * 1 -> down
         * 2 -> left
         * 3 -> right
         * 4 -> up
         */
        let direction = "down";
        let anim = "idle";
    }

    static preload(scene) {
        // Chargement d'un atlas (clé, tileset, atlas json)
        scene.load.atlas('link','../assets/images/zelda/atlas_anim/link.png','../assets/images/zelda/atlas_anim/link_atlas.json');
        // Chargement de l'animation
        scene.load.animation('link_anim','../assets/images/zelda/atlas_anim/link_anim.json');
    }

    create() {

    }

    update() {
        
        const speed = 5;
        let playerVelocity = new Phaser.Math.Vector2();
        
        // Gérer les déplacement horizontaux et veticaux
        if(this.inputKeys.left.isDown) {
            //this.anims.play('link_walk_left', true);
            playerVelocity.x = -1;
            this.direction = "left";
        } else if(this.inputKeys.right.isDown) {
            //this.anims.play('link_walk_right', true);
            playerVelocity.x = 1;
            this.direction = "right";
        } else if(this.inputKeys.up.isDown) {
            //this.anims.play('link_walk_up', true);
            playerVelocity.y = -1;
            this.direction = "up";
        } else if(this.inputKeys.down.isDown) {
            //this.anims.play('link_walk_down', true);
            playerVelocity.y = 1;
            this.direction = "down";
        }

        this.anims.play('link_' + this.anim + '_'+ this.direction, true);

        console.log("Direction : " + this.direction);

        // Normaliser le vecteur
        playerVelocity.normalize();
        
        // Mise à jour du vecteur position du joueur en fct de la vitesse
        playerVelocity.scale(speed);

        // Déplace le perso à l'écran
        this.setVelocity(playerVelocity.x, playerVelocity.y);

        if(Math.abs(this.velocity.x)>0.1 ||  Math.abs(this.velocity.y)>0.1) {
            this.anim = "walk";
        }
        else {
            this.anim = "idle";
        }
    }

    get velocity() {
        return this.body.velocity;
    }     

}