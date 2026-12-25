# Transfer 626 — one-prime fundamental domain, two-prime obstruction, and almost-invariant bits

Historical source: [kind-pasteur S116h5](https://github.com/eliottcassidy2000/math/commit/9042281011c369b8c8e916daf519411aca86a2ce). The archive introduces Cayley-rational equivalence as a Vitali-like construction. We sharpen the claim to a rank threshold and distinguish measurable invariance from finite accuracy. The archive's tournament analogy is not literal nonmeasurability.

## Theorem 1 (exact threshold)
Write Q(x)=(1+x)/(1-x), y=log_2 Q(x), for 0<=x<1. Use the full rapidity line when discussing a group action, or restrict orbit equivalence to the half-line. Let P be a nonempty finite set of distinct primes. Allow Q-multiplication by all integer powers of primes in P.

For |P|=1, log Q has one period log p. Its half-open fundamental interval [0,log p) gives an explicit measurable transversal, with quotient the circle and normalized Haar measure. If |P|>=2, the subgroup of log Q translations is countable and dense; all orbits are countable and dense and no Lebesgue measurable transversal exists, even on the half-line. Every measurable invariant with values in a standard Borel space is almost surely constant on the rapidity line. These statements transfer through Cayley coordinates, whose change of variables has positive smooth density on compact subintervals.

Proof: for different primes p,q, log q/log p is irrational by unique factorization. Quotient by log p yields the circle and irrational rotation. Its orbits are dense. A measurable transversal on the circle has disjoint countably many translates covering the circle; translation invariance makes their total mass either zero or infinite. For a transversal on the half-line project its marked representatives modulo log p. Partition into countably many strips, whose projections are disjoint because the transversal has at most one representative per p-orbit. The projection is measurable and selects exactly one point per irrational-rotation orbit; contradiction. If P has additional primes, its projected group remains countable and acts freely after quotienting out exact periods, so the same argument applies. For an invariant measurable set on the circle, Fourier coefficients at every nonzero k vanish: c_k=e^(2pi i k log_p q)c_k. Therefore the set is null or conull. Apply this to a countable separating family of measurable sets in the target to obtain an almost surely constant invariant. For full rational multiplicative equivalence, the same argument applies. The two-prime threshold does not depend on the density of the underlying rational interval alone.

## Theorem 2 (max-entropy approximate observers at every finite bank)
Take base p, circumference one in y=log_p Q mod 1. For r additional primes q_j set alpha_j=log_p q_j. For K>=2 there exists 1<=k<=K^r with max_j ||k alpha_j||<=1/K: partition the unit r-cube into K^r half-open cells and compare the K^r+1 vectors indexed 0..K^r.

Define B_k(y)=1[{k y}<1/2]. Each B_k has exactly one bit of Shannon entropy under uniform y. For any t,
 Pr(B_k(y+t)!=B_k(y))=2||kt||.
This follows by symmetric difference of two semicircles after the k-fold covering map. In particular every generator in the prime bank has disagreement <=2/K, and a word of L signed generator steps has disagreement <=min(1,2L/K) by the triangle inequality and invariance of Haar measure. The joint event of failure on any of the r positive generators has mass <=min(1,2r/K), without any independence assumption. Thus finite arbitrarily accurate tests cannot force a nonconstant observer to be an *exact* measurable orbit invariant. The same holds with the base generator itself because that action is exactly the identity in the quotient.

For a single irrational rotation, the equality above also gives an exact finite-frequency test: among the balanced square waves B_1,...,B_M the best single-step disagreement is 2 min_{1<=k<=M}||k alpha||, and for a bank the optimal worst error in this family is 2 min_{k<=M} max_j||k alpha_j||. This is a concrete marked denominator cost.

## Theorem 3 (bandlimited stability, but no uniform gap)
For an L2 observer f of mean zero with Fourier support |k|<=M on the circle,
 sum_j ||f(.+alpha_j)-f||_2^2 >= 4 min_{1<=k<=M} sum_j sin^2(pi k alpha_j) ||f||_2^2.
Parseval gives equality for a minimizing sine/cosine mode. This constant is positive at every finite M if one alpha is irrational. No M-independent positive bound exists: the simultaneous pigeonhole denominator above makes the coefficient <=4r pi^2/K^2. In particular this is a genuine finite-register obstruction, not just an appeal to a dense orbit. For a binary balanced observable the squared L2 increment equals the discrepancy probability; the square-wave result provides explicit high-resolution near-invariants even though exact invariant bits have entropy zero.

## Controls
Base 2, extra primes ordered 3,5,7,11. Numerical enumeration of k<=16^r gave the following minimizing k and maximum disagreement (floating-point checks, not needed for the proof):
- r=1: k=12, max discrepancy 0.039100017308; Dirichlet guarantee 0.125.
- r=2: k=118, max discrepancy 0.051150170193; Dirichlet guarantee 0.125.
- r=3: k=3125, max discrepancy 0.050593046013; Dirichlet guarantee 0.125.
- r=4: k=33315, max discrepancy 0.071250196866; Dirichlet guarantee 0.125.
Replay:
```js
const a=[3,5,7,11].map(Math.log2);
for(let r=1;r<=4;r++){
 let best=Infinity, bk=0;
 for(let k=1;k<=16**r;k++){
   let d=Math.max(...a.slice(0,r).map(t=>Math.abs(k*t-Math.round(k*t))));
   if(d<best){best=d;bk=k}
 }
 console.log(r,bk,2*best);
}
```

## Archive and peer synthesis
- [Stationary quotient mantissa rotation](https://github.com/eliottcassidy2000/math/commit/a92b26e073301e9095b98eee6feb92cd3b6aa8ab): irrational rotation there acts on a necessary stationary Collatz quotient, not on an actual unrestricted integer trajectory. The present near-invariant theorem warns against claiming finite phase tests establish exact orbit invariance.
- [Complement half-tiling fundamental domain](https://github.com/eliottcassidy2000/math/commit/3fd82ec5a65fc0c3eaec7313bc93e7a369ea9231): finite involution has a measurable/combinatorial transversal with a fixed spine; here a single discrete prime has a legitimate fundamental strip, while the second prime destroys any measurable choice.
- [Triple coherence beyond pair coverage](https://github.com/eliottcassidy2000/math/commit/bb315493f9fb1b0677c60bbb45e7ca85aab77be6): a finite tournament invariant can forget a named orientation even when it separates many boards. The precise analogous warning is finite-register incompleteness, NOT Vitali nonmeasurability of finite tournaments.
- [Gauss multiplier stabilizers and Fermat-product criterion](https://github.com/eliottcassidy2000/each-problem/commit/91167ba04d733b07970dd23bd996c9cc0c2f1a38): the distinction is between finite stabilizer action and dense infinite translation action. Both keep marked prime contributions, but only the latter gives a measurable-selector obstruction; neither proves five Fermat primes or Collatz.

Atlas search across each-problem, abstract-structures, translations, numerology for “Vitali rapidity” gave no direct hit at transfer time. The specific theorem above is an elementary extension of the source; no claim of a new general ergodic-theory result. In particular, there is no implication for forbidden Hamilton counts merely from incommensurability.
