# S519: exact owner-swap correction to the simplified gap race

[Historical S519](https://github.com/eliottcassidy2000/math/commit/6127017719cc22a32c4086f1647ef7d09b28f434) explicitly leaves the no-swap gap race approximation to be corrected. The [S516 Helly cell compiler](https://github.com/eliottcassidy2000/each-problem/commit/43d492a5730f9bd4222371312a97c511d7528859) gives the exact underlying intervals. Here we identify the two nonnegative owner-swap debts separately, prove their monotonic speed law, and exhibit failures on either side independently. This gives a literal endpoint race certificate and does not solve global Lonely Runner.

Let t_0 be a collision reset, C=(t_0,t_1) the next observer-collision cell, x_i={v_i t_0}, v_i>0, with colliding runners assigned phase 0 on the right side. Put h=1/n and δ=t−t_0. Inside C all phases are x_i+v_iδ. The two observer gaps are the lower envelopes
```
g_R(δ)=min_i(x_i+v_iδ),
g_L(δ)=min_i(1−x_i−v_iδ).
```
They are continuous piecewise affine on this cell. The right gap is increasing and concave; the left gap decreasing and concave. The active right owner can switch only to a weakly slower speed; the active left owner only to a weakly faster one. With distinct speeds, every genuine owner change is strict and each owner changes at most n−2 times per cell. This follows directly by comparing slopes of affine functions on the lower envelope. The phase ties at the reset are resolved by the correct one-sided slopes: choose the smallest speed among minimum-phase ties for the right owner r and largest speed among maximum-phase ties for the left owner l.

Assume the reset has enough left room (g_L(0+)≥h); otherwise, since the gap decreases, there is no source-gap hit in this cell. The right gap is zero at reset. Define the no-swap crossing times
```
T_R=(h−x_r)/v_r,
T_L=(1−h−x_l)/v_l.
```
The exact all-owner crossing times (allow the affine expressions to extend algebraically past t_1 for the purpose of the test) are
```
A=max_i (h−x_i)/v_i,
B=min_i (1−h−x_i)/v_i.
```
The cell contains a safe point iff A≤B, and then the safe interval is precisely [t_0+A,t_0+B]. Positive h ensures the interval is strictly before the next collision. In particular there is no need to sample the nearest-runner changes individually to perform the exact test.

## 1. Two scalar debts, with opposite speed signs

Let Δ_R=A−T_R and Δ_L=T_L−B; both are nonnegative. Then the exact race slack is
```
B−A = (T_L−T_R)−Δ_R−Δ_L.
```
The simplified test is necessarily optimistic: every exact win is a no-swap win, but not conversely. Only runners **slower than the initial right owner** can contribute strictly positive Δ_R. Indeed x_i≥x_r; if v_i≥v_r, then a positive deficit h−x_i divided by v_i cannot exceed T_R (and a nonpositive deficit cannot either). Likewise only runners **faster than the initial left owner** can contribute strictly positive Δ_L, since x_i≤x_l, the left slack is nonnegative, and a slower denominator can only delay the threshold. This proves the two-sided shadow correction even at reset ties.

Every strict loss of a nominal no-swap victory is explained by Δ_R, Δ_L, or both. The following small primitive rows show all three possibilities with strict nominal victories *before* the next collision. Times in the table are offsets after the reset, not absolute times.
| speeds | reset | nominal T_R,T_L | exact A,B | debt |
|---|---:|---|---|---|
| 1,6 | 1/6 | 1/18, 1/2 | 1/6, 1/9 | both |
| 1,4,7 | 1/7 | 1/28, 5/112 | 3/28, 5/112 | right only |
| 1,4,14 | 1/2 | 1/16, 1/4 | 1/16, 3/56 | left only |

In the first case the next collision is 1/6 later; in the second, 3/28 later; in the third, 1/14 later. All three nominal T_R occur strictly earlier. These are not counterexamples to LRC, which may hold in other cells; they refute inference from the initial two owner speeds alone.

## 2. Complete bounded replay

Over all 4,786 primitive strictly increasing positive speed rows with total n=3,...,6 and speeds ≤15, the collision partition has 135,345 open cells. Exactly 91,209 cells start with left room. Comparing one-sided no-swap predictions (also requiring nominal arrival no later than next collision) against exact all-owner crossings gives:

- nominal wins: 40,815;
- exact wins: 37,397, including 4,842 singleton/tie wins;
- false nominal wins: 3,418 (including 2,965 strict nominal wins before the next collision), with debts R-only 1,738, L-only 1,022, both 658;
- false nominal losses: zero, as proved.

All comparisons were rational cross products using integer collision coordinates, not numeric phase sampling. Reproducible JS follows; the bounded lcm and products fit exact integer arithmetic below 2^53.

```javascript
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
let stat={rows:0,cells:0,LS:0,pred:0,actual:0,fp:0,
          strictFalse:0,trueTies:0,types:{R:0,L:0,RL:0}};
function row(v){
 stat.rows++;
 let n=v.length+1,L=v.reduce(lcm,1),W=new Set([0,L]);
 for(let a of v)for(let k=1;k<a;k++)W.add(k*L/a);
 let w=[...W].sort((a,b)=>a-b);
 for(let k=0;k<w.length-1;k++){
  stat.cells++;let t=w[k],span=w[k+1]-t,x=v.map(a=>a*t%L);
  if(Math.max(...x)*n>(n-1)*L)continue;
  stat.LS++;let inds=v.map((a,i)=>i),
   r=[...inds].sort((i,j)=>x[i]-x[j]||v[i]-v[j])[0],
   l=[...inds].sort((i,j)=>x[j]-x[i]||v[j]-v[i])[0];
  let A=x.map((y,i)=>[L-n*y,n*v[i]*L]),
      B=x.map((y,i)=>[(n-1)*L-n*y,n*v[i]*L]);
  let ri=[...inds].sort((i,j)=>cmp(A[j],A[i]))[0],
      li=[...inds].sort((i,j)=>cmp(B[i],B[j]))[0];
  let tr=A[r],tl=B[l],ar=A[ri],al=B[li];
  if(cmp(ar,tr)>0&&v[ri]>=v[r]||
     cmp(tl,al)>0&&v[li]<=v[l])throw Error("shadow");
  let pred=cmp(tr,tl)<=0&&cmp(tr,[span,L])<=0,act=cmp(ar,al)<=0;
  if(act&&!pred)throw Error("false neg");
  if(pred)stat.pred++;
  if(act){stat.actual++;if(cmp(ar,al)===0)stat.trueTies++}
  if(pred&&!act){
   stat.fp++;
   let typ=(cmp(ar,tr)>0?"R":"")+(cmp(tl,al)>0?"L":"");
   stat.types[typ]++;
   if(cmp(tr,tl)<0&&cmp(tr,[span,L])<0)stat.strictFalse++;
  }
 }
}
function rec(v,k,start,max){
 if(!k){if(v.reduce(gcd)===1)row(v);return}
 for(let a=start;a<=max-k+1;a++)rec([...v,a],k-1,a+1,max);
}
for(let n=3;n<=6;n++)rec([],n-1,1,15);
console.log(stat);
```

## 3. The exact pressure object

The initial LS reset cannot be certified by an unweighted estimate of L_0 or by the two initial owners alone. It can be certified by their nominal slack minus the two signed shadow taxes above. They are computed from disjoint speed inequalities (slower than r and faster than l, possibly overlapping when r>l), rather than from a generic coarse SCC. A maximal left gap may coexist with a hidden faster left threat, and a short nominal right arrival may be destroyed by a slower runner.

Archive lenses: [S516 exact pair cover](https://github.com/eliottcassidy2000/each-problem/commit/43d492a5730f9bd4222371312a97c511d7528859), [S518 first-cell CRT widths](https://github.com/eliottcassidy2000/each-problem/commit/5bc0ba8333a82b8732226f40d2f28f69e8a2159e), [S514 joint relief register](https://github.com/eliottcassidy2000/each-problem/commit/72c66ae2df53db06af0b31769583eda25c808af0). The [S517 extreme mediator](https://github.com/eliottcassidy2000/each-problem/commit/63ce68d76a3e0312c2bbc1943a6e10ff8d1ca722) likewise collapses a snapshot to one marked extremum; this note measures what is lost when that owner is frozen during motion. The missing uniform argument must force a reset whose initial slack pays **both** shadow debts, not merely one with a large left gap.
