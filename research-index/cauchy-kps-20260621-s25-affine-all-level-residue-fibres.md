# S25: the complete affine residue register can still lose the signed objective

## Source pass

The actual [reservation](https://github.com/eliottcassidy2000/math/commit/e65059981cb8f0c9186dba04be6e48ead84259ed) calls this HYP-2750; the finished source is [HYP-2754](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-2754-lrc14-affine-symmetric-cjj-hierarchy.md). Read its three scripts (linearity obstruction, affine symmetric LP, affine integrality check), and the later [HYP-2770](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-2770-lrc14-affine-cjj-gapword-relation-quotient.md). The sources correctly discover that pair symmetry alone does not identify the objective. Below is an exact all-level classification of the residue-only quotient in the original bounded bank, and a new source-coefficient counterexample to extending the reported k=8,9,10 extremality to k=11.

## 1. Exact size and orbit of the residual register

For E subset {0,...,13}, containing 0 and occupying every residue in F_7, write k=7+r. Define D subset F_7 to be the residues with two representatives; the occupancy vector is w_i=1+1_D(i). Its cardinality is r. Every distinct residue has either one or two representatives. For a fixed D the number of anchored actual lifts is precisely 2^(7-r) if 0 belongs to D, and 2^(6-r) otherwise: choose the lower or upper integer representative independently at each singleton, except residue 0 must use lower if singleton. In particular the degree-2 collision minimum k−7 is equivalent to full-residue occupancy, not merely supported by a finite check.

All invariant statistics computed solely from the occupancy multiset in F_7 factor through the affine orbit of D, at EVERY moment level. Conversely the order-k multiset moment (the entire multiset) distinguishes different orbits. The same obstruction holds if all named residue counts are kept; representatives were already discarded before taking an orbit. This is an information statement, not a claim that the actual physical sector objective has affine residue symmetry.

Aff(1,F_7) is sharply 2-transitive. Its orbits on unordered triples are exactly the 21 three-term progressions, and the other 14 triples. Each AP triple has one midpoint since p=7 is not 3, and any AP triple is affinely equivalent to {0,1,2}; the other triples can be normalized to {0,1,t}, with t in the orbit of 3 under reordering, namely {3,5}. By complement the same two orbit types occur at size 4. For other cardinalities (0,1,2,5,6,7) there is one orbit. For an affine orbit of m double sets of size r, exactly mr/7 contain the anchored residue 0, by transitivity, hence the number of lifts is m 2^(6-r)(1+r/7) for r<7.

There is a literal third-degree read of the orbit for r=3 or 4. If A(D) counts AP triples wholly in D then the weighted count of distinct-residue AP triples is
S_3^AP(w)=sum_{AP {i,j,l}} w_i w_j w_l = 21+9r+3 binom(r,2)+A(D).
Indeed each point belongs to nine AP triples and each pair to three by sharp two-transitivity. Thus the cubic read and no further higher residue-only read can add anything once this and r are known. For r=3 A(D)=0 or 1. For r=4 A(D)=2 or 3, from A(D)=21-9*3+3*3-A(F_7\D). This says no physical lift can be identified by increasing the residue-only hierarchy indefinitely.

Sizes by k and A(D):
8/0:256; 9/0:432; 10/1:240; 10/0:160; 11/2:132; 11/3:88; 12/6:72; 13/12:13. These 1,393 actual lifts include the archive's original 256/432/400 split. For k=10 the all-residue quotient is not a single affine orbit: cubic data splits it in 240 and 160, but neither class pins the AP.

## 2. Exact signed objective within each complete affine class

Retain precisely the source's L_y coefficients, not the raw cover measure. Let N(t) be number of missing inner sectors. For k=8 use weights (1,-1,1,-9/10,3/5) on E binom(N,j); k=9,10 use (1,-13/18,4/9,-1/6); k=11,12,13 use (1,-1/2,1/6) as specified in affine_symmetric_lp_kpswf6.py. Exact extrema over the full-residue stratum of [0,13]:

|k|A(D)|size|min L_y|max L_y|
|--:|--:|--:|--:|--:|
|8|0|256|685/6864|2633/7350|
|9|0|432|104807/432432|26083/52920|
|10|1|240|182557/540540|45253/79380|
|10|0|160|32111/92664|3307/5880|
|11|2|132|1194889/2162160|12073/17640|
|11|3|88|2407/4368|35971/52920|
|12|6|72|63577/102960|688/945|
|13|12|13|27421/39312|1037591/1375920|

One unique maximizer per row in this anchored finite bank. At k=11 the AP 0..10 has L_y=12049/17640. The board E={0,1,2,3,4,5,6,7,8,10,12} reaches 12073/17640, a gain of 24/17640=1/735. Its double set {0,1,3,5} is the image of AP's double set {0,1,2,3} under x↦2x+1 mod7. Thus EVEN THE ENTIRE AFFINE RESIDUE REGISTER TIES. It directly disproves extending the original k=8..10 signed objective extremality to k=11 with those coefficients, not the actual full-cover AP extremal conjecture. Neither objective beats the relevant cap merely because it beats AP.

The exact replay uses 406 common physical cells and arithmetic on safe integers, with all extrema reduced to fractions. Code:

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,D=7*Array.from({length:13},(_,i)=>i+1).reduce(lcm,1),R=D/7;let cuts=new Set([0,D]);for(let e=1;e<=13;e++)for(let j=1;j<7*e;j++)cuts.add(j*D/(7*e));let X=[...cuts].sort((a,b)=>a-b),U=new Uint8Array(1<<13),W=new Float64Array(1<<13),pop=m=>{let z=0;while(m){m&=m-1;z++}return z},bin=(n,k)=>k>n?0:k===0?1:bin(n-1,k-1)*n/k;let weight={8:[10,-10,10,-9,6],9:[18,-13,8,-3],10:[18,-13,8,-3],11:[6,-3,1],12:[6,-3,1],13:[6,-3,1]};let weights={};for(let [k,v] of Object.entries(weight))weights[k]=Array.from({length:7},(_,t)=>v.reduce((s,x,r)=>s+x*bin(t,r),0));let data=[];for(let a=0;a<1<<13;a++){let k=1+pop(a);if(k<8||k>13)continue;let E=[0,...Array.from({length:13},(_,i)=>i+1).filter(e=>a>>(e-1)&1)],c=Array(7).fill(0);for(let e of E)c[e%7]++;if(c.includes(0))continue;let doubles=c.map((v,i)=>v===2?i:-1).filter(x=>x>=0),S=new Set(doubles),trip=0;for(let i=0;i<7;i++)for(let j=1;j<=3;j++)if(S.has(i)&&S.has((i+j)%7)&&S.has((i-j+7)%7))trip++;data.push({a,k,E,doubles,trip})}
for(let i=0;i+1<X.length;i++){let l=X[i],r=X[i+1],dt=r-l,m=l+r,mask=Array.from({length:14},(_,e)=>1<<Math.floor(((e*m)%(2*D))/(2*R)));U[0]=1;for(let a=1;a<1<<13;a++){let b=a&-a;U[a]=U[a^b]|mask[1+Math.log2(b)]}for(let d of data)W[d.a]+=dt*weights[d.k][7-pop(U[d.a])]}
let stats={};for(let d of data){let key=[d.k,d.trip].join(":");let s=stats[key]??={count:0,min:Infinity,max:-Infinity};s.count++;if(W[d.a]<s.min){s.min=W[d.a];s.minE=d.E};if(W[d.a]>s.max){s.max=W[d.a];s.maxE=d.E;s.ties=1}else if(W[d.a]===s.max)s.ties++}
for(let [key,s] of Object.entries(stats)){let denom=D*weight[key.split(":")[0]][0],f=x=>{let g=gcd(Math.abs(x),denom);return [x/g,denom/g]};s.min=f(s.min);s.max=f(s.max)}console.log({D,cells:X.length-1,stats});
```

## 3. Correct the Paley/CJJ bridge at its algebraic source

The CJJ papers [2021](https://arxiv.org/abs/2112.09221) and [2022](https://arxiv.org/abs/2211.01248) concern optimum linear *codes* of fixed length and distance; the latter proves exact completeness at level n, not vacuity at level 1 or a generic integrality theorem for any nonlinear objective.

The QR support itself is not an additive subspace, and the cited F_p[x]/(x^p−1) ideal analogy needs particular care. For prime p, in this ring x^p−1=(x−1)^p. All ideals are the chain generated by powers of (x−1). If Q(x)=sum_{j in QR}x^j is the Paley connection polynomial, Q(1)=(p−1)/2 is nonzero in F_p. Thus Q is a unit in this local ring and the F_p-cyclic span of its coefficient vector is the ENTIRE F_p^p, not a distinguished QR code that can identify the Paley support. Explicit inverse: factor Q=c(1+u), u divisible by x−1, then c^(-1) sum_{i=0}^{p−1}(-u)^i is its inverse. This argument does not deny the conventional quadratic-residue cyclic codes over appropriate other coefficient fields. It removes the specific unsupported identification with the characteristic-p connection-polynomial ideal. An AP of size 2..p−1 is also not an affine subspace of F_p: two distinct points generate the full affine line. Affine orbits of sets and linear code spaces should not be conflated.

## Archive/peer connections

Actual hidden-mixed-direction atlas read: [marked orbit alias](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md). Three random actual archive passages: [L26615–26625](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L26615-L26625) realization versus quotient-side census; [L46657–46667](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46657-L46667) marked binding-pair carrier; [L5773–5783](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L5773-L5783) Fano labels versus actual intercepts. The recent peer Hamilton/normal correspondence makes the same distinction: an orbit observer is not the full physical witness. The signed objective on the actual integer lifts needs a nonresidue register; no general LRC, Chan–Pak or Paley H-extremality theorem follows.
