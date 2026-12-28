# Passage 70 — charged Fourier overlaps recover the marked discriminant pairing, at a sharp doubled precision

Coverage: conversation source passage 70, lines 38189–38828, bytes [913876,929832), SHA256 34237df61a8fa686281981e21725e3b32fdfa4fc9356fa7e2768c4662585dfdb. Read in full. The source passage develops the 15-perspective three-root square-sum repair, edge-gradient qudits, root-pinned Laplacian Smith groups, and uncharged Fourier overlaps. The following is a new finite mathematical upgrade: the **phase**, with two independently marked charges, recovers the discriminant pairing rather than just its cyclic orders.

## 1. Charged amplitude formula

Work on any finite graph with M oriented edge registers and k unpinned sites, with at least one root per connected component. Let D be its M by k integral root-pinned gradient matrix (on an edge ij the value is f_j−f_i, with roots set to zero). It has a unimodular k-row minor: choose a forest oriented away from the roots with exactly one root in each tree, and integrate potentials. Thus D mod q is injective and D^T mod q is surjective for every integer q≥2. Write L=D^T D for the positive definite pinned Laplacian and B=im(D mod q).

Use the normalized state |B> = q^(−k/2) Σ_f |Df>. Let F be the tensor Fourier transform with positive phase exp(2πi x·y/q); let Z^w multiply |x> by exp(2πi w·x/q). For physical edge phase marks u,v use vertex charge labels α=D^T u, β=D^T v and normalized complex amplitude
A_q(α,β) = q^(M/2)<B| Z^v F Z^u |B>.

**Exact theorem.** A_q(α,β)=0 unless both α and β are in im(L mod q). If both are in that image, choose any f_0 with L f_0=−α mod q. Then
A_q(α,β)= |ker(L mod q)| exp(2πi β^T f_0/q).
It is independent of the lifts u,v and f_0. In particular for zero marks it reduces to the source's uncharged Fourier amplitude. For nonzero charges its phase is a new register; its squared magnitude alone gives only solvability and kernel size.

Proof: expanding the two coherent sums gives
A_q = q^(−k) Σ_{f,g in (Z/q)^k} exp(2πi(β^T f+ f^T Lg+α^T g)/q).
Summation over g gives the exact indicator Lf+α=0. If unsolvable, zero. Otherwise sum the character β on the coset f_0+ker L. It is zero unless β annihilates ker L. Because the finite additive pairing is perfect and L symmetric, (ker L)^perp=im L (containment and equal orders), so in the nonzero case the character is constant on the coset. This gives the formula over prime powers as well as composite q. No semisimplicity or division in the residue ring was assumed.

## 2. Exact p-primary named pairing at doubled precision

The integral discriminant/critical group is K=Z^k/LZ^k, with perfect symmetric linking form λ([a],[b])=b^T L^(−1)a mod Z. For a prime p let e be the largest p-valuation among the Smith invariants, i.e. the p-primary exponent is p^e, e>0. Write s=p^e. Then sL^(−1) is integral over Z_p, hence s a and s b lie in im L modulo any p-power.

Take just one precision q=p^(2e) and set α=s a, β=s b. A_q is nonzero. Choose f_0≡−s L^(−1)a mod q. Its phase is
A_q(s a,s b)/|ker L mod q|
= exp(−2πi (s b^T L^(−1)a mod s)/s).
The reduction mod s in this expression is of the p-integral rational number s b^T L^(−1)a (denominator prime to p after cancellation). This is exactly the negative of the p-primary linking character. It is unchanged when a or b is altered by an L-integral column. Thus, reading the coordinate-pair charges s e_i,s e_j at q=p^(2e) reconstructs the entire named primary linking matrix, using k(k+1)/2 phases by symmetry (or a smaller bank if generators already known). Do this at each dividing prime; CRT adds the primary pairings to obtain the full integral discriminant pairing. The uncharged overlap ladder identifies e and the primary Smith exponents but is blind to these new signed phases.

### Universal sharpness for this p-primary amplitude observer

For a scalar rank-one pinned Gram matrix L=p^e u with p-adic unit u, a modulus p^a detects only charges divisible by p^min(a,e). If a≤e all nonzero amplitudes have phase one. If a>e, write α=p^e A, β=p^e B. The phase is exp(−2πi u^(−1)AB/p^(a−e)), so the entire charged amplitude bank through precision a sees the unit only modulo p^(a−e). Consequently at every depth a≤2e−1, two unit factors u,u' congruent mod p^(e−1) but not mod p^e give identical full normalized p-primary amplitude banks, including magnitudes and support, but different **marked** linking forms. Choose u=1 and u'=1+p^(e−1) for odd p, or for p=2,e≥2. At doubled depth the primitive phase separates them. (At p=2,e=1 the scalar unit ambiguity is absent.) This is a worst-case optimality result for recovering the full named pairing from this particular p-power overlap observer, not a universal bound on all possible quantum protocols, nor a statement that abstract linking isometry requires the same precision.

Scalar L=d is realizable with one free site joined to d roots; if desired, use the same sufficiently large set of roots and add root-root edges to equalize M while keeping d as the only free-site degree, so this ambiguity is not restricted to arbitrary matrices. The comparison uses the same normalized **vertex-charge** labels; it does not say the two full edge-indexed states are equal.

## 3. Fifteen-perspective three-root numerical instance

For the complete comparison carrier n=15,r=3,k=12, M=105,
L=15I−J, L^(−1)=I/15+J/45.
The marked group is (Z/15)^10 ⊕ Z/45. Its exponents are e_3=2, e_5=1. The source's uncharged overlap probabilities first separate at q=9 vs 25. The new normalized charged amplitude gives finer data:

- At q=81, use α=9e_i, β=9e_j. Dividing by the common magnitude |ker L mod81|=3^12, the phase is exp(−2πi·8/9) on the diagonal and exp(−2πi·2/9) off diagonal, because 9(4/45)=4/5≡8 mod9 and 9(1/45)=1/5≡2 mod9.
- At q=25, use α=5e_i, β=5e_j. Divide by |ker|=5^11. The phase is exp(−2πi·1/5) on the diagonal and exp(−2πi·4/5) off diagonal, because 4/9≡1 and 1/9≡4 mod5.

These phases explicitly recover the rational kernel 1/15 on the diagonal difference and 1/45 on the all-ones channel, reduced to the respective primary classes. The phases do not change between the two forests if the full complete ambient graph and roots are unchanged; the entropy/forest-cohomology test in the source detects their ownership difference. To detect a repair's *own* linking change, apply the theorem to a pinned graph whose Laplacian actually includes that repair, not to an unchanged ambient carrier.

For a physical quantum experiment this is an amplitude or interferometric phase observable, not a direct classical probability measurement; the unnormalized amplitude can be exponentially small. No efficiency or fault-tolerant implementation claim is made.

## 4. Exact replay and connections

58,149 checks: expand the direct double character sum for q in {2,3,4,5,7,8,9}, all pairs of charge labels on eight scalar and four rank-two positive integral matrices, comparing the exact cyclotomic polynomial remainders to the closed form. 58,128 direct sums agree. Check 21 scalar depth/ambiguity cases for p=2,3,5 and e=1..3 as applicable; the primitive phase at the doubled depth always distinguishes the chosen unit pair. The 15/3/5 phases were separately evaluated by exact rational reductions. This is a mathematical simulation of amplitudes, not hardware data.

- [Root-gradient quantum cut and metric tariff](https://github.com/eliottcassidy2000/abstract-structures/commit/4acfbf8589a5da06ab5e9f47a1063d32e03dd087): protects encoded root differences; the present fixed-root state instead reads the integral pairing through a two-charge phase. Neither distance nor entropy alone reads the phase.
- [Ternary 27-mark Smith augmentation counterexample](https://github.com/eliottcassidy2000/numerology/commit/bf535810f6a4f2df67902f60c7636bd85527e956): equal scalar spectra can hide primary changes; equal primary orders can also hide named pairings, which motivates the stronger overlap.
- [Tournament copy join to paired primary levels](https://github.com/eliottcassidy2000/translations/commit/379856d6c0df4884b3667d3f3752b262232ba283): distinguishes cyclic exponents from isometry and coupling. Phase marks now read the full symmetric Laplacian pairing, not a Cassels–Tate arithmetic pairing.
- Peer [Kneser named top pairing](https://app.slack.com/archives/C0CR5PHT4LR/p1798459055014839): the explicit top block (b−1)(I+J)/(ab) would appear exactly as a matrix of charged phases after scaling by the primary exponent at the doubled precision. Thus the theorem applies to those named pair vertices without hypothesizing an integral eigenspace splitting.

Next test: optimize the number and depth of phases when the full marked matrix has an explicit high-rank common subspace (e.g. the Kneser top pairs), or combine the source's ownership entropy with the actual repaired graph pairing. This realizes a finite relational lattice pairing; it is not an arithmetic cohomology construction for absolute shtukas, a Sha realization, or a proof of any global conjecture.
