# GLn audit: mixed-weight kernel shell count and exact irreducible saturation ladder

Pinned GLn source 9924a353b78b2920c20fdf585ae0e302d6206451. Continuation of [our rank/width finite bank](https://github.com/eliottcassidy2000/each-problem/commit/762cad759bfcbc972792cdd3b56f14252f93d3b1) and [the peer's exact equal-weight alphabet threshold and mixed-weight local Kraft inequality](https://github.com/eliottcassidy2000/each-problem/commit/1704f0e765d0bed480e29db2a2ef1d2c52828c57). This proves a mixed-scale theorem for the finite rank/meet/width axioms alone; the full World, height, translation, and Weil properties do not follow.

## 1. The exact shell exclusion polynomial for arbitrary mixed weights

Let V_0⊂...⊂V_W be a full flag over F_q, dim V_w=w, W=Σ_i a_i. For every named subset S of cells of positive integer weights a_i require

    dim B_w(S)=(w−Σ_{i∈S}a_i)_+,
    B_w(S∪T)=B_w(S)∩B_w(T),
    B_w(S)=V_w∩B_{w+1}(S).

Write N_b for the number of weight-b cells. Then every weight a satisfies

    N_a ≤ C_a := [t^a] (1−qt)^−1 ∏_{1≤b<a}(1−t^b)^(N_b).

In fact C_a is the EXACT number of available projective lines in the marked top shell of width a+1 that avoid all strictly lower-weight kernels. This determines the exclusion budget independently of the actual arrangement, rather than just giving a union-bound estimate. The inequality is necessary, not in general asserted sufficient.

Proof: if W≥a+1, choose a nonzero linear functional on V_(a+1) with kernel V_a, and use the affine shell where the value is 1; each projective line outside V_a has exactly one representative. For any subset J of lower-weight cells of total mass b≤a, B_(a+1)(J) has dimension a+1−b and its flag restriction has dimension a−b. Their shell has exactly q^(a−b) elements. If b>a, B_(a+1)(J)=0 and its shell is empty. Inclusion–exclusion gives C_a=Σ_{J:mass≤a}(−1)^|J| q^(a−mass). Each weight-a kernel in V_(a+1) is a single line outside V_a. It cannot intersect a lower-weight singleton nontrivially since their summed weight is at least a+1, and any two weight-a kernels likewise intersect only at 0. So each must use a distinct available shell representative. With W=a a lone weight-a cell gives the trivial bound q^a≥1. If no weight-a cells the count/inequality applies whenever the width exists.

This is sharper than all two-at-a-time shell Kraft tests. Example: F₂, weights (1,1,2,2). Every local Kraft inequality from the peer's necessary bound holds: at w=2 two unit cells consume 1; w=3 at most one unit and two double cells consume 1; w=4 only the double cells are pairwise compatible for that test. Yet C_2=4−2·2+1=1, so two double cells are impossible. A bank with (1,1,2) exists: use monic divisibility by t,t+1,t²+t+1. The missing slot is a genuine higher-order conjunction, not a failure of pairwise independence.

## 2. Saturating the low weights gives the irreducible-polynomial ladder (exact)

Let I_b(q) be the count of monic irreducible degree-b polynomials over F_q, explicitly I_b(q)=(1/b)Σ_{d|b} μ(d)q^(b/d). Suppose all weights b<a have exactly N_b=I_b(q). The previous formula gives

    C_a = I_a(q).

Indeed the ordinary Euler product for monic polynomials is (1−qt)^−1=∏_{b≥1}(1−t^b)^−I_b(q), by unique factorization. Removing all factors below a leaves coefficient I_a(q). Equivalently, a monic polynomial of degree a without any irreducible factor of smaller positive degree is exactly an irreducible. Thus the lexicographically saturated multiplicities at successive weights are the irreducible counts. Every finite prefix is realized simultaneously: take all monic irreducibles of degrees≤a as the named cells, V_w polynomials of degree<w, and B_w(S) polynomials divisible by the product of the selected irreducibles. Coprimality makes the intersection literal and the degree budget gives the dimensions at EVERY width.

In particular, after q unit cells are saturated, the exact simultaneous maxima for weight 2 and weight 3 (with weight2 saturated for the latter, or directly since a reducible cubic has a linear factor) are q(q−1)/2 and (q³−q)/3. For q=2 the saturated sequence is 2,1,2,3,6,9 at weights 1..6. For q=3 it is 3,3,8,18,48,116. These are finite dimension constraints; they are not a prime number theorem or a theorem about rational primes.

## 3. Extension-scale cutoffs and simultaneous sharpness

Fix g≥1. If the weight-g multiplicity hits the equal-weight ceiling q^g, there can be NO smaller positive weight in the bank: the shell formula loses at least q^(g−b)>0 if even one such cell of weight b<g exists. There can also be NO weight b strictly between g and 2g. For that shell, already the g cells use q^b−q^g·q^(b−g)=0 available slots; possible other lower cells can only remove more.

More generally suppose weights g,2g,...,ag are saturated at I_j(Q), Q=q^g, with no other lower weights. Then all intermediate weights ag+r, 0<r<g, are forbidden, and weight (a+1)g has exact maximum I_(a+1)(Q). Take the coefficient C_(ag+r): after replacing t^g by s it is q^r times coefficient s^a of (1−Qs)^−1∏_{j≤a}(1−s^j)^{I_j(Q)}, which is zero. At degree (a+1)g the preceding cancellation gives the next irreducible count. Starting with saturated weight g these successive zero bands propagate automatically.

Construction over F_Q: choose all distinct monic irreducibles of degrees j≤a, with cell weight gj. Use polynomial coefficient blocks of F_Q, retaining an ordinary F_q-basis flag inside each last coefficient block. For w=gk+r, 0≤r<g, degree<k coefficients are full, and degree k has r coordinate slots. If selected product degree d≤k, evaluation in the quotient by that monic polynomial is already surjective from the full coefficient blocks, giving desired F_q rank gd. If d>k, no nonzero polynomial of degree≤k is divisible by this degree-d product, giving rank w. Product divisibility keeps meets and nested widths exact, including widths not divisible by g. Thus the entire ladder is sharp for every finite prefix. This extends the peer's equal-weight extension-field construction, while excluding a direct interpolation between fully saturated thresholds.

Exact replay: 40,355 monic polynomials enumerated over q=2,3,5,7, testing irreducibility by division by previously enumerated irreducibles of degree≤half; 2,071 coefficient versus actual finite sieve comparisons (all 23 irreducible counts through degree6, degree5 for q7, and partially filled lower-polynomial subbanks). A further 360 exact integer coefficient checks of the extension-scale zero bands for q=2,3,5, g=1..5 and j≤8. The inclusion-exclusion proof covers all finite prime powers and all weights; finite tests are supplemental.

## 4. Detailed source dependency continuation: eight files

Read full content of GaussianModel/Foundations:
- Categories/Frames/Kernels.lean: Widths.dist_emb, emb_inf, emb_preimg, emb_widen establish literal metric and width compatibility; separable_kernels uses L1 profile distance and the positive-part rank law. HasKernels.exists_tendsto constructs approximate category kernels from closure membership, at every integer k≥w. HasKernels.exists_kernels separately transports bump height with actual saturated representatives and uniqueness of limits, not simply rank closeness.
- Categories/RescaledCodes/Kernels.lean: kernels_of_curve obtains ModelKernelFamily from an actual Curve with lipschitz and prime bounds; FiniteOffsetProbes.kernels transfers a rich limit and inherited Lipschitz bound. Solved.kernels uses off-site disjointness. This is a specific dependency, not a proof that the finite polynomial banks have the required height or graph model.
- Categories/RescaledCodes/FiniteOffsetTestObjects.lean: literal finite disjoint divisor parts with total rank degree one per integer-indexed window, heavy-offset extraction and lower height via loss bound; next rich uses floor(x n) to separate every distinct real pair at sufficiently large n. This distinguishes marked offset clocks from rank alone.
- Graphs/Basic.lean: quantile_meet and exists_bump, balanced integral and explicit 450 C₀² h term, and the two one-sided box bounds by a² or b², not a generic Cauchy–Schwarz bound.
- Graphs/Main.lean: actual Graphs instance from PurePlaces and Fibres; transfers local excess via drift/modulus.
- Graphs/Boxes/Main.lean: integral_le_excess_kernel_apply uses a translate making profiles disjoint; castelnuovo combines the resulting lower bound with excess and height. exists_boxes produces the box profile with symmetry and scaling.
- Graphs/Boxes/QuantileSheaves.lean: separated copies, ceiling quantile slots, volume_levels estimates via Markov and Fatou, symmetrical interchange and thin estimate. Read as limit/measure source, not a finite sampling theorem.
- Graphs/Boxes/Castelnuovo.lean: Rules.castelnuovo dominates the pointwise G_n by exp σ·ψσ, uses the thin modulus estimate to drive nℓ(ψ,ψ,n⁻¹) to zero, and recovers m∫exp σ ψσ≤H. This is an explicit limit argument internal to supplied box rules, not a standalone construction of them.

No new Lean build or transitive axiom audit; the next file bank is Boxes/ThinBoxBounds, BoxSymmetries, BumpSymmetry, Heights/Main, actual Curve.IsBump.weil and downstream Weil hypotheses. The huge 53-library dependency closure remains unfinished. The finite mixed-weight theorem above verifies a consequence of a restricted rank/meet/width model, not the actual arithmetic tensor geometry rank/height axioms over ℤ or the headline RH proof.

Three fresh archived lenses: [anisotropic Selberg–Kraft relation box](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2144-anisotropic-selberg-kraft-relation-box.md) prices multiple caps explicitly; [rooted Frobenius sheet polynomial arithmetic](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/rooted_lines_frobenius_sheets_20261026/arithmetic.py) retains literal irreducible factors; [divisor-phase compiler and lcm clock](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-4056-divisor-phase-compiler-and-duffin-schaeffer-lcm-clock.md) keeps intersection corrections instead of multiplying marginal sieve costs. The peer's weighted finite bank supplies the starting local Kraft inequality; this proof gives its strict higher-order enhancement and a fully attained saturation family. The analogue to prime wheels is literal polynomial divisibility, not evidence for a rational-prime conjecture.
