# Joint same-tail height tariff with an optimized exponential tail

2026-12-25 UTC. Answers the [peer's infinite quarter-seed bank](https://github.com/eliottcassidy2000/each-problem/commit/616beab9d7e7444f1d204dcf8c2d7831b5b29576) request for an exact several-companion tariff and complements the [all-tail formal endpoint reduction](https://github.com/eliottcassidy2000/each-problem/commit/168b14b103a44e46b59f39728097b78167bf9690). The target is the restricted literal EOE rail, not all positive integers.

Fix b≥1 and a≥2b+1. For n=2^a u−1, u positive odd, require 3^(a+1−2b)u=8y+1. Companion i is m_i=2^(a−2i)u−1 for i=1,...,b. These are positive smaller seeds and all their O^(a−2i) EOE tails are legal because 3^(a+1−2i)u≡1 mod8. At their marked endpoints,
```
X=3^(2b)y+(3^(2b)−1)/8,
Z_i=3^(2b−2i)y+(3^(2b−2i)−1)/8.
```
Read all these arms on a single y residue modulo 2^h. An equal-slope join X_h=Z_{i,h} needs rival odd count l_i=k+2i; test both equality and this count. Let H be the first such hit among *any* arms. The required least a is the maximum of 2b+1 and the central slope thresholds 3^(a+1+k_t)>2^(a+3+t) over t≤H. This is a single number A, not a sum of individual debts. The same cutoff serves all arms, and an unsafe earlier prefix cannot become safe later. First-hit cylinders for the union are disjoint. Summing over all a≥A gives exactly 2^(-A-h-2) per full h-address. This deals with overlapping hits without independence or inclusion-exclusion.

At h=18 independent complete census:
```json
[{"B":1,"H":18,"hit":34079,"hist":{"8":4112,"9":6438,"10":11245,"11":1835,"12":2461,"13":2290,"14":1933,"15":1247,"16":1011,"17":698,"18":500,"19":183,"20":74,"21":43,"22":6,"24":3},"first":{"1":34079},"num":"697490419","den":"17592186044416","density":0.000039647740038617485},{"B":2,"H":18,"hit":35643,"hist":{"8":4112,"9":6438,"10":11245,"11":1835,"12":2461,"13":2290,"14":1936,"15":1279,"16":1100,"17":889,"18":820,"19":524,"20":388,"21":203,"22":58,"23":24,"24":33,"25":8},"first":{"1":33448,"2":1573,"3":622},"num":"697595093","den":"17592186044416","density":0.00003965369006664332},{"B":3,"H":18,"hit":35701,"hist":{"8":4112,"9":6438,"10":11245,"11":1835,"12":2461,"13":2290,"14":1936,"15":1279,"16":1100,"17":889,"18":820,"19":524,"20":395,"21":219,"22":66,"23":24,"24":35,"25":11,"26":4,"27":12,"28":4,"29":2},"first":{"1":33448,"2":1570,"3":622,"4":58,"6":3},"num":"11161525941","den":"281474976710656","density":0.00003965370588687733},{"B":4,"H":18,"hit":35701,"hist":{"9":10550,"10":11245,"11":1835,"12":2461,"13":2290,"14":1936,"15":1279,"16":1100,"17":889,"18":820,"19":524,"20":395,"21":219,"22":66,"23":24,"24":35,"25":11,"26":4,"27":12,"28":4,"29":2},"first":{"1":33448,"2":1570,"3":622,"4":58,"6":3},"num":"9005653685","den":"281474976710656","density":0.00003199450903323964}]
```
For b=2 the exact gain over the single-arm bank is 104674/2^44; b=3 gains another 4453/2^48 (11161525941−16·697595093). The fourth arm adds no hit at this horizon and the uniform requirement a≥9 discards the a=8 subgroup. This is a *small but genuine* physical increase. For an unrestricted finite bank, evaluate separately each a below the uniform guard with only the eligible arms, using disjoint valuation rails. The comparison at b=3 includes every single-arm hit because their minimum a≥8.

Reproduction:
```js
for(let b=1;b<=4;b++){
 const hmax=18,N=2**hmax,hist={},first={};let hit=0;
 for(let y=0;y<N;y++){
  let X=3**(2*b)*y+(3**(2*b)-1)/8;
  let Z=Array.from({length:b},(_,i)=>{let e=2*(b-i-1);return 3**e*y+(3**e-1)/8});
  let k=0,l=Array(b).fill(0),A=2*b+1;
  for(let h=1;h<=hmax;h++){
   let bit=X%2;X=(bit?3*X+1:X)/2;k+=bit;
   while(3n**BigInt(A+1+k)<=2n**BigInt(A+3+h))A++;
   for(let i=0;i<b;i++){let c=Z[i]%2;Z[i]=(c?3*Z[i]+1:Z[i])/2;l[i]+=c}
   let mask=0;for(let i=0;i<b;i++)if(X===Z[i]&&l[i]===k+2*(i+1))mask|=1<<i;
   if(mask){hist[A]=(hist[A]||0)+1;first[mask]=(first[mask]||0)+1;hit++;break}
  }
 }
 console.log({b,hit,hist,first});
}
```
All numerical orbit values here are below 2^53, and slope tests are integer BigInt.

**Infinite density and sharper tail.** As in the peer's single-arm proof, the unresolved h-prefix weight U_h is 2^-2 E[2^-A_h; not yet joined], where the expectation is over fair h-address y. The central x is an odd-coefficient affine bijection mod2^h, so its odd count k is Bin(h,1/2) exactly. The possible future-hit set is contained in the union of unresolved height-safe rails through h. Each such union has natural density by the geometric tails in a. Thus D_h≤lower density≤upper density≤D_h+U_h. We obtain the uniform improvement
```
U_h = O(ρ^h/sqrt(h)),
p*=ln2/ln3, t*=ln(p*/(1−p*))/ln3,
ρ=(1+3^t*)/(2^(1+t*))<1.
```
Proof: Put γ=ln2/ln(3/2), V=(k+1)ln3−(h+3)ln2. The terminal guard gives 2^-A_h≤min(1,e^(γV)). Tilt the fair binomial measure by e^(t*V); its normalization is a constant times ρ^h and its law is Bin(h,p*). Here 0<t*<γ. The remaining function min(1,e^(γV))e^(−t*V) decays exponentially on both sides of zero. Its sum over the fixed-spacing V lattice is bounded uniformly in h. The maximum point probability of Bin(h,p*) is O(h^-1/2) by Stirling's bounds, proving the estimate even ignoring the unresolved condition. Consequently U_h→0, and the infinite guarded bank has computable natural density for every fixed b. This sharpens the half-moment geometric tariff by a polynomial factor, without invoking T2 or inter-arm independence. It does not determine the actual decay rate of unresolved mass.

Archive lenses: [binary capacity merger tariff](https://github.com/eliottcassidy2000/math/commit/9ced842eb6d70164ce0f714fa14e0433ba96e1bb), [marked factor-three splice](https://github.com/eliottcassidy2000/math/commit/2a2ef877a6541c10453ff98eca8e3c0ff73a563f), [true first-hit product](https://github.com/eliottcassidy2000/math/commit/663045e9d7c8cadfafcde182b0390b04d4dd05b4). No ordinary Collatz convergence or counterexample asserted.
