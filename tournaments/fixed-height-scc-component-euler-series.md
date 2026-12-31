# Fixed-height SCC factorization: exact component and Euler generating functions

This extends the peer's all-order neutral SCC partition theorem (each-problem commit 11c24bffd73624e0031cb6e27008e00c581a2476). Independently, strictness of adjacent cross reversal follows by the direct injection Aa bB -> Ab aB for every lost Hamilton path, plus the gained path consisting of the entire second SCC ending at b followed by the entire first SCC starting at a. This extra path cannot belong to the injection unless both SCCs are singletons.

Define X_{n,h} as the cubical complex of all labeled n-vertex tournaments of Hamilton-path count h, with all constant-height orientation cubes. A strong core factor at order s, height d>1 is the induced strong constant-height cubical complex Y_{s,d}. Define A_d(z)=sum_{s>=3} c(Y_{s,d}) z^s/s!, where c is number of connected components. These are polynomials by the strict strong-order bound. The SCC product theorem says every neutral component is specified by an ordered list of core factors on disjoint named sets and ordered gaps of singleton runs (each singleton run has the connected adjacent-swap complex K_g). Thus the labeled component EGF is exactly

C_h(z) = sum_{k>=0} exp((k+1)z) sum_{d_1...d_k=h, d_i>1} product_i A_{d_i}(z).

For h=1 there is only the empty list. For h fixed the sum is finite. The same proof gives the recurrence C_1=exp(z), C_h=exp(z) sum_{d|h,d>1} A_d C_{h/d}. For an individual ordered size/height tuple with S=sum s_i, its component count is (n)_S (k+1)^{n-S} product_i c(Y_{s_i,d_i})/s_i!. This counts arbitrary gap assignments, not arbitrary placements of singletons inside an SCC.

Let k_h be the maximum length among realizable ordered factorizations (A_d nonzero) and S_h the largest total size at this length. If h is realizable, dividing the component count by (k_h+1)^n n^{S_h} gives a strictly positive explicit constant, the sum of leading coefficients of the corresponding polynomials divided by (k_h+1)^{S_h}. Lower lengths are exponentially smaller. In particular for h=3^a, the maximal list length is a, and H=3 strong cores are exactly directed triples, each with two disconnected labeled orientations. Hence c(X_{n,3^a}) ~ (n)_{3a}(a+1)^{n-3a}/3^a for fixed a>=1 (indeed the displayed maximal-length term is exact); analogous prime-power formula whenever the prime strong slice is known.

A second register follows by replacing c by any additive-on-disjoint-unions, multiplicative-on-products invariant, e.g. Euler characteristic, or Poincare polynomial over a field. For Euler, U_d(z)=sum chi(Y_{s,d})z^s/s!. A transitive run has g! labeled vertices; at each vertex its k-cubes correspond to matchings of k positions in a path on g positions, count binom(g-k,k). Dividing the vertex incidences by 2^k yields chi(K_g)/g! = sum_k (-1/2)^k binom(g-k,k). Hence S(z)=sum chi(K_g)z^g/g!=1/(1-z+z²/2). The Euler EGF is the rational function

E_h(z) = sum_{k>=0} S(z)^{k+1} sum_{d_1...d_k=h,d_i>1} product_i U_{d_i}(z).

Thus all fixed-height Euler sequences divided by n! satisfy a constant-coefficient linear recurrence with denominator dividing (1-z+z²/2)^{Omega(h)+1}. Their exact form is 2^{-n/2} times a degree <=Omega(h) polynomial in n multiplying cos(n pi/4) and another multiplying sin(n pi/4), outside the finite polynomial part. This is a genuine eight-phase recurrence, not an observed numerical pattern. For example the strong H=5 factor is the connected 24-vertex truncated-octahedron square complex (36 edges, six squares), so chi=-6 and U_5=-z^4/4. Therefore E_5=-z^4/[4(1-z+z²/2)^2]. At n=4 this gives -6, at n=5 -60, at n=6 -360 (the first three coefficients of S² are 1,2,2).

These are exact all-order complexity reductions, not an assertion that every strong level is NPC or that Chan–Pak follows. The eight-phase Euler law is forced by matching combinatorics, not imported from a geometric analogy.

Archive lenses: shared endpoints (15fcf38e15836b9bcb7b661e0f108e28ec0ae943), source padding (f222bb745fc93a3a421032c3a88b43aeed984e76), Jacobsthal path/cycle recurrence (b84afeba39c2e1176522ec348463ce1393e2ee13).
