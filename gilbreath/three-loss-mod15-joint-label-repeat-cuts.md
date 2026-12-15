# The ±7 mark and repeat counts share a mod-15 budget

**PROVED, finite synchronized route.** Combine the [±7 visitation count](https://github.com/eliottcassidy2000/each-problem/blob/0b26dc80c4012959244aa69635ae96fd5c76623f/gilbreath/three-loss-sharp-mod15-two-class-veto.md) with the [ordered repeat counts](https://github.com/eliottcassidy2000/math/blob/3b5de84ebd96ad0902dca168ecbef39d5f85bb2e/research/gilbreath-three-loss-repeat-polygon-mod15_20261215.md). Write B for visits of starting labels in ±7 mod 15, and R_3,R_5 for gaps whose endpoints agree mod 3 or mod 5, respectively. Two additional coupled cuts are
```
5(B + R_5) ≤ 2Q − N + 5,
15(B − R_3) ≤ 2Q − N + 18.
```
This is not a restatement of both separate bounds: a count near the largest allowed B also cuts the permitted R_5 approximately in half and puts a *lower*, not upper, bound on R_3.

For the existing N=345744867380, Q≤259308653508 cap, B+R_5≤34574487928 and B−R_3≤11524829310. At the separate B cap, namely 23049658618, the ordered counts must therefore satisfy
```
R_5 ≤ 11524829310,     R_3 ≥ 11524829308.
```
These are modular necessities, not actual prime distribution estimates. The [new mod-105 veto](https://github.com/eliottcassidy2000/each-problem/blob/b1299511a113f3fdf29474da1bbb15617aa59922/gilbreath/three-loss-singleton-parity-run-count-veto.md) uses yet another one-point mark. It does not read adjacency.

## Potentials and sharpness

Use u=P/4 in the eight units modulo 15 ordered (1,2,4,7,8,11,13,14), and c(u,v)=[u+8−v]_15 as in the earlier notes. Then B marks u=2,13 and repeat marks are evaluated on the edge. For the first inequality the reduced weight 2c−1−5b−5r_5 dominates the differences of the potential (−3,0,−4,−5,−2,−3,−2,−4). For the second, 2c−1−15b+15r_3 dominates the differences of (−6,−8,−12,−18,−5,−11,0,−17). Telescoping proves the displayed finite bounds using their ranges 5 and 18.

Both new slopes are attained at mean cost 3/4 by closed walks in this wheel. A bounce (1,8) costs 1 and has zero for all three marks. The cycle (1,8,13,4,11) costs 10 and has (B,R_3,R_5)=(1,1,2); two copies and 25 bounces give equality in the first cut. The cycle (1,8,13,2,7,14,4,11) costs 19 and has (B,R_3,R_5)=(2,0,4); one copy and 26 bounces give equality in the second cut. Both joint witnesses have length 60. In particular the separate maximum B and separate maximum R_5 are both permitted by the individual checks, but not jointly.

```js
const U=[1,2,4,7,8,11,13,14], b=x=>+(x===2||x===13),
 c=(x,y)=>(x+8-y+15)%15, r=(p,x,y)=>+(x%p===y%p);
const f=[[-3,0,-4,-5,-2,-3,-2,-4],[-6,-8,-12,-18,-5,-11,0,-17]];
for(let i=0;i<8;i++)for(let j=0;j<8;j++){
 const x=U[i],y=U[j],d=2*c(x,y)-1;
 if(d-5*b(x)-5*r(5,x,y)<f[0][j]-f[0][i] ||
    d-15*b(x)+15*r(3,x,y)<f[1][j]-f[1][i])throw Error([x,y]);
}
const a=[[1,8],[1,8,13,4,11],[1,8,13,2,7,14,4,11]];
const ex=['1,0,0,0','10,1,1,2','19,2,0,4'];
a.forEach((p,j)=>{let q=0,B=0,R=0,S=0;
 p.forEach((x,i)=>{const y=p[(i+1)%p.length];q+=c(x,y);B+=b(x);R+=r(3,x,y);S+=r(5,x,y);});
 if([q,B,R,S].join()!==ex[j])throw Error(p);
});
```
