# Exact marked parity conservation between graphs and tournament darts

[Opus S261](https://github.com/eliottcassidy2000/math/commit/73d59f6a5767fd6f9bb04258605bed586f1556f0) proposed a boundary/self-loop conservation. The unmarked simple edge counts do not obey it: [S260](https://github.com/eliottcassidy2000/each-problem/commit/63ad54310b7bfcb4e8c8f3e7f039050c474ed678) proves a different rare-boundary rate. There IS an exact identity if the edge mark is kept in the parity guard.

Let e be an unordered marked pair, m=n−2. In ordinary graphs consider marked toggles (X,e), with e absent or present. For each endpoint use ONLY automorphisms preserving e setwise, not the whole graph automorphism group. Write A0,A1 for the numbers of marked absent/present classes for which this restricted orientation-sign character is trivial. Let D,R,U be the ordinary tournament dart, reversal-fixed dart and unoriented edge orbit counts in [S241](https://github.com/eliottcassidy2000/each-problem/commit/dc7b676088b9fa6bd1c839875c1e5882cecdacb4), so U=(D+R)/2.

**Exact all-order identities:**
```
A0+A1 = D,   A0−A1 = R,   A0 = U,   A1 = U−R.
```
Thus the excess of restricted-even→restricted-odd marked toggles over restricted-odd→restricted-even toggles is exactly the number of reversal-fixed tournament darts. It is the SIGNED imbalance, not total EO boundary.

## Proof
Fix e={0,1} and the action K=S2×S_m on all other pair coordinates. Identify the absent and present endpoints by simply toggling e, so their stabilizer H≤K is literally the same. Let χ0 be orientation-sign on absent graph, and χ1 on present. Then χ1(g)=χ0(g)ε_e(g), where ε_e=-1 if g swaps the two marked endpoints and +1 otherwise. A restricted-even class is counted by the signed Burnside sum |K|^{-1}Σ_g Σ_{X fixed by g} χ_i(g): each orbit contributes the average of a character on H, exactly one or zero.

Orient all edges using a linear reference order. For a fixed graph, each selected edge orbit contributes the product of orientation signs around that orbit. If some pair orbit in the nonmarked set returns reversed, summation over its presence/absence cancels. For g=(σ,τ), the only such orbits are antipodal pairs within an even residual τ-cycle. Indeed cross edges are between disjoint shores so cannot return swapped; internal e is excluded. Hence only odd-cycle partitions λ of m contribute. Write b(λ) for residual pair orbit count, c for cycle count, z for centralizer denominator. If σ is identity, two separate orbit banks of each residual cycle give 2c additional pair orbits, contribution 2^(b+2c). If σ swaps endpoints, each odd residual cycle of length l gives one cross orbit of length 2l, contribution 2^(b+c). The sign at the mark is + in the first case and − in the second for the present endpoint. Thus
```
A0 = 1/2 Σ_{λ odd} [2^(b+2c)+2^(b+c)]/z,
A1 = 1/2 Σ_{λ odd} [2^(b+2c)−2^(b+c)]/z.
```
The two sums are exactly D and R, as proved in S241, giving the result. Both counts are nonnegative integers by their orbit interpretations. If x_ij counts graph toggle orbits whose absent/present endpoint is sign status i,j (0 even,1 odd), x_01−x_10=R. This is a genuine conservation of a marked signed flow, not a gauge equivalence of two full S_n actions: the plain graph action and directed orientation action differ by a cocycle.

## General root-bank extension
Let r≥1 marked sites treated as one unordered shore and m other sites. Toggle the WHOLE root clique from empty to complete, freeze all other graph bits, and use automorphisms preserving the marked shore setwise. For λ an odd partition of m, μ ANY partition of r, let B(λ,μ)=b(λ)+Σ_{a∈μ,b∈λ}gcd(a,b) (no internal root-pair coordinates in the exterior). Exact signed sums:
```
A_empty = Σ_{λ odd, μ arbitrary} 2^B/(zλ zμ),
A_full = Σ_{λ odd, μ arbitrary} (−1)^(r−#μ) 2^B/(zλ zμ).
```
Proof repeats the sign argument: the root clique adds the sign of the full root permutation, and all cross-orbit signs are positive. Equivalently A_empty counts partial tournaments oriented on EVERY non-root-internal pair modulo S_r×S_m; A_full counts those partial-tournament classes for which every automorphism induces an even permutation on the root shore. Indeed the fixed partial tournaments under g have exact count 2^B if λ odd, zero otherwise. Averaging the character of the root permutation yields the second formula. Their difference counts the partial-tournament classes with an odd root automorphism, extending two-mark reversibility to a complete-root parity guard. No such identification is claimed after discarding the mark.

## Exact replay
5,310,020 signed transitions on the absent-side cube for n=3..7. Generators: transposition of the marked two sites, and adjacent transpositions among residual sites. Traverse orbits carrying two independent accumulated signs; an inconsistent sign on revisit means that endpoint is odd. At each step the absent-side sign is the bit on that adjacent pair (zero for the marked pair), the present-side sign adds one exactly on the mark swap.
```
n x00 x01 x10 x11 A0 A1 D R
3 1 2 0 0 3 1 4 2
4 5 5 1 3 10 6 16 4
5 34 16 4 20 50 38 88 12
6 304 72 24 172 376 328 704 48
7 4156 448 152 1808 4604 4308 8912 296
```
The last two columns agree independently with S241's partition census. Example at n=5: 16−4=12 reversible orbits, not the unmarked EO=36 nor the number of loop-possessing tournament classes. Losing named edge or full stabilizer information breaks the identity's scope.

Archive bridges: [binary cut-cycle chart](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [stabilizer accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418). [Weil's SC+SF kernel](https://github.com/eliottcassidy2000/proven-conjectures/commit/55b7dfe330259573a64b9fdc528e2267902e8899) is another case where a specified witness is weaker than a total class-level status. No identification of arbitrary unmarked graph and tournament movement or proof of Hamilton extremality.
