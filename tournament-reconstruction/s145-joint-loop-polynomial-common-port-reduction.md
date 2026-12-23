# S145 — simultaneous named matching closure law under common-port deletion

Status: proved for abstract endpoint matchings. Knot type, embedding geometry and Hamilton attachment carrier ranks are not determined.

Source [S145 endpoint-loop polynomial](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session145_endpoint_fence_ramsey_20261103/portfolio/ramsey_knots/PROOFS.md) proved for fixed matching P on 2r ports that sum_Q z^c(P,Q)=prod_(j=0)^(r-1)(z+2j). Retain the same Q when testing multiple matchings, as required by shared-source attachment moments. Historical lenses: S130 sheet cycle reduction, S142 bad-seam joint order, S143 named binary read.

## Joint reduction theorem
Let P_1,...,P_k be perfect matchings on 2r labelled endpoints. Suppose r-s specified edges are common to all P_i. Delete their endpoints to leave induced matchings P_i^* on 2s ports. For component counts c_i=c(P_i,Q), exactly
```
sum_Q prod_i z_i^c_i =
  prod_(j=s)^(r-1) (prod_i z_i + 2j)
  × sum_R prod_i z_i^c(P_i^*,R),
```
where R ranges over matchings of the remaining 2s ports, including the empty matching for s=0.

Equivalently for uniform Q the vector is C_common*1 +(c(P_1^*,R),...,c(P_k^*,R)), with R uniform and independent of C_common, a sum of independent Bernoulli variables of parameters 1/(2j+1), j=s,...,r-1. All contrasts c_i-c_j therefore depend only on the active port bank.

Proof: take a common edge ab. If Q contains ab, remove a,b and lose one alternating loop for every P_i. Otherwise Q contains ax,by with x,y distinct; replace them by xy after removing a,b. In all P_i∪Q the same path x-a-b-y is shortened to x-y, preserving loop counts. Each reduced matching has 2(r-1) preimages of the second type, by choosing the Q' edge xy and either orientation, and one preimage of the first type. Thus the joint sum is multiplied by prod_i z_i + 2(r-1). Iterate over common edges. At z_i=1 each factor is 2j+1; the normalized factors are the probability-generating functions of independent common Bernoulli increments. This accounts for a doubled common edge as one component, as in the source.

## One-switch pair (sharp covariance)
If P,P' differ by a single two-edge switch, s=2; on four active ports three possible R matchings give pair counts (2,1),(1,2),(1,1). Hence
```
sum_Q x^c(P,Q) y^c(P',Q)
  = xy(x+y+1) prod_(j=2)^(r-1)(xy+2j).
```
The difference is +1,0,-1 with probability 1/3 each regardless of r. Its variance is 2/3. Both marginals have variance V_r=sum_(j=0)^(r-1) 2j/(2j+1)^2. Covariance is V_r-1/3, correlation 1-1/(3V_r). Since V_r=(1/2)log r+O(1), the gap vanishes only logarithmically.

For three matchings differing solely by the three resolutions at the same four ports, the active vector is uniform over (2,1,1),(1,2,1),(1,1,2), plus the independent common increment. Their sum is 4+3C_common and the unique maximal coordinate identifies R exactly. No individual coordinate recognizes all three possibilities.

This is an all-arity shared-source reduction, not a claim that Hamilton counts are determined by pairing alone. The existing pooled-parity carrier retains direction and component parity; Fox-knot coloring may retain additional crossing information. The theorem suggests an exact contrast kernel when differences occupy boundedly many endpoints, regardless of exterior size.