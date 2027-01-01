# Transfer 729 — crossed CRT covering lifts: exact all-label survivor bank

Chronological source 3011 KPS July 5 S15. The [broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1726-from-kind-pasteur-2026-07-05-kps-s15-the-multi-fold-ladder.md), [actual mathematical note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_multifold_ladder_domination_kps_S15.md) and [replay](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_multifold_ladder_kps_S15.py) propose that covering multi-lifts factor independently in their named coordinates. The single-coordinate result is correct, but the implication to multiple labels is false even for two upper legs. The following gives the correct exact all-height covering classifier and sharp period; the actual global max-min domination remains an open separate problem.

## Crossed labels and exact survivor count

Let L be any nonempty subset of [1,12]. For s in L replace s by x_s=s+13 k_s, k_s>=1, leaving all other speeds alone. These twelve speeds are distinct by their mod-13 labels. Define covering to mean each divisor 2..12 divides at least one speed. Let D=L intersect [7,12], m=|L|, P=lcm(D), with P=1 when D empty.

**Theorem.** A lift covers iff for every r in D at least one x_s (s in L) is divisible by r. No requirement that s=r. All smaller moduli 2..6 divide some upper modulus, so the upper bank suffices, and each upper r is uniquely its own original multiple. The exact set of solutions is a union of rectangular CRT cylinders: assign each r∈D to any one named s∈L and impose x_s≡0 mod lcm of assigned moduli, independently per s for that assignment. Every such modular cylinder has a solution since 13 is invertible modulo P, and all can be lifted to arbitrary large positive coordinates. The assignment can be many-to-one. For D={7,8}, choose k_7=5,k_8=1: x_7=72, x_8=21. Then 8|72 and 7|21, although 7 does not divide 72 and 8 does not divide 21. The actual maximum loneliness of this example is 3/22, so this example refutes factorization, not domination.

Let H(S)=# residues z mod P divisible by none of the r∈S. By ordinary divisor inclusion-exclusion,
H(S)=Σ_{T⊆S} (-1)^|T| P/lcm(T).
The exact count over the full k_s∈[1,P] product is
C(D,m)=Σ_{S⊆D} (-1)^|S| H(S)^m.
Proof: each column k_s↦s+13k_s mod P is a bijection, so avoiding a particular subset S of required moduli in every column has H(S)^m realizations. The second inclusion-exclusion enforces that no required modulus is missed. The limiting natural density in boxes k_s∈[1,K] is C/P^m, and exact count is (K/P)^m C when P|K. Equivalently compute one histogram h(mask) of divisibility masks of z mod P and take m-fold OR convolution, retaining the full support mask. This reduces all 4095 nonempty lifted-label sets to 447 (D,m) classes: 64 choices of upper D and seven possible numbers of lower lifted labels (exclude the empty L). It is not permissible to multiply independent survivor factors for each original label.

**Sharp coordinate period.** For any s∈L, P is the least positive universal period in its k_s alone. P is a period by construction. Conversely fix any r∈D. There are at least |D|-1 other named lifts. Choose their residues mod P to be each of the other upper moduli (one per column), and choose all spare columns residue 1. Distinct upper moduli do not divide one another, so all other required moduli are fulfilled and none of those columns fulfills r. The remaining s-column is accepted exactly when r|s+13k_s, one residue modulo r. Its period must be divisible by r. All r imply P. This even applies when the varying coordinate is one of the lower labels. Thus the exact covering register is a sharp per-coordinate clock, not a single factor per original lifted label.

## Concrete census

For upper-only L=D, the source's product-restricted count is C_diag=∏_{r∈D}(P/r), a strict subfamily for |D|>=2. In fact even permuting diagonal congruences launches crossed carriers: choose each assigned upper modulus as the exact residue of its assigned column, impossible in the all-diagonal bank unless assignment is identity. The ratio C/C_diag over all 63 upper banks:
|upper lifts|minimum ratio (approx)|maximum ratio (approx)|
|---:|---:|---:|
|1|1|1|
|2|3.482142857|8.5|
|3|18.3353450|54.8912037|
|4|125.745024|354.193703|
|5|1127.249802|2340.862529|
|6|16443.937168|16443.937168|

D={7,8} P=56: C=195, diagonal=56. D={8,12} P=24: C=51, diagonal=6. D={7,...,12} P=27720: C=11214003741330340525764735, diagonal=681953696796556800000. Exact OR-convolution and double inclusion-exclusion agree on all 63 upper banks (664,712 literal divisibility checks). These are residue-bank cardinalities, not counts of distinct clearance values.

## Physical max-min: what is and is not closed

With only m_r=1 in the source's diagonal subfamily x_r=14r, independently evaluated all 63 nonempty upper masks. At each lift count the top consecutive block is indeed the unique minimum. The exact minima are 14/169,14/155,14/141,17/155,19/155,14/99. There are 57 rather than 63 masks with at least two upper lifts. For actual crossed pairs (every upper r<s, both shifts k_r,k_s∈[1,130], retaining both labels and requiring true covering), there are 12,500 admitted rows; every one is strictly above 14/169. The exact interval proof used 10,645,609 endpoint comparisons. This is only finite evidence for domination, with a stronger bank than a diagonal scan. The false independence proof cannot close the unbounded multi-leg claim. The source's argument from shortening an AP core is not a lower bound on the enlarged speed set: M decreases when speeds are added, and several new blockers may interfere. The earlier [two-AP exact gap](https://github.com/eliottcassidy2000/each-problem/commit/6730d014d531395459b1ef7e6923ad037baf76e4) concerns full anchored blocks, not this arbitrary lift bank.

## Replay

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a*b/gcd(a,b);
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
let checks=0;
for(let mask=1;mask<64;mask++){
 let R=Array.from({length:6},(_,i)=>i+7).filter((r,i)=>mask>>i&1);
 let s=R.length,P=R.reduce(lcm,1),F=1<<s,all=F-1,hist=Array(F).fill(0);
 for(let z=0;z<P;z++){let m=0;for(let j=0;j<s;j++){
  checks++;if(z%R[j]===0)m|=1<<j
 }hist[m]++}
 let dp=Array(F).fill(0n);dp[0]=1n;
 for(let j=0;j<s;j++){let a=Array(F).fill(0n);
  for(let u=0;u<F;u++)for(let v=0;v<F;v++)a[u|v]+=dp[u]*BigInt(hist[v]);dp=a
 }
 let ie=0n;
 for(let m=0;m<F;m++){
  let k=0,n=0;for(let j=0;j<s;j++)k+=m>>j&1;
  for(let z=0;z<F;z++)if(!(z&m))n+=hist[z];
  ie+=BigInt(k%2?-1:1)*BigInt(n)**BigInt(s)
 }
 if(ie!==dp[all])throw Error('count');
 console.log(R,P,ie.toString(),R.reduce((x,r)=>x*BigInt(P/r),1n).toString())
}
console.log({checks});
let visits=0,best=Array(7).fill(null);
for(let mask=1;mask<64;mask++){
 let L=Array.from({length:6},(_,i)=>i+7).filter((_,i)=>mask>>i&1),
 S=Array.from({length:12},(_,i)=>i+1).map(r=>L.includes(r)?14*r:r),B=Math.max(...S);
 let n=0,d=1;
 for(let q=2;q<=2*B-1;q++)for(let t=1;2*t<=q;t++)if(gcd(t,q)===1){
  visits++;let h=q;for(let w of S){let x=w*t%q;h=Math.min(h,x,q-x)}
  if(h*d>n*q){n=h;d=q}
 }
 let g=gcd(n,d);n/=g;d/=g;let l=L.length;
 if(best[l]===null||n*best[l][1]<d*best[l][0])best[l]=[n,d,[L]];
 else if(n*best[l][1]===d*best[l][0])best[l][2].push(L)
}
console.log({best,visits}); //932847
let tests=0,checked=0;
function safe(S,p,q){
 let I=[[[0,1],[1,2]]];
 for(let w of S){
  let J=[];
  for(let j=0;j<=Math.floor(w/2);j++){
   let L=[j*q+p,q*w],R=[(j+1)*q-p,q*w];
   if(cmp(L,[1,2])>0)break;if(cmp(R,[1,2])>0)R=[1,2];J.push([L,R])
  }
  let K=[],i=0,j=0;
  while(i<I.length&&j<J.length){
   tests++;let [a,b]=I[i],[c,d]=J[j],x=cmp(a,c)>0?a:c,y=cmp(b,d)<0?b:d;
   if(cmp(x,y)<=0)K.push([x,y]);let z=cmp(b,d);if(z<=0)i++;if(z>=0)j++
  }
  I=K;if(!I.length)return 0
 }
 return I.some(([a,b])=>cmp(a,b)<0)?2:1
}
for(let r=7;r<=12;r++)for(let s=r+1;s<=12;s++){
 let base=Array.from({length:12},(_,i)=>i+1).filter(x=>x!==r&&x!==s);
 for(let a=1;a<=130;a++)for(let b=1;b<=130;b++){
  let x=r+13*a,y=s+13*b;if(x%r&&y%r||x%s&&y%s)continue;
  checked++;if(safe([...base,x,y],14,169)!==2)throw Error('counterexample')
 }
}
console.log({checked,tests});
```

Three archive lenses: [LCM outlier](https://github.com/eliottcassidy2000/math/commit/cd6df45188f035f684435acc3383a350da4de32c) gives a single carrier covering two labels; [crossed CRT flip masks](https://github.com/eliottcassidy2000/math/commit/2304e93ba5c855c90909514783450a1ae24f28d0) retains which coordinates actually agree; [divisor-incidence versus multiply-covered sites](https://github.com/eliottcassidy2000/math/commit/fc7821651bf97b6a16922106d5053ba59e2fd21f) distinguishes total incidences from filled requirements. The [physical block-product constraint](https://github.com/eliottcassidy2000/each-problem/commit/583a4a85f77a2bb47392875ec90e07524c5ccdd7) similarly warns about replacing a named joint law by its marginals: here exact OR convolution, not the diagonal product, is the appropriate cover register. Next: use actual crossed cylinders and the full rotational safe interval, not a monotone-core heuristic, to prove a clearance bound uniform in all unbounded shifts. No full LRC or full lift-domination theorem claimed.
