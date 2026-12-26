# Transfers 797–799: width and the signed flip-walk spectrum

Source sessions: [S20ag](https://github.com/eliottcassidy2000/math/commit/85b92d377e47a21f082c4ab2da93035c4a1f285e), [S20ah](https://github.com/eliottcassidy2000/math/commit/c87b27936c80a97af3caff0c3bc9cb40a2cb5fbe), [S20ai](https://github.com/eliottcassidy2000/math/commit/a9f1baf14b5fc50b6e887d583c28dc1a5f61510a). The first contrasts score and cycle statistics; the second evaluates the simple order-five flip quotient as a bidirected graph; the third uses labelled flip weights at order six.

## Restore the diagonal before comparing spectra

For labelled tournaments on n vertices let m=binom(n,2). Let C,D be relabeling classes, and W(C,D) count all labelled darts (T,e) with T in C and T with arc e flipped in D, **including C=D**. Then W is symmetric, row sum m|C|. This follows by the flip involution and by giving each T all m flips. The exact quotient transition is P(C,D)=W(C,D)/(m|C|); equivariance makes this the same for every representative of C. The stationary distribution is |C|/2^m, not uniform over classes. The simple graph, uniform-neighbor walk, and walk conditioned not to stay are different objects.

The labelled flip operator is diagonal on the Walsh characters indexed by arc subsets E, with eigenvalue 1−2|E|/m. Pullback from classes identifies P with the relabeling-invariant subspace of that operator. In a degree-d Walsh space, relabeling π permutes the named edge coordinates with orientation signs. For each coordinate orbit Q of length ℓ let ε_Q be the product of signs around Q. Therefore the exact eigenvalue multiplicity is
```
[t^d] (1/n!) sum_(π in S_n) product_(Q) (1+ε_Q t^|Q|).
```
Indeed a contributing diagonal term in the action on Walsh monomials is a union of complete Q, and that union contributes the product of ε_Q. This is a **signed** invariant-subset count for arbitrary permutations; restricting to odd-order automorphisms would miss the required cancellation. Taking t=1 recovers the total number of classes. The mechanism connects to the [peer's unweighted arc-orbit Burnside deficit](https://github.com/eliottcassidy2000/each-problem/commit/666132d87e8c931f018ff49bf32b193d150efb4b) but keeps every signed Walsh degree instead of aggregating orbit losses.

There is no degree one (swap the two endpoints of a present edge); the signed adjacent-edge wedge sum gives a nonzero invariant in degree two for n≥3. For n≥4 there is no degree m (the full monomial changes sign under any transposition) or degree m−1 (transpose two vertices outside the omitted edge: the full product changes sign while that edge stays fixed). Thus for n≥4 the nonconstant absolute spectral gap of P is exactly 4/m, even without making the walk lazy. The exact top eigenvalue does not determine the entire spread of H: H is converse-even and its different even Walsh levels have separate relaxation rates.

## Replays and corrections

Independent orbit construction by adjacent relabelings, Hamilton subset DP, and integer Walsh butterfly transform give:

| Order | Classes | Simple edges | Labelled darts staying in their class | Trace of mP | Nonzero central H energies by degree |
|---|---:|---:|---:|---:|---|
| 5 | 12 | 30 | 1,760 | 16 | 2: 135/8; 4: 15/16 |
| 6 | 56 | 290 | 37,920 | 60 | 2: 135; 4: 45/4 |

Thus stationary H autocovariance at integer lag u is (135/8)(3/5)^u+(15/16)(1/5)^u at n=5 and 135(11/15)^u+(45/4)(7/15)^u at n=6. These are random-flip temporal laws, not covariances over different lengths on a fixed uniform board. The n=5 bidirected simple graph indeed has 10,964 ordered Hamilton paths and independence polynomial 1+12z+36z²+38z³+16z⁴+2z⁵. Those graph counts do not describe the weighted flip chain.

Signed degree multiplicities, starting at d=0:
- n=5: 1,0,1,1,4,1,3,0,1,0,0.
- n=6: 1,0,1,1,5,5,10,8,12,6,4,2,1,0,0,0.
- n=7: 1,0,1,1,5,6,22,23,55,56,85,61,69,31,28,6,5,0,1,0,0,0.

At n=6 the archive's row-sum failures are entirely the deleted diagonal. Another correction: the level of largest cardinality (6 at H=15) is not the width of the strict H-increasing reachability poset. The exact width is **9**. Exact replay at n=7 gives width **35**. At n=6 the 292,510 strict vertex-paths from the transitive minimum to a global maximizer and longest length 15 are correct. Those are not necessarily saturated chains in the reachability poset. The strict board also has the additional nonglobal sink at H=37 (minimum mask 144), which can leave by tying; the archive's two named sinks were only the global-max goals, not all sinks.

A width certificate for n=6 uses arc-index order (0,1),(0,2),… with bit one for the listed direction and the minimum unsigned mask in each relabeling class. An antichain is 314, 154, 140, 24, 147, 81, 178, 72, 28. A nine-chain cover in the strict *reachability* order is
```
0 < 2 < 12 < 72 < 80 < 181 < 149 < 145 < 281 < 280 < 1332
5 < 4 < 28 < 89 < 88 < 148 < 345
9 < 8 < 22 < 81 < 153 < 282
11 < 10 < 73 < 140 < 156 < 344
17 < 25 < 179 < 178 < 176 < 146 < 313
19 < 18 < 16 < 26 < 24 < 177 < 144
23 < 21 < 20 < 154 < 152 < 408
87 < 83 < 147 < 150 < 377
314
```
Here < only means connected by a strictly increasing directed path. To reproduce, orient every simple quotient edge toward strictly larger H; in reverse topological order union the successor reach sets. In the bipartite comparability graph connect left i to right j whenever j lies in that reach set. A standard augmenting-path matching has size 47 at n=6 and 421 at n=7. Its chains and alternating unmatched-left search give the cover and same-sized antichain. No inference to a regular score fiber, unrestricted Chan–Pak, or a larger-order extremum.

## Separate lenses

- [Golay price catalog after erasure](https://github.com/eliottcassidy2000/math/commit/17682f06f64d0392168768bee52f32213acaba0e), atlas A13: the observable can be erased while the exact mechanism pays a separate cost. Here removing zero-displacement darts changes every affected holding rate.
- [GMC radial detection depth](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033): the first surviving degree does not determine the rest. Here the universal degree-two gap coexists with a separate fourth-degree H decay.
- [Second-moment overlap ledger](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15): aggregates conceal named summands. The signed Walsh trace and H autocovariance preserve which levels disappear under averaging, while the maximum level size misses multi-level width.
