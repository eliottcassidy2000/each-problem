# Weil transfer 231: exact Hamilton-observer tilt of every directed cycle grade

Archive index4876 Oct24 S48 [conditioned native sections synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session48_conditioned_native_sections_20261024/SYNTHESIS.md), §7 [observer moments](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session48_conditioned_native_sections_20261024/observer-moments/THEOREM.md). Extend the archived triangle moment to every simple directed cycle length, to disjoint triangle-pair packing, and to variance of the score square. This is a measure identity, not a pointwise ranking of Hamilton maximizers.

Let H(T) be the number of Hamiltonian orders of a uniformly random labelled n-tournament, and E_H denote weighting by H/E_U H. The observer-plus-free-bits bijection means E_H of an isomorphism-invariant statistic is exactly its expectation for a uniform tournament with the arcs 1→2→…→n fixed. For 3≤k≤n let c_k count simple directed cycles modulo rotation (not reversal).

## Exact all-length cycle tilt

```
2^k E_H c_k =
  binom(n,k)(k−1)!
  + Σ_{j even, 2≤j≤k−1} Σ_{1≤b≤j/2, j+b≤k}
    binom(j/2−1,b−1) binom(n−j,b)
    binom(n−j−b,k−j−b) (k−j−1)! 2^b.
```
Every summand is nonnegative, and the j=2 term is positive. Thus Cov_U(H,c_k)=(E_U H)(E_H c_k−E_U c_k)>0 at *every* cycle length that fits, where E_U c_k=2^(−k)binom(n,k)(k−1)!.

Proof: sum over all oriented cyclic orders of k distinct labels. Their conditional probability is 2^(−k) times ∏(1+ε), over used fixed path edges, with ε=+1 along the fixed order and −1 against it. Expand by subsets F of used undirected fixed-path edges. The selected edges form b nonintersecting path runs of lengths l_1,…,l_b, total j; there can be no selected cycle. Contract each run to one block. Every block's internal orientation can be chosen in either direction independently when enumerating potential cyclic orders, including when one block occupies all k vertices (then its two directions give two cyclic orders). Its sign product is +1 in one direction and (−1)^l in the other. Therefore a run of odd edge length cancels exactly before any expectation; if all lengths even, each contributes factor2. The number of ordered even run length compositions is binom(j/2−1,b−1); the positions on n−1 path edges, with at least one intervening unselected edge, number binom(n−j,b). These runs cover j+b vertices. Choose remaining k−j−b vertices, then order the k−j blocks cyclically in (k−j−1)! ways. This proves the formula, including k=3 and n=k, without Fourier approximation.

The j=2 term divided by the empty-F term is exactly 2k/[n(n−1)]. More generally the j-term relative to the empty term equals
```
 k/((k−j)(n)_j) · Σ_b binom(j/2−1,b−1) binom(k−j,b)2^b.
```
For each fixed k, E_H c_k / E_U c_k = 1+2k/[n(n−1)]+O_k(n^−4). The relative tilt is small in high order even though the covariance is positive. The formula does not claim that increasing a cycle count necessarily increases H.

Particular grades:
```
E_H c3 = (binom(n,3)+n−2)/4,
E_H c4 = 3 binom(n,4)/8 + (n−2)(n−3)/8,
E_H c5 = 3 binom(n,5)/4 +(n−2)binom(n−3,2)/8 +(n−4)/16.
```
Use only grades k≤n. By [the recent exact c5+2o2 identity](https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832), c4=o2 because 4tr cyclic read counts each shared-edge triangle pair exactly, so the expected extremal statistic Z is the sum E_H c5+2E_H c4. This positive aggregate tilt is distinct from the known even optimum.

## Next packing term: disjoint triangle pairs

For n≥6 let d count unordered vertex-disjoint directed triangle pairs. On disjoint support edges, conditional orientation probability factors (the marked fixed path is deterministic; other arcs are independent).
```
E_H d =
 binom(n,3)binom(n−3,3)/32
 +(n−2)binom(n−3,3)/16
 +binom(n−4,2)/16.
```
First term is uniform expectation. One length-two fixed path run forces which triangle uses it; the other is freely chosen on three remaining vertices. Two disjoint length-two runs must lie in different triangles, and number binom(n−4,2). In both cases each triangle contributes two orientation choices in the signed expansion, then divide by 2^6. An odd run cancels and no longer run fits a triangle. Hence Cov_U(H,d)>0. This extends the peer's W4=2c5+4d observation to an exact mean under H bias, not a ranking of individual boards: linearity gives its exact expectation and positive covariance directly. At n6 E_H c5=196/32=6.125, c4=114/16=7.125, Z=20.375; this is not the maximum or the cyclic deletion's value.

## Exact score variance under a marked observer

For n≥3 Q=||s||². Fix the path, write s=b+Σ_free x_e u_e, where b=(1,0,…,0,−1), x_e independent fair signs, u_e oriented incidence vector. Mean Q=n²−3n+4 (archive). Walsh expansion:
linear coefficient 2b·u_e, quadratic 2u_e·u_f for e≠f. Thus
```
Var_H Q = 4 Σ_free (b·u_e)² +4 Σ_v binom(d_free(v),2)
        = 2(n−2)²(n−3)+8(n−1).
```
The first sum is 2(n−3)+4=2n−2, since the endpoint-to-endpoint arc is free and the adjacent path arcs excluded. Endpoint free degrees n−2, interior n−3. On the unconditioned uniform board Var_U Q=2n(n−1)(n−2). Marked variance exceeds uniform at n3, and is strictly smaller for n≥4: difference −8n²+36n−32. Since c3=(n(n²−1)−3Q)/24 for skew centered scores, Var_H c3=Var_H Q/64, and similarly for U. At n2 Q constant; formula for n≥3 only. These fluctuation identities preserve the exact named endpoint contribution.

## Replay and links

Direct cycle-order enumeration at n=3,…,10 over every length gave 519,056 nonzero-compatible oriented cyclic orders in the tested sums and all41 (cycle/packing) checks passed. The separate enumeration of all marked free masks at n=3,…,7 checked mean and variance on 33,866 boards. Integer weights 2^k and 2^6, no numeric tolerance.

Three archive roots: S48's normalized H/Aut multiplicity (measure not physical capacity), S48's free-host linear forest contraction (run blocks but fixed host different), S48's nonreal-root constrained block polynomial (scalar polynomial roots not spectrum). Peer [W4 separating grade](https://github.com/eliottcassidy2000/each-problem/commit/c82a0becd9fe9ce0320f7d2f55a53d4f8cafb84d) supplies the exact next packing statistic, and [KPS first-creator typicality](https://github.com/eliottcassidy2000/each-problem/commit/5290a34fdf4bb26e90a89b268e114d71d7ff8245) has complementary even-run Fourier support on the path polynomial. The cancellation here contracts fixed path runs in the CYCLE enumeration, so the interpretation is explicit. No new unrestricted Chan–Pak or Hamilton extremality claim.
