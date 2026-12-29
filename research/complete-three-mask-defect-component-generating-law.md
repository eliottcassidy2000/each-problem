# Exact component-generating law on the complete three-mask defect sector

The [complete-carrier classification](https://github.com/eliottcassidy2000/each-problem/commit/fc45c42002ddb864612247a504a1ebe15158d60f) and the [independent 59,805-board rank replay](https://app.slack.com/archives/C0CR5PHT4LR/p1798502373483899) distinguish free (rank-one) and tetrahedral (order-two) defect. The entire interaction histogram **on those two sectors**, not only its negative bin, follows from a component polynomial.

Write I for the classical interaction in units of log(field size). Define
```
A_m(z) = Σ_{G⊂K_m} 2^(binom(m,2)−e(G)) z^(m−c(G)),
```
where isolated vertices count toward c. Then
```
Σ_free boards z^(I+1) =
  Σ_{a,b,c≥1, a+b+c=n} n!/(a!b!c!) · A_a(z) A_b(z) A_c(z).

Σ_torsion boards z^I =
  [z^(n−4)/4] · Σ_{a₁,…,a₄≥1, Σaᵢ=n}
      n!/(∏aᵢ!) · 3^(Σ binom(aᵢ,2)).
```
These polynomials are independent of characteristic, even though the order-two defect and the triple intersection both gain a dimension in characteristic two. No formula for the zero-defect sector is asserted here.

**Proof.** In the free case the cross-corner argument gives one W block occupying two open arms of a row and column, and the other W blocks all lie at the missing corner. This gives three nonempty vertex arms. Every cross-arm pair has just one shared component label, forcing its edge color; inside an arm two component labels are already shared, while the third is determined by the connected components of the edges in that third color. Each arm has a different third color. The arms are intrinsically recovered as the equivalence classes of sharing at least two component labels, and are distinguished by their third colors. Conversely any three such labelled arms, forced cross colors, and arbitrary internal colors produce exactly this chart: the cross edges join each of the two shared component labels within each arm, and the third cannot leave the arm. Thus a prescribed own-color graph on an arm leaves two choices on each other edge. The joint triple intersection consists of independent zero-sum vectors on the monochromatic components inside the arms. To see necessity, each own-color component label occurs only in its own arm, so its coordinate sum must vanish; sufficiency follows because every other component is a union of these parts. Its dimension is n−Σc(G). The free defect contributes one, proving the first formula.

In the order-two case there are four nonempty parity blocks. Edges between blocks are forced, inside blocks any color is possible. The parity label configuration has exactly four simultaneous coordinate flips preserving the pattern and keeping color names fixed, giving the factor 1/4. Within each block, differences give n−4 triple-intersection dimensions in total. After collapse to four points, the component-sum system has nullity zero in odd characteristic and one in characteristic two: the equations on edge-pair sums force all four coordinates to equal a common value with twice that value zero. Since the defect has the same one-dimensional jump, I remains n−4. At z=0 the first formula specializes to the peer’s negative-event count; at z=1 it gives the full free-sector count (108 at n=4 and 2,430 at n=5), while the second gives 6 and 180.

Archive lenses: [named disjunction leaves](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L25189-L25197) separate live branches before counting; [cross-sector cut payload](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45672-L45680) keeps the internal owner graph; [rare higher Betti sectors](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67703-L67711) motivates conditioning on the named defect sector before interpreting the scalar. These are classical cut-read statistics, not quantum entropy or a result on arithmetic realizability.
