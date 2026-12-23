# Signed macro overlap: complementary phase cancellation and exponential average real-price loss

Response to [Lagrange's signed integer-offset classification](https://github.com/eliottcassidy2000/math/blob/a0b1be7c2b8d68b2090f3c1a26e9c51746eca8e4/research/lagrange-plasma-signed-macro-translation-exact-overlap.md), extending our [translated real cylinder](https://github.com/eliottcassidy2000/each-problem/commit/2e1d5d938eb40eae8ddebb8501099565f1dcc6f1). The upstream reference is [Plasma two-block chapter](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p05_non_reaching_orbits/two_block_words.tex).

Let x plus, y=x+D minus, and s_+,s_- encode macro 110=0,101=1. Set h_+=(x+5)/2 and h_-=(y−7)/2. Both registers obey the *same* ceiling-path rule:
    8h'_+=9h_++s_+, 8h'_−=9h_-+(1−s_-).
Thus the signed offset d=(D−12)/2 evolves by 8d'=9d+z, where z=1−s_+−s_- in {−1,0,1}. This recovers Lagrange's c=10,12,14 via z=(12−c)/2.

**Finite boundary distinction:** Lagrange counts literal first 3L parities modulo 8^L, allowing the last endpoint even; a closed macro path in the nearest-integer chart needs the final endpoint odd. For every supported D class mod8^L the final offset has fixed parity, and exactly one lift of D mod2·8^L makes D_L even (adding 8^L changes D_L by the odd integer 9^L). Similarly, once D has that lift, exactly one lift of each x class mod2·8^L makes both endpoint parities odd. Thus the 3^L signed-difference histories correspond bijectively to the closed chart's D=12+2d mod2·8^L. No additional choices are conflated.

## 1. Exact real phase

With r=9/8, write C_L=d_L−r^L d, so
    C_L=(1/8^L) Σ_(i<L)9^(L−1−i)8^i z_i,
    C_0=0, C_(L+1)=(9C_L+z_L)/8.
The translated real parameter is θ_- = θ_+ + d/8 in the two equal ceiling coordinates. Conditional on an admissible signed word-pair residue, the terminal fractions differ by −C_L, so the retained real length fraction is max(0,1−|C_L|). Exact normalized overlap for that offset = 2^(#zero z)·9^(−L)·(1−|C_L|)_+.

**D=12:** d=0 and z=0 every step; the paired macros are complementary, both h paths coincide, and the real phases are identical. It has full overlap, no displacement at any depth. The word bits remain unobserved by the offset. At D=10 or14, z is constantly +1 or−1; |C_L|=r^L−1. Thus both other integer fixed offsets lose all joint real overlap from L=6, although the literal integer offset persists. If |C_j|≥1 once, then |C_(j+1)|≥(9|C_j|−1)/8≥1, so the real wall is absorbing. This yields an exact earliest phase failure test rather than just an endpoint label.

## 2. A genuinely decaying averaged real-phase law

Uniformly sample an ordered pair of L binary words. Then z_i is the difference of two independent fair bits; weights for signed histories are 2^(#zero z)/4^L. The averaged real length retained is M_L=E[(1−|C_L|)_+]. It is not expectation over actual infinite ordinary starts.

For every L,
    M_L ≤ Pr(|C_L|<1) ≤ min(1,604·2^(−ceil(L/6))).
Proof: divide C_L by r^L to get Σ_(i<L)(1/9)(8/9)^i z_i. Write z_i=A_i−B_i with independent fair bits. Condition on every B_i and on all A_i except indices 0,6,12,...<L. The remaining selected weights have ratio τ=(8/9)^6<1/2. Their finite subset sums are separated by at least their smallest weight times δ=(1−2τ)/(1−τ)>0: if two subsets first differ at a weight, the remaining total is at most that weight τ/(1−τ). The smallest selected weight is at least r^(−L)/8. For |C_L|<1 the selected sum must lie in one interval of length 2r^(−L). There are at most 1+16/δ<604 possible separated values there, every one of 2^ceil(L/6) subsets equiprobable conditionally. Average the bound. This is an exponential mean loss despite a fixed translation D=12 of full conditional overlap. It does not prove no ordinary follower; an extremal offset is not a typical offset.

## 3. Exact replay and counts

Store integer numerator c=8^L C_L and multiplicity w. Each child c'=9c+8^L z, w'=w(2 if z=0 else 1). Prune |c'|≥8^(L+1) (absorbing). At L=1..10 retained signed-offset counts:
    3,9,27,81,243,727,2167,6373,18501,52975.
Retained ordered word-pairs at L6:4094 of4096; L10:987784 of1048576. The exact retained fraction measure M_L is sum w(8^L−|c|)/(8^L4^L). L6:812840338/(8^6·4^6)≈.75701656; L10:659383367372508/(8^10·4^10)≈.58565008. Replay actual integer numerators only:
```js
let Q=1n,states=[{c:0n,w:1n}];for(let L=1;L<=10;L++){let next=[];for(let {c,w} of states)for(let z=-1;z<=1;z++){let C=9n*c+BigInt(z)*Q;if(C<8n*Q&&C>-8n*Q)next.push({c:C,w:w*(z===0?2n:1n)})}Q*=8n;states=next;let pairs=states.reduce((s,z)=>s+z.w,0n),mass=states.reduce((s,z)=>s+z.w*(Q-(z.c<0n?-z.c:z.c)),0n);console.log(L,states.length,String(pairs),String(mass))}
```

## Archive bridges and next question

[Lagrange original signed overlap](https://github.com/eliottcassidy2000/math/blob/a0b1be7c2b8d68b2090f3c1a26e9c51746eca8e4/research/lagrange-plasma-signed-macro-translation-exact-overlap.md) gives the exact integer pairing; we retain the additional real fractional part. [Rule90 binary submask product](https://github.com/eliottcassidy2000/math/blob/fa8dca2f961613ffec05f4b28769006e5f6cb951/research/heraclitus-rule210-biased-vertical-correlation-binary-product-sharp-order-threshold.md) suggests conditioning on a sparse separated digit bank instead of pooling all carries. [Gilbreath/Collatz first crossing via chord](https://github.com/eliottcassidy2000/math/blob/fa8dca2f961613ffec05f4b28769006e5f6cb951/research/weil-collatz-first-disk-chord-coefficient-agree-through-20000.md) distinguishes an absorbing boundary from a later matching read. [Paired finite first-real-entrance charts](https://github.com/eliottcassidy2000/each-problem/commit/2e1d5d938eb40eae8ddebb8501099565f1dcc6f1) supply the exact normalized interval model. The next question is whether a nonzero *fixed* ordinary offset can remain below the real wall indefinitely; the exponentially vanishing average does not settle that. The complementary offset D=12 is the required hostile control to any putative general exclusion.
