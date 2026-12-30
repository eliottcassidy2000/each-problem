# Modular harmonic support: exact residue counts, complete obstruction, and independence ladders

Transfer 1818, reconciled index1554, [Oracle S531](https://github.com/eliottcassidy2000/math/commit/76e935f287a67aeee68fd55cf80df7bd07d89387). The archived n=4 odd-sum support law has an exact extension to every n, despite the wider Fourier support at n>=6. This is a support and independence theorem, not a general sign bound on the surviving resonance sum.

Let f_n=1[||t||>=1/n] and centered g_n=f_n-(1-2/n), n>=3. Put q=n/gcd(n,2). Its nonzero Fourier coefficients are -sin(2pi k/n)/(pi k), and are nonzero exactly when q does not divide k. For any chosen nonempty subset of speeds, divide its own common gcd, so the resulting positive v_1,...,v_m have gcd1 (equivalently gcd(q,v_1,...,v_m)=1 suffices for the residue count). Scaling time by that gcd preserves the joint flag law under Haar uniform time. The gcd1 normalization is needed for the integer lifting below.

## 1. Full-support resonance criterion and exact count

An exact frequency vector k_i with q not dividing any k_i and sum v_i k_i=0 exists if and only if there is a nonzero-residue vector r_i mod q with sum v_i r_i=0 mod q. Necessity is reduction. Conversely sum v_i r_i=qM; Bezout gives integers z_i with sum v_i z_i=-M, so k_i=r_i+qz_i is an exact resonance and no k_i vanishes mod q.

The number of compatible residue vectors is exactly

    N_q(v) = (1/q) sum_{d|q} phi(d) (q-1)^{u_d} (-1)^{m-u_d},
    u_d = #{i: d divides v_i}.

To prove, apply additive character orthogonality modulo q. For a character of order d, summing its value on v_i r over all r≠0 gives q-1 if d|v_i, else -1. There are phi(d) such characters. Multiplying and grouping proves the formula. For q prime and u speeds nonzero mod q this simplifies to

    (q-1)^(m-u) * [(q-1)^u+(q-1)(-1)^u]/q.

In particular prime q>=3 vanishes exactly when u=1. For q=2 there is only residue1, so N=1 or0 according as the number of odd normalized speeds is even or odd.

For **every composite or prime q>=3**, the full-support residue obstruction is equally simple:

    N_q(v)=0 iff exactly one speed is a unit mod q and every other speed is 0 mod q.

Proof: a nonunit speed permits a nonzero annihilating residue (choose q/gcd(v_i,q)), hence its attainable outputs include 0; a unit permits all nonzero outputs. If there are no units, choose all annihilators. If there are at least two units, cancel in pairs of outputs +1,-1; for odd unit count use one triple 1,1,-2, valid for q>=3. If there is exactly one unit and some other speed is nonzero mod q, set that other residue to 1 and cancel its nonzero output with the unit, annihilating the rest. If all other speeds vanish mod q, the unit's nonzero output cannot cancel. This proves both directions, with no primality condition. For m=1 the same statement gives absence as expected.

The count characterizes existence of supported exact resonances, not their total signed weight. A nonempty resonance set may still cancel. If it is empty, however, the corresponding centered multilinear integral vanishes: use Fejer smoothing with the same Fourier support and bounded pointwise-a.e. convergence, then integrate the finite expansions.

## 2. The no-resonance valuation chain is a full independence certificate

Suppose that after gcd normalization one speed is a unit modulo q and all others multiples q. Under t->t+j/q the remaining flags stay fixed. The q phases of the selected speed are uniformly spaced, and the number lying in the danger arc of length 2/n is exactly 2q/n almost everywhere (1 for even n, 2 for odd). Therefore averaging its safe flag over these q shifts gives the constant 1-2/n. The selected binary flag is independent of the ENTIRE vector of remaining flags, not merely pairwise. This gives recursive peeling: remove that speed and divide the remaining common gcd, repeating whenever the condition holds.

Moreover the following combinatorial criteria are equivalent:
- Every pair of speeds has no supported exact two-term resonance (with its own gcd normalization).
- For every prime p^a exactly dividing q, order all speed valuation vectors simultaneously so that every successive vector increases by at least a in every coordinate.
- Every subset of size at least two has no supported full resonance.

For the pair proof, if A,B coprime their exact resonance pairs are (Bt,-At). Support fails exactly when q divides A or B (the other then coprime to q). This is precisely the stated coordinatewise strict valuation separation. If every pair satisfies it, the vectors form one total componentwise order, and the gaps between successive vectors are the required prime-power exponents. Normalize any subset by its gcd. The first speed is a unit mod q and all the others are divisible q, so every centered term including the first is absent by the modular criterion (also q2), and the same argument recursively applies to its suffix. The converse follows by taking pairs.

Consequently any such valuation-chain bank has **mutually independent safe flags** at the fixed threshold 1/n, with exact safe mass (1-2/n)^m. The explicit q-adic family {1,q,q²,...,q^(m-1)} satisfies the chain. Actual independence may also occur despite supported exact resonances, because those terms can cancel; we classify the no-supported-resonance criterion rather than claim an if-and-only-if for all genuine independence. At arbitrary unrelated real thresholds this q-adic independence need not hold.

## 3. Replay and significance

27,305 primitive residue tuples modulo q=2,...,10 with m=2,3,4 were checked by exact modular convolution against the divisor formula and obstruction criterion; 284 were empty, no mismatches. No floating-point Fourier evaluation is needed.

This recovers the one-bit odd-sum n4 rule and corrects the source's bound missing reduced gcd factors: a pair contribution depends on normalized speeds A,B, not raw ab. The [reviewed S526 result](https://github.com/eliottcassidy2000/proven-conjectures/commit/33b2cfa1ea551f348747f3a92e2783a77a103c98) already supplies sharp parity-cancelled masses and unique primitive four-runner wall-only bank. The [S529b mod-8 cubic law](https://github.com/eliottcassidy2000/proven-conjectures/commit/7382ee316deaef5ec58e3d849a8c56c69c2e7489) illustrates actual cancellation despite possible support; the present theorem does not replace it.

Three further archive links: [missing-difference parity orbit](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a), which likewise distinguishes residue support from aggregate distribution; [divisor-board exponent slots](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), the literal boundary perspective; [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) separates independent phase clocks. The valuation chain is also a direct q-adic digit analogue of the user's modular multiplication-table/Collatz coordinate program: exact peeling uses a named divisibility ladder, not a heuristic pseudorandom law.

Nonnegativity of a measure alone remains tautological, not a Lonely Runner proof at a zero-measure tight point. The support obstruction theorem and independence ladder are unconditional; surviving resonances still require actual estimates or boundary witnesses.
