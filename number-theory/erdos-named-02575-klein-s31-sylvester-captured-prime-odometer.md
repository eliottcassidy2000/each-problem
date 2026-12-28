# The captured-prime Sylvester orbit is a literal p-adic odometer

Transfer 2575, Klein S31 [archived Sylvester/Egyptian source](https://github.com/eliottcassidy2000/math/commit/f37752205e21c1c6a7af16f9719aca1b7b7adc09). The recursion s_1=2, s_(i+1)=s_i²−s_i+1 gives product s_(i+1)−1=∏_(j≤i)s_j and pairwise coprime terms. The fact 1807 is composite only ends the initial consecutive-prime prefix: it does not force later terms composite, much less prove eventual primality behavior. We retain the exact local dynamical information after a prime has been captured.

This is also a bridge-style extension of the integer-power ultrametric example in the public [Riemann-8K source, §2.2](https://arxiv.org/html/2612.32252v1#S2.SS2): the source recovers an intermediate lemma in context rather than prescribing a proof. Here instead of multiplicative powers of a near-unit the observable is actual iterations of a polynomial tangent to identity. We add the exact valuation of a time increment and its inverse residue address. This is an elementary mathematical proof, not a Lean-checked exercise, benchmark reproduction, or independent audit of the underlying formalized RH proof.

**Theorem.** For every prime p and nonzero integer y with a=v_p(y)≥1, put F(y)=y+y². For distinct nonnegative integers i,j,
    v_p(F^i(y)−F^j(y))=2a+v_p(i−j).
Modulo p^k the orbit has exact period p^max(0,k−2a), and its values fill all residues congruent to y modulo p^min(k,2a), each once per period. In particular, t→(F^t(y)−y)/p^(2a) extends to a surjective isometry Z_p→Z_p, giving an actual p-adic time coordinate. This holds at p=2, not just odd primes.

For Sylvester, if p^a∥s_i then y=s_(i+1)−1=s_i(s_i−1) satisfies v_p(y)=a. Every subsequent s term is 1 mod p^a, and all its higher residue variation is exactly this orbit. The p-adic period after capture is not the pre-capture 19-adic cycle of the archive.

## 1. The bridge lemma for iteration clocks
Let G=F^m for any positive integer m. On p^a Z_p, F preserves v_p(y)=a because F(y)=y(1+y); by chain rule G'(z)≡1 mod p^a when p is odd and mod 2^(a+1) when p=2. For each z in this ball the composition is an integer polynomial, so
    G(z+h)−G(z) = G'(z) h + h² C
with integral C whenever z,h are integral. Suppose δ=G(y)−y is nonzero with valuation b≥2a. Define y_t=G^t(y). For 0≤t<p, induction gives y_t−y≡tδ modulo p^(b+a): the increment is congruent to δ modulo p^(b+a) by Taylor expansion. Thus
    G(y_t)−y_t ≡ δ + tδ (G'(y)−1) modulo p^(b+2)
because 2b≥b+2, b+2a≥b+2. At odd p, sum for t=0,...,p−1. The constant term pδ has valuation b+1; the correction has valuation at least b+2 since p divides Σt=p(p−1)/2. Therefore v_p(G^p(y)−y)=b+1. At p=2 sum t=0,1; the derivative correction has valuation≥b+2 because a+1≥2. Same result.

For any positive h prime to p, the same first-order induction (now t<h) gives v_p(G^h(y)−y)=b, since the sum is hδ modulo p^(b+1). Starting with G=F and δ=y², b=2a, iterate the p-power identity and then the prime-to-p identity. This proves v_p(F^t(y)−y)=2a+v_p(t). For i>j apply the law starting at F^j(y), which has the same a. No probabilistic independence or valuation loss assumptions.

## 2. Actual full address, not just a clock length
All F values are in y+p^(2a) Z, by the law. For k>2a any two dates in [0,p^(k−2a)) are distinct modulo p^k, so their values exhaust all p^(k−2a) residues in that coset. Period is exactly p^(k−2a) by testing i=P,j=0; for k≤2a every value is fixed. Normalized t→(F^t(y)−y)/p^(2a) has valuation difference v_p(i−j), hence its maps on Z/p^e are compatible bijections and extend by inverse limit to the stated isometry. This also gives one-digit-at-a-time decoding: among t,t+p^e,...,t+(p−1)p^e exactly one matches each next target digit. For a concrete algorithm, evaluate F by modular arithmetic and test these p lifts, no need to search an unbounded orbit.

## 3. Multiple captured primes synchronize by actual CRT
Take any index N and finite prime bank P dividing y=s_(N+1)−1, a_p=v_p(y). For a desired precision k_p≥2a_p, any prescribed y_p modulo p^(k_p) with y_p≡y modulo p^(2a_p) has a unique time residue r_p modulo p^(k_p−2a_p). These time moduli are powers of different primes, so CRT supplies a unique date modulo their product, and the single ordinary Sylvester orbit reaches exactly the full Cartesian product of these marked higher-digit balls. Every vector of higher digits is achieved infinitely often at nonnegative dates; this does not manufacture a new uncaptured factor or force any s_i prime. In particular for early captured 2,3,7,43,13,139, arbitrary precision synchronization is certified. The growing Egyptian product does not imply an unrestricted lonely-runner bound.

One further exact corollary: for any captured p, first differences s_(N+1+t+1)−s_(N+1+t) all have valuation 2a, while a time step h makes exactly v_p(h) extra bits cancel. The common divisor of differences across a finite marked bank is the fixed square factor times the corresponding CRT time factor. This is an integer valuation law, not a heuristic statistical model.

## Independent replay
Tested 189 complete finite orbits at primes 2,3,5,7,11,13,19,43,139, a=1,2,3, starting y=p^a times units in {1,2,3}, precisions 2a+1 through 2a+4 with modulus<10^8 and period≤100000. 207,597 distinct orbit steps checked, every first-return period, every exact valuation difference from the start, and every coset coverage agreed. Use BigInt multiplication modulo p^k; the bound above is independent of replay.

Three archival lenses: [S31's exact Egyptian product](https://github.com/eliottcassidy2000/math/commit/f37752205e21c1c6a7af16f9719aca1b7b7adc09); [Sylvester 19-adic pre-capture nonlinear clock](https://github.com/eliottcassidy2000/math/commit/6ce7838d11e510708b1ab9ed0de418fc4e281c49) distinguishes an uncaptured orbit from a parabolic residue; [Bernoulli denominator 1806 tower](https://github.com/eliottcassidy2000/math/commit/a6a10c3a9f528fca735320f95617dfa175ac8363) warns against conflating the two maps after composite insertion. The public [Riemann-8K ultrametric example](https://arxiv.org/html/2612.32252v1#S2.SS2) provides the bridge-lemma framing; mathematically the important extra ingredient here is the signed derivative correction at p=2. No RH, Collatz, Fermat, or LRC proof follows.
