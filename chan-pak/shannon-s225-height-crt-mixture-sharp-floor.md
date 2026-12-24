# S225: full fixed-odd-modulus height law, sharp floor and cumulants

This closes the separate height-window gap of the [reconstructed arbitrary odd-modulus kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session225_joint_modular_law_recovery_20261108/PROOF.md), extending our [all-3-adic height law](https://github.com/eliottcassidy2000/each-problem/commit/c4f8d92ef214cc6e2a9d79295dd6adf116f582e6). Every modulus is fixed before letting height X→∞. No uniform-in-modulus convergence, pointwise collision estimate, scalar cutoff or Chan–Pak proof follows.

Use the archived branch kernels A=K00,B=K01=K10,C=K11 at each prime power as explicitly evaluated in [KERNELS.md](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session225_joint_modular_law_recovery_20261108/KERNELS.md). Put alpha=1-lambda≈0.8035922284, where lambda is the ratio of integrals over [1/2,1]^2 and [0,1]^2 of 1/(1+vx), as in S223. The height-weighted density factor for residue r mod q is exactly

    L_q^height(r)=alpha² prod_(p^k||q) A(p^k,r)
               +2alpha(1-alpha) prod B(p^k,r)
               +(1-alpha)² prod C(p^k,r).

Actual probability is L_q^height(r)/q. This is the same common-branch CRT mixture as the fixed-length law, with weights changed by the reciprocal real-height selection. It holds for cumulative heights and dyadic windows in the M2 multiplicity convention. The result is not the product of height-weighted marginal densities.

## 1. Why split SCCs do not break the conditional tilt

The general modulus' normalized O/Z graph has broad gcd classes that can split into finer recurrent SCCs. The source's line-transversal lemma says that every SCC, in each specified E slice, has its D-aU-b reading uniform modulo the reduced gcd modulus; a uniform entering line meets each SCC in proportion to its size. We cannot simply assume pointwise full-class mixing after fixing suffix bits.

Condition on first and last R bits of each of the three O/Z blocks. The initial d=1 class is aperiodic even at arbitrary odd q; its D,U distribution remains uniform after a fixed tail, with E determined by its final letter. First J then the first O or Z of the next block enters a uniform affine line conditional on d and the gcd stratum: from old d=D1,u=U1,e=E1 the entering lines are D=U_new/2-e or D=U_new, respectively. Every additional fixed prefix letter sends such a line to another affine line and permutes its uniform U stratum, because 2 is invertible and the entering E is fixed by the previous literal letter. That preserves the broad D-coset modulo g and the proportional SCC masses. The Cesaro projection of the subsequent random interior therefore is broad-class uniform. A fixed suffix again preserves broad-class uniformity of D,U and sets E to the named last bit times d.

At second J the first next letter selects coset -E_old or 0. The entering state need no longer be a uniform line. Nevertheless, each SCC's Cesaro projected output remains uniform on that coset EVEN AFTER a fixed suffix: for fixed entering E, any fixed suffix followed by F reads D+aU+b with coefficient one on D. The line-transversal lemma applies on that E slice, since all such linear forms are uniform modulo the reduced gcd modulus.

Exactly as in [S223](https://github.com/eliottcassidy2000/each-problem/commit/c4f8d92ef214cc6e2a9d79295dd6adf116f582e6), for total length n the two later block-length phases are asymptotically independent uniforms modulo a common period of the finite graph; the first block is aperiodic. Discard blocks shorter than 2R+K (O((R+K)/n) mass), let n and then K tend to infinity. The averaged product equals the product of Cesaro kernels, not a claim of pointwise mixing. As R increases the real normalized height converges to a b with independent a∈[1,2] uniform and b=(1+v1 x2)(1+v2 x3)(1+v3), all other tapes independent uniform on [0,1]. The archived dyadic integration identity weights the two paired endpoint selectors by 1/(1+vx) separately. Thus the exceptional (last Z, first O) events are independently selected with probability lambda=1-alpha. That gives the same four-branch finite kernel with 3/4 replaced by alpha. CRT factors each branch; K01=K10 at every prime power by the audited formulas, completing the proof of the displayed law.

## 2. Sharp uniform nonvanishing, not just a crude Euler-product bound

For alpha∈[3/4,1] (including the fixed-length and height cases), the minimum over r of L_q(r) occurs EXACTLY at units for q>1. Moreover the exact infimum over all odd moduli and residues is

    L_* = alpha² A_* + 2alpha(1-alpha) B_* + (1-alpha)² C_*,
    A_* = prod_(p odd)(1-2/p²+1/p³),
    B_* = prod_(p odd)(1-1/p²+1/p³),
    C_* = prod_(p odd)(1+1/p³).

It is approached by residues 1 modulo growing odd primorials, and is a strict lower bound at every finite modulus. This sharpens the archived 0.7241995 floor for fixed length to about 0.77186795; the height-weighted floor is about 0.75303057 (rather than the analogous crude 0.71141514 bound). These are approximate evaluations of the explicitly convergent products, not proof of uniform convergence of the physical distributions.

Proof: A and B strictly increase from unit valuation to every positive valuation, by the conditional formulas in KERNELS.md. A's increment from unit to the least positive valuation is >1/p²: for k=1 it is 2/p−1/p², for k≥2 at v=1 it is 2/p−1/p²−3/p³+2/p⁴. C drops by exactly 1/p² then stays constant. Uniformly over all other local factors, their product of A is ≥4/9, since A≥(1−p^-2)^2 and prod_(integers n≥3)(1−n^-2)^2=4/9. Their product C is ≤8/7, since C≤1+p^-3 and sum_(n≥3)n^-3≤1/8, with exp(1/8)≤8/7. Thus the weighted A gain dominates the C loss: alpha²·4/9 > (1-alpha)²·8/7. The B term is nondecreasing. This proves units uniquely minimize in each coordinate.

For unit residues the local factors are independent of prime-power depth. Adding a new odd prime decreases A by at least 1/p², decreases B, and increases C by 1/p³≤1/p². The same weighted comparison proves that adding a prime strictly decreases the total. All products converge absolutely, giving the sharp infimum with no finite attaining modulus. For numerical evaluation truncate at primes ≤M; the ignored A and B losses relative to the partial products are bounded by 2 sum_(n>M)n^-2≤2/M, and C's relative increase is ≤exp(sum_(n>M)n^-3)−1≤exp(1/(2M²))−1. At M=10^6 the partial products are approximately (0.6851993020,0.8554689262,1.0502799547).

## 3. An exact latent two-bit cumulant law

For distinct odd primes, let I_p=1[p divides F] under the limiting height law. Conditional on a shared J~Binomial(2,alpha) (number of zero-coset selectors), all the prime-power projections are independent. At prime precision (k=1), the three zero-residue factors A0,B0,C0 are equally spaced, with common step d_p=(p−1)/p². Hence

    E[I_p|J] = (C0(p)+d_p J)/p.

For r≥2 DISTINCT primes p1,...,pr, all mixed joint cumulants are exactly

    cum(I_p1,...,I_pr) = cum_r(J) prod_i (p_i−1)/p_i³.

One proof uses the mixed coefficient of the logarithm of E[prod_i(1+t_i I_pi)]. Conditional independence makes the product's conditional means affine in J. Constants cancel in cumulants of order ≥2, yielding the formula. Equivalently take derivatives at zero, once in each variable. The cumulants of J are derivatives of 2 log(1−alpha+alpha e^t). Thus distinct-prime covariances are strictly positive, but third cumulants are strictly negative because cum_3(J)=2alpha(1−alpha)(1−2alpha). The hidden shared selector explains both and gives all higher distinct-prime cumulants, not an independence heuristic.

At q=15, the difference L_15^height(0)−L_3^height(0)L_5^height(0) is 2alpha(1-alpha)·8/225≈0.01122359. This recovers the fixed-length 1/75 at alpha=3/4. The true probability covariance divides by 15. For arbitrary prime-power depth, conditional valuations are stochastically ordered by J because every tail A0>B0>C0. Consequently any two bounded increasing functions on DISJOINT prime-coordinate sets have nonnegative covariance (condition on J, then use monotonicity of their conditional means). This does not assert pointwise CRT-prime independence.

## 4. Exact checks and replay

As a rational test of the tilted formula, take alpha=4/5 and enumerate d,U,D modulo q with first density g[4·1(g|D)+1(g|D+1)] and second h[4·1(h|r)+1(h|r+d)]. Divide total by 25q³. For q=15,21,35,45,63 all residues have minimum precisely the units. Their unit factors respectively approximate .812562963,.834432567,.916188921,.812562963,.834432567. Compare exact outputs with the product formula in KERNELS.md using Fraction; the S223 controls already test the single-prime all-k specialization. No finite enumeration of all words approximates the proof.

## Historical links

- [S116m Lucas-Lehmer and Chebyshev product](https://github.com/eliottcassidy2000/math/commit/edfcad56b62b57691d62e931eae8f612866be5cd): distinguish a product identity from a shared recursion; our common coset bit is why multiplication must occur before averaging.
- [S23 Lefschetz/Gauss-sum lens](https://github.com/eliottcassidy2000/math/commit/b8075fdd6071f47da63a8ec9abc778275f7c6db1): a character trace can be exact at fixed modulus without recovering the physical global geometry.
- [S81 observer quotient and sparse carriers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session81_counterexample_families_20261028/README.md): even all observed scalar contexts can lose an operation-relevant mark; the mixture's latent selector is the missing CRT mark here.
- [Opus S86 second packing-base block](https://github.com/eliottcassidy2000/each-problem/commit/fa93bd3aabf420ad9e1f6060c47fe27f4825342b): explicit integer carry constraints and full modular positivity are different objects. The sharp positive floor still does not produce even one missing exact integer.
