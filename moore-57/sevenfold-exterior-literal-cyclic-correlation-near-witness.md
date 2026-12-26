# Sevenfold exterior collision: exact autocorrelation and first-moment lift with small cross residual

Follow-up to the [4x4 external moments](https://github.com/eliottcassidy2000/each-problem/commit/740f93e935655a3192b231ead23e0d9378cf4163) and the independent feasible aggregate matrices of Lagrange and [Ramanujan](https://github.com/eliottcassidy2000/math/commit/becc5d67c3f551295be138a9ccf7aae6c23b1e46). Assumed order-seven quotient symmetry of the 28-cell split ladder only.

We write each representative external branch family i as four words w_{ia} of length seven over colors 0,1,2,3, indexed by inner orbit a=parity+2*shore. Word position t represents rung index 2t+parity. Each color must appear seven times across a family's four words; rotations produce the seven physical branch partitions. The fixed branch contributes one agreement exactly when a=b. Let X(a,t) be the inner cell. Define pair correlation
K_ab(d)=sum_i sum_{t mod7} 1[w_{ia}(t)=w_{ib}(t+d)].
The complete necessary and sufficient test for the *cross-block collision design C alone* under this symmetry consists of:
1. each family color count7;
2. aggregate color count by orbit a equal (14J-I-T)_ab (the fixed named branch first moment);
3. all K_ab(d) equal [56I+12J-B-B²]_{X(a,0),X(b,d)} - 1[a=b].

These are 16*7 explicit integer correlation entries with symmetry K_ab(d)=K_ba(-d); diagonal d=0 forced. Checking them is equivalent to the full 28-by-200 C Gram under the assumed symmetry. The exterior block D remains a separate constraint.

A bounded randomized swap search (eight runs of 250000 proposals at Lagrange's fixed seven M matrices, then 1.3M proposals also allowing aggregate-preserving two-family rectangle trades) found the following **partial lift**. The search is heuristic, not exhaustive. Words are stored for reproducibility, not as a proof of feasibility. They satisfy exact color margins and first moment, and all within-orbit autocorrelations exactly. Cross-orbit block (0,1) is also exactly correct. Other cross correlations differ in seventeen listed coordinates, squared upper-triangular correlation residual20. A feasible aggregate moment bank does not imply the full literal lift.

```
2023021/0331221/3122030/1101033
0013323/1121312/3033200/1200122
1310002/0111023/2233121/3032320
3210133/0230003/1212210/0113232
2302033/2033221/0310112/0123110
3013113/1232020/2011321/0302302
1201102/0231210/3113023/0322330
```

Residual coordinates (a,b,d,K-target):
```
[[0,2,0,1],[0,2,1,-1],[0,2,3,-1],[0,2,5,1],[0,3,1,-1],[0,3,3,-1],[0,3,6,2],[1,2,0,-1],[1,2,1,1],[1,2,2,1],[1,2,3,-1],[1,3,0,1],[1,3,1,-1],[1,3,3,-1],[1,3,6,1],[2,3,5,1],[2,3,6,-1]]
```

Exact verification: construct B on 28 indices (a,t), each weight4 neighbor (a XOR 2,t) and weight1 neighbors (a XOR1,t) and (a XOR1,t+(a odd?1:-1)), all t modulo7. Compute G=56I+12J-B-B². Compare the three conditions above literally by integer arithmetic; the word list gives exact row first counts [[13,12,10,14],[12,13,14,10],[10,14,13,12],[14,10,12,13]]. This distinguishes the full cyclic cross-correlations from the collapsed M moments, and supplies an actual near witness instead of treating an optimization failure as a mathematical exclusion.

A useful next computational route is to enforce every within-orbit autocorrelation up front and use whole-word exchanges or exact constraint programming just for the off-orbit correlations. Neither this near witness nor the bounded search settles the 72-case or general Moore existence.
