# Cayley pair-palindromes do not test tournament validity; exact prime-order repair strata

Weil chronological transfer 823, frozen index55, [kind-pasteur S25d](https://github.com/eliottcassidy2000/math/commit/c41e3a06224915595d73d83133a333a4fffdb088). Read actual MISTAKE-011 correction, revised THM-052 verification, and all three scripts. The error is important: quadratic-residue adjacency for p=1 mod4 is a symmetric undirected graph, not a tournament. The archived corrected counts are independently reproduced below, and the palindrome phenomenon is shown to persist in the invalid input class for an exact structural reason. We also classify the maximum-symmetry valid replacements at all primes.

## 1. Reflection/reversal works even on the wrong digraph

Let G be finite abelian and t(x,y)=w(y-x) any Cayley directed weight model, no skew condition required. For ANY named ordered pair a,b, the map R(x)=a+b-x exchanges the pair and is an anti-automorphism of this weighted digraph: t(R(y),R(x))=t(x,y). Apply reversal of a Hamilton path followed by R. Each arc retains its original weight and an occurrence of a,b consecutive in that order at position j becomes a,b at position n-2-j. Thus each *ordered* pair profile f(a,b,j) is exactly palindromic. This holds even when both arc directions exist or neither exists.

The same transformation on the complementary split pairs (P ending at a, Q starting at b) reverses both and applies R, interchanging the two path sides. The assignment sign is multiplied by (-1)^(n-2), so if n is odd, the signed transfer M_ab is zero for every distinct pair, regardless of whether this pair has an edge. Since vertex-transitivity gives diagonal H/n at odd order, the scalar transfer statement for abelian Cayley tournaments actually holds on the larger entire abelian Cayley digraph class. This does not rescue the general VT conjecture, already disproved in [transfer 819](https://github.com/eliottcassidy2000/proven-conjectures/commit/4b484acd61e532a18a6c02d6a9277473399bb100). It does explain precisely why the invalid QR examples exhibited the same palindrome and NONHAM cancellation signal. The correct prerequisite test on the connection set is S∩(-S)=∅ and S∪(-S)=G\{0} (for a tournament).

For an odd prime p, QR and -QR are equal when p=1 mod4, disjoint when p=3 mod4, by the cyclic multiplicative group. The former is a bidirectional graph (each nonzero step is either present both ways or missing both ways), with an even Hamilton path count because literal path reversal has no fixed permutation for p>1. The latter is a tournament with H odd by Rédei/odd-cycle packing. This parity test diagnoses the historical calculations, but is only a necessary test for validity generally. For a symmetric or skew QR digraph the affine translations and square multipliers act transitively on ordered existing arcs, so for a fixed position the count is constant on ordered arcs. Summing over all arcs gives H/[p(p-1)/2] for each arc; unlike the reciprocal adjacency test, this super-uniformity also survives the Paley graph.

### Actual replay

For each included connection set compute the full subset path table P(S,last), and its transpose counterpart B(S,first). Then for each d in the generating set and slot j,
```
f(0,d,j)=Σ_{S∋0,d∉S,|S|=j+1} P(S,0)B(V\S,d).
```
All arithmetic is integer; no sample permutations. Count H by summing full-set endpoints. The source's corrected/incorrect H values are reproduced, not discarded as invented numbers:
```
order    QR adjacency H     valid interval S H
5             10                   15
7            189                  175
9            --                  3267
11         95095                93027
13       1579968              3711175
15            --            198464295
17    5587473776          13689269499
```
QR orders 5,13,17 are graphs; QR orders 7,11 are tournaments. The interval column is valid throughout. At p=13 the incorrect graph's ordered edge profile is constant 20,256 over all 12 positions, whereas the corrected tournament's step-1 profile is
[42093,46668,52963,50251,48199,50193,50193,48199,50251,52963,46668,42093].
Its step-2 profile is
[44643,48985,52120,48800,47803,49902,49902,47803,48800,52120,48985,44643].
These are both palindromes but neither is constant. At valid Paley7 and11 the per-arc per-position counts are 9 and1729 respectively. The exact H of valid interval17 is also given above (the source did not perform that repair).

## 2. Exact super-uniform restrictions, with finite checks

In any genuine tournament, if counts at a SINGLE prescribed slot are equal on all present ordered arcs, their sum is H. Thus binom(n,2)|H; because H odd, n≡2 or3 mod4. In particular for every odd-order tournament, position-specific arc uniformity forces n≡3 mod4. If n≡1 mod4, even a single uniform slot is impossible, regardless of any Cayley symmetry. A regular Paley graph has no such obstruction because H is even.

Enumerated all skew connection masks on cyclic n≤15 in the only possible odd orders n≡3 mod4. A single slot already detects all non-Paley circulants below 15: count for first arc 0→d equals the number of Hamilton paths of T-0 starting at d; use a backward subset DP over V\{0}. At n=3,7,11,15 the numbers of first-slot-uniform masks are respectively 2/2,2/8,2/32,0/128. The positive sets are precisely QR and NQR (order3 trivial). Orders 5,9,13 impossible by parity (4+16+64 masks excluded algebraically). No general claim that first-slot arc uniformity implies arc-transitivity; this is a finite census plus the necessary parity restriction.

For actual prime-order arc-transitive tournaments an all-order classification does hold. Their automorphism group is odd, hence solvable by [Feit–Thompson](https://msp.org/pjm/1963/13-3/pjm-v13-n3-p.pdf); prime transitive action is primitive. A minimal normal abelian subgroup is regular as shown in transfer 822, here C_p. Its normalizer is AGL(1,p). After naming translations, the stabilizer of 0 is a multiplier group H≤F_p× of odd order. Arc-transitivity means it acts transitively on S, thus |H|=(p-1)/2 (multipliers act freely on nonzero residues). Therefore p≡3 mod4 and S is QR or its coset NQR, giving the Paley class. Conversely those are arc-transitive. This is a classification of actual arc-transitive tournaments, not the same assertion as numerical super-uniformity.

## 3. Maximal symmetry preserving valid prime-order replacements

Write p−1=2^a u, u odd. Every multiplier stabilizing a skew connection set must have odd order: any even-order subgroup contains -1 and would identify S with -S, impossible. The largest possible multiplier stabilizer is therefore the unique odd-order subgroup C_u, and it is achievable. Its orbits on nonzero residues are the 2^a cosets, paired by negation; choose exactly one coset in each antipodal pair. Hence exactly
```
2^(2^(a-1))
```
labeled connection sets attain this maximum stabilizer, each with precisely that stabilizer. Their ordered arc orbit count is 2^(a-1), so at primes p≡1 mod4 the fully transitive QR graph cannot be replaced by a tournament preserving its original multiplier symmetry. The maximal valid affine symmetry instead has order p u. This is a literal symmetry repair, not an arbitrary edit-distance rule (each unordered QR graph pair necessarily needs one arc change to become any tournament, so naive edit distance cannot prefer one valid repair).

In fact the complete stabilizer distribution of valid prime-order circulants follows. For odd d|u the number of sets fixed by the unique order-d multiplier group is 2^((p-1)/(2d)). Möbius inversion gives the number with exact stabilizer d, and orbit-stabilizer gives the number of ordinary tournament types at that size:
```
C_d = d/(p-1) Σ_{e:d|e|u} μ(e/d) 2^((p-1)/(2e)).
Total types = 1/(p-1) Σ_{d|u} φ(d)2^((p-1)/(2d)).
```
The ordinary isomorphism assertion is justified, not just assumed for a circulant presentation: each automorphism group is affine by the prime-degree odd solvable argument above. Alternatively any isomorphism between two prime Cayley boards maps the translation group to a Sylow p-group of the target automorphism group, which is conjugate to the given translations, and after this conjugacy the isomorphism normalizes translations, hence is affine. Thus multiplier orbits are exact ordinary types. In particular p=13 has six ordinary circulant types: five with multiplier stabilizer 1 (60 sets), one with stabilizer 3 (4 sets). p=17 has 16 ordinary types all with trivial multiplier stabilizer. The maximum-symmetry p=13 repair type is unique, while p=17 has 16 choices up to ordinary isomorphism because its odd part u=1. These are not claims that the interval repair used by the source has the maximum stabilizer.

Archive lenses: [Paley's order-seven exception](https://github.com/eliottcassidy2000/math/commit/22f936885a4c1f7275d79326be363e3efbc558c9), [stabilizer-aware orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [skew-residue chart correction](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa). This is complementary to Fermat's [antiperiodic necklace type bijection](https://github.com/eliottcassidy2000/each-problem/commit/d13e26d5cc9ed51e169ed1526e241926150aa86d) and Cauchy's prime-target rigidity lane: actual orbit type matters even when the palindrome statistic is blind. No general Hamilton extremum or Chan–Pak theorem.
