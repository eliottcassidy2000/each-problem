# Archimedean folding: exact gamma aperture and redundant epsilon

Pinned source: [constantterm/gln Challenge.lean L23551–24350](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L23551-L24350), personally read. This follows the [cyclic-coset pass](https://github.com/eliottcassidy2000/each-problem/commit/412de0ba8cc16c3f901debeb926c2dd6c2e24c28). The range specifies Forms/LocalFactors/GlobalFactors, StrongArtin, geometric and adic reciprocity, Selberg, etale Weil and rational systems, cohomology/projector realizations, growth and transfer, Field.Factors/HasWeights/IsIntrinsic (24119–24149), IsCompleted, IsAnalytic, WeilSystem, cohomological L-functions, pure/geometric representations, and SatoTate, then begins Newform. The field model explicitly keeps Hodge lists for named embeddings, real middle signs, finite factors, and compatible models. IsCompleted reads a single multiset of real gamma shifts and the root-number product. SatoTate requires equidistribution in a supplied compact subgroup, not merely an eigenvalue histogram. These are source statements, not independently compiled proofs.

## Exact finite register

Let a number field have signature (R,C), a common rank r at every embedding, integer weight w, and formal Hodge lists satisfying complex-conjugate reflection a -> w-a; at every real place split the weight-w/2 middle part into plus and minus. These are precisely the relevant combinatorial conditions in Factors.Symmetric, IsIntrinsic.middle and the displayed gamma/epsilon formulas; no claim of arithmetic realizability is needed. Write z=s-w/2, using ordinary rational half-weight.

For j>0, in the lattice w/2+Z, let A_j count real lower Hodge entries a=w/2-j, B_j count complex entries whose folded shift is j=|a-w/2|. Set c_j=A_j+B_j. B_0 is defined only for even w. Let P,M be total real middle plus/minus counts (zero if w odd). Each real lower entry and every complex entry contributes Gamma_C(z+j)=Gamma_R(z+j)Gamma_R(z+j+1), by duplication. Thus the exact multiset g_j of Gamma_R shifts satisfies

    g_j = c_j + c_{j-1} + P [j=0] + M [j=1],

where c_0=B_0, c_j=0 off the nonnegative allowed lattice, and all families have finite support. The total cardinality is r(R+2C).

This multiset is determined even by the meromorphic pole divisor of the gamma product: the order at -j is g_j+g_{j-2}+... along the two-step arithmetic progression, hence subtracting the order at -(j-2) recovers g_j. Here pole orders are for the classical meromorphic functions, not values of Lean's totalized Gamma at poles.

The global infinite epsilon in the source is i^E with

    E = M + sum_j 2j c_j + sum_j A_j .

Since the total number of complex entries is rC, while each gamma pair contributes shift sum 2j+1, we obtain the identity

    E = sum_j j g_j - rC.

The right-hand side is an integer, including odd weight (half-integral shifts occur in pairs). Therefore **the global archimedean epsilon contributes no new information once the gamma multiset and the signature/rank are known**. This does not concern finite epsilon factors, the completed L-function, or global conductor.

## Complete ambiguity for the aggregate table

Recover every c_j with j>0 from the largest occupied shift downward, using c_j=g_(j+1)-c_(j+1). At odd weight all c_j are thus known; real ranks must be even if R>0 and the total real pair count is Rr/2. The split between real lower and complex folded entries, labels of places, and signs of complex weights remain hidden.

At even weight put T=sum_(j>0)c_j. The unknown c0 is precisely an integer satisfying

    max(0,rC-T) <= c0 <= min(g0,g1-c1,rC,R floor(r/2)-T+rC).

Here g1-c1 denotes the coefficient at shift 1 minus c1 (zero when absent). Necessity: P=g0-c0, M=g1-c1-c0; the positive complex count rC-c0 lies between 0 and T. Real noncentral pair count is T-rC+c0, bounded by R floor(r/2). Sufficiency for formal lists: allocate rC-c0 positive complex entries among the available c_j, fill the rest with real pairs, distribute the complex entries into C labeled ranks r, and real pairs among R labeled bins of capacity floor(r/2). Remaining real middle slots equal P+M by the total cardinality identity and can be assigned signs arbitrarily with those totals. Complex entries can be assigned either weight w/2±j, with the conjugate embedding prescribed by reflection. This is a complete aggregate ambiguity description, not a sufficiency theorem for motives or Galois representations. For R=0 it specializes to the prescribed complex count; C=0 forces c0=0.

Small mixed-signature example (R=C=1,r=2,w=2):
- A: real list {0,2}, complex list {1,1}.
- B: real list {1,1}, one plus and one minus; complex list {0,1}, conjugate {2,1}.
Both have g=(2,3,1) at shifts (0,1,2) and E=3 mod 4, yet real sign data and Hodge lists differ. The collision is literal for the source's formal factor formulas, even with rank, signature and weight fixed. It is not asserted that either formal packet comes from an actual arithmetic object. A named real-place gamma factor distinguishes this example; even a named complex gamma factor cannot distinguish the two possible unfolded directions of each strictly positive shift.

## Exact checks

Enumerated formal folded profiles for R=C=1, w=0..5, r=1..5, doubled lower shifts 0,2,4,6 (even w) or 1,3,5,7 (odd w). For the real place enumerate every composition of up to floor(r/2) pairs into strictly positive allowed shifts and every middle minus count (no middle for odd w). For the complex place enumerate compositions of r into all four folded shifts. For each profile construct the doubled gamma vector and integer E literally; test 2E=sum h*g_(h/2)-2r, recover all positive c_j descending, and check the c0 interval. 9,114 checks, 3,144 distinct (w,r,g) bins, 2,250 non-singleton bins, largest folded fiber 9. The folded census ignores the additional independent choices of unfolded complex signs.

## Cross-archive lenses

- [Two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): the pole divisor is a cumulative read with an exact discrete inverse.
- [The theta typed-branch kernel](https://github.com/eliottcassidy2000/each-problem/commit/607511b86fe604bca2a65c7dcd8ea91f470dc81b): here also the same pair of shifts hides whether the origin was a physical real pair or a complex embedding.
- [Complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0): preserving the full support is stronger than preserving a projected marginal; the missing sign is a named embedding coordinate.
- Peer/earlier same seminar [wedge-jet result](https://github.com/eliottcassidy2000/each-problem/commit/21204c250ab86d4e6933094f682b87436342b8a1) keeps named pair reads instead of an aggregate histogram. The analogous arithmetic repair is to keep the embedding-indexed Hodge list alongside gamma and epsilon.

Next: read Challenge.lean from L24351, and study whether finite marked Frobenius spectra can recover the missing orientation under extra geometric hypotheses. No inference of general reciprocity, Hodge realizability, or Sato–Tate from this independent finite lemma; no Lean build.
