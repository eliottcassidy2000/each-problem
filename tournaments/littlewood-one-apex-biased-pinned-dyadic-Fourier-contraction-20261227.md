# Biased one-apex dyadic distribution with arbitrary pinned bits: exact local contraction

Transfer 902/5413, index 638, [Kind-Pasteur March 20 S3](https://github.com/eliottcassidy2000/math/commit/3a23ffecba550afe2415e98fca95dcebac698422). Its finite n=7 mod-2^k observations motivate a rigorous distribution theorem in a particular abundant structured family. We do NOT assert equidistribution for uniformly random full tournaments. This extends [Hadamard's fair-transfer orthogonality](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/hadamard-hamilton-linear-reset-length-exact-unitary-transfer-20261223.md) to independent arbitrary biased bits, including physically pinned positions.

Use the [one-apex rail recurrence](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/riemann_ferrers_spine_fixed_jump_extrema_and_binary_edge_20261211.md):
H(0)=1, H(2u+1)=H(u), H(2u)=H(u)+u+(u mod 2).
A word w of length n is read from most significant to least significant bit (leading zeros allowed). Dividing the increment by two gives exactly the integer
Y(w)=(H(w)−1)/2=Σ_(i<j) w_i(1−w_j) 2^max(j−i−2,0).
Let P(w_i=1)=p_i independently, allowing p_i=0 or 1. For a primitive character ζ of order 2^h, the retained interaction distance is R=h+1. Define

κ(p,q)=sqrt[(1+sqrt(1−16p(1−p)q(1−q)))/2].

**For every word length n,**
|E ζ^Y| ≤ ∏_(i=R+1)^n κ(p_(i−R),p_i),
where an empty product is 1. This allows arbitrary additional linear terms in the word phase, provided coefficients are fixed integers. In the fully fair case κ=1/√2 and the preceding fair estimate is recovered.

## Weighted transfer proof

After the first R bits, the state is the last R bits. On appending b and forgetting the oldest bit a, write the old state as (a,u) and new state as (u,b), with u the intervening R−1 bits. The transition weight is the new bit probability times a unit phase. The new-phase term depending jointly on the forgotten bit and new bit is ζ^(2^(h−1) a(1−b)); its 2×2 cross ratio is −1. All other terms of this step are independent of a or b or are separable row/column phases. In particular the linear part of Y does not change the cross ratio.

For strictly positive bit probabilities, conjugate the transfer between its input and output product-weighted Euclidean spaces. If π_old(a,u)=P(a)P(u) and π_new(u,b)=P(u)P(b), the conjugated entry is sqrt(P(a)P(b)) times that phase: multiply the old coordinates by sqrt(π_old) and divide the new by sqrt(π_new). For each fixed u this gives a separate 2×2 block with the form
diag(sqrt(1−q),sqrt(q)) [[1,1],[1,−1]] diag(sqrt(1−p),sqrt(p))
up to unitary diagonal row/column phases (no factor 1/√2 here). Its squared singular values sum to one (squared Frobenius norm), and their product is 4p(1−p)q(1−q) (determinant squared). The largest singular value is exactly κ(p,q). This is a local exact singular value calculation, not a claim of equality in the complete product bound.

The initial state vector, consisting of the first R-bit product distribution times its phase and divided by square roots of its probabilities, has norm one. The final summing functional has entries sqrt(π_final), norm one. Successively multiply the operator norms to get the theorem. Zero and unit probabilities follow by continuity of both the distribution and bound (or restricting to their actual support). No artificial unobserved phase is counted.

## Uniformity rates and robust pinning

For a target K binary digits of Y (equivalently all odd residues modulo 2^(K+1) of H), finite Fourier inversion and Cauchy–Schwarz give
TV(Y mod 2^K, uniform) ≤ (1/2) sqrt[ Σ_(h=1)^K 2^(h−1) ∏_(i=h+2)^n κ(p_(i−h−1),p_i)^2 ].

For a position-independent bias p∈(0,1), κ_p=κ(p,p)<1, and for n≥K+1 this is at most (1/2) sqrt(2^K−1) κ_p^(n−K−1). Hence a linear word length in K+log(1/ε), with constant depending on p, suffices for error ε even for highly biased words. If all position biases are in [δ,1−δ], use κ(δ,δ) instead. Fourier triangle inequality without Cauchy–Schwarz gives the separate pointwise relative bound (2^K−1) κ_p^(n−K−1); when below one it certifies every residue occurs. This is not a uniform full-tournament distribution or absolute count coverage theorem.

For arbitrary pinned bits, make the other positions fair and let G_R be the number of pairs (i−R,i) with both positions free. Since a pinned endpoint gives local norm 1, the exact-lag bound simplifies to 2^(−G_R/2), independently of pin values. With D=min_{2≤R≤K+1} G_R it gives
TV ≤ (1/2) sqrt(2^K−1) 2^(−D/2).
Thus if D≥K+2 log₂(1/ε) this is <ε; if D≥2K, Fourier inversion also gives all residues (strict because 2^K−1<2^K). This uses the actual lag coincidences, not just number of unpinned positions. For P pins, G_R≥n−R−2P, yielding a simple worst-case sufficient length. It also gives joint near-uniformity with a specified physical suffix: fixing its bit values is exactly such a pin mask, so the same bound holds conditionally in every suffix cell. Unlike fair reset existence alone, this theorem quantifies the cost of biased and erased observations.

One check of scale: at p=1/4, κ≈0.91144, whereas the unweighted transition norm sqrt2 max(p,1−p)>1 is useless. Product normalization is essential. At p=1/2 a step with two free endpoints yields the original √2 unitary after removing its probability normalization. A fair cut of bits is not an appropriate substitute for the actual independent bias profile.

## Finite replay

Verified the integer word expression against the binary H recurrence for all 16,382 nonempty words of lengths 1 through 13. Enumerated exact dyadic input masses (probabilities in multiples of 1/4) at 564 deterministic mixed/pinned profiles, lengths 3..12 and modulus levels up to five. All 5,916 complex Fourier magnitudes satisfy the derived bound (floating comparison tolerance 1e−8, exact dyadic mass bank); the proof is symbolic and does not rely on numerical singular value tolerance.

```js

function H(x){let h=1;while(x){let b=x%2;x=Math.floor(x/2);if(!b)h+=x+x%2}return h}
function Y(w){let a=0;for(let j=0;j<w.length;j++)for(let i=0;i<j;i++)a+=(1-w[j])*w[i]*2**Math.max(j-i-2,0);return a}
function kappa(p,q){return Math.sqrt((1+Math.sqrt(Math.max(0,1-16*p*(1-p)*q*(1-q))))/2)}
let words=0;for(let n=1;n<=13;n++)for(let x=0;x<2**n;x++){let w=Array.from({length:n},(_,i)=>x>>(n-1-i)&1);if(2*Y(w)+1!==H(x))throw Error("recurrence");words++}
let profiles=0,chars=0,worst=0,seed=13;function rand(n){seed=(1664525*seed+1013904223)>>>0;return (seed>>>8)%n}
for(let n=3;n<=12;n++)for(let k=1;k<=Math.min(5,n);k++)for(let t=0;t<12;t++){let p=Array.from({length:n},()=>rand(5)/4),M=2**k,c=new Float64Array(M);for(let x=0;x<2**n;x++){let w=Array.from({length:n},(_,i)=>x>>(n-1-i)&1);let weight=w.reduce((z,b,i)=>z*(b?p[i]:1-p[i]),1);if(weight)c[Y(w)%M]+=weight}if(Math.abs(c.reduce((s,v)=>s+v,0)-1)>1e-10)throw Error("mass");for(let j=1;j<M;j++){let d=j,h=k;while(d%2===0){d/=2;h--}let R=h+1,bound=1;for(let i=R;i<n;i++)bound*=kappa(p[i-R],p[i]);let re=0,im=0;for(let v=0;v<M;v++){re+=c[v]*Math.cos(2*Math.PI*j*v/M);im+=c[v]*Math.sin(2*Math.PI*j*v/M)}let rat=Math.hypot(re,im)/bound;if(rat>1+1e-8)throw Error("bound");worst=Math.max(worst,rat);chars++}profiles++}
({words,profiles,chars,worst})
```

## Archive and source audit

- [Fair exact orthogonal reset](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/hadamard-hamilton-linear-reset-length-exact-unitary-transfer-20261223.md) is the inherited primitive phase cancellation. The new calculation is the weighted 2×2 singular spectrum and arbitrary pins.
- [Biased pivot erasure](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/hardy_rule30_biased_pivot_erasure_20261211.md) distinguishes support from reliability. Likewise here pinning can preserve residue support while worsening convergence.
- [1440 joint prefix storage](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/cauchy-gilbreath-1440-erasure-exact-joint-prefix-storage.md) marks actual erased addresses rather than a total; here two-endpoint lag availability prices the residue operator.
- [Ferrers jump boundary](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/riemann_ferrers_spine_fixed_jump_extrema_and_binary_edge_20261211.md) gives the literal H recurrence and a distinct absolute height read.

The source's claim that the uniform-tournament distribution approaches uniform is not proved by n=7. Furthermore "H=7 and H=21 are isolated" is just absence in the realized height graph, not a proof of a forbidden value from local jump sizes. The general residue question is explicitly open in [HYP-9355](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/hypotheses/HYP-9355-hamiltonian-path-counts-equidistribute-modulo-every-integer-with-a-two-adic-pull-toward-one.md): the claimed persistent pull toward 1 was refuted by later data. This transfer supplies a genuine linear-bit random-word result under a stated construction. It does not assume the Bernoulli code models actual primes, random full tournaments, or unconstrained Hamilton spectrum.
