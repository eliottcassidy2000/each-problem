# Transfer 923 — Every 7-adic residue at every sufficiently large fixed strong order

Source [Opus S92p](https://github.com/eliottcassidy2000/math/commit/ba941db855de723cda5c57b5369263c8cb72e0b1) observes no H divisible by 7 through order6, suggests a mod-7 obstruction, and gives an invalid Ramsey argument for H≠7. These are distinct questions. The following fixed-order construction proves:

**For every k≥1 and every N≥3·7^(k−1)+8, strongly connected N-vertex tournaments attain every residue modulo 7^k of the Hamilton-path count H.** This is modular coverage, not exact coverage of positive odd integers. In particular every exact nonnegative 7-adic valuation occurs, even on strong tournaments at every sufficiently large order.

## Three-block construction and formula

For a tournament A, define H(empty)=1 and
 B(A)=Σ_{U⊆A} H(U)H(A−U),
 D(A)=Σ_{U⊆A} (−1)^|U| H(U)H(A−U).
Here induced subtournaments carry all the original labels. Let F(A,r) be the directed triangle substitution A→x→L→A, where x is a single vertex and L a transitive r-block, r≥1. It is strong even if A is not: every block can reach every other and use a round trip to reach an arbitrary vertex of its own block.

Use the odd-cycle packing identity H=Σ_P 2^|P| over packings of vertex-disjoint directed odd cycles. Every new cycle meeting more than one block uses x exactly once, a nonempty directed path on U⊆A and a nonempty path in L. There is exactly one directed path on each selected subset of L. Its odd-cycle parity requires the two selected lengths to have the same parity. There are 2^(r−1) odd subsets and 2^(r−1)−1 nonempty even subsets of L. The other packed cycles lie in A−U. Therefore
```
H(F(A,r)) = (2^r−1)B(A)+(3−2^r)H(A)−D(A).
```
The identity uses directed paths and cycles, not the undirected Ramsey coloring. For ordinal joins A=A0→T_l with a transitive l-block (l≥1), H(A)=h=H(A0), B(A)=2^l b where b=B(A0), and D(A)=0 by multiplicativity under ordinal joins (the one-vertex D is zero). Thus at fixed N, with a=|A0|, R=N−a−1 and r=R−l≥1,
```
H_N(l) = 2^R b + 3h − b·2^l − h·2^(R−l).
```
This keeps N fixed while varying the split of two transitive shores. It is different from mere padding by isolated ordered vertices.

## Hensel engine

Fix l0∈{1,2,3}, set l=l0+3t. Write U=b·2^l0 and V=h·2^(R−l0), with
 H_N(l)=constant−U·8^t−V·8^(−t) mod 7^k.
The inverse is in the unit group modulo 7^k. If V−U is nonzero mod7, this map from t mod 7^(k−1) to the residue class H_N(l0) mod7 is bijective. Indeed
 8^(7^j) ≡ 1+7^(j+1) mod 7^(j+2)
by induction/binomial expansion, and replacing t by t+d·7^j changes H by
 d·7^(j+1)(V−U) mod 7^(j+2).
Thus each successive 7-adic digit is freely and uniquely chosen. This supplies a finite exact residue compiler rather than using a limiting equidistribution claim.

## Seven tiny founders suffice for every N mod3

The table gives adjacency row bitmasks (bit j means i→j). Compute h,b by subsets and the Hamilton endpoint recurrence.
| founder | a | rows | h | b |
|---|---:|---|---:|---:|
| A | 1 | 0 | 1 | 2 |
| B | 3 | 4,1,2 | 3 | 12 |
| C | 4 | 8,1,3,6 | 5 | 32 |
| D | 5 | 16,1,3,7,14 | 9 | 84 |
| E | 6 | 40,1,3,6,15,30 | 19 | 256 |
| F | 6 | 50,8,3,5,14,30 | 25 | 304 |
| G | 6 | 32,1,3,7,15,30 | 17 | 224 |

An entry C2 means choose founder C and l0=2. Each entry gives the indicated base residue and V−U≠0 mod7, by substitution; only N mod3 matters since 2^3≡1.
| N mod3 | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---:|---|---|---|---|---|---|---|
| 0 | E3 | C2 | A1 | C1 | D3 | D1 | B1 |
| 1 | C3 | F3 | D3 | C2 | D1 | A1 | B1 |
| 2 | C2 | B2 | A2 | C3 | D2 | C1 | G1 |

Take 0≤t<7^(k−1). Then l≤3·7^(k−1) and r≥1 under the stated N bound, since a≤6. The digit engine hits every residue exactly once within its indicated founder/phase family at this N. Strongness follows directly from the triangle substitution. Verified all 58,821 constructed modular values at k=1,…,5 and all three first admissible orders within each k; verified the unpadded formula by direct Hamilton DP for 49 small instances.

A simpler variable-order single family illustrates exact valuation: take founder C itself as A (no l), so H(F(C,r))=27·2^r−17 (B=32 and D=0: H(F(C,r))=27·2^r−17 by the displayed formula). At r=2+3t this is 108·8^t−17, with a unique divisible-by-7^k residue t mod7^(k−1). The least t for k=1,…,10 is 0,5,12,61,61,9665,60086,765980,2413066,19707469. This supports arbitrarily high valuation, not a statement that H=7^k.

## Repair of the small forbidden-value proof

Transitive tournaments have no directed triangles at *any* order, so the archive's purported Ramsey induction does not establish H≠7. A finite correct repair uses strong components. H multiplies along their unique ordinal order; every nontrivial strong component has order at least3. Every strong tournament of order≥5 contains an induced strong five-vertex tournament: start from a directed triangle; if an outside vertex has mixed contacts to the current strong set C, adjoining it is strong. Otherwise every outside vertex uniformly dominates C or is uniformly dominated by C. Strongness supplies both types and an arc from a dominated vertex to a dominating one; adding those two yields a strong set. Starting at size3, this reaches size5 directly or goes through size4. If a two-vertex extension is needed at size4, keep any three old vertices and the two new ones; all five remain strong by the three-block cycle. Monotonicity of H under induced inclusion follows from the nonnegative odd-cycle packing formula. Exact labeled census of strong tournaments:
```
n=3: H=3 (2)
n=4: H=5 (24)
n=5: H=9 (240),11 (120),13 (120),15 (64)
```
A strong component of order≥5 therefore has H≥9. If total H=7 (prime), exactly one nontrivial component must have H=7, impossible by this list and monotonicity. The modular theorem above shows why this exact-value obstruction cannot simply be lifted to a 7-adic divisibility obstruction.

Archive lenses: [dyadic Smith and modular ranks of the Hamilton compiler](https://github.com/eliottcassidy2000/math/commit/e22b9eb57cc4504e0839c555f679c1b928f6afbe) keeps the digit carrier; [grow/fold/parity partition recurrences](https://github.com/eliottcassidy2000/math/commit/317de4cd5dad30e7c51cb4215e98ba22d0067762) separate subset counts and parity; [ordered path union partitions](https://github.com/eliottcassidy2000/math/commit/3ca609878db0261c20c90bb8da18d413d6a61272) retain the two shores. Weil's [fixed-cardinality two-shore law](https://github.com/eliottcassidy2000/each-problem/commit/1db735bae704237ef324a2e603b6c7da7baa6276) uses full run partitions for averages; here the actual path/packing counts give exact residues. Hadamard's prime-ary phase entropy suggests separating a first digit from the higher digits; the Hensel map above proves the higher-digit lift with no statistical independence hypothesis.

Next: find a logarithmic-in-modulus fixed-order controller by using independently placed small founder gadgets rather than the one-dimensional 8^t clock; no such rate or unrestricted Chan–Pak is proved here.
