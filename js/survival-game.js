import MainScene from "./MainScene.js";

const config = {
    
    /* Largeur de la fenêtre */
    width: 512,
    /* Hauteur de la fenêtre */
    height: 512,
    /* Couleur d'arrière plan RVB */
    backgroundColor: '#00ff00',
    type: Phaser.AUTO,
    parent:'window-game',
    scene: [MainScene],
    scale: {
        zoom: 1,
    },
    physics:{
        default:'matter',
        matter: {
            debug: true,
            gravity: {
                y:0
            }
        }
    },
    plugins:{
        scene:[
            {
                plugin:PhaserMatterCollisionPlugin.default,
                key:'MatterCollision',
                mapping:'matterCollision'
            }
        ]
    }
};

var game = new Phaser.Game(config);
