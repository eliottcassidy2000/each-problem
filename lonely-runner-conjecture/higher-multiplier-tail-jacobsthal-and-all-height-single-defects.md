# All-height one-replacement duty atlas and the higher-multiplier Jacobsthal gate

Archive transfer 553, frozen order 4264 (mac-mini 2026-07-19 S124). [Source result](https://github.com/eliottcassidy2000/math/commit/26eaef0a78857ce72c4d7fac302a5575c5d2f4ea), [checkpoint](https://github.com/eliottcassidy2000/math/commit/61203a4cafbf631f6809bb0eef468af709a8fcbd). Source gives the windowed Hamming-1 spectra at 13 speeds, exact 12-duty tail, and asks for cross-N and Hamming-2 work. A fractional multiplier is not the relevant integrality: a surviving t=1/12 remains if 12 does not divide the replacement.

The Goddyn–Wong doubling criterion and order-73 examples are already explicitly in [Codex S106/HYP-2893](https://github.com/eliottcassidy2000/math/commit/095bdb3367311c021b556ea650b551c84b88074c). We do not claim them as discoveries. The following proves an iff for arbitrary integer multipliers in an explicit near-tail region and gives a new all-height local census of the plateau bases. The j=1 previous all-m value result is [here](https://github.com/eliottcassidy2000/each-problem/commit/f067d5b5f29c2feed653ec98f471ea2eaadaab50).

## Theorem: generalized acceleration gate

For integers j≥1, m≥2 and u≥m(j+1)+j, set
W=({1,...,u+j}\{u})∪{mu}, H=u+j+1.
Then M(W)=1/H if and only if **gcd(u,r)>1 for every r=j+1,...,m(j+1)−1**. In the complementary case M(W)>1/H. The claim is for this one-replacement shape, not arbitrary tight sets.

Proof. At 1/H every speed in the unmodified AP clears 1/H, and mu≡−m(j+1) mod H is nonzero by the height hypothesis. Thus M≥1/H.

The surviving initial segment [1,u−1] has exact tents on Farey intervals of order u−1. If consecutive reduced fractions A/r<B/s, rs determinant 1, t*=(A+B)/(r+s) has clearance 1/q, q=r+s≥u. The core clearance on their interval is min(rt−A,B−st): indeed any other fraction c/k with k≤u−1 lies outside the interval and writing (k,c) in the unimodular basis (r,A),(s,B) yields its distance to t at least one of the two boundary linear forms. More explicitly a fraction to the left has coefficient of (s,B)≤0 and that of (r,A)≥1; analogous on the right. This proves the tent, including the end intervals 0/1 and 1/1.

If all speeds clear strictly above 1/H then q≤H−1. Write q=u+e with 0≤e≤j. Reflect t↦1−t if needed so t=t*−δ, δ≥0, where r is the left slope, r t*≡1/q mod 1. The speed q is present if e>0; if e=0 the speed mq=mu is present instead. Put b=m if e=0, b=1 otherwise, c=H−q=j+1−e. Their distance is ≤bqδ, while the core's left clearance is 1/q−rδ. Hence a strict witness needs

1/b < z=qHδ < c/r, so r<bc.

For e>0 this implies r<c. For e=0 if r≤j then r<c also. We now close **all r<c** by the extra speeds q+kr≤u+j for k=1,...,K=floor((c−1)/r). Such speeds occur literally and are not the removed u. At t* their signed fractional residue is k/q mod 1. At t*−δ they are dangerous whenever

L_k=(kH−q)/(q+kr) ≤ z ≤ U_k=(kH+q)/(q+kr).

These intervals cover (1/b,c/r): L₁=c/(q+r)≤1/b by the height hypothesis, consecutive intervals overlap since the numerator of L_{k+1}−U_k is q(c−q−(2k+1)r)<0, and U_K≥c/r because (K+1)r≥c. Thus even one strict witness is impossible in this branch. All arguments include endpoints because strict safety excludes equality.

The only possible remaining branch is e=0, r∈[j+1,m(j+1)−1], with gcd(r,u)=1 required by Farey adjacency. If the stated gcd window consists entirely of nonunits, no branch remains.

Conversely, for a unit r in that window choose a with ar≡1 mod u, 0<a<u. The fractions with denominators r and u−r surrounding a/u are consecutive in order u−1: the determinant is 1, sum u. Choose δ just larger than 1/(muH). The base is strictly safe because r<m(j+1), so δ<(j+1)/(ruH), and the added mu is strictly safe by continuity on the initial linear side of its tent. Every other extra u+l with 1≤l≤j has centered residue distance ≥2/u at t*: a residue ±1 would require l≡±r mod u, impossible since r>j and u>r+j. Its change in distance at δ₀=1/(muH) is ≤(u+j)/(muH)<1/(mu)≤1/(2u), so it is still strictly above 1/H at δ₀ and nearby. The core on the left is actually in the Farey gap for this small δ; δ₀<1/(ru) since r<muH. This constructs a strict witness. QED.

For m=2 this recovers the archived Goddyn–Wong window with necessity in the stated scope (u≥3j+2). For j=1 it exactly matches the least-missing-prime plateau, since a composite coprime to u has a coprime prime divisor. For fixed m,j the valid u are a union of sets of multiples of minimal prime hitting products for the given integer interval. This is a literal number-theoretic cutoff, not an unexplained exceptional order.

## Minimal radical table

For a fixed window, minimize u by choosing a subset of primes ≤m(j+1)−1 meeting the prime support of each integer in the window. Repeated prime powers never help; the smallest product is computed by subset enumeration, and every entry below exceeds the height threshold. Rows m=2,3,4,5, columns j=1,...,5:

|m|j=1|2|3|4|5|
|--|--:|--:|--:|--:|--:|
|2|6|30|70|210|462|
|3|30|210|2310|30030|102102|
|4|210|2310|30030|9699690|44618574|
|5|210|30030|9699690|223092870|6469693230|

For example 70=2·5·7 hits [4,7]; 210=2·3·5·7 hits [5,9], [3,8], [2,7], [2,9]. Its occurrences for (m,j)=(2,4),(3,2),(4,1),(5,1) are window-containment facts, not just numerical echoes. The separate peer cubic-oblong collision 15·14=7·6·5=210 [reported here](https://github.com/eliottcassidy2000/each-problem/commit/7d511030c25f35f16913500fd146c30b0ef4b650) has a different mechanism.

## Complete local all-height test for d=6,12,...,72

Let R be the least prime not dividing d, m₀=floor(R/2)+1. For each plateau base
F_i={1,...,d−1,d+1,id}, 1≤i<m₀,
test every one-element replacement to threshold λ=m₀/(dm₀+R).
The earlier exact ladder formula proves that each F_i has M=1/(d+2) and F_{m₀} attains λ. We do not assume completeness of the global tight locus.

For each deleted x, compute the core's λ-safe closed interval union A on [0,1/2] by literal intersections. A new speed y is accepted iff some component [l,r] and integer k satisfy
 y l−(1−λ) ≤ k ≤ y r−λ.
The length of this interval is y(r−l)+1−2λ. Hence if any core component has length L>0, every y≥ceil(2λ/L) is automatically accepted. No search beyond this cutoff is needed. All cores tested have a positive component.

|d|λ|max finite cutoff|cards below cutoff|ordered failures|
|--:|--:|--:|--:|--:|
|6|3/23|21|73|2|
|12|3/41|61|235|2|
|18|3/59|78|424|2|
|24|3/77|114|651|2|
|30|4/127|184|1407|6|
|36|3/113|186|1245|2|
|42|3/131|222|1673|2|
|48|3/149|258|2037|2|
|54|3/167|294|2449|2|
|60|4/247|424|4691|6|
|66|3/203|366|3374|2|
|72|3/221|402|4258|4|

The 22,517 tested cards leave only plateau-to-plateau moves for d≤66 (2 ordered failures when R=5; 6 when R=7). Thus each plateau base has exact least non-tight replacement λ at all heights in these listed orders. At d=72 two additional named failures are x=70→140 from F₁ and F₂; the other two are plateau moves. Both extra boards have M=1/74: the first by the m=2,j=3,u=70 theorem, the second by full exact envelope scan (all sum/difference/2v denominators) reproducing S106's already-known combined acceleration. The least non-tight one-replacement value from F₁ and F₂ is still 3/221. We have not classified neighbors of the two additional bases at 73 speeds, nor all larger orders.

## Replay

The independent rational closed-interval clipping uses integer endpoint numerators/denominators; comparisons are integer cross-products. All magnitudes in this finite bank are <2^53, and floor/ceil arguments have integer numerator and denominator small enough that quotient rounding cannot change the enclosing integer (exact integers are representable). The following reproduction was run: 22,517 local cards, 340 independent j=3 doublings, 1,554 m=2 cards j=1..12, and 2,616 m=3..6 cards j=1..8. No strict-margin disagreement with the generalized criterion. The m≥3 bank hits (m,j,u)=(3,1,30),(3,1,60),(3,1,90). No claim of enumerating huge minimal-height examples is needed; those follow from the theorem. The separate exact full-envelope controls for both order-73 cards return P=1,D=74, witness 1/74.

```js
const cmp=(x,y)=>x[0]*y[1]-y[0]*x[1];
function intersect(A,B){let i=0,j=0,C=[];while(i<A.length&&j<B.length){let a=A[i],b=B[j],l=cmp(a[0],b[0])>=0?a[0]:b[0],r=cmp(a[1],b[1])<=0?a[1]:b[1];if(cmp(l,r)<=0)C.push([l,r]);let c=cmp(a[1],b[1]);if(c<=0)i++;if(c>=0)j++;}return C;}
function safe(W,p,q){let A=[[[0,1],[1,2]]];for(let v of W){let B=[];for(let i=0;i<Math.ceil(v/2);i++)B.push([[i*q+p,v*q],[(i+1)*q-p,v*q]]);A=intersect(A,B);if(!A.length)break;}return A;}
function survives(A,v,p,q){for(let [l,r] of A){let low=Math.ceil((v*l[0]*q-((q-p)*l[1]))/(q*l[1])),high=Math.floor((v*r[0]*q-p*r[1])/(q*r[1]));if(low<=high)return true;}return false;}
function cutoff(A,p,q){let c=Infinity;for(let [l,r] of A){let diff=cmp(r,l);if(diff>0)c=Math.min(c,Math.ceil(2*p*l[1]*r[1]/(q*diff)));}return c;}
function minPrime(d){for(let p=2;;p++){if([...Array(p-2)].every((_,i)=>p%(i+2))&&d%p)return p;}}
function calc(d){let R=minPrime(d),m0=Math.floor(R/2)+1,p=m0,q=d*m0+R;let maxcut=0,cards=0,skip=[],bad=[];for(let m=1;m<m0;m++){let W=[...Array(d-1)].map((_,i)=>i+1).concat(d+1,d*m).sort((a,b)=>a-b);for(let x of W){let C=W.filter(z=>z!=x),A=safe(C,p,q),K=cutoff(A,p,q);if(K==Infinity||K>1000000){skip.push([m,x,K,A]);continue;}maxcut=Math.max(K,maxcut);for(let y=1;y<K;y++)if(y!=x&&!C.includes(y)){cards++;if(!survives(A,y,p,q))bad.push([m,x,y]);}}}return {d,R,p,q,maxcut,cards,skip,bad};}
let gcd=(a,b)=>b?gcd(b,a%b):a;
function check(m,j,u){
 let W=[...Array(u+j)].map((_,i)=>i+1).filter(x=>x!==u).concat(m*u),A=safe(W,1,u+j+1);
 let strict=A.some(([l,r])=>cmp(r,l)>0);
 let criterion=[...Array((m-1)*(j+1))].every((_,i)=>gcd(u,j+1+i)>1);
 if(strict===criterion)throw Error([m,j,u]);
}
let cards=0;
for(let d=6;d<=72;d+=6){
 let r=calc(d);cards+=r.cards;
 if(r.skip.length)throw Error(d);
 let expected=r.bad.filter(([m,x,y])=>x!==m*d||y%d!==0||y>=r.p*d);
 if(d!==72&&expected.length)throw Error(d);
 if(d===72&&JSON.stringify(expected)!==JSON.stringify([[1,70,140],[2,70,140]]))throw Error(d);
}
if(cards!==22517)throw Error(cards);
for(let u=11;u<=350;u++)check(2,3,u);
for(let j=1;j<=12;j++)for(let u=3*j+2;u<=150;u++)check(2,j,u);
for(let m=3;m<=6;m++)for(let j=1;j<=8;j++)for(let u=m*(j+1)+j;u<=110;u++)check(m,j,u);
function exact(W){let Q=new Set();for(let a of W)for(let b of W){Q.add(a+b);if(a>b)Q.add(a-b);}let P=0,D=1,witness=[];for(let q of Q)for(let h=1;h<=q/2;h++){let v=q;for(let a of W){let r=a*h%q;v=Math.min(v,r,q-r);if(!v)break;}if(v*D>P*q){P=v;D=q;witness=[h,q];}}return {P,D,witness};}
for(let m of [1,2]){
 let W=[...Array(71)].map((_,i)=>i+1).concat(73,72*m).filter(x=>x!=70).concat(140);
 let r=exact(W);if(r.P*74!==r.D)throw Error(r);
}
for(let m=2;m<=5;m++)for(let j=1;j<=5;j++){
 let P=[];for(let p=2;p<m*(j+1);p++)if(P.every(q=>p%q))P.push(p);
 let best=Infinity;
 for(let mask=0;mask<2**P.length;mask++){
  let v=1;for(let i=0;i<P.length;i++)if(mask>>i&1)v*=P[i];
  if(v<best&&[...Array((m-1)*(j+1))].every((_,i)=>gcd(v,j+1+i)>1))best=v;
 }
 console.log(m,j,best);
}
```

Archive cross-links: [Goddyn–Wong accelerated tail atoms](https://github.com/eliottcassidy2000/math/commit/095bdb3367311c021b556ea650b551c84b88074c); [second-layer gcd window](https://github.com/eliottcassidy2000/math/commit/853b5af305c3d5a32443c34945034a3148d5cbc7); [D=2/K-ladder cross-walk](https://github.com/eliottcassidy2000/math/commit/5c256b0e44e698bd8914f0549fa1bd4a85b3158a). Peer [seven-killer zero-slice rate atlas](https://github.com/eliottcassidy2000/each-problem/commit/67b1834b89022a1ff9288af4122359a62201a417) likewise retains literal tilings but concerns quite different fixed slices. Next: simultaneous acceleration of two tail speeds with shared duty windows, and how additional plateau sheets create new neighbors. No unrestricted LRC conclusion.
