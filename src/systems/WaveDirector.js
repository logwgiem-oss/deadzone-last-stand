import Phaser from 'phaser';
export class WaveDirector{
 constructor(scene){this.scene=scene;this.wave=0;this.remaining=0;this.spawnEvent=null}
 startNext(){this.wave++;this.remaining=5+(this.wave-1)*3;this.scene.announce('WAVE '+String(this.wave).padStart(2,'0'));this.spawnNext()}
 spawnNext(){if(this.remaining<=0)return;this.spawn();this.remaining--;if(this.remaining>0)this.spawnEvent=this.scene.time.delayedCall(Math.max(430,1120-this.wave*35),()=>this.spawnNext())}
 spawn(){const s=this.scene,w=s.scale.width,h=s.scale.height,edge=Phaser.Math.Between(0,3),pad=30;let x,y;if(edge===0){x=Phaser.Math.Between(pad,Math.max(pad,w-pad));y=-24}else if(edge===1){x=w+24;y=Phaser.Math.Between(pad,Math.max(pad,h-pad))}else if(edge===2){x=Phaser.Math.Between(pad,Math.max(pad,w-pad));y=h+24}else{x=-24;y=Phaser.Math.Between(pad,Math.max(pad,h-pad))}const roll=Math.random(),kind=this.wave>=4&&roll<.13?'brute':this.wave>=2&&roll<.4?'runner':'walker';s.addEnemy(x,y,kind)}
 get cleared(){return this.remaining===0&&this.scene.enemies.countActive(true)===0}
}