# Transfer 1889 — S575 exact ordinary and converse classes of antipodal tie meshes

Source [actual S575 simplex/polygon ladder](https://github.com/eliottcassidy2000/math/blob/3662704a9a9e709c0a893df0224b5eabf385f05b/05-knowledge/hypotheses/HYP-2091-tournament-simplex-polygon-nplus2-ladder.md) counts 2^q labelled resolutions of a regular even 2q-gon. This extends to exact ordinary isomorphism, self-converse and extended orbit counts, with no presumed geometric rigidity.

Let q≥2 and V=Z/(2q). Orient every nonantipodal pair i→i+d for 1≤d<q. Resolve the q antipodal pairs by x_i∈{−1,+1} with x_(i+q)=−x_i, where x_i=+1 means i→i+q. Write A(q) for ordinary isomorphism classes, S(q) for self-converse ordinary classes, B(q) for classes up to isomorphism or converse. Then

A(q) = (1/(2q)) Σ_{e|q, e odd} φ(e) 2^(q/e) = A000016(q);
S(q) = 2^(ceil(q/2)−1);
B(q) = (A(q)+S(q))/2.

**Intrinsic rigidity.** Out-neighbors of i are precisely the consecutive interval i+1,…,i+q−1, with optional i+q. They form a transitive tournament whose unique source is i+1 (works also for q=2). Therefore the directed successor cycle is recovered from the tournament itself, and every ordinary isomorphism is a rotation. Likewise the unique sink of the in-neighborhood is i−1, so every anti-isomorphism must be a reflection. This proves that the ordinary quotient uses rotations and the extended quotient dihedral action with converse on reflection; no assumption that arbitrary circle graphs have unique drawings is needed.

Rotational fixed words of shift k have period dividing d=gcd(2q,k). If d|q, antiperiodicity makes this impossible. Otherwise d is even and q≡d/2 mod d: exactly 2^(d/2) signs free. Write e=2q/d, an odd divisor of q, and count the φ(e) shifts giving that d. Burnside gives A.

A reflected-and-conversed fixed word satisfies x_(k−i)=−x_i. If k even, some vertex is fixed, impossible. For k odd there are no fixed vertices. On the q antipodal pairs the reflection has one fixed pair when q odd (the two endpoints swap, so its sign is free) and none when q even. Each orbit of two pairs permits one independent sign; thus each of the q odd reflections fixes exactly 2^ceil(q/2) words. Extended Burnside gives B, and S=2B−A. In particular q≤5 every ordinary class is self-converse, but q=6 gives two non-self-converse classes (one converse pair). This is cyclic-only ordinary symmetry with a genuinely asymmetric witness already at 12 polygon vertices.

More precisely an ordinary automorphism group has odd order e|q. Number of ordinary classes with automorphism order exactly e equals Σ_{d|q/e, d odd} μ(d) A(q/(ed)), and number of SELF-CONVERSE such classes equals the same formula with S in place of A. Reason: words invariant under the rotation subgroup of order e are exactly signed meshes with quotient antiperiodic length q/e, and rotation and reflection/converse actions descend, hence the corresponding class counts are A(q/e), S(q/e). Möbius inversion on odd divisors recovers exact strata. The formula includes quotient q/e=1 with combinatorial A(1)=S(1)=1, even though the intrinsic successor proof for a 2-site tournament itself was not used.

Independent literal rotation/reflection orbit replay for 131,068 labelled sign words, q=2…16:
```js
let checks=0;function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function phi(n){let s=0;for(let a=1;a<=n;a++)if(gcd(a,n)==1)s++;return s}
for(let q=2;q<=16;q++){
 let base=new Set(),anti=new Set(),both=new Set(),N=2*q;
 function bit(mask,i){i=(i%N+N)%N;return ((mask>>(i%q))&1)^(i>=q?1:0)}
 function canon(mask,rev){let m=1<<q;for(let k=0;k<N;k++){let z=0;for(let i=0;i<q;i++)z|=(rev?1^bit(mask,k-i):bit(mask,i+k))<<i;m=Math.min(m,z)}return m}
 for(let x=0;x<2**q;x++){let a=canon(x,false),b=canon(x,true);base.add(a);if(a===b)anti.add(a);both.add(Math.min(a,b));checks++}
 let A=0;for(let e=1;e<=q;e+=2)if(q%e==0)A+=phi(e)*2**(q/e);A/=N;let S=2**(Math.ceil(q/2)-1);
 if(base.size!==A||anti.size!==S||both.size!==(A+S)/2)throw Error([q,A,S,base.size,anti.size,both.size]);
}
console.log(checks)
```

Archive lenses: [stabilizer-resolved orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418) distinguishes ordinary from extended classes; [normalized flip cocycle](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3) tracks the sign twist after half rotation; [transpose collisions](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138) motivates the intrinsic successor proof. Compare Nemenyi's [three named switches](https://github.com/eliottcassidy2000/each-problem/commit/ce32980a6175cb411ffdd9f462be001268218fca), where the marked sign action likewise differs from the unmarked quotient. These are finite tournament symmetry theorems, not a reconstruction of physical LRC tightness.
