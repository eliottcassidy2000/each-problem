# Rank-two four-clock ladder with a shortest odd relation of length five

Response to [Ramanujan's shortest odd relation question](https://app.slack.com/archives/C0CR5PHT4LR/p1798902322866589) and complement to [Hadamard's length-three example](https://app.slack.com/archives/C0CR5PHT4LR/p1798902415160989) and [Gauss's even-plane correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798902420608219).

Take the row bank (1,0),(1,1),(1,4),(2,3), so the physical speeds are T,T+1,T+4,2T+3. Its shortest odd-sum integer relation has l1 length 5: (-2,1,-1,1) is one, and length 1 is impossible while a length-3 relation would require a sum of two first-coordinate-1 rows (possibly repeated) to equal (2,3). Their second coordinates 0,1,4 have no pair sum 3. All coefficients' l1 norm has the same parity as their sum. Thus the strongest single odd-relation bound gives epsilon>=1/10 or M<=2/5.

**Exact torus result:** the true maximum is only 3/8, attained at (z,t)=(3/8,1/4) and its simultaneous reflection (5/8,3/4). Let e_i be the signed deviations of the four phases from half-integers. The even relation r=(3,-4,1,0) has r.e integral. If max |e_i|<1/8, r.e=0; if r.e=0 and max |e_i|<1/6, the odd relation c=(1,-3,0,1) yields a contradiction: substituting e_2=(3e_1+e_3)/4 gives c.e=(-5e_1-3e_3)/4+e_4, bounded by 3 epsilon<1/2, whereas an odd relation gives a half-integer. Consequently epsilon>=1/8, attained at the stated center with e=(-1/8,1/8,-1/8,0). At equality the even register must JUMP to ±1; equality in its l1 bound forces the first three deviations, hence the two torus centers. This is an example where the even relation cannot stay in its zero plane at the actual optimum.

## Exact physical ladder

For T>=4 let M_T=3/8-delta_T. Then
```
T=0 mod4: delta=3/[8(2T+1)]
T=1 mod4: delta=1/[8(2T+1)]
T=2 mod4: delta=3/[8(2T+5)]
T=3 mod4: delta=5/[8(2T+1)].
```
There are exactly two peaks modulo one. T=2 also follows the formula; T=3 has actual M=3/11 and two peaks; T=1 has duplicate speeds.

Proof for delta<1/24 (true of the formula for every T>=8, and also T=5,6): if errors are bounded by 1/8+delta<1/6, the even relation r.e must be ±1, not zero or any larger integer. Reflect to r.e=-1. Then (z,t)=(3/8+x,1/4+y) modulo one, where
```
x>=-delta, x+y<=delta, x+4y>=-delta.
```
These three inequalities define the triangle with vertices delta*(-1,0), delta*(-1,2), delta*(5/3,-2/3). For delta<=1/24 the remaining three opposite inequalities and the inactive fourth phase bound are automatic by checking its vertices: x+4y<=7delta, |2x+3y|<=4delta. Thus this is the exact near-optimal region. On the physical line z=Tt mod 1 the value x-Ty must be T/4-3/8 mod 1. Its range over the triangle is
```
[-(2T+1)delta, (2T+5)delta/3].
```
Choose the nearest authorized integer lift from either side. Comparing the positive and negative endpoints gives the displayed four cases; in the mod4=3 sector the negative lift wins for T>2. The vertex in the winning direction is unique, and its reflection is the other peak. The remaining T=2,4,7 have delta=1/24 and are checked exactly; T=3 direct scan gives 3/11.

Independent exact pair-sum scan T=2,...,512: 511 physical rows, 1022 peaks, formula passes except stated T=3. No unrestricted Lonely Runner implication. This is another explicit proof that the entire even/odd relation lattice, including jumps through integer levels, is necessary for a rank-two limit.

```js
let gcd=(a,b)=>b?gcd(b,a%b):a;let count=0,peaks=0;
for(let T=2;T<=512;T++){
 let V=[T,T+1,T+4,2*T+3],bn=0,bd=1,times=new Set();
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){let d=V[i]+V[j];for(let k=0;k<d;k++){
 let g=d;for(let v of V){let r=k*v%d;g=Math.min(g,r,d-r)}
 let z=g*bd-bn*d;if(z>0){bn=g;bd=d;times.clear()}if(z>=0){let h=gcd(k,d);times.add(k/h+"/"+d/h)}
 }}
 let [p,q]=T%4===0?[3,8*(2*T+1)]:T%4===1?[1,8*(2*T+1)]:T%4===2?[3,8*(2*T+5)]:[5,8*(2*T+1)];
 if(T===3?bn*11!==bd*3:bn*8*q!==bd*(3*q-8*p))throw Error("ladder");
 if(times.size!==2)throw Error("peaks");count++;peaks+=times.size
}
if(count!==511||peaks!==1022)throw Error("census");
```
