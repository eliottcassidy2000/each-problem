# S20w arborescence lens: rooted versus total correlation, and exact forest Walsh rule

Actual archive [S20w code, output and broadcast](https://github.com/eliottcassidy2000/math/commit/fe5975daa9ff67d765f8249d640211144597dec6) inspected. Its "independent arborescence" claim is about fixed root 0 and Pearson correlation (0.2165 at n=5), not independence or an unrooted invariant. Its all-kings=regular claim also fails at five. We give a complete signed Fourier dictionary and asymptotic comparison, demonstrating why rooting changes the leading statistic.

Let a_r be normalized number of outward spanning arborescences rooted at a fixed r; let a be normalized sum over roots. These are likelihoods for uniformly chosen rooted labeled undirected trees oriented away from the root, with rest fair. E raw root count=n^(n−2)2^(−n+1), total=n^(n−1)2^(−n+1). A Walsh coefficient at named edge subset F vanishes if F contains a cycle. Suppose F is a forest with k edges. For each nontrivial component C, choose any orientation away from a reference vertex in C and let σ_C(v) be the sign of its oriented edge product when oriented away from v. Moving the root across one edge reverses exactly that edge, so σ_C(v) alternates by tree bipartition. Write δ_C=Σ_(v∈C)σ_C(v), the signed bipartition imbalance. Define σ using the fixed global arc sign convention.

**Full exact coefficient**:
  \hat a(F)=n^(-k) ∏_C δ_C.
For a_r, if r in a nontrivial component C₀, replace δ_C₀ by |C₀|σ_C₀(r); otherwise same formula. This includes zero coefficients for balanced components, and nonzero odd-tree stars. It is true for all k including spanning trees.

Proof: by the usual Prüfer weighted Cayley extension count, probability that a uniformly labeled undirected tree contains F is ∏_C |C|/n^k: contract components, choose a contracted tree and then endpoints in each original component independently uniformly. Sum weights using the Prüfer sequence identity Σ_T ∏ s_i^(degree_i)=(∏s_i)(Σs_i)^(q−2), including the trivial q=1 case separately. Conditional on the contracted rooted tree, the entry vertex of each nonroot component is uniform independent, since edge endpoint choices are uniform; the root component entry is the root. For uniform root, conditional on its component the root itself is uniform, so each component contributes δ_C/|C| regardless of which component is root. For fixed root its own component instead contributes σ_C(r). Multiplying by the inclusion probability proves the rule.

For any even-run path forest with k edges and j components the new total a coefficient is signed n^−k (each run has bipartition difference ±1); the h coefficient is signed 2^j/(n)_k. Thus the ratio is (n)_k/(2^j n^k). In particular the exact covariance is
  Cov(h,a) = Σ_(k≥2 even,j) W_(k,j)(n)_k/(2^j n^k)
using [the S20v path/cycle shells](https://github.com/eliottcassidy2000/each-problem/commit/844e70ba8c039e78c2d79d21626308b8812192b3).
By symmetry Cov(h,a_r)=Cov(h,a), exactly.

## Asymptotics
For a, every nonzero nontrivial component has ≥2 edges; if k edges and j components then j≤k/2. The sum of squared coefficients is bounded by C^k n^(j−k), after summing ordered component sizes, because component tree count t^(t−2) times maximum imbalance²≤t^t, divided by t!≤exponential factor (more precisely t^t/t!≤e^t). Number of compositions of k into j positive parts≤2^k; total label assignment (n)_(k+j)/j!≤n^(k+j). Sum in j to bound k≥3 tail by O(n^−2) (for k=3 only j=1; k=4 j≤2). More specifically k≥5 contributes O(n^−3). For fixed root the only allowed one-edge component is the component containing r; its presence among labels costs factor≤(k+j)/n, and j≤(k+1)/2. The same bound for k≥3 is O(n^−2), including root components with ≥2 edges. Thus low shells dominate.

Degree-one fixed-root mass is (n−1)·(2/n)²∼4/n, outward root signs. Degree-two even wedge mass for a is n binom(n−1,2) n^−4∼1/(2n). Fixed root changes only its O(n²) containing-root wedges, O(n^−2) additional mass; all other wedges same. So
 Var h∼2/n, Var a∼1/(2n), Var a_r∼9/(2n), Cov(h,a_r)=Cov(h,a)∼1/n.
Hence Corr(H,total arborescence)→1, while Corr(H,fixed-root arborescence)→1/3. The archive's low fixed-root n=5 correlation does not measure the symmetric total tree inventory.

Sharper symmetric result: with centered 2a vs centered h, the score (degree-two) mismatch is O(n^−3) in squared norm. Degree three: only stars on four vertices contribute to a (imbalance2); Var a_3=4 n binom(n−1,3)/n^6∼2/(3n²), hence four times that in the 2a−h residual. Degree four: two disjoint wedges dominate, giving 2a/h coefficient ratio→1/2, hence square mismatch ∼(1/4)·2/n²=1/(2n²). All other degree-four shapes only O(n^5) supports, hence square mass O(n^−3). Higher tails O(n^−3). Therefore
 Var(2(a−1)−(h−1))=19/(6n²)+O(n^−3).
The covariance of this centered difference with h is O(n^−2), so least-squares scalar adjustment removes O(n^−3). Dividing the squared orthogonal residual by Var(2a)∼2/n gives 1−Corr²∼19/(12n); equivalently
 **Corr(H,total arborescence)=1−19/(24n)+O(n^−2).**
This is qualitatively slower than the path/cycle 1−2/n³ correlation gap, because the rooted-tree orientation has extra odd branching shells. It does not assert exact score sufficiency or statistical independence on named boards.

## Exact checks and archive correction
All labeled tournaments orders3–6 enumerated, H by full directed path recursion and arborescences by exact integer fraction-free determinants of in-degree Laplacian cofactors. The three first moments, three squares, and three cross moments (H,a0,A_total raw) are:
```
3: 12, 6, 18, 24, 10, 42, 10, 30, 14; corr root 0.17407766, corr total 1.00000000
4: 192, 128, 512, 768, 548, 4304, 432, 1728, 1076; corr root 0.20272121, corr total 0.96076892
5: 7680, 8000, 40000, 75840, 124752, 1646160, 67296, 336480, 329232; corr root 0.21651887, corr total 0.93386367
6: 737280, 1327104, 7962624, 21381120, 99949824, 2035759104, 33246720, 199480320, 339293184; corr root 0.22761244, corr total 0.92439708
```
At n=5 the fixed-root correlation agrees with archived 0.21651887; the total is 0.93386367. There are 40 labeled nonregular five-tournaments all of whose vertices are two-step kings. Example lex arc bitmask40, scores (1,2,2,2,3), H=15, rooted outward counts (7,7,7,7,21). So all-kings does not imply regularity even in the exact source census. The rooted H/arb ratio is also undefined at roots not reaching the whole board (arb=0); total ratio H/A_total≤1 since every H path is one outward arborescence counted exactly once.

Archive crosswalk: [prior forest Walsh source](https://github.com/eliottcassidy2000/each-problem/commit/775974dc412dd5a76462761588d340a22e4ab87b), [mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), [Hamming-two orbit transport](https://github.com/eliottcassidy2000/math/commit/8ffc4f868e9935cecf1ccc9cb4347137bd6e1881), and [physical overlap onset](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81). Source S20w corrected before advancing archive rotation. No Chan–Pak or Moore inference from correlational data.
