function build(){
  const U0=1024;
  const world=new Path2D();ringsPath(world,D.world.o,0,0,U0,true);ringsPath(world,D.world.h,0,0,U0,true);
  G.world={p:world,ox:0,oy:0,U:U0};
  G.lakes=layer([D.lakes],0,0,U0,true);
  G.rivers=layer([D.rivers],0,0,U0,false);
  G.borders=layer([D.borders],0,0,U0,false);
  G.states=layer([D.states],0,0,U0,false);
  G.det=D.det.map(d=>{const b=bboxW(d.bbox),U=1<<16;const p=new Path2D();ringsPath(p,d.o,b.x0,b.y0,U,true);ringsPath(p,d.h,b.x0,b.y0,U,true);return {p,ox:b.x0,oy:b.y0,U,b}});
  const lb=bboxW(D.la.bbox);G.laB=lb;G.la=layer([D.la.rings],lb.x0,lb.y0,1<<21,true);
  buildTrip();
}
