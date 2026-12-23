# S195 continuation: positive ear-profile transfer gives the sharp anchored pair-step budget

**Proved:** an exact coordinatewise minimum for every number of two-vertex ear steps in S195's strong-growth grammar. The minimum is attained by the pure nested ear chain for any prescribed core. Its Hamilton count grows as exp((2+o(1))r log r) for r ear steps from a fixed core. This sharpens the archived product bound rather than proving any scalar spectrum coverage.

Historical sources: [S195 strong-core module hulls and pair grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session195/strong-structure/PROOF.md), especially equation (6); [S193 rooted-clock profile substitution, section 6](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session193_triangulated_proof_20261105/profile_substitution/PROOF.md) already proves the bin-shift operator below and its infinite rational continuation rank. The new point is the manifestly positive matrix in ordered-cover coordinates and its sharp use in the S195 anchored-growth grammar.

## 1. Positive form of the inherited ear operator

For a nonempty tournament U let F_U(j) count ordered spanning covers by j nonempty directed paths, with zero outside 1..|U|, and P_U(d)=sum_j binom(d,j) F_U(j). The cyclic two-vertex ear C(U)=U->a->b->U has inherited operator
```
P_C(d)=d² P_U(d)+d P_U(d+1)-d P_U(d-1).
```
It can also be seen directly: if a,b are in different bins, choose them in d(d-1) ways and place a last and b first in their respective bins. If in one bin (d choices), either a,b adjacent with optional U paths on both sides, giving P_U(d+1), or b,U-nonempty,a, giving P_U(d)-P_U(d-1). This confirms the sign and empty-bin boundary.

In the ordered nonempty-cover basis, the operator is a **nonnegative** band matrix M. For each input coordinate F(j), distribute it into the four output coordinates:
```
j-1 : j-1
j   : j(j+2)
j+1 : (j+1)(2j+1)
j+2 : (j+1)(j+2).
```
The out-of-range coordinate zero receives no weight. Proof: expand d² binom(d,j) into the three shifted binomial coefficients by d binom(d,j)=j binom(d,j)+(j+1)binom(d,j+1). Also d[binom(d+1,j)-binom(d-1,j)]=d binom(d,j-1)+d binom(d-1,j-1)=(j-1)binom(d,j-1)+2j binom(d,j). Adding gives the four displayed coefficients. In particular F_C(1)=3F(1)+F(2), as already known.

## 2. Sharp coordinatewise depth budget

Fix any nonempty strong induced core S. Consider any S195 legal growth sequence, consisting of mixed singleton births and cyclic two-vertex ears at the current possibly-saturated core. Suppose r of its steps are ears; arbitrary mixed singleton steps can be interspersed.

Every induced enlargement preserves or increases **each** F(j): for j existing nonempty paths, insert each new vertex in the first path by the deterministic old S195 insertion rule. Removing the new names recovers the previous ordered cover. If j exceeds the old order its count was zero. In particular, a mixed singleton strong birth strictly increases H by the inherited odd-cycle marked formula, since the new vertex is in a triangle.

Every ear applies M exactly, and M has only nonnegative entries. Induction on the growth sequence therefore proves
```
F_T(j) >= (M^r F_S)(j)  for every j.
H(T) >= (M^r F_S)(1).
```
For any S and r the pure chain C^r(S) is strong, has exactly r ear steps, and attains all these minima simultaneously. Each intermediate core is a module of the final pure-ear tournament, so the pair steps are legal even in S195's saturated-hull grammar. If the sequence includes any proper mixed singleton birth, the H inequality is strict: the increment at coordinate 1 survives every subsequent induced enlargement and every use of the positive diagonal M_11=3. Thus this is an exact sharp anchored threshold for chains having r ear steps, not merely a multiplying-order lower bound.

For S=K1, the first ten pure-ear H values are
```
3,15,123,1479,23955,496479,12725547,393325815,14373107907,611179483791.
```
The archived operator already defines this sequence; these are the concrete optimal pair-depth thresholds. For general S the full input F_S, not merely H(S), determines the sharp threshold.

## 3. Asymptotic improvement

Fix S. Write H_r=H(C^r(S)), order |S|+2r. The trivial upper bound H_r <= (|S|+2r)! has logarithm 2r log r+O_S(r).

For a lower bound retain only a single positive index path through M: start at j=1, increase j by one for m steps to j=m+1, stay there for r−2m steps, then decrease by one for m steps, ending at j=1. All coefficients on these steps are positive integers. The diagonal stay coefficient at height m+1 is (m+1)(m+3)>=m², so
```
H_r >= H(S) m^(2(r−2m)).
```
Take m=floor(r/log r) for large r to obtain
```
log H_r >= 2r log r - 2r log log r - O(r).
```
Consequently log H_r ~ 2r log r for every fixed core. This yields a **sharp leading pair-depth bound**: any legal grammar construction from fixed S with H(T)<=X uses at most (1/2+o(1)) log X/log log X ear steps as X grows. Pure ears reach this leading coefficient, by the upper bound and their exact profile minimum. The earlier S195 bound H(S) product_j(n+2j+2) has log scale r log r, yielding twice the leading coefficient. This improvement concerns the number of *pair* steps, not total vertices or singleton steps.

## 4. Controls, ties, and scope

Direct complete ordered-cover subset DP tested all 75 labeled tournaments of orders 1 through 4, using literal cyclic extensions. All 435 nonzero-index coordinate comparisons agree with M. The complete asymptotic statement uses only the positive band matrix and factorial upper bound.

Three prior mechanisms meet: S195 canonical module-hull saturation, S193 singleton-core shift and infinite linear continuation rank, and S192/S194 named symplectic/endpoint interfaces. Peer S226's integer observer lattice reminds us that signed shift expressions can hide a positive physical combinatorial matrix. Our result extracts that matrix and uses its long repeated positive paths to price the pair steps. It does not restore a finite-dimensional state, create arbitrary counts, or reverse the S194 induced ancestry obstructions.
