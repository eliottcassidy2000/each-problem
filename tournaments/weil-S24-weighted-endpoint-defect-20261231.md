# Exact endpoint defect and uniqueness of unweighted cancellation

Transfer 848, index 80, actual [opus S24 source and code](https://github.com/eliottcassidy2000/math/commit/63f7aef8077128ae4b105cf6635eaac127360f99). The source verifies the column recurrence and total off-diagonal Sigma identities, and explicitly investigates the nonzero errors e(v)=odd(H(b,v))-rM[v,b] which sum to zero. Here the individual errors and every weighted sum have closed formulas, without induction on symmetry.

## Marked identity

On a site set V, |V|=n>=3, let S be arbitrary skew weights and arc weights t_ij=S_ij+r. Write H(b,v;r) for the sum of all Hamilton paths starting b, ending v; M[v,b] is as defined by the archived signed incoming/outgoing cover. Work in the commuting squarefree ring of transfer 847. For fixed b,v put U=V minus {b,v}, D=diag(X_i) over U, K=(I-S_U D)^(-1), g=e^T D K e (e is all ones), s_w the outward skew row from w to U. Set
```
B_w=1+s_w D K e
C_v=1-e^T D K s_v^T.
```
Then
```
odd_r H(b,v;r) = r [X_U] B_b C_v/(1-r^2 g^2),
M[v,b] = [X_U] B_b B_v/(1-r^2 g^2),
e(v) = r [X_U] B_b(C_v-B_v)/(1-r^2 g^2).
```
Proof: a direct path from b to v or an interior walk with endpoints marked has generating series
```
S_bv+r+(s_b+r e^T)D (I-(S_U+r ee^T)D)^(-1)(-s_v^T+r e).
```
Each repeated interior site contributes zero. Rank-one inversion (or expanding the inverse once at r=0) rewrites it as
```
S_bv-s_b D K s_v^T + r B_b C_v/(1-rg).
```
Take the odd part and extract X_U. The second identity was proved in [transfer 847](https://github.com/eliottcassidy2000/proven-conjectures/commit/d36119217df650ea6f1f4746fbdf83d3fb5a9151). Hence the error equals the precise difference of terminal and initial skew registers, not an arbitrary pairwise antisymmetric function. Because D K(S) transposed equals D K(-S), C_v-B_v=-s_v D(K(S)+K(-S))e, which isolates odd-edge root segments.

## Every weighted cancellation

Fix b and now use U=V minus {b} (one more formal site), K,D,g,B_b defined on this larger U. For arbitrary weight column f indexed by U,
```
sum_v f_v e(v)
 = r [X_U] B_b( e^T D K f - f^T D K e )/(1-r^2 g^2).
```
Proof: multiply each previous expression by X_v before extracting all variables; any other occurrence of X_v vanishes so all factors may use the larger U. The sums of f_v X_v B_v and f_v X_v C_v are respectively f^T D K e and e^T D K f, by expanding paths at their first or last site. Equivalently the bracket is the all-skew free-path series weighted by f(last)-f(first). Reversal cancels even-edge free paths and doubles this weighted difference on odd-edge free paths.

With f=e the bracket vanishes, proving sum_v e(v)=0 without assuming M symmetry. Thus
```
r sum_(v!=b) M[v,b] = odd_r B_b(V)
                   = (B_b(V;r)-(-1)^(n-1)E_b(V;r))/2.
```
Here B_b(V;r),E_b(V;r) on the right are the whole-set starting/ending path weights, not the squarefree series B_b above. The second equality is path reversal. The total over b yields r Sigma=odd_r T(V); reversing an entire path proves T(V) has r-parity n-1, so r Sigma=T(V) at even n and Sigma=0 at odd n. This closes the exact Sigma step of the S24 induction independently of that induction. All polynomial equalities can be checked over Q and hence hold integrally wherever the odd part means retaining odd powers.

### Sharpness: the only universally annihilating endpoint weights are constants

Over a characteristic-zero field, for fixed n>=3 and b, the weighted sum above vanishes identically in the independent skew edge variables and r iff f is constant. The forward direction is the preceding identity. To prove necessity, fix any two distinct u,v in U. If n is odd, inspect the monomial r^(n-2) S_uv (using the chosen orientation u->v). The only possible weighted bracket term is that free edge with its two orientations, coefficient 2(f_v-f_u), and every other nonroot is a free singleton in g^(n-3). The net coefficient is 2(n-3)!(f_v-f_u). If n is even (n>=4), choose w in U distinct from u,v and inspect r^(n-3) S_bw S_uv. The rooted series B_b supplies S_bw, the bracket supplies the free edge, and remaining singletons give (n-4)!, hence coefficient 2(n-4)!(f_v-f_u). In either case no other support can contribute to that monomial because the marked free path must contain an odd skew edge and cannot involve b. All endpoint differences must vanish. Consequently the universal linear map f -> weighted endpoint-error polynomial has rank n-2. This is a rank statement for polynomial observers, not a claim every evaluated tournament has this rank.

## Replay

For n=3..8, trial j=0..7, take r=j-3 and S_ab=sign(b-a)*((17 min(a,b)n+31 max(a,b)+19j mod9)-4), diagonal zero, f_v=(13v+7j mod11)-5. At b=0 directly enumerate interior permutations for every v, both r signs for H, and all cuts for M; compare both sum_v e(v)=0 and the weighted formula. Independently enumerate each nonempty named subset's skew paths to form g, B_b, and the endpoint difference bracket, then multiply via exact submask convolution. 48 checks, 41 with nonzero weighted defects; all agree.

## Connections

Three archive lenses: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [varying restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261), [marked matrix halves](https://github.com/eliottcassidy2000/math/commit/6d65d97821f7ddb5db7af8a7a290b295cbd0e5bd). Hadamard's [seven-site stabilizer correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798735060423619) isolates the analogous failure of unweighted cancellation after multiplication by a named stabilizer. His fixed 3+3 census supplies the connected cross-sector increment separately. Here every nonconstant weighting fails universally, with an explicit first low-skew witness. Neither calculation asserts a global extremal Hamilton theorem or completes the rank-four parallel-edge coefficient.
