import Player from "./Player.js";

export default class MainScene extends Phaser.Scene {
    constructor() {
        super("MainScene");
    }

    preload() {
        Player.preload(this);
        this.load.image('tiles', 'assets/images/RPG Nature Tileset.png');
        this.load.tilemapTiledJSON('map', 'assets/images/map.json');
    }

    create() {
        const map = this.make.tilemap({key:'map'});
        const tileset = map.addTilesetImage('RPG Nature Tileset', 'tiles');
        const layer1 = map.createLayer('Calque de Tuiles 1', tileset, 0, 0);
         const layer2 =map.createLayer('Calque de Tuiles 2', tileset, 0, 0);

         layer1.setCollisionByProperty({collides:true});
         this.matter.world.convertTilemapLayer(layer1);

        // Définir le personnage (sprite)
        this.player1 = new Player({scene:this, x:100, y:100, texture:'link', frame:'link_idle_down_1'});
        this.player2 = new Player({scene:this, x:200, y:200, texture:'link', frame:'link_idle_down_1'});

        this.player1.inputKeys = this.input.keyboard.addKeys({
            up:Phaser.Input.Keyboard.KeyCodes.Z,
            down:Phaser.Input.Keyboard.KeyCodes.S,
            left:Phaser.Input.Keyboard.KeyCodes.Q,
            right:Phaser.Input.Keyboard.KeyCodes.D
        });

        // Désactive la rotation du sprite
        this.player1.setFixedRotation();
        this.player2.setFixedRotation();
    }

    update() {
        this.player1.update();
    }
}