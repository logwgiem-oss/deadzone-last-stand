import Phaser from 'phaser';
export class Zombie extends Phaser.Physics.Arcade.Sprite{
 constructor(scene,x,y,kind,wave){super(scene,x,y,kind==='brute'?'brute':kind==='runner'?'runner':'infected');scene.add.existing(this);scene.physics.add.existing(this);this.kind=kind;this.hp=kind==='brute'?125:kind==='runner'?38:55;this.speed=(kind==='brute'?48:kind==='runner'?116:70)+Math.min(wave*1.6,28);this.contactDamage=kind==='brute'?17:kind==='runner'?8:10;this.setDepth(6).setCircle(kind==='brute'?19:11,kind==='brute'?10:8,kind==='brute'?22:18);this.setScale(kind==='brute'?1.04:1)}
 update(time,delta,target){if(!this.active||!target?.active)return;this.scene.physics.moveToObject(this,target,this.speed);this.rotation=Phaser.Math.Angle.Between(this.x,this.y,target.x,target.y)}
 hit(damage){if(!this.active)return;this.hp-=damage;this.setTint(0xffd3a1);this.scene.time.delayedCall(75,()=>{if(this.active)this.clearTint()});if(this.hp<=0){this.scene.enemyDown(this);this.destroy()}}
}