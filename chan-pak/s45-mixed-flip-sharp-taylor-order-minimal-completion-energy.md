# S45 transfer: sharp Taylor order of every mixed arc flip and exact leading Walsh energy

Historical [S45](https://github.com/eliottcassidy2000/math/commit/734f84508b788f9e620f1999cd34c6928a87d513) observed a one-arc forward-polynomial difference and asked for an algebraic multi-flip formula. Its H-invariance gloss is false (flipping an outer arc of a transitive triangle changes H from1 to3); its matroid boundary has since been refined by [the exact all-order matroid classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/a751a98ba023034a25dbf3652113e214e7c933d0). Here is the all-order sharp mixed-flip Taylor theorem, with a new exact count of minimal even-forest completions.

Let F_T(x)=Σ_(vertex permutations) x^(forward comparisons). For a nonempty marked edge set E of the complete graph K_n, define
```
Δ_E F_T = Σ_(J⊆E) (−1)^|J| F_(T^J)(x).
```
If E is not a path forest, Δ_E vanishes identically for every T. For a path forest, count all components including isolated vertices. Let t=|E|, o=# components with odd edge count, e=# nontrivial components with even edge count, s=# isolated vertices. If e+s=0 then Δ_E again vanishes identically for every T. Otherwise **every** board has (x−1)^(t+o) dividing Δ_E, and this order is sharp: some tournament has exactly that vanishing order. The first potentially nonzero coefficient, denoted L_E(T), has an exact squared Walsh energy.

## 1. Even-path selection

Use oriented signs S_ij=±1 with S_ji=−S_ij. For an even-path forest G write χ_G as the product of oriented signs along chosen traversals of its nontrivial components, independent of traversal direction; let c(G) be their number. Expanding each adjacent comparison as ((x+1)+(x−1)S_ij)/2, any marked subset must lie in a path forest. Reversing an odd-length component cancels its contribution. For an even forest the permutations containing it are the ordered blocks in either orientation, giving exactly 2^c(G)(n−|G|)! terms. Thus the exact multivariate expansion is
```
F_T(x)=2^(−(n−1)) Σ_(G even-path forest)
 χ_G 2^c(G)(n−|G|)! (x−1)^|G| (x+1)^(n−1−|G|).
```
This is the [archived even-path Walsh rule](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/kaczynski_hamilton_path_even_forest_walsh_spectrum_20261212.md) with its original x-variable retained.

Mixed reversal cancels every character not containing all E, and multiplies every other character by 2^t. Hence the least possible Taylor degree at x=1 is the least number of edges in an even-path forest G containing E, unless no such G exists.

A completion must join different original path components, because any other edge would create a cycle or branch. Joining two components can reduce the number of odd-edge components by at most one (odd+even+one edge→even; odd+odd+one→odd; even+even+one→odd). To eliminate o odd components therefore requires≥o additional edges. If there is an even component, including a singleton, absorb odd components consecutively into it, always choosing endpoints. After each absorption the merged component stays even. This gives exactly o additional edges. If there is no even component, every original component has even vertex count; every merged path still has even vertex count, so no even-edge completion exists. This proves the three-case formula. At the least degree the surviving terms are nonzero distinct Walsh characters, so they cannot cancel identically on the orientation cube. For some actual tournament the coefficient is nonzero.

## 2. Exact minimal completion census and energy

If e+s>0, put d=t+o. The leading coefficient is
```
L_E(T)=(n−d)! 2^(−o) Σ_(G⊇E even, |G|=d) 2^c(G) χ_G(T).
```
Distinct G have distinct edge monomials, so for uniform labelled T,
```
E[L_E(T)^2]
 = ((n−d)!)² · o! · 2^(−o) · 4^e
   · [z^o] (1−z)^(−2e) (2(1−z)^(−2)−1)^s.
```
To prove the count, every minimal completion has exactly e+s final components, each with exactly one original even anchor: each final even component must include an odd-vertex-count original component, and there are e+s such anchors. Distribute the o distinguishable odd components to those anchors. For an anchor with k assigned odd components, their order around the anchor has (k+1)! choices; orient each path before joining, then divide by whole-path reversal. A nontrivial even anchor has (k+1)!2^k completions and contributes a factor4 to 4^c(G). A singleton with k≥1 has (k+1)!2^(k−1) completions and also contributes4; a singleton with k=0 contributes1. Multiplying by label allocation o!/∏k! yields
```
Σ_(G minimal) 4^c(G)=o!2^o4^e [z^o](1−z)^(−2e)(2(1−z)^(−2)−1)^s.
```
Walsh orthogonality and the displayed leading coefficient complete the proof. Because E is nonempty all characters here have zero mean for unconditional uniform T.

## 3. Examples and scope

A single flipped edge has t=o=1, e=0,s=n−2. For n≥3 its forward-polynomial difference vanishes to order at least2, sharp, and the leading variance equals 2(n−2)((n−2)!)². The first Taylor coefficient is a score/wedge read, not H at x=0. For t independent marked edges, o=t and a singleton must exist; the universal order is 2t with sharpness if n>2t, while flipping every subset of a perfect matching in even order n=2t gives an identically zero alternating sum. For a marked even path there is no extra order beyond its number of edges. A marked triangle of flips has no path-forest completion and its full mixed derivative vanishes, though the ordinary simultaneous triangle reversal may change H; a mixed difference is not the same operation as one simultaneous reversal.

This refines the [local wedge determinant support test](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/walsh-even-path-support-local-wedge-determinant-register.md) from support membership to the exact number of extra edges and the entire leading energy. The [Wick-Hermite forest asymptotics](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/ramanujan-tournament-even-path-forest-wick-hermite-likelihood.md) provide a broader stochastic lens. The next test is the distribution of this leading completion polynomial conditioned on one named flip pattern. No ordinary H invariance or unrestricted Chan–Pak conclusion follows.
