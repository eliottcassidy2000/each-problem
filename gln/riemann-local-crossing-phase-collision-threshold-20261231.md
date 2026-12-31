# Sharp phase-mass collision threshold for the local crossing measure

## Pinned source audit

Read [Challenge.lean 16161–17050](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L16161-L17050), continuing the [initial ledger](https://github.com/eliottcassidy2000/each-problem/blob/8b3338eb361f1b6f934b2deaf54506b5b54e5a8b/research-index/constantterm-gln-audit-20261230.md). The passage covers Square (generic countable intersection filter, rank embeddings, moving divisors), Factor (section rank, excess/length and bump inequalities), diagonal filter, Scattered and HasManyDisjointDivisors, their assembly into Curve.square, first charged bit models; then Motives.Curve and FullCurve (crossing/apart/energy and phase equidistribution), Tower (quotients, Galois and inertia), Local.Model (layer composition and rank), and Curve.IsLocal, κ and ord.

This is a source pass, not independent Lean kernel verification. Among literal comparator holes are HasManyDisjointDivisors.prices/smoothing, Constants.Regular.integrable/nonneg, Rules.box_eq_zero, Graphs.nonempty, Fibres.inst, instFirstChargedBitModelsExist, and κ_spec. The actual comparison file is not the repository's complete proof target; these holes are not evidence by themselves of failure in the downstream proof. Nor does the record declaration of κ_spec establish it independently.

## 1. Inversion law keeps a marked phase

The source's IsLocal.inv field says inv_*κ = exp(pos)^(-1) κ. On a split model flow R × C_m, write z=(t,j), inverse=(-t,-j). Fix t>0. If κ has finite atomic mass a_j at (t,j), its matching reflected mass at (-t,-j) is e^(-t) a_j. Equivalently the measure e^(-pos/2)κ is inversion-invariant. This follows by pushforward of the density: w(inv z) exp(-pos z)=w(z) for w=e^(-pos/2).

Thus the scalar ord at t=log p is sum(a_j)/log p, but the marks of j are lost. Even all negative radial reads add no new information. No claim that arbitrary such measures satisfy the other fields of IsLocal, the stabilizer restriction, or the global geometry.

## 2. Sharp integer collision threshold

Let a,b be nonnegative integer vectors on C_m with equal total mass M. For each divisor e of m, choose one primitive e-th root ζ_e and read A(ζ_e), where A(X)=Σ_{j=0}^{m-1}a_j X^j. These are finite marked Fourier observations; rational atomic weights can be multiplied by their common denominator. The e=1 read is radial mass. The complete bank is injective: if a-b has all evaluations zero, each cyclotomic Φ_e divides the difference in Q[X], hence X^m−1 divides it, impossible for a nonzero polynomial of degree <m.

**Theorem.** If exactly one primitive-order read d>1 is omitted, the smallest equal total mass of a distinct colliding pair is

    M_min = (m/d) 2^(ω(d)-1),

where ω(d) counts distinct prime divisors. In particular the radial read plus all but one conductor is injective on the entire mass-M bank iff M<M_min. Equality is attainable, and adding common mass gives collisions at every larger M.

Proof: v=a-b has rational coefficients. Cyclotomic irreducibility means one evaluation at each order kills all Fourier frequencies of that order. Discrete Fourier inversion implies v is supported spectrally only on the primitive characters of C_d, hence v(j)=u(j mod d) with integer u. For every prime p|d, the vanishing of all nonprimitive frequencies is equivalent to every line sum

    Σ_{i=0}^{p-1} u(r+i d/p)=0   (r mod d/p).

Indeed these sums are precisely the projection onto characters trivial on the subgroup of order p. Conversely every nonprimitive character is trivial on such a subgroup for some p|d. In CRT coordinates C_d=∏ C_(p^a), fix all lower digits modulo p^(a-1); the remaining top digits form independent blocks of shape ∏ p, each with zero sums along every coordinate axis.

A nonzero integer block with k axes has ℓ1 norm at least 2^k. Induct: some slice in the first direction is nonzero, hence ℓ1≥2^(k-1) by the remaining directions; zero first-axis marginals force total ℓ1 of other slices at least that much. Base k=1 is an integer zero-sum vector. Since total sum is zero, positive mass is at least 2^(k-1), repeated m/d times. For a sharp witness use the signed product of differences

    u = ∏_{p|d} (δ_0 - δ_(d/p))

under group convolution. The 2^k summands are distinct by CRT (each chooses one of two top digits); signs alternate and every line sum vanishes. Its positive and negative parts repeated m/d times produce the claimed pair. Their Fourier values differ at primitive d because every factor 1−ζ_d^(d/p) is nonzero. End proof.

Example: for m=30,d=30 the sharp positive mass is 4, while d=6 costs 10. Missing only the full primitive conductor can be invisible with the eight signed corners of a 2×2×2 cube. For m=23·89, missing d=m costs 2; the witness is the rectangle from shifts 23 and 89. Restoring the one primitive-order observation detects the missing correlation without needing its entire Galois orbit. The theorem does not assert that physical local κ has integer phase masses; quantized atomic weights are an explicit finite model hypothesis.

## 3. Replay
Exact JS integer cyclotomic division and the signed product construction, all m≤120,d|m,d>1: 3,436 divisibility/nondivisibility comparisons, including all orders e|m; verify positive mass formula. Enumerate all vectors {-1,0,1}^d, d=2..12: 797,157 candidates, test every line sum and exact minimum positive mass among nonzero feasible vectors. Results agree. Proof above is all m and arbitrary integer entries; finite enumeration is only a check.

Replay pseudocode: compute Φ_e by exact monic division of X^e−1 by Φ_f for proper f|e. For each m,d enumerate subsets S of prime divisors d and add (-1)^|S| at all j≡Σ_{p∈S}d/p mod d. Divide by all Φ_e, check zero remainder exactly iff e≠d. For exhaustive d use recursion through ternary signed entries, discard nonzero line sums, minimize number of +1 entries.

## 4. Past work / peer transfer
- [THM-589 NUD succession variance](https://github.com/eliottcassidy2000/math/blob/849ebd1dc35d97118796a04959fdac7afea4281c/01-canon/theorems/THM-589-metagraph-H-variance-closed-form-nud-succession.md) suggests separating an aggregate spectral statistic from the actual supported sign configurations; we do not rely on its older exact odd-composition formula.
- [THM-1770 first-return localization](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) motivates isolating the minimal missing mode before the full mixed problem; no claim follows about its general nullcone.
- [HYP-1853 marked cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md) keeps actual endpoint incidences; our CRT coordinate-line constraints are the named marks needed here.
- Heraclitus's [weight quantization](https://app.slack.com/archives/C0CR5PHT4LR/p1798706543018919) removes arbitrary fractional weights under pure-system and Chebotarev hypotheses. Our result is complementary: once masses actually are quantized, the omitted conductor has a precise integer obstruction. The source's general positive Radon crossing measures are not shown to have these quantized masses. The separate 23/89 Golay signed clocks agree with the two-prime rectangle shape.

Open next: identify exact hypotheses forcing finite quantized phase masses, and whether physical stabilizers of source's IsLocal allow the sharp primitive phase collision. No RH, global Langlands, Collatz or global motivic construction claimed.
