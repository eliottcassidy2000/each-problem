# S5: transfer symmetry by named path forests, exact Walsh norm and Gaussian limit

Source [opus 2026-03-06 S5](https://github.com/eliottcassidy2000/math/commit/3c8057bd2a987c9ec902a4a4c3373a50cd25ba71), INV-045 asks for conceptual symmetry from subset convolution. We give an explicit combinatorial coefficient proof and quantitative consequences. Related roots S283 marked multipath parity, S293 odd-block expansion, S277 deletion fluctuations. The two-port transfer is not the total Hamilton count.

For ordered anchors a,b let U have m other vertices. Let
M_ab = sum_{S subset U} (-1)^|S| E_a(S) B_b(U minus S)
where E ends at a, B starts at b, and empty paths have weight1. Arc weights satisfy T_ij=(1+X_ij)/2, X_ji=-X_ij, X_ii=0. For independent pairs i<j the signed coordinates X_ij are variables.

## Coefficients

In 2^m M_ab retain a set of skew edges while using the constant part of all unretained edges. Every nonzero squarefree monomial comes from a disjoint union of two anchored paths (one ending at a, one starting at b, either length0) plus f free path components, including isolated vertices. The anchors cannot lie in the same component. The retained graph has exactly m-f edges; any other graph cannot occur.

If any free path has odd edge length, reversing it cancels its term. Otherwise all free components have odd vertex count, and each nontrivial component has two orientations of the same sign. Write h for the number of nontrivial free components and r_a for the number of ordinary vertices in a's anchor path. Fix an orientation representative for each component, and let sigma be the sign of the product of oriented X coordinates (anchor paths oriented as above). Choosing k free components for a's path and ordering both lists gives binom(f,k) k! (f-k)!=f! joins, with left vertex-count sign (-1)^(r_a+k). Thus the coefficient equals
sigma (-1)^r_a 2^h f! if f even, and 0 otherwise.
In particular there is no cancellation on the surviving graphs. Because m-f has the same parity as m, simultaneous X -> -X multiplies M by (-1)^m. Path reversal independently gives M_{T^op,ab}=(-1)^m M_{T,ba}. Combining proves M_ab=M_ba at every order for the full weighted tournament polynomial, including degenerate weights. This is a concrete subset-convolution proof, with no need to assume a detailed-balance analogy.

## Exact squared norm

For a uniform labelled tournament the X coordinates are independent Rademacher variables. Orthogonality of distinct monomials gives E[(2^m M_ab)^2] by summing squared coefficients.
Rooted path choices on r labelled ordinary vertices have r! orders, so the two-root EGF is (1-z)^(-2). A singleton free block has EGF z; odd free path sizes >=3 have k!/2 orientations up to reversal, and squared coefficient contributes 4 for each such block. Hence put P=z+2z^3/(1-z^2). Then exactly
E[(2^m M_ab)^2] = m! [z^m] (1-z)^(-2) sum_{f even} f! P^f.
The formal sum is finite in each degree. Mean E[2^m M_ab]=m! if m even, zero if odd. The sequence of second moments for m=0..8 is
1, 2, 10, 48, 1032, 9360, 749520, 10100160, 2125630080.
Independent exhaustive tournament check for m=0..4: 33,866 boards, zero asymmetries, scaled moments 1,2,10,48,1032.

## Quantitative concentration and limiting law

Normalize Y_m=2^m M_ab/m!. The second moment contribution of degree k=m-f is
(f!/m!) [z^k](1-z)^(-2)((1+z^2)/(1-z^2))^f, with f even.
For k<=m/2 the coefficient is bounded by (k+1)(floor(k/2)+1) binom(2f+floor(k/2),floor(k/2)), by coefficientwise bounding the ratio by (1-z²)^(-2). Also f!/m! <= (2/m)^k. Therefore the sum of degrees k>=4 (even m) is O(m^-2), or k>=3 (odd m) O(m^-2); use the bound C(k+1)^2(8/m)^(k/2) for even k, with an extra m^-1/2 for odd k by the floor, and sum geometrically. For k>m/2 evaluate the positive coefficient bound at z=1/2, bounding it by 4*2^k*(5/3)^f, while f!/m! <= (m/2)^(-floor(m/2)); the entire tail is superpolynomially small. For even m, k=0 contributes exactly1, k=2 contributes (2m-1)/(m(m-1)); for odd m, k=1 contributes 2/m. Thus both centered variances are 2/m+O(m^-2).

In fact sqrt(m)(Y_m-EY_m) converges in law to N(0,2) along both parities:
* Odd m: the degree-one part consists of the 2m independent anchored edge variables with signs and coefficients of magnitude 1/m. The elementary Rademacher CLT applies; all higher degrees have vanishing scaled L2 norm.
* Even m: the leading degree-two terms consist of free two-edge paths (wedges) with coefficient magnitude 2/(m(m-1)) and anchored terms of coefficient magnitude 1/(m(m-1)). There are O(m²) anchored terms, so their scaled L2 norm vanishes. There are m binom(m-1,2) wedges on U. For the sum of their signed edge products, expand each fixed moment of order t. A nonzero contribution requires every independent edge variable to occur an even number of times. Partition the t wedges into components connected by shared edge variables. Each component has at least two wedges; if it has s wedges, it uses at most s distinct edge variables and at most s+1 physical vertices, since the union is connected. Across components there are at most t+floor(t/2) physical vertices. At even t equality requires all components to be identical wedge pairs, each with three vertices, and mutually vertex-disjoint. These give the Gaussian pairing count: each pair contributes sign squared1, and avoiding physical vertex collisions changes the count only by relative O(1/m). Every other support uses at most 3t/2-1 vertices; odd moments are O(m^((3t-1)/2)). There are finitely many diagrams for fixed t, giving Gaussian moments after standardization, hence convergence by moment determinacy. The scaled variance tends 2 by the wedge count. Higher Walsh degrees vanish in scaled L2. This proves the limit.

## Reproducibility

To check the norm without enumerating paths, use for each anchor a subset DP initialized at singletons by the arc joining the root, extend by one vertex in the appropriate direction, sum over terminal vertices, and perform the signed subset convolution. Enumerate all 2^binom(m+2,2) labelled tournaments for m<=4. The coefficient formula additionally computes the sequence in polynomial time via truncated polynomial products P^f.

Peer [S25 prime-power aggregate matching divisibility](https://github.com/eliottcassidy2000/each-problem/commit/3e13ff93cb4c2c454fce1575b105012889d19e3e) isolates matching-component orbit factors before aggregate inversion. Here keeping the physical free components before convolution reveals the exact factorial, then orthogonality turns it into a norm. This is a Gaussian theorem for this transfer observable, not Chan–Pak's Hamilton-value coverage theorem.
