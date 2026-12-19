# Log-free cofactor shells for consecutive powerful parts

Let k≥3 be fixed, X≥2 and 1≤H≤X. Put F(n)=∏_{i=0}^{k−1}(n+i) and B₂(m)=∏_{p:vₚ(m)≥2} p^{vₚ(m)}. The number of starts n∈[X,X+H] with F(n)/B₂(F(n))≤Q (Q≥1) is
```
O_k(min{ X^(2/5) Q^(4/(5k)),
          X^(1/5) Q^(4/[5(k−1)]) + (H/√X)^(4/5) Q^(4/(5k)) }).
```
The same estimates hold if B₂(F(n)) is replaced by ∏ᵢ B₂(n+i). This removes the logarithm from the [cofactor-weighted bound](https://github.com/eliottcassidy2000/abstract-structures/blob/e1ce425676ecda0119f02d7fc76ddacb690fe69a/abstract-concepts/erdos-935-cofactor-weighted-pell-cutoff.md) and combines it with [two-direction short-window counting](https://github.com/eliottcassidy2000/math/blob/620091c7ab9051646a259eea4f163c9266462a70/research/gauss-erdos935-short-window-two-direction-core-count.md). It does not supersede separate fixed-fraction bounds using a third term.

## Proof

Write n+i=qᵢbᵢ³aᵢ² with qᵢ the product of exponent-one primes and bᵢ the product of primes of odd valuation ≥3. Then ∏qᵢ≤CₖQ: pooled and individual discard differ only at primes shared by two sites, hence p≤k−1, with at most k extra copies at each such prime. Mark the two least qᵢ, breaking ties by site, and put them in dyadic ranges [U,2U), [V,2V), U=2ᵘ≤2ᵛ=V. Keep the stronger ordered constraint U V^(k−1)≤CₖQ; do not just constrain UV. All constants below can depend on k.

For T>0, restrict cubic cores at the two sites to TU and TV. At most O(T²(UV)²) coefficient pairs remain, even when a cutoff is less than one. For fixed coefficients A,D (ordered by site, not by size), the equation is Dy²−Ax²=g, 1≤g<k. If z=√D y+√A x, for two solutions z₂>z₁ the ratio satisfies z₂/z₁+z₁/z₂=2(Dy₁y₂−Ax₁x₂)/g≥2+2/g. Thus each pair gives Oₖ(1) starts in the dyadic band.

For one oversized cubic core at a site with cofactor shell W, the simple bound from summing positive a over b>TW and q∈[W,2W) is O(√(X/T)). With T=X^(1/5)(UV)^(−4/5), the complete contribution of a shell pair is Oₖ(X^(2/5)(UV)^(2/5)).

The short-window count fixes q and dyadically groups the oversized core b≈B. Counting integer a for each b costs Oₖ(B+H/√(XqB)); counting integer b for each a costs Oₖ(√(X/(qB³))+H/√(XqB)). A nonempty range forces √(X/(qB³))≳ₖ1, so no extra rounding term is needed in the second count. Sum over q in the shell and take the cheaper bound: the two endpoint costs are min{WB,√(XW/B³)}, geometrically summable to O(X^(1/5)W^(4/5)) about B=(X/W)^(1/5). The common length contribution is O((H/√X)√(W/B)), which sums for B above TW (up to an absolute dyadic factor) to O((H/√X)/√T). Take T=(H/√X)^(2/5)(UV)^(−4/5). This yields a shell count Oₖ(X^(1/5)V^(4/5)+(H/√X)^(4/5)(UV)^(2/5)).

Finally let L=log₂(CₖQ). For d=v−u≥0 the bound ku+(k−1)d≤L gives u+v≤2L/k−(k−2)d/k. For each d the sum over u is geometric, then summing over d is geometric as k>2. This proves ∑(UV)^(2/5)≪ₖ Q^(4/(5k)). For the endpoint sum, at a fixed v there are at most 1+L−(k−1)v possible u≥0; writing v=⌊L/(k−1)⌋−j gives the geometric majorant ∑ⱼ(1+j)2^(−4j/5). Hence ∑V^(4/5)≪ₖ Q^(4/[5(k−1)]). This proves the claimed minimum. The full-window argument also saves a factor M^(−2(k−2)/(5k)) in the subpopulation whose second-smallest qᵢ is ≥M times the smallest: retain only d≥log₂ M−1. The k=2 shell argument does not give this cancellation.

At k=3 the full-window exponent for violations above n^(2+ε), 0<ε<1, is 2/3−4ε/15 without a logarithm. This is not a bound on every start; in particular no proof of the Erdős upper bounds follows. As a finite check, both normalized dyadic sums were evaluated for integer L=0,…,500 and k=3,…,20 (9,018 pairs of parameters). The geometric proof, not this replay, certifies the unrestricted count.

## Archive connections

- [Paley five-cycle pair incidence](https://github.com/eliottcassidy2000/math/blob/b771cb742b197f05b2eac3746709773a59bde634/01-canon/theorems/THM-309-five-cycle-design-paley.md): the only ingredient reused as an analogy is unordered-pair transitivity. Translations and multiplication by squares, with the freedom to reverse an unordered pair, act transitively when −1 is a nonsquare. Here pair labels are kept through counting instead of averaging away their roles. No cycle formula or claim of ordered-pair transitivity is used.
- [Jelonek monomial-shear fiber strata](https://github.com/eliottcassidy2000/math/blob/5fe78e26dd593951b0b90fadf0c899fd4aba325f/01-canon/theorems/THM-3560-jelonek-euler-gate-monomial-target-shear-no-go.md): charge different preimage types separately rather than by a maximum fiber size. In the present proof the two endpoint costs and the common length term have different shell sums. No Jacobian assertion is needed.
- [Sole-exit tournament cores](https://github.com/eliottcassidy2000/math/blob/60620d918c36cd2782681a286d8cbb3d46e03641/01-canon/theorems/THM-4869-sole-exit-free-tournaments-with-at-most-five-hamiltonian-cycles-terminal-cores-fibonacci-counts-and-the-arc-connectivity-route.md): a terminal-core statistic and its rooted prefix can have different geometric costs. Here the two independent accounting coordinates are the cofactor imbalance and the distance from its budget ceiling. No tournament enumeration is used.
