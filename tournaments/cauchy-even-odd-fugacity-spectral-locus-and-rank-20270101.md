# Complete two-fugacity cospectral rank and the exact spectral locus

Actual [monad-explorer June 15 S5 master polynomial and sign-damping source](https://github.com/eliottcassidy2000/math/commit/f71cfd1dad71ebae6e9678a4063a6a3ef8dfe603) asks which fugacity is most spectral and how the Sachs skeleton refines at order twelve. An exact filtered-ideal calculation answers both and corrects the source's statement that every signed face is already non-spectral at six.

Let P_T(x,y)=Σ_L x^(#odd cycles in L) y^(#even cycles in L), summed over pairwise vertex-disjoint directed simple cycle packings, length≥3. The least weights of x and y are 3 and 4. Let V_n be the rational span of monomials x^a y^b of weight 3a+4b≤n, and W_n the span in V_n of P_T−P_T' for ordinary adjacency-cospectral tournament pairs of order n.

## 1. Three spectral evaluation points

At (0,0), P=1. At (−1,−1), P=det(I−A). At (1,−1), P=det(I+A), since each odd directed cycle has permutation sign + and each even cycle sign − in the principal-minor expansion. Thus W_n is contained in the kernel of evaluation at these three points. For n≥4, 1,x,y are present, and their three evaluation vectors are linearly independent (determinant ±2). The kernel has dimension dim V_n−3.

## 2. Finite generators at their exact onset

Consider
  f=x²+y (weight 6), g=x+xy (weight 7), h=y²+y (weight 8).
All vanish at the three spectral points. They occur as genuine cospectral-difference directions at their precise weight budgets.

Using bit 1 for i→j on lexicographically ordered pairs i<j, the following exact witnesses suffice. The listed difference is P_mask2−P_mask1.

| n | pair of masks | common tr(A^k), k=3,...,n | difference polynomial |
|---:|---|---|---|
|6|5332,22503|18,28,30,120|−f|
|7|982653,92304|18,28,30,120,294|−f−g|
|8|19827670,143762382|48,132,270,1056,3878,11316|−9f−10g−3h|

Equal traces through n imply equal characteristic polynomials by Newton identities. Direct exact enumeration gives the differences: at six Δc6=ΔT33=−1; at seven Δc7=ΔT34=−1 in addition; at eight ΔT44=−3 (7 versus 4) supplies the new even-pair direction. All low-order coefficients were independently evaluated by a support DP extracting the cycle containing the least vertex. No rank fitting or real floating-point linear algebra is needed.

Pad by transitive vertices to include W_n⊆W_(n+r), because a one-way ordinal sum has no cross cycles, and its adjacency characteristic polynomial factors. Hence f∈W6,g∈W7,h∈W8.

## 3. Weighted ideal and complete rank

The ordinary transitive k-tournament with only its long arc reversed has cycle gas 1+x at k=3, and 1+2x+y at k=4. Ordinal sum with these fixed boards and subtracting lower terms therefore gives, for all F∈W_n,
  x F ∈ W_(n+3),  y F ∈ W_(n+4).
For the second formula, subtract F and 2xF, which are already in W_(n+4) by padding. This realizes multiples of f,g,h within their true weighted support budget.

Now reduce any feasible monomial using x²=−y, xy=−x, y²=−y modulo these generators. Each replacement strictly decreases weight. The normal forms are 1,x,y, and every weighted reduction of a monomial in V_n uses a generator multiple that belongs to W_n. Thus dim(V_n/W_n)≤3. The three spectral points give the opposite inequality.

**Theorem:** for every n≥4,
  W_n = { F∈V_n : F(0,0)=F(1,−1)=F(−1,−1)=0 },
  rank W_n = Σ_(b=0)^floor(n/4) (floor((n−4b)/3)+1) − 3.
The proof is a filtered linear rank result, not joint realization of arbitrary coefficient vectors by individual cospectral pairs.

In particular the exact spectral evaluation locus for a single fixed odd/even fugacity over C is:
- n≤5: all (x,y), since no degree-≥2 packing fits and c3,c4,c5 are fixed by the traces.
- n=6: precisely y=−x², since W6=Q f.
- n≥7: exactly (0,0),(1,−1),(−1,−1), since f=g=0 force those three points, and they are genuinely spectral at every order.

There are no other universal sign-damping fugacities. Signed ALL-cycle evaluation (−1,−1) is spectral, whereas signed ODD-only (−1,0) and unsigned odd/all faces are already non-spectral at six. This classification does not say how many specific cospectral pairs are split by different non-spectral evaluations; the archive's frequency-of-splits statistic is separate.

## 4. General Sachs skeleton and first quadruple refinement

Let d_s=[z^s]det(I−zA) denote signed all-length packing counts at support s, α_k the odd-only packing count of cardinality k, and K_even the sum of (−1)^(#cycles) over all packings with even occupied support ≥6 and at least one even-length cycle. Every odd-only packing on even support has even cardinality. Therefore
  Σ_(even s≥6) d_s = K_even + Σ_(even k≥2) α_k.
Consequently the exact all-order scalar expansion is
  H = 1−2d3−2d5 + 4Σ_(even s≥6)d_s
      +2Σ_(odd l≥7)c_l −4K_even
      +Σ_(odd k≥3)2^k α_k +Σ_(even k≥4)(2^k−4)α_k.
The skeleton in the source is genuinely Z-linear in the characteristic coefficients; its correction has an explicitly signed even-contamination bank. At n≤11 no quadruple fits. At n=12 the only new odd quadruple is T3333 and its residual coefficient is 16−4=12, since the skeleton already charged it 4.

More explicitly with T_λ denoting unordered disjoint length-multiset packing counts, at n=12 the x=2 value is
  H=1+2(c3+c5+c7+c9+c11)
    +4(d6+d8+d10+d12+c6+c8+c10+c12
       −T44−T46−T48−T66+T334+T336+T345+T444)
    +8(T333+T335)+12T3333.
To derive the new d12 term enumerate the support-12 partitions into parts≥3: singleton 12; pairs 3+9,4+8,5+7,6+6; triples 3+3+6,3+4+5,4+4+4; quadruple 3+3+3+3. Their signs are −,+,−,+. This directly supplies the requested n=12 refinement and extends the [order-ten identity](https://github.com/eliottcassidy2000/each-problem/commit/d10a05bfe7191e044a5d7536d1c23eec12e6ee77).

The result is a second exact rank theorem, separate from the [all-order fine odd-packing rank theorem](https://github.com/eliottcassidy2000/each-problem/commit/cacdfe3658692bee1c1e6a06a5de5727234462de) and its [three grading projections](https://github.com/eliottcassidy2000/each-problem/commit/8367289f12f09e1ad7dd1331baba5c238f27364c). The common spectral locus is a three-point algebraic variety; the entire cospectral difference space is its ideal truncated by the literal vertex budget, not a numerical correlation conjecture.
