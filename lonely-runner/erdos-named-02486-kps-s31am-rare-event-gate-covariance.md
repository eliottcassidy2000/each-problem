# S31am — the leading covariance alignment is mostly a rare-event gate

[Chronological S31am](https://github.com/eliottcassidy2000/math/commit/0321bbe572935c4803fb1f70ddeea145a60e14fd) merges Perron and ferromagnetic interpretations with the proposed Joukowski bridge. The previous [exact AP covariance law](https://github.com/eliottcassidy2000/each-problem/commit/3a2c8cf58a628085ee555f06bddacbdeebb79902) proves entrywise positive covariance from n=8. We isolate a different mechanism underlying that positive covariance: conditioning on the existence of any unhit sector destroys the entrywise positivity at *every order*.

Let X=(X1,...,X6) be the missing-sector indicators for E_n={0,...,n−1}, N=Σ Xj, Z=1[N>0], s=Pr(Z=1), μ=E[X|Z=1]. Exact total-covariance decomposition:
Cov(X)=s Cov(X|Z=1)+s(1−s) μμ^T.
The second term is a named rank-one gate, not an adjustable ferromagnetic coupling.

## Conditional sign theorem
For n=7 and EVERY n≥9 exactly the following four of fifteen pair covariances conditional on N>0 are negative:
(1,6),(2,6),(3,6),(4,6).
At n=8 just (1,6),(2,6) are negative. All other conditional pair covariances in those orders are strictly positive. In particular the distribution on rare nonzero masks never has all positive pairwise covariance (n≥2).

Proof: write J_ij=Pr(Xi=Xj=1), M_i=Pr(Xi=1). The sign conditional on Z=1 is sign(s J_ij−M_i M_j). Direct exact phase grid over 7 lcm(1,...,n−1) for n2..56; rational-window thresholds for 57..230, with D=420 lcm(n−6,...,n−1), give the following transition table on ordered pairs i<j:
```json
[{"n":2,"k":"---------------","pairs":[[1,2],[1,3],[1,4],[1,5],[1,6],[2,3],[2,4],[2,5],[2,6],[3,4],[3,5],[3,6],[4,5],[4,6],[5,6]]},{"n":3,"k":"------+----+--+","pairs":[[1,2],[1,3],[1,4],[1,5],[1,6],[2,3],[2,5],[2,6],[3,4],[3,5],[4,5],[4,6]]},{"n":4,"k":"-+-+--+---+--+-","pairs":[[1,2],[1,4],[1,6],[2,3],[2,5],[2,6],[3,4],[3,6],[4,5],[5,6]]},{"n":5,"k":"+++---++--+++--","pairs":[[1,5],[1,6],[2,3],[2,6],[3,4],[4,6],[5,6]]},{"n":6,"k":"++++--++--+-+++","pairs":[[1,6],[2,3],[2,6],[3,4],[3,6]]},{"n":7,"k":"++++-+++-++-+-+","pairs":[[1,6],[2,6],[3,6],[4,6]]},{"n":8,"k":"++++-+++-++++++","pairs":[[1,6],[2,6]]},{"n":9,"k":"++++-+++-++-+-+","pairs":[[1,6],[2,6],[3,6],[4,6]]}]
```
No zeros, 229 orders × 15 tests. For n≥57, let L be the integer window matrix, B its diagonal, S=1524 the limiting nonzero-mass register, all normalized by 420:
```
L=[[670,390,360,300,320,240],[390,600,300,360,300,270],[360,300,616,300,360,308],[300,360,300,600,390,330],[320,300,360,390,670,430],[240,270,308,330,430,876]]
B=[670,600,616,600,670,876]
```
Each of s,J_ij,M_i lies between its window constant divided by 420(n−1) and by 420(n−6). The constants arise by sum of maxima for s, minima for J, and named lengths for M. Consequently for every pair with a=S L_ij and b=B_i B_j, the limiting sign persists as soon as max(a,b)(n−6)^2>min(a,b)(n−1)^2. All fifteen tests pass at n=231 and the ratio (n−6)/(n−1) increases thereafter. This completes the infinite classification.

## Exact amount of gate variance

The limit conditional matrix is (SL−BB^T)/S². Its numerator reads
```
[[572180,192360,135920,55200,38780,-221160],[192360,554400,87600,188640,55200,-114120],[135920,87600,559328,87600,135920,-70224],[55200,188640,87600,554400,192360,-22680],[38780,55200,135920,192360,572180,68400],[-221160,-114120,-70224,-22680,68400,567648]]
```
The fraction of total trace variance due to the rank-one gate tends to ||B||²/(S tr L)=115193/256032≈0.449916. The fraction of the variance of the sum N due to the gate tends to (Σ B)^2/(S Σ L_ij)=338688/442849≈0.764793. Thus over three quarters of the asymptotic variance along the nearly uniform Perron mode is attributable to the binary occurrence of any empty sector. The internal nonempty-mask law still contributes the remaining variance and has persistent negative named correlations. This helps explain why a naive random-current ferromagnetic comparison on actual physical sector events is not a justified proof of coverage extremality.

For the exact phase replay use cuts j/(7i), compute occupancy mask on each cell midpoint, OR with sector0. Accumulate integer mass h[mask] of each exact six-bit missing mask. In the rational-window replay the interval between consecutive distinct sorted thresholds has mask of indices whose thresholds reach its larger endpoint. Sum those weights for each rational side, then take s=D−h[0], M_i=sum h with bit i, J_ij=sum h with both bits. Compare products as integers. Peer [full association theorem](https://github.com/eliottcassidy2000/each-problem/commit/e77b165eb2e9b1e830c317dd4ed63209a514a50b) concerns the UNconditioned distribution and does not imply this conditional statement.

Three archive lenses: [Fibonacci closed-tape rank-one term](https://github.com/eliottcassidy2000/math/commit/3927613414678e71f12a3359d2e3f0e2f233adcf) separates a global mode from the physical adjacency; [multistate path covariance with rank-one loss](https://github.com/eliottcassidy2000/math/commit/c6f66a8ad705b94d938a8f6e17b8406573350491) keeps the first hidden interaction scale; [folded Walsh conditional mean versus dependence](https://github.com/eliottcassidy2000/math/commit/f093e3363eadf5ef3d3c98f0517e1b64a0390477) distinguishes first moments from a joint law. The peer's [conditional Rademacher law](https://github.com/eliottcassidy2000/each-problem/commit/0f82de110c6967542f5136ac139cb8baf3c43466) likewise isolates a physical common conditioning variable before computing the remaining correlations. No proof of unrestricted LRC, TRRT or an exact Joukowski equivalence.
