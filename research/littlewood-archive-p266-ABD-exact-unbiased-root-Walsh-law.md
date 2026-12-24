# S3: the near-cancellation is exactly unbiased, with a full conditional Walsh law

[March 5 S3](https://github.com/eliottcassidy2000/math/commit/4b62fc72f435f9e4e38183cd54c60920932bb363), OPEN-Q-010/011, test_n7_ABD.py and T027. The historical random sample found mean A-D=0.097, range -39 to 26, and only 5.9% exact equality, correctly rejecting pointwise A=D. The average itself is not an accidental near-cancellation: it is exactly zero at every order, even conditioned on any fixed root incidence word. We also give the full first and second moment conditional on the core, where the mean is generally NOT zero.

## Named endpoint matrix, not a scalar
Fix the m-vertex core U=T-v, m>=2. Let R_ab count Hamilton paths of U with a immediately followed by b. Set W_ab=sum over nonempty even-cardinality subsets S containing a,b of H_ab(U[S]) H(U-S), where H_ab counts Hamilton paths starting a ending b and H(empty)=1. Write K=R-W (diagonal zero). Use the established [odd cycle collection formula](https://github.com/eliottcassidy2000/math/blob/e839205abb8c66209b7273725ffae78f151e08e7/03-artifacts/explainers/03-odd-cycle-formula.md), Grinberg–Stanley/Irving–Omar, to identify mu with the complementary Hamilton path count. A TypeII occurrence is a consecutive a,b with v->a and b->v. An odd cycle through v is uniquely a path through an even subset S with these same two endpoint conditions. Therefore exact A-D=sum_ab K_ab 1[v->a]1[b->v]. This is a physical quadratic root-read law.

For signs x_a=+1 if v->a and -1 otherwise, get the Walsh expansion
4(A-D)=sum K + sum_i (sum_j(K_ij-K_ji))x_i - sum_{i<j}(K_ij+K_ji)x_ix_j.
For independent fair root signs, conditional mean M=sum K/4 and variance V=[sum_i(row_i-col_i)^2 + sum_{i<j}(K_ij+K_ji)^2]/16, exactly by orthogonality. The entire dependence on v consists of degree <=2; the coefficients depend on named core paths, not just the root degree.

## Exact unconditional cancellation, even for a prescribed root word
Under uniform random independent core arcs, each ordered adjacent pair has E R_ab=(m-1)!/2^(m-1). For W with even |S|=ell<m, every summand's expectation factors into disjoint edge variables, and summing over S gives (m-2)!/2^(m-2). For ell=m even, the contribution is exactly half of that; there are (m-1)/2 effective contributions. Hence E W_ab=(m-1)!/2^(m-1)=E R_ab. It follows E[A-D | any fixed v-out-neighbor set]=0, at every m. This sharpens the old empirical near-cancellation without resurrecting the false pointwise assertion.

## Conditional mean from an odd-component partition polynomial
For a packing F of vertex-disjoint directed odd cycles in U, let k=#cycles and r=k+#uncovered vertices. Each element of the resulting r-component partition has odd size. Coloring components to either side produces 2^(r-1)-1 nonempty even subsets S. Using OCF on both induced parts then gives
4M=sum_F 2^k (m-2^(r-1)).
At m=6 this reduces to -26-4c3+8c5+16d2 (d2 counts disjoint triangle pairs). This directly ties S3's discrepancy to the recent [graded triangle-gas calculation](https://github.com/eliottcassidy2000/each-problem/commit/4884336d114e55803756a956bc91642b44c882c9) and [Hardy's slot-polynomial extrema](https://github.com/eliottcassidy2000/each-problem/commit/76ee8e612ec5a80acd146fc9e5752c827869130c). Even a fixed root-word symmetry does not imply the full matrix vanishes.

## Complete six-core census, independent path recursion
All 32768 labeled 6-vertex cores (lex order i<j bit 1 means i->j). Generate every simple directed path, record H(S), endpoints by subset, and R along full paths. Fill W using complementary H. Formula gives the exact 7-vertex root-discrepancy statistics:
- E M=0; E M²=45.
- E conditional variance=3015/32=94.21875.
- Total variance=4455/32=139.21875 (not a percent).
- Conditional M ranges from -34/4=-8.5 (core mask4) to 54/4=13.5 (mask408).
- Maximum conditional V=2860/16=178.75 (mask140).
- Independently enumerate all 64 root signs for every 101st core, 325 cores, 20800 checks; exact first and second moments match.
```json
{
  "m": 6,
  "sumMu": 0,
  "sumMu2": 23592960,
  "sumV": 49397760,
  "lo": [
    -34,
    4
  ],
  "hi": [
    54,
    408
  ],
  "maxV": [
    2860,
    140
  ],
  "ncase": 325,
  "errors": 0,
  "hist": {
    "2": 1440,
    "14": 2880,
    "18": 2400,
    "22": 1440,
    "30": 720,
    "34": 2880,
    "38": 720,
    "46": 2160,
    "54": 480,
    "-26": 2160,
    "-30": 4128,
    "-34": 3600,
    "-10": 2880,
    "-18": 2000,
    "-14": 1440,
    "-2": 1440
  }
}
```
Replay: for each start, recurse to every unused outneighbor, increment H(S) and endpoint count for even S, and if S is full add 1 to every R consecutive pair. Set H(empty)=1. Sum W_ab=endpoint[S,a,b]*H[full xor S] across all even subsets. Compute 4M and 16V by formulas above. Compare independently enumerated root sign sums 4*sum_z discrepancy=64*4M and 16*sum_z discrepancy²=64*(16V+(4M)²). The numerical echo 4455 is exactly the disproved S1 conjectural H(T11); it is explained here as a variance numerator, not a structural equivalence or a new Paley identity.
