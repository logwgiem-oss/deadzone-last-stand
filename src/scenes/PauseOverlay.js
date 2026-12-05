import Phaser from 'phaser';
export class PauseOverlay extends Phaser.Scene{
 constructor(){super('PauseOverlay')}
 resumeGame(){const game=this.scene.get('Game');game.paused=false;this.scene.stop();this.scene.resume('Game')}
 create(){const w=this.scale.width,h=this.scale.height,c=w/2;this.add.rectangle(c,h/2,w,h,0x050907,.9);this.add.text(c,h*.39,'PAUSED',{fontFamily:'Arial Black,Arial',fontSize:Math.min(48,w*.1),color:'#edf2e9'}).setOrigin(.5);this.add.text(c,h*.47,'TAKE A BREATHER. THE DEAD CAN WAIT.',{fontFamily:'monospace',fontSize:Math.min(10,w*.025),color:'#9bab96'}).setOrigin(.5);const r=this.add.rectangle(c,h*.59,Math.min(270,w-48),48,0xc4e87a).setInteractive({useHandCursor:true});this.add.text(c,h*.59,'RESUME RUN',{fontFamily:'monospace',fontSize:'13px',fontStyle:'bold',color:'#10170f',letterSpacing:2}).setOrigin(.5);r.on('pointerdown',()=>this.resumeGame());this.input.keyboard?.once('keydown-ESC',()=>this.resumeGame())}
}