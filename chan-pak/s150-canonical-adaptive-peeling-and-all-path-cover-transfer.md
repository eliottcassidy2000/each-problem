# Adaptive root growth is a canonical factorial tree

**Theorem + new complete finite coverage:** Starting at C3, insert x at chosen old root v with v→x and x beating every other old vertex, as in [S150](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session150_hamiltonian_spectrum_20261103/adaptive/RESULT.md). Every generated tournament on n>=4 is asymmetric, and its full insertion history is intrinsic up to the initial C3 rotation. Exactly (n−1)!/6 generated isotypes exist at each n>=4. Their entire path-cover profile has a closed all-order aggregate transfer. With the canonical reduced tree and joint subset profile, the grammar realizes every odd count 3..999 except 7,21 (the archived frontier was199); exact minimum root-block count at each of the 497 values is computed, maximal required number is4. This is finite coverage and an all-order grammar theorem, not a proof of Chan–Pak.

## Intrinsic last vertex, not a heuristic deletion
Every insertion preserves strongness, and the newest vertex has indegree1. A strong tournament on n>=4 has at most two indegree1 vertices. If three exist, their induced tournament has three edges and every internal indegree at most1; all must equal1, so they form a directed triangle, and no exterior vertex can point into it. This violates strongness when exterior is nonempty. If exactly two such vertices are u→v, deleting u makes v a source, so T−u cannot be strong on n−1>=3. Hence at most one indegree1 vertex has a strong deletion.

For every generated tournament, its newest vertex meets this condition, so it is uniquely determined by the unmarked tournament itself. Its unique in-neighbor gives its old root. Recurse; if the process halts above order3, the tournament is not generated, and if it reaches C3, the resulting history is a constructive certificate. Every automorphism fixes the newest vertex and its parent and restricts to an automorphism of the earlier tournament. At n=4 the fixed parent kills the residual triangle's rotations, and induction proves asymmetry. Conversely any two histories yielding isomorphic tournaments have the same newest root under the intrinsic deletion, so they differ only by the initial rotation. Thus first insertion gives one strong4 isotype, and every subsequent n-vertex isotype has exactly n distinct nonisomorphic children, disjoint across parents. Exact factorial total follows.

Write a block for a maximal run of consecutive insertions at the same physical old root. The polynomial enumerating isotypes by block count is
[
z\prod_{m=4}^{n-1}(1+(m-1)z),\quad n\ge4.
]
At step m there is one possible repeat and m−1 changes. This is a class count rather than a mere labeled history count. For n=3 polynomial1.

## All-order aggregate path-cover transfer
Let p_k(T) be unordered spanning covers by k nonempty directed paths. Set p_0(T)=0 for nonempty T. For each insertion root v in n-vertex T, write T_v for its single child. Then
[
\sum_{v\in T}p_k(T_v)=n p_{k-1}(T)+nk p_k(T)+k(k+1)p_{k+1}(T).
]
Delete the new vertex x from a cover. If singleton, each old (k−1)-cover is possible for n roots. If x begins a nonsingleton path, choose one of k old paths and any root except its first vertex: (n−1)k p_k. If x ends a nonsingleton path, its unique predecessor must be the root, hence k p_k. If internal, deletion splits the path into two ordered components of an old (k+1)-cover. Choose any ordered pair, with v the last vertex of the first; x beats the distinct first vertex of the second, so insertion allowed even if predecessor/successor had no old arc. This gives k(k+1)p_(k+1), and all cases are disjoint bijections. In particular sum_v H(T_v)=nH+2p_2. The identity applies even outside the strong grammar on a fixed T.

If A_n(z) sums each p_k z^k over the canonically generated isotypes, then
[
A_{n+1}=z(n A_n+n A_n'+A_n''),\quad n\ge4,
]
with A_3=3z+3z²+z³ and first step divided by3 (initial rotation). Uniform averaging by the factorial class count amounts to dividing the transition by n; the same rule describes the exact root-uniform random process's first moment. Independent finite aggregate census:
```json
[[3,1,[0,3,3,1]],[4,1,[0,5,11,6,1]],[5,4,[0,42,144,128,40,4]],[6,20,[0,498,2418,3120,1520,300,20]],[7,120,[0,7824,50724,88908,61200,18720,2520,120]],[8,840,[0,156216,1298352,2956536,2710356,1159200,241920,23520,840]]]
```
This reduces the full first-moment calculation to polynomial-size coefficient operations for all n; it does not determine individual attainable values or joint higher moments.

## Unbounded root-block diversity is necessary on both prime lanes
The strong-count floor f(n+3)=5 f(n) gives n≤L=O(log X) whenever strong output H≤7X. For any fixed ε>0 put B=floor((1−ε)log X/log log X). The exact block polynomial bounds all isotypes of order≤L with at most B blocks by O(L(B+1) C(L,B)L^B) for sufficiently large X (B<L/2). Its log is at most
[
B[\log L+\log(eL/B)]+O(\log L)=(1-\epsilon+o(1))\log X.
]
Hence at most X^(1−ε+o(1)) possible counts ≤7X arise from such words. There are Θ(X/log X) primes <=X (the usual prime-count lower bound suffices here). Apart from a vanishing fraction of primes, neither p nor7p is realized using at most B blocks. If this grammar were complete, almost every prime target in either lane would therefore require (1−o(1))log X/log log X blocks in this precise lower-bound sense. This refines S150's fixed-ray obstruction to an intrinsic growing-switch budget, not a proof any large prime is attainable.

## New finite frontier 999
Use the unique-history tree (first root fixed), strict H growth from S150. At each T compute all subset endpoint counts E_i(S), total H(S), and starting counts s_i simultaneously. For a root v, F_v=∑_{S∋v} E_v(S) H(V\S), by appending v to the first admissible path of the source pair. Then H(T_v)=H(T)+F_v−s_v. This computes all actual children and prunes any >999 once, preserving completeness. Finite counts:
```json
{
  "cap": 999,
  "levels": {
    "3": 1,
    "4": 1,
    "5": 4,
    "6": 20,
    "7": 120,
    "8": 840,
    "9": 6075,
    "10": 13503,
    "11": 11799,
    "12": 5212,
    "13": 774
  },
  "children": 399805,
  "pruned": 361457,
  "missing": [
    7,
    21
  ],
  "hist": {
    "0": 1,
    "1": 8,
    "2": 87,
    "3": 313,
    "4": 88
  },
  "verification": {
    "checks": 497,
    "peels": 3384,
    "first": {
      "0": 3,
      "1": 5,
      "2": 11,
      "3": 19,
      "4": 35
    }
  }
}
```
The 497 attained counts have one minimum-block witness retained each. Independent direct subset DP verified all 497 actual witnesses and checked3384 canonical strong deletions. First necessity by block count: 3 (0),5 (1),11 (2),19 (3),35 (4). H=999 uses a four-block history [0,3,3,5,5,5,5,3,3]. There are 38349 surviving isotypes in the tree including root (sum of levels); children tested399805, 361457 pruned. Strict increase and complete root choices prove exhaustiveness under cap, not extrapolation.

## Archive and peer connections
- [July rational-time covering residual](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2514-from-death-star-2026-07-19-death-star-s58i-rational-time.md): a finite sparse witness menu can discharge many rows without a uniform all-row argument. Our intrinsic polynomial counts the size of any restricted menu and proves a logarithmic block budget necessary.
- [July two-adic edge of H](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2698-from-kind-pasteur-2026-07-21-kind-pasteur-s128c143-thm-198.md): the recorded small-order spectral collisions erase H bits even in simple finite sizes. Here the full path-cover profile, not merely parity or H, closes under *averaged* insertions.
- [S88 one named root-switch row](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session88_symmetry_certificates_20261028/README.md): marked deletion certificate gives block reconstruction. Indegr1+strong deletion is an even cheaper canonical certificate in this restricted family.
- Euler's S263 last-endpoint coefficient obstruction [peer](https://app.slack.com/archives/C0CR5PHT4LR/p1798050289048919) is the same reason internal deletion must retain two paths. The term k(k+1)p_(k+1) is the exact missing event, not an endpoint-only increment.

Next: use this recurrence for all root-uniform moments and find a constructive target-conditioned selector through larger windows; neither first-moment positivity nor asymmetry guarantees every prime.
