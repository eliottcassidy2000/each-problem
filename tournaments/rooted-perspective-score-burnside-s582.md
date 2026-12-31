# Exact rooted perspective score spectrum of isomorphism counts (S582)

Actual [S582 source](https://github.com/eliottcassidy2000/math/commit/8d7e425689ea32750a64d6c2aa4737169bc9db28) correctly identifies source-perspectives with A000568(n−1) and records the failure of the full perspective count identity at n=5→6. Its geometric association of source-less with regular is not a combinatorial equivalence. Here is an exact all-order refinement of the whole named root-degree profile.

Let B_n(k) be the number of rooted tournament isomorphism classes of order n whose marked root has outdegree k, 0≤k≤n−1. Put m=n−1, l=m−k. Deleting the root leaves an m-tournament with a marked k-subset (its out-neighbors); conversely adjoining the root with prescribed edges gives the rooted board. Thus B_n(k) equals the total number of k-subset orbits over all m-tournament classes. In particular
```
B_n(0)=B_n(m)=A000568(m),
B_n(1)=B_n(m−1)=P(m),
Σ_k B_n(k)=P(n),
```
where P(n) is the full vertex-perspective count. The second identity connects the *next* degree stratum to the old full perspective count without the false n+1 recursion.

## Exact Burnside formula

The two marked shores have sizes k,l. On each shore independently choose a permutation, so the group is S_k×S_l. Any permutation fixing a tournament has all cycles of odd length: an even cycle has a pair of antipodal vertices whose arc would be reversed by a power. Conversely odd cycles create no edge reversal. Given odd partitions λ of k and μ of l, concatenate their cycle lengths a_i and put z_λ=∏j j^{m_j}m_j!, likewise μ. The edge orbit count on the remaining m vertices is
```
E(a)=Σ_i (a_i−1)/2 + Σ_{i<j} gcd(a_i,a_j).
B_n(k)=Σ_{λ,μ odd} 2^E(a)/(z_λ z_μ).
```
Within one odd cycle, the distinct unoriented offsets give (a−1)/2 orbits; two cycles carry gcd(a,b) orbits. The prescribed edges at the root introduce no further choices. Burnside gives the formula, exact even for empty shores.

Exact counts, independently computed by integer partition summation through n=13:
```
1 | 1 | 1
2 | 2 | 1,1
3 | 4 | 1,2,1
4 | 12 | 2,4,4,2
5 | 48 | 4,12,16,12,4
6 | 296 | 12,48,88,88,48,12
7 | 3040 | 56,296,704,928,704,296,56
8 | 54256 | 456,3040,8912,14720,14720,8912,3040,456
9 | 1716608 | 6880,54256,188288,374896,467968,374896,188288,54256,6880
10 | 97213472 | 191536,1716608,6847200,15948736,23902656,23902656,15948736,6847200,1716608,191536
11 | 9937755904 | 9733056,97213472,437069312,1164792736,2037636608,2444865536,2037636608,1164792736,437069312,97213472,9733056
12 | 1849103423168 | 903753248,9937755904,49674860096,148993562752,297946022528,417095757056,417095757056,297946022528,148993562752,49674860096,9937755904,903753248
13 | 631027551238656 | 154108311168,1849103423168,10169189235712,33895024198400,76260159144960,122012760188096,142346862235648,122012760188096,76260159144960,33895024198400,10169189235712,1849103423168,154108311168
```

## Uniform asymptotic

For a permutation moving s vertices, every edge not fixed at both endpoints has orbit length ≥3 if the permutation has odd order, and no moved edge can be fixed as an unordered edge. Hence the orbit loss relative to M=binom(m,2) is at least s(2m−s−1)/3. The number of permutations with moved support s is at most m^s, also within the two-shore subgroup. For s=3 the exact loss is 2m−4 and the number of permutations is 2[binom(k,3)+binom(l,3)]. No s=1,2,4 odd-cycle permutations move that number of vertices. The remaining s≥5 contributions are uniformly o(m³2^(−2m)): for s≤m/2 use loss≥s(m/2−1/3), sum the resulting geometric tail; for s>m/2 use loss≥m(m−1)/6 and at most m! permutations. Thus uniformly in k,
```
B_n(k) = 2^M/(k!l!) [
  1+2(binom(k,3)+binom(l,3))2^(−2m+4)
   + o(m³2^(−2m))
].
```
A uniformly chosen rooted isomorphism class therefore has outdegree asymptotically Bin(m,1/2), with a uniform relative error tending to zero. The actual fraction of rooted sources is (1+o(1))2^(−m); the root-regular fraction at odd n is (1+o(1))sqrt(2/(πm)), while the source-less fraction tends to one. A regular board is source-less but the converse is very far from true; most source-less roots do not even have balanced outdegree. This counts abstract rooted tournaments, not only those arising from physical lonely-runner phase configurations. Linking these spectra to LRC requires an actual geometric realization and an implication about time continuity, not just unmarked arithmetic.

Three archive lenses: [marked orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6), [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [rooted boundary](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). Compare the peer's [marked Burnside cycle index](https://github.com/eliottcassidy2000/each-problem/commit/1025593f694766ecca5b72096941d314f9ce9735): the two-root shores must remain physically distinguished before aggregating their cycles.
