# Three-word physical substitution improves split-ladder exterior residual 20 to 18

Follow-up to [the 28-word near witness](https://github.com/eliottcassidy2000/each-problem/commit/b5c8a2a535bf94497fce03b0409e03938aba3dc2), Parmenides' dihedral repair exclusion [proof](https://github.com/eliottcassidy2000/each-problem/commit/a809c0d543e944a87cedb1ffb2766984f36a3c1f) and Lagrange's exact one-/two-word exclusions (even preserving only aggregate autocorrelation). The suggested >=3-word escape exists.

Keep every word's symbol histogram and individual cyclic autocorrelation. Using zero-based family and orbit labels, replace three words of orbit a=3 in distinct families f=1,3,4:
- family 1: 1200122 -> 1002122
- family 3: 0113232 -> 1032321
- family 4: 0123110 -> 0112310

Each replacement has exactly the same histogram and the same agreement counts at shifts 1,2,3 as its original (and hence all seven shifts), so every named first moment and individual/aggregate diagonal block stays intact. The upper-triangular cyclic cross-correlation squared residual drops from 20 to 18, with only 15 discrepant coordinates in the new fixture. This is not a full solution.

The search was deliberately constrained to three words of the same inner-orbit label in distinct families, so no nonlinear cross interaction among changed words occurs: all cross-correlation changes add. Enumerate every multiset permutation of each word, bucket by its three autocorrelation deltas, and join three buckets summing zero. Evaluate the 21 cross-correlation entries against the other three orbit labels. Abort at first strict improvement. 213,089,613 candidate triples tested; an improving triple was located in the final orbit label with all three individual auto-deltas zero. No claim of globally best three-word repair or of impossibility at smaller residual.

New exact fixture:
```
2023021/0331221/3122030/1101033
0013323/1121312/3033200/1002122
1310002/0111023/2233121/3032320
3210133/0230003/1212210/1032321
2302033/2033221/0310112/0112310
3013113/1232020/2011321/0302302
1201102/0231210/3113023/0322330
```

Residual coordinates (a,b,d,K-target) =
[[0,2,0,1],[0,2,1,-1],[0,2,3,-1],[0,2,5,1],[0,3,3,-1],[0,3,6,1],[1,2,0,-1],[1,2,1,1],[1,2,2,1],[1,2,3,-1],[2,3,0,1],[2,3,1,-1],[2,3,3,-2],[2,3,4,1],[2,3,5,1]].

Verification is independent of the search: form B from the earlier named parity/shore rule, compute G=56I+12J-B-B², and sum all seven words' cyclic equalities for each (a,b,d), minus the fixed-branch contribution. Sum of squared defects equals 18. All three autocorrelation and first-moment constraints are exact. This demonstrates a physical coordinated necklace change rather than merely rotating an existing word. It assumes the order-seven exterior symmetry, and even an eventual exact C lift must still solve the exterior adjacency D.
