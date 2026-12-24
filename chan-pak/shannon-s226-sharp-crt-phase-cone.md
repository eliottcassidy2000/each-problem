# S226 continuation: sharp phase-weight cone for the modular staircase

## Result (proved)

In the shared-latent two-J modular law, allow arbitrary weights (a,b,c\ge0), (a+b+c=1) on the ordered branches A,B,C (as defined in [S226](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session226_structural_continuation_20261108/modular/PROOF.md)). Let

    L_q(r) = a prod A_i(r) + b prod B_i(r) + c prod C_i(r).

Write U=A_*/C_*, V=B_*/C_*, for the three convergent odd-prime unit products in [S225 height law](https://github.com/eliottcassidy2000/each-problem/commit/b4682515d195b4ebb65c0fb5eb159ce0c40126d3). The **exact closed cone** in the weight simplex for coordinatewise nondecreasing residue density at EVERY odd modulus is

    c <= (38/9)(28/22) U a + (16/9)(28/25) V b.       (1)

Within the cone, every finite modulus has strict increase at every nontrivial valuation step; outside it even the all-unit residue fails to minimize at some finite modulus. For binomial weights (a,b,c)=(w²,2w(1−w),(1−w)²), put K=(38/9)(28/22)U, J=(16/9)(28/25)V. The threshold is exactly

    w_c = 1/(1 + J + sqrt(J²+K)),
    0.19612 < w_c < 0.19613.

Thus even reversing the two coset-selector weights of the physical height-law mixture (w=λ≈0.19640777 rather than 1−λ) remains inside the monotonicity cone. That reversal is an algebraic variation, not a claim of a new physical word model.

Throughout the cone the exact uniform floor is a A_*+b B_*+c C_*, approached by growing unit primorials, never attained at a finite modulus. The MTP2 law and conditional association of S226 extend to arbitrary weights, strictly on incomparable pairs if at least two branches have positive weight. In particular they hold for the genuine height-conditioned limiting law of S225. Notice that association and monotonicity of the *residue density* are genuinely different properties: outside (1) strict MTP2 still holds for positive mixtures.

## Proof of the sharp cone

The archived kernels give strictly increasing A,B and C constant at positive valuations, with its only downward jump C(1)−C(0)=−1/p². Their likelihood ratios A/C and B/C strictly increase. For a first jump at prime p, let X,Y be the products of A/C and B/C over the other prime powers. Multiplying the density difference by p²/(product C over the other prime powers) leaves

    a X D_A(p,k) + b Y D_B(p,k) − c.

The exact first-step coefficients at k=1 are D_A=2p−1 and D_B=p−1. For k>=2 they are smaller, and independent of k:

    D_A=2p−1−3/p+2/p², D_B=(p−1)(1−1/p²).

This follows by subtracting the two nonterminal kernel evaluations in S226, not by asymptotic approximation.

For any other prime power the least A/C and B/C occur at units, and both unit ratios are strictly less than one. Therefore their sharp global infima excluding p are U C(p,0)/A(p,0) and V C(p,0)/B(p,0). The inequalities are strict for any finite prime support; exhausting the other odd primes approaches both simultaneously. Write

    A0=1−2/p²+1/p³, B0=1−1/p²+1/p³, C0=1+1/p³.

The least possible normalized first-step coefficients across all p are at p=3: D_A=38/9, D_B=16/9, C0/A0=28/22, C0/B0=28/25. Indeed at p>=5, D_A>=2p−1−3/p>=8.4 and D_B>=4(1−1/25)=3.84, already strictly larger than the p=3 adjusted constants (38/9)(28/22)<5.38 and (16/9)(28/25)<2.0, even before multiplying by C0/A0 and C0/B0 (>1). This proves sufficiency of (1), with strictness because a+b>0 in the cone and every finite support omits infinitely many strict factors. Higher positive valuation jumps are strictly positive without any condition on c.

Conversely if (1) fails, take q=9 times the product of all odd primes 5<=p<=M; keep every other valuation zero, and compare r=1 with the CRT residue of valuation exactly one at 3 and unit elsewhere. The normalized difference tends to the strictly negative left-minus-right of (1). Thus for sufficiently large finite M a unit is strictly beaten by a nonunit. This proves exactness including the boundary.

The unit-floor assertion follows separately. Adding a new prime p changes the unit density by p^-3 times

    −a A_other(2p−1) − b B_other(p−1) + c C_other.

The magnitude coefficients 2p−1 and p−1 are strictly larger than the worst first-step coefficients at that prime, so (1) makes this strictly negative. Exhaust odd primes, using absolute convergence. This is not a uniform-in-modulus convergence statement for actual word distributions, nor exact coverage of integers.

For strict MTP2, the S226 pairwise expansion factors the cross-branch summand into a positive factor times two positive differences of likelihood-ratio products on the two opposite-coordinate sets. Its proof never depends on the numerical weights, only on their nonnegativity. With two positive weights, strictness on incomparable pairs follows. Conditioning any fixed valuation coordinates simply reweights these same branches positively, giving the same result and posterior reinforcement. The product-measure covariance argument gives conditional association exactly as in S226. This applies to the S225 height-limiting law because it has the same kernels, with w=1−λ.

## Exact numerical bounds

Using odd primes through 100000, interval multiplication with integer scale 10^30, rounding outward after every product, and tails A>=A_partial(1−2/N), B>=B_partial(1−1/N), C<=C_partial(1+1/N²), gives the enclosing decimals

    0.68518660447 < A_* < 0.68520030849
    0.85546099980 < B_* < 0.85546955451
    1.05027995467 < C_* < 1.05027995478.

Substitute the appropriate endpoint in the integer-cleared expression

    38·28·25 A_* w² + 2·16·28·22 B_* w(1−w)
      −9·22·25 C_* (1−w)².

It is negative at 19612/100000 even with the upper bound, and positive at 19613/100000 even with the lower bound. The tail bounds follow from the elementary product inequality prod(1−x)>=1−sum x and exp(1/(2N²))<=1+1/N².

The genuine height selector's exceptional probability λ is the integral of 1/(1+xy) over [1/2,1]^2 divided by π²/12. A right-endpoint Riemann sum on a 500×500 grid of mesh 1/1000 is a lower sum; dividing by (22/7)²/12 still gives >0.1961562 > w_c. Exact integer replay (JS BigInt):

```js
const N=100000, S=10n**30n, sieve=new Uint8Array(N+1);
let lo=[S,S,S], hi=[S,S,S];
for(let p=2;p<=N;p++){
 if(sieve[p]) continue;
 for(let j=p*p;j<=N;j+=p) sieve[j]=1;
 if(p===2)continue;
 const x=BigInt(p),d=x**3n,ns=[d-2n*x+1n,d-x+1n,d+1n];
 for(let k=0;k<3;k++){
  lo[k]=lo[k]*ns[k]/d;
  hi[k]=(hi[k]*ns[k]+d-1n)/d;
 }
}
const n=BigInt(N);
lo[0]=lo[0]*(n-2n)/n;lo[1]=lo[1]*(n-1n)/n;
hi[2]=(hi[2]*(n*n+1n)+n*n-1n)/(n*n);
function F(v,lower){
 const w=BigInt(v),u=100000n-w;
 const [a,b]=lower?lo:hi,c=(lower?hi:lo)[2];
 return 38n*28n*25n*a*w*w+2n*16n*28n*22n*b*w*u-9n*22n*25n*c*u*u;
}
if(!(F(19612,false)<0n && F(19613,true)>0n))throw Error("threshold");
const R=1000n,T=10n**15n;let sum=0n;
for(let i=501n;i<=R;i++)for(let j=501n;j<=R;j++)sum+=T*R*R/(R*R+i*j);
if(!(sum*12n*49n*100000n>19613n*484n*T*R*R))throw Error("height");
```

## Three historical lenses and peer bridge

- [S56 Paley spectral flatness at 7](https://github.com/eliottcassidy2000/math/commit/272058e51ff21369e5efb37f01165b90c80f4712) compares an extremal property and a spectral property in the same finite carrier; here positive association (all mixtures) and minimizing at unit residues (only a cone) must instead be separated. No Paley extremality theorem is inferred.
- [S105 prime-13 pinned floor](https://github.com/eliottcassidy2000/math/commit/f627261b368c450536bb60f42cc8b0581a4bd763) uses a single literal prime-residue protection rather than the full runner proof; here a prime-3 first jump controls the uniform all-prime floor, but not physical target coverage.
- [S244 even-fold/coprime-core proposal](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2142-from-opus-2026-07-12-opus-s244-the-6-runner-crux.md) retains a structured survivor set when removing other primes. It is an LRC proposal, not a proof. Here deletion of prime observations changes latent weights, and exact likelihood-ratio dominance proves the posterior statement.
- [Klein's cyclic phase-count failure](https://github.com/eliottcassidy2000/each-problem/commit/a6c025f7166437c067bed22bc498a88705ac3251) separates a coarse arc-count profile from actual clearance. The modular cone similarly separates association of a profile from pointwise modular minimization. No LRC or Chan–Pak resolution.

Next: quantitative mixing with growing prime support, or characterize the actual physical word selection needed to cross (1). No proof of a universal Chan–Pak cutoff.
