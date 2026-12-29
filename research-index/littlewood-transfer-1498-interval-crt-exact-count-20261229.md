# Transfer 1498: interval-assisted CRT for exact tournament counts

Source [Opus Apr 4 S22](https://github.com/eliottcassidy2000/math/commit/993514f89865efe8c14fa6f736b39b5e99da853d), modular CRT speedup. We can certify the leading interval cheaply before running the full modular bank, reducing the required product of moduli substantially. This is a precise reconstruction improvement, not an assertion that the old n200 timing was independently reproduced.

Let N=binom(n,2). For an odd-cycle-type permutation moving s vertices and having r nontrivial cycles, the pair-orbit deficit δ≥(s−r)(n−s)+s(s−1)/3≥s(2n−s−1)/3, as in [the exact support bound](https://github.com/eliottcassidy2000/proven-conjectures/commit/c19f47b3249e9f06bca3ce8c8ba6462108f217c8). Indeed r≤s/3, cross pair orbits lose s−r per fixed site, and each moved-support pair orbit has odd cardinality ≥3. At most (n)_s permutations move exactly s labels (choose support then order). Consequently truncating the Burnside numerator at moved support <K gives an exact integer partial S, with remaining numerator bounded above by
T=Σ_{s=K}^n (n)_s 2^[N−ceil(s(2n−s−1)/3)].
For n≥2 the exponent bound is nonnegative for every s≤n; if N−d<0 in any general bound, that support is impossible and can be discarded. Then the exact integer count lies in
L=ceil(S/n!), U=floor((S+T)/n!).
The partial S requires only partitions into odd nonunit parts with total support <K, plus all remaining singletons, not all odd partitions of n. Adding a support-based remainder interval is fundamentally different from using an asymptotic point estimate as a claimed exact value.

For a CRT bank of pairwise distinct primes q_i>n, sum the Burnside rational terms mod q_i as 2^o/(∏a_i∏m_a!), valid since each denominator is a unit there. Form the CRT residue R modulo product M. If M>U−L, at most one integer in [L,U] satisfies this residue. Pick L+((R−L) mod M) (least nonnegative residue) and check it is ≤U. This gives an exact certified reconstruction, without needing M>A_n. The same mechanism works with any additional validated modulus independent of the others; do not invert a nonunit Burnside denominator at a small prime.

## Exact interval bank
The integer width and upper bound bit-lengths (ceil log₂ for bounds interpreted as integer bit lengths, 0 case omitted):
```
n,K,number of partial odd cores,bitlength(U−L),bitlength(U)
50,16,27,655,1011
100,30,256,2928,4426
200,40,982,14168,18655
```
At n200 only 982 odd cores produce a certified interval losing 4,487 bits of residual uncertainty compared to reconstructing from zero. This is an exact interval computation, **not** a full n200 modular reconstruction or a timing benchmark. At n50 K16, each odd prime near 2^30 supplies about 30 bits, so 22 moduli (product bitlength660) replace the 34 moduli needed by an upper-bound-only bank.

## Independent exact CRT replay at n=50
All 3,658 odd partitions were enumerated for modular sums. The 22 prime/residue pairs (primes tested by integer trial division) are:
```
1073741789 367036713
1073741783 317223530
1073741741 1058300473
1073741723 593648498
1073741719 348780499
1073741717 550797551
1073741689 899382239
1073741671 2329925
1073741663 363405708
1073741651 941726672
1073741621 139487040
1073741567 976244726
1073741561 419097798
1073741527 940764459
1073741503 626135209
1073741477 798974324
1073741467 666331302
1073741441 570324789
1073741419 864629146
1073741399 716558080
1073741387 355232928
1073741381 445859917
```
Using the support-truncated interval and this CRT residue produces the following exact 305-digit integer, checked separately against a full exact BigInt Burnside sum:
```
18996334831713632411474577006236471641541836655076071576812389618726770007568256674117763406499904656118507200178560110821023466608873904455425696482070096778094878929660913666378608972920617911174855467425281513498391999800181323362375354207355488730927747317479653572915278014559169658331645189344460800
```
Both modular and direct results agree exactly, and the reconstructed integer lies in the interval. Replaying is simple: for each nondecreasing list of odd parts a_j (including ones), compute o=Σ(a_j−1)/2+Σ_{i<j}gcd(a_i,a_j), z=∏a_j·∏ multiplicity(a_j)!. For S include only support n−multiplicity(1)<K and add (n!/z)·2^o; for residues add 2^o z^−1 mod q. Bounds T, L, U as above. Incrementally combine each residue via inverse of current M modulo new q; the unique interval representative is the exact output.

The asymptotic worst-case bit saving can be quantified by taking K=ceil(θn), 0<θ<1: monotonicity of drift lower bound on supports K..n gives U−L≤2^[N−ceil(K(2n−K−1)/3)] since the total number of actual permutations ≤n!. The displayed explicit T may be looser, so take the minimum of this simpler global bound and explicit T/n!, adding constants for integer rounding. Thus the exponent of the residual width is at most [1/2−θ(2−θ)/3+o(1)]n², improving on identity-scale bit count while the partial core enumeration scales only with partitions of support below θn. This is a bit-budget tradeoff, not a complexity lower bound.

Three archive lenses: [support-size merging asymptotics](https://github.com/eliottcassidy2000/proven-conjectures/commit/c19f47b3249e9f06bca3ce8c8ba6462108f217c8), [exact normalized low bits](https://github.com/eliottcassidy2000/proven-conjectures/commit/953eaa3e64a16ca80192fa5e666fca30b3fcfeee), [height-aware inverse certification](https://github.com/eliottcassidy2000/each-problem/commit/f5c3a0b57510933f650b13b9d7723447d3e4c9b8). Peer [A002854 leading interval](https://github.com/eliottcassidy2000/each-problem/commit/4bba124bcb1e28ff08eb55567ef1d79a42d3f327) keeps the actual support bank; here the interval is combined with independent modular residues, turning a high-bit certificate into a complete integer. No external OEIS contribution.
