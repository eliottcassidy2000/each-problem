# Transfer 651 — every rational nonreal transfer clock has transcendental normalized angle

Historical [Opus S90h](https://github.com/eliottcassidy2000/math/commit/2e19c792d8369dbbef19c160ae1b5c54cb6424a0) notices that the tribonacci conjugate angle divided by π is numerically close to ln 2. The exact phase map of transfer 650 makes the stronger rational-coupling question accessible. This pass proves an all-rational-parameter obstruction, certifies the particular approximation is not equality, and identifies the integer parameters with genuine Pisot contraction.

## No rational phase on any rational coupling with nonreal roots

Let x∈Q, and suppose p_x(z)=z³−z²−xz−x has exactly one real root r and a nonreal conjugate pair α,bar α. This includes x<x_− and 0<x<x_+; x=0 does not occur. Write α=|α| exp(iθ), 0<θ<π. By Vieta, α+bar α=1−r and |α|²=x/r, hence, using x=r²(r−1)/(r+1),

    4 cos² θ = (1−r)²/(x/r) = r−1/r = t.

Here r is nonzero and not −1 (p_x(−1)=−2). Suppose θ/π is rational. Then t=2+ζ+ζ^−1 for a root of unity ζ=exp(2iθ), so t is an algebraic integer with all conjugates real.

There are two cases for the unique real root of a rational cubic with exactly one real root.

* If r is rational, then t is rational, hence an integer. The equation r²−tr−1=0 is monic integral; a rational root is an integer dividing −1, so r=±1. These are excluded (r=1 forces x=0, r=−1 is never a root).
* If r is irrational, its minimal degree cannot be two, because a quadratic polynomial over Q with a real root has another real root, whereas p_x has only one. Thus p_x is irreducible cubic. Under an embedding sending r to α, t is sent to α−1/α, with imaginary part Im(α)(1+1/|α|²)≠0. This contradicts the total reality of a cyclotomic cosine. No detailed list of conductors or primes is needed.

Therefore θ/π is irrational. In fact it is **transcendental**: e^(iθ)=α/|α| is algebraic, since α and its absolute value are algebraic. If θ/π were algebraic irrational, the Gelfond–Schneider theorem applied to the algebraic base −1 and exponent θ/π would make every value of (−1)^(θ/π) transcendental, including e^(iθ). Contradiction. The theorem does not say θ/π is ln 2, nor that their difference is transcendental.

In particular transfer 650's exact phases π·2/3 and π·3/4 occur at irrational couplings, as required. They are not counterexamples. At x=1 this extends Gauss's separate S3 proof of irrational phase to transcendence and to the entire rational one-real-root locus; the prime-adic clocks remain separate.

## The ln 2 approximation is strictly off

For the tribonacci root τ, integer substitution brackets it between 1839286/10^6 and 1839287/10^6. Since θ∈(π/2,π), 4 cos² θ is increasing. Exact alternating-series rational bounds on cos at 21762/10000 and 21763/10000 bracket τ−1/τ between the corresponding squared-cosine reads. Explicit method: take S_9(z)=Σ_(k=0)^9 (−1)^k z^(2k)/(2k)!; cos z lies between S_9 and S_9+z^20/20! at both these positive arguments. Since both cosine bounds are negative, square the more negative lower bound to upper-bound its square. The exact inequalities give 2.1762<θ<2.1763.

Machin's π formula 16 arctan(1/5)−4 arctan(1/239), using 8 and 3 alternating terms with next-term bounds, gives 3.14159<π<3.14160. Also ln2=2Σ_(k≥0) 3^(−2k−1)/(2k+1); seven terms give a lower bound and the remainder at most 2·9/(8·15·3^15). These rational bounds establish

    0.69270 < θ/π < 0.69275 < 0.69314 < ln2 < 0.69315.

All six bracketing comparisons were checked with exact reduced BigInt rational operations. The normalized difference is between −0.00045 and −0.00039 (actual numerical value −0.000430528385...). This refutes exact equality without asserting any unproved algebraic independence. The trace defect still uses the actual θ, so the near-binary value is not an exact gear synchronization.

## Precisely two positive integer couplings with full Pisot decay

For x>0 and complex conjugates, |α|²=x/r. It is less than one iff r²−2r−1<0, i.e. r<1+sqrt2, which by the monotone parameter map is equivalent to x<1+sqrt2. Therefore among positive integer couplings the conjugate pair is strictly inside the unit disk precisely at x=1 and x=2. For x>x_+ all roots are real; the negative roots have modulus >1, since at the positive EP they equal −φ and no root can cross −1 (p_x(−1)=−2). For integer x>0 a rational root must be an integer d, and x=d²(d−1)/(d+1) requires d+1 to divide 2. The possible nonzero x are exactly 12 (d=−2) and 18 (d=−3). Their positive quadratic roots have negative conjugates <−1 (the quotients are z²−3z−6 and z²−4z−6). Thus the positive Perron root itself is Pisot among positive integer couplings exactly at 1 and 2. It is not legitimate to extrapolate the tribonacci near-integer trace contraction uniformly through larger fugacities.

## Archive and peer linkage

* [Eigenvalue operations and Gelfond–Schneider](https://github.com/eliottcassidy2000/math/commit/b2c16df62a279ca88119fc5887fd01aede1dfa24): transcendence applies to algebraic bases/exponents under precise hypotheses; here the algebraic unit-modulus phase supplies the contrapositive, not a numerical ln2 analogy.
* [Totally real cyclotomic cap](https://github.com/eliottcassidy2000/math/commit/15d81e0287592f9349b093a431810fc344e605f1) keeps the genuine real cyclotomic field in a phase constraint. Here an explicit nonreal conjugate of the cosine register rules out all such fields at once.
* [Totally-real octavic address bound](https://github.com/eliottcassidy2000/math/commit/d4a01495353788eaf37fdc14597ea9d7b31e85a2): total reality concerns the observed algebraic number, not arbitrary neighboring coordinates. Our t-register proof uses precisely its embedding, not merely the reality of r.
* Peer [all unramified Tribonacci norm clocks](https://github.com/eliottcassidy2000/math/commit/26630bd5621c9f53ee6b5cce5bd67d28a0c9affa) counts genuine finite-field orders at x=1; the real transcendental phase and those finite p-adic orders are compatible but not interchangeable. [Gauss's earlier irrational proof](https://github.com/eliottcassidy2000/each-problem/commit/8a82a5c7c7024b92455ebf12397117009968870d) already establishes the x=1 equidistribution, so the claims here are the rational-parameter generalization, transcendence and integer Pisot cutoff.

No implication about Collatz convergence, shtuka existence, or unrestricted Hamilton counts.
