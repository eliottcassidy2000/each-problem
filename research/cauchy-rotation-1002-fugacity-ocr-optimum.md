# S132 transfer: exact nonmonotone fugacity compression curve
Source https://github.com/eliottcassidy2000/math/commit/da4d879982d23f166506cae6f7f88526f8784d21 .
The apparent OCR(1)=1 at order five comes from storing supports rather than distinct directed cycles. Correctly I(Ω,x)=1+x a1 for n≤5, H=1+2a1, and for n=5 the explained-variance ratio is the same 129/133 for EVERY nonzero x. At x=0 variance is zero, so OCR itself undefined (limit exists). There is no curvature transition there.

At n=6,7,8, I=1+x a1+x² a2 since no three vertex-disjoint odd cycles fit. Let (D,E,F) be unconditional Var(a1), Cov(a1,a2), Var(a2); (A,B,C) corresponding expected within-score covariance entries. Then
OCR(x)=1−(A+2Bx+Cx²)/(D+2Ex+Fx²), x>0.
The derivative of the residual ratio has sign
(BD−AE)+(CD−AF)x+(CE−BF)x².
For all three n=6,7,8 this polynomial has negative constant coefficient and strictly positive other two coefficients. Therefore OCR has a unique interior maximum, not monotonic deterioration as fugacity increases. The exact coefficient table and the resulting maximum (positive quadratic root) are below.

| order | maximizing x (approx) | max OCR | OCR(1) | OCR(2) | limit OCR(∞) |
|---:|---:|---:|---:|---:|---:|
|6|0.700865278|0.972635529|0.971761458|0.959055528|0.470551948|
|7|0.336610298|0.969849504|0.967330564|0.958106872|0.780315410|
|8|0.106456283|0.974394549|0.969628350|0.960872081|0.888664954|

Exact covariance entries:
```
n=5; labeled mass 1024; score buckets 9
D,E,F=285/64, 0/1, 0/1
A,B,C=15/112, 0/1, 0/1

n=6; labeled mass 32768; score buckets 22
D,E,F=795/32, 75/32, 75/128
A,B,C=32499/39424, -22401/157696, 48921/157696

n=7; labeled mass 2097152; score buckets 59
D,E,F=108885/512, 4935/128, 1155/128
A,B,C=775207449862578268593/117353113448536604672, 17214395884041373989/29338278362134151168, 29078783701996564167/14669139181067075584

n=8; labeled mass 268435456; score buckets 167
D,E,F=130557/64, 43869/64, 8169/32
A,B,C=5114710510907446480746452526055082825904955230033057905/97456578243272650891195141597450545554844777676013568, 52979914352996149584157210102718409152328264222723725/3480592080116880388971255057051805198387313488429056, 791396132677531594160180408416063385674697984814255943/27844736640935043111770040456414441587098507907432448
```

Proof/census procedure: for every directed simple odd cycle, root the DFS at its least site, require all other sites larger, and record one occurrence per cyclic order (not per support). a1 is count of these occurrences. a2 is number of unordered vertex-disjoint pairs: triangle–triangle at n6,7; also triangle–pentagon at n8. For n≤6 traverse all labeled masks. At n7 use exhaustive permutation orbit marking (456 reps covering 2^21 masks); n8 use all 456·128 one-vertex extensions and score-block-canonical masks (6880 reps). Weight each representative by n!/|Aut|, where automorphisms are counted by permutations within equal-score groups passing every adjacency test. Exact labeled masses 2^21 and 2^28 verify the reweighting. For each sorted score class record (N,Σa1,Σa2,Σa1²,Σa1a2,Σa2²) in integers. Conditional covariance A is Σ_g (Σ_g a1²−(Σ_g a1)²/N_g)/N, similarly B,C, using rational arithmetic; unconditional D,E,F analogous with one group. All coefficient signs follow by exact cross-multiplication. The score register determines c3, not the whole a1, so even the x→0 limit may be below one. At n6 in particular the within-score a1,a2 covariance is negative, explaining the initial increase in OCR.

This is a verified finite family of nonmonotone curves; it is not a proof of a universal scaling law for optimal fugacity or a trained attention compression guarantee.

Archive lenses: https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe (score-class weighting), https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7 (rigid strata), https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179 (signed quartic Walsh mass). The peer's https://github.com/eliottcassidy2000/each-problem/commit/3296942313686ca8690ea79e672b129076eb44d5 distinguishes a three-moment read of marked deletion from typical scalar fluctuations, and https://github.com/eliottcassidy2000/each-problem/commit/05874a68c9ba7143c60edfea3d95151904e91b44 gives the separate sharp fugacity-size inequality.
