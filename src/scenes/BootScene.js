import Phaser from 'phaser';
export class BootScene extends Phaser.Scene{
 constructor(){super('Boot')}
 create(){
  const texture=(key,w,h,draw)=>{const g=this.make.graphics({x:0,y:0,add:false});draw(g);g.generateTexture(key,w,h);g.destroy()};
  texture('survivor',42,48,g=>{g.fillStyle(0x000000,.22);g.fillEllipse(21,42,32,9);g.fillStyle(0x263b31);g.fillRoundedRect(9,17,24,25,7);g.fillStyle(0xc7d49a);g.fillCircle(21,13,9);g.fillStyle(0x17231d);g.fillRect(13,10,16,5);g.fillStyle(0x718c68);g.fillRoundedRect(4,23,9,18,4);g.fillStyle(0x9eaa82);g.fillRoundedRect(28,22,10,7,3);g.fillStyle(0x4a5c46);g.fillRoundedRect(12,37,7,9,2);g.fillRoundedRect(23,37,7,9,2);g.fillStyle(0xd5dfb0);g.fillRoundedRect(29,24,13,4,2)});
  const zombie=(key,skin,body,size)=>texture(key,size,size+4,g=>{g.fillStyle(0x000000,.2);g.fillEllipse(size/2,size-3,size*.76,8);g.fillStyle(body);g.fillRoundedRect(size*.18,size*.36,size*.64,size*.53,7);g.fillStyle(skin);g.fillCircle(size/2,size*.29,size*.23);g.fillStyle(0x243629);g.fillCircle(size*.42,size*.28,2);g.fillCircle(size*.58,size*.28,2);g.fillStyle(0xb6c28b);g.fillRect(size*.34,size*.43,size*.32,3);g.fillStyle(body);g.fillRoundedRect(size*.27,size*.79,size*.18,size*.2,2);g.fillRoundedRect(size*.55,size*.79,size*.18,size*.2,2)});
  zombie('infected',0x8da77b,0x536d50,38);zombie('runner',0xb0bd7c,0x6d8050,38);zombie('brute',0x82966b,0x4c6048,58);
  texture('round',12,12,g=>{g.fillStyle(0xffe4a6);g.fillCircle(6,6,5);g.lineStyle(1,0xffffff,.8);g.strokeCircle(6,6,4)});
  texture('crate',48,42,g=>{g.fillStyle(0x6c5030);g.fillRoundedRect(2,2,44,38,4);g.lineStyle(3,0xb18a4c);g.strokeRect(5,5,38,32);g.lineBetween(5,5,43,37);g.lineBetween(43,5,5,37)});
  texture('barrel',28,38,g=>{g.fillStyle(0x40554a);g.fillRoundedRect(2,2,24,34,7);g.fillStyle(0x9b8b5c);g.fillRect(3,10,22,4);g.fillRect(3,25,22,4);g.lineStyle(1,0x1d2a23);g.strokeRoundedRect(2,2,24,34,7)});
  this.scene.start('Menu');
 }
}