# GLn coefficient and digit mass budget: count the actual pre-expansion wire assignments

Pinned constantterm/gln revision 9924a353b78b2920c20fdf585ae0e302d6206451. Read [NetworksOnWirings](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Trees/NetworksOnWirings.lean), [CrossingHypothesis](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Trees/CrossingHypothesis.lean), [Moves](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Trees/Moves.lean), [PlaneTreesDigits](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Trees/PlaneTreesDigits.lean), [PlanarNetworks](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Trees/PlanarNetworks.lean), [Trees/Main](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Trees/Main.lean), and [Compression/InductionStep](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Compression/InductionStep.lean). These are conditional source-level proof improvements, not a compiled patch.

## 1. Sparse bough contraction counts a single shared endpoint

In the literal Flat.bough construction, the state alphabet is beta=Fin m × Fin m. Its parent transition t(a,a',s) is the indicator that a=(s.1,z), a'=(z,s.2), and rel(i,j,s.1,s.2), for some z. For fixed s, at most m pairs (a,a') survive. The generic Bough.node proof only uses its hypothesis card(beta)^2<=2^n in the bound of the sum of t times two bounded factors. Replace that hypothesis by the per-parent support count <=2^n; restrict the sum to the support before applying sum_le_card_nsmul. Everything else in its four branch cases is unchanged.

Now Flat.bough needs only m<=2^n, rather than m^4<=2^n, and still has b'+n=d(b+n) on a d-edge interval. In IsConstraintNetwork.tree the full interval has p+1 edges on p+2 vertices; the final cap sums m² endpoint pairs, which costs at most 2^(2n). Its exponent is b'+b+2n=(p+2)(b+n), exactly the allotted bound. Consequently Expanded for the flat branch has coefficient bound (p+2)(b+n)*ell and term count ((p+2)(b+n)+1)^ell with n=ceil(log₂ m), instead of four times the alphabet log in that expression. The emitted alphabet remains m²; no smaller flat-size claim is made.

## 2. Stronger absolute weighted digit mass

Compression/InductionStep.exists_digits derives Digits.le by separately bounding each emitted plane tensor by the maximum plane alphabet raised to 2k. This loses the pre-expansion aggregate structure. The actual digit construction permits a much smaller D.

Use the source notation in few_terms_smul_sub: p=Q+2, A=p²+4, k=floor(n/A), t a fixed potential constant, and B_wire=(t+1)n. Write d=d0*n for the bit incidence bound (d0=10 in original, or 4 in the [single-copy refinement](https://github.com/eliottcassidy2000/each-problem/commit/91bfc311a1ebd0b8cd575035bc73c831178429bf)). Every piece produced by all_moves has IsNetworkOnWiring(B_wire,W,T) and Deg W d. Directly from Tabled,

    0≤T(x)≤2^(p B_wire + |W|)≤2^(H n),   H=p(t+1+d0).

This follows by counting the 2^|W| Boolean wires and the p local nonnegative weights. It holds for every input, before any Plane expansion. Choose K>=H and keep all other original K requirements.

Let e be the desired error exponent (called B in the later tree theorem), L=(K+3+e)n and modulus q0=2^L. For each requested scalar mu, all_moves followed by strip represents the residual mu T−q0 Y using at most 2^(2n) pieces: (s+2)^t<=2^k and 2^(A k)<=2^n. Each piece is c*T_piece, either flat with |c|<=q0 or error with |c|<=2^(3k). The subsequent actual tree/grid and absolute binary coefficient decompositions have *nonnegative* plane tensors and one common sign per piece. Thus when expanded, the sum of absolute evaluations of all the terms in that piece is exactly |c| T_piece(x), not merely bounded by the number of plane terms times a worst-case pointwise plane count. Tag each term with its originating piece's error bit.

Normalize the residual by q0 and weight marked error terms by beta=2^(e n), exactly as Digits.le requires. For a flat piece the resulting absolute weighted mass is at most 2^(Hn)<=2^(Kn). For an error piece it is at most

    2^(3k + en − L + Hn) <= 2^((H−K)n) <= 1.

The initial exact residual T at the last digit can be represented by the same error piece c=1 (as the source does); the zero initial residual has no terms. Thus every chosen residual bank has weighted absolute mass at most 2^((K+2)n), uniformly in e. The source's bounded-term construction is unchanged; we merely retain the witness list grouped by original pieces.

The source exists_digits_few uses Z_j=Y_j−2Y_(j+1), so q0 Z_j is twice the next residual minus the current residual. Represent the double by a duplicate copy of its signed terms (not by merging coefficients); this preserves both error tags and original term-level exponent bounds. Each digit therefore has weighted absolute mass at most 3*2^((K+2)n), and all L digits have total at most 3L*2^((K+2)n). For fixed e and sufficiently large n, 3L≤2^n. This gives

    Σ_i |tau_i.value(ys)| * beta^(tau_i.error.toNat) ≤ 2^((K+3)n).

It strengthens TreesClaim by retaining this extra quantitative property on the explicit list of terms. The later Digits construction may use D=K+3, with K the original few_terms constant enlarged to dominate H, rather than adding the ambient alphabet times the maximum emitted Plane size. The output term count, individual exponent bounds, signed digit identities and integer digit sums are exactly as before. The improvement is independent of the target error exponent e once its eventual threshold is chosen. It does not assert that every arbitrary TreesClaim witness satisfies this mass bound; it derives the stronger existence theorem by following the actual constructive proof.

## 3. Fresh archive links and scope

- [Exact frame contraction](https://github.com/eliottcassidy2000/abstract-structures/commit/2397ed1324682021caeaa21ec99dd73b2de12201) keeps the jointly contracted object before imposing a larger bounded witness space. Here the original nonnegative network supplies the aggregate mass before bit expansion.
- [Square-sum unequal endpoint observers](https://github.com/eliottcassidy2000/abstract-structures/commit/4bd66905331e5b5d8ea0d194c8ed072c0b1a8def) separates a marked endpoint from unused hidden coordinates. In the bough contraction the two endpoints are fixed and only the common middle value varies.
- [One-free-edge quadratic invoice](https://github.com/eliottcassidy2000/abstract-structures/commit/db3666490acbef841aee1ea21609301ae8515295) charges overlapping incidence only once. The bound of section 1 removes exactly that double charge in the actual pair-state tensor.
- [Shannon's integer digit reserve](https://github.com/eliottcassidy2000/each-problem/commit/85445a6f5784da88bb271744fe8101e9485b02c9) and [the smaller grid alphabet](https://github.com/eliottcassidy2000/each-problem/commit/61438b8726e6b72cc2e88bc5255b4b2da5c805ba) address local size and coefficient charges; this proof instead keeps the nonnegative expansion sum intact to bound the full absolute weighted digit bank.

No independent RH, GRH, or near-span crossing claim follows. The argument is conditional on the original CrossingBuilt premise and the original all_moves theorem.
