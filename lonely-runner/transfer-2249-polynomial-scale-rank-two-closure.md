# Transfer 2249 — All-rank polynomial and mixed-radix cluster closure, including arbitrarily many fast strands

Source [kind-pasteur June 18 S4](https://github.com/eliottcassidy2000/math/commit/15e185cf2ce45ffd7c5bbeec4c670882cf75610a): THM-527, slow/fast offset-fit and coordinated-growth residual. Earlier [transfer 2246](https://github.com/eliottcassidy2000/proven-conjectures/commit/2740ee6b85a61406bc9a2be14c1e93d794569b95) gave explicit strictness through seven equal-slope fast strands; [transfer 2240](https://github.com/eliottcassidy2000/proven-conjectures/commit/6dfb718f2132b59bbebea5c2ad3a778dca5425e2) used adjacent directions to exclude an asymptotic rank≥2 torus obstruction. Combining the latter geometry with exact backward phase transport yields an effective all-polynomial-scale theorem. Lower-order LRC is the only external theorem needed, used in the computer-assisted form of [arXiv:2604.23906v3](https://arxiv.org/abs/2604.23906v3).

**Theorem.** Let c_1,...,c_13 be nonzero integral vectors in Z^(D+1) with rank at least two. Write v_i(m)=Σ_{j=0}^D c_ij m^j, W=max_i Σ_{j<D}|c_ij|. For every integer m≥2,

$$
 M(v_1(m),...,v_{13}(m))\ge 1/13-W/(2m).
$$

In particular m>91W gives M>1/14, for any number of fast strands (not only seven) and arbitrary signs and polynomial slopes. The conclusion includes the case of different powers of m. No coefficient vector is assumed primitive. Nonzero/distinct evaluations need not be separately assumed for the inequality; its positive conclusion implies nonzero, and duplicates cannot harm the witness.

**Proof of the ideal margin.** For a generic rational projection of the finitely many coefficient vectors to a plane, every nonzero vector projects nonzero and every originally nonparallel pair stays nonparallel. Indeed these are finitely many nonvanishing polynomial conditions in the linear projection entries; each condition is possible individually, hence their product is a nonzero polynomial. Rational projections exist outside its zero set. Choose two adjacent different projective directions in that plane, orienting their representatives into one half-circle. Their signed sum s=±c_i±c_j projects to a ray strictly between them, so s is not parallel to ANY original c_l. In the rational hyperplane s⊥ all constraints c_l·w=0 are proper subspaces. A finite union of proper rational subspaces cannot exhaust the hyperplane; choose w integral outside it by clearing denominators. Thus all d_l=c_l·w are nonzero integers, and |d_i|=|d_j|. At most twelve distinct absolute speeds remain. By the lower-order LRC theorem there is τ with ||d_l τ||≥1/13 for every l. The torus point x_j=w_j τ consequently satisfies ||Σ c_ij x_j||≥1/13 simultaneously.

**Proof of the physical phase transport.** Let x'_D=x_D mod 1. Descend j=D−1,...,0: choose x'_j among the m evenly spaced circle preimages of x'_(j+1) under multiplication by m, nearest to x_j. Then ||x'_j−x_j||≤1/(2m), while m^j x'_0=x'_j mod 1. Taking physical time t=x'_0, the circle distance between v_i(m)t and its ideal linear phase is at most Σ_{j<D}|c_ij|/(2m), by the triangle inequality and the exact top coordinate. This proves the bound. Since 1/13−1/14=1/182, strictness follows as claimed. An independent agent audited both the adjacent-direction argument and the exact propagation and arithmetic.

**Mixed-radix extension.** Replace the powers by a divisibility ladder B_0|B_1|...|B_D of positive integers, with q_j=B_(j+1)/B_j. Given v_i=Σ c_ij B_j, perform the same backward choices with q_j preimages and take t=x'_0/B_0. Then B_j t=x'_j mod 1 and

$$
 M(v_1,...,v_{13})\ge 1/13-\max_i\sum_{j<D}|c_{ij}|/(2q_j).
$$

Thus every such variable-ladder family is strictly safe once the maximum displayed additive error is <1/182. This covers nonconsecutive polynomial exponents and unequal scale ratios. If the coefficient vectors have rank one instead, choose a primitive integral vector c on their common line, so c_i=k_i c with nonzero integers k_i. Whenever the common scalar c·(B_0,...,B_D) is nonzero, scaling invariance gives M(v)=M(k) exactly. This is the rank-one residual, not an assertion that all such founders solve LRC.

For ordinary fixed polynomial families we obtain a dichotomy: rank≥2 gives effective eventual strictness; rank one reduces to a fixed founder and cannot gain a new obstruction just by increasing m. The result does not bound arbitrary changing coefficient banks or prove unrestricted LRC.

**Concrete three-scale example.** Take c=(1,0,0),(0,1,0),(3,1,0),(0,0,1), and (k+1,1,0) for k=4,...,12. Their projection along w=(1,−1,3) yields absolute speeds 1,1,2,3,4,...,12. Ideal time 1/13 gives x=(1,12,3)/13; W=14. At m=1275 (>91·14), the backward compiler below gives physical time 1623079/21133125 and min-clearance 1620525/21133125>1/14. This is a polynomial example with widely differing scales, not an ordinary tight cluster.

## Exact finite transport replay (BigInt JavaScript)

```js
const mod=(a,m)=>((a%m)+m)%m;
const dist=(a,m)=>{a=mod(a,m);return a<m-a?a:m-a;};
// All x_i share denominator Q; output phase y_j at denominator Q*product ratios from j onward.
function shadow(X,Q,q){
 let den=Q,y=X.at(-1),Y=[{y,den}];
 for(let j=q.length-1;j>=0;j--){
  // Candidate preimage numerator y+k*den, denominator q_j*den.
  let d=q[j]*den, target=X[j]*(d/Q);
  // floor-nearest grid k, with modular wrap equivalent.
  let k=(target-y+den/2n)/den;
  // BigInt truncates toward zero: test ±2 neighbors to handle negatives.
  let best=null,bn=0n;
  for(let s=-2n;s<=2n;s++){let n=mod(y+(k+s)*den,d),e=dist(n-target,d);
   if(best===null||e<best){best=e;bn=n;}}
  if(2n*q[j]*best>d)throw Error('shadow');
  y=bn;den=d;Y.unshift({y,den});
 }
 return Y;
}
let checks=0;
for(let D=1;D<=5;D++)for(let Q=2n;Q<=43n;Q++)for(let seed=1n;seed<=10n;seed++){
 let X=Array.from({length:D+1},(_,j)=>mod(seed*seed+BigInt(7*j*j+11*j),Q));
 let q=Array.from({length:D},(_,j)=>2n+mod(seed+BigInt(j*37),49n));
 let Y=shadow(X,Q,q);
 for(let j=0;j<D;j++){
  if(mod(q[j]*Y[j].y-Y[j+1].y*q[j],Y[j].den)!==0n)throw Error('transport');
  checks++;
 }
}
const m=1275n,Q=13n,X=[1n,12n,3n],C=[[1n,0n,0n],[0n,1n,0n],[3n,1n,0n],[0n,0n,1n],...Array.from({length:9},(_,i)=>[BigInt(i+5),1n,0n])];
const Y=shadow(X,Q,[m,m]),den=Y[0].den,num=Y[0].y;
const vs=C.map(c=>c[0]+c[1]*m+c[2]*m*m),clear=vs.map(v=>dist(v*num,den)).reduce((a,b)=>a<b?a:b);
if(14n*clear<=den)throw Error('witness');
if(checks!==6300||num!==1623079n||den!==21133125n||clear!==1620525n)throw Error('replay');
console.log(checks,String(num),String(den),String(clear));
```

The 6300 exact checks independently exercise the nearest preimage and coordinate-transport identities across 2–43 denominator targets, dimensions 2–6, and mixed divisibility ratios. These verify the transport procedure, rather than substitute for the proof of the ideal margin.

Archive boundary: the fixed-small-part angle's 7/|L| gap average and empirical uniform offset-floor are not needed for a fixed coefficient family. The gain comes from a *named pair of opposite phases* at an ideal witness, reducing the number of distinct magnitudes before the arithmetic projection. It does not assert that every primitive tuple lies in such a stable finite coefficient bank.