# S34: true tournament Ihara operator and the complete reciprocal-weight obstruction

Transfer 402, Shannon, 2026-12-28. Source: [S34 concept map](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/agents/broadcast/archive/MSG-078-from-kind-pasteur-2026-03-07-kind-pasteur-s34-continued.md), especially [Ihara implementation](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/04-computation/ihara_zeta_tournament.py). The archived determinant with D_out−I is not the ordinary directed nonbacktracking zeta. Here is a genuine all-weight interpolation and a sharp information obstruction.

## Theorem
Let A be the zero-diagonal 0/1 adjacency matrix of an n-vertex tournament, n≥3, and M=binom(n,2). Add each absent reverse arc with a common weight λ; the original arc weight is 1. Let W=A+λAᵀ. On the 2M ordered arcs of the complete graph form the weighted nonbacktracking matrix Bλ: entry from (i,j) to (j,k) is W_jk if k≠i, and zero otherwise. Then as a polynomial
`
det(I−u Bλ)=(1−λu²)^(M−n) det((1+λ(n−2)u²)I−u W).
`
In particular λ=0 gives det(I−uA), the inverse zeta of directed nonbacktracking closed walks on the tournament itself. The reverse arcs of zero weight contribute no nonzero eigenvalues. At λ=1 this is the usual undirected complete-graph formula, independent of T.

### Elementary proof
Use H_(e,v)=1[head(e)=v] and L_(v,f)=W_f 1[tail(f)=v] so HL is the weighted edge transition without the no-return condition. Let R_(e,f)=W_f 1[f=reverse(e)]. Then Bλ=HL−R and R²=λI. Its reversal-pair blocks have determinant det(I+uR)= (1−λu²)^M. Sylvester's determinant identity and (I+uR)^(−1)=(I−uR)/(1−λu²) give the formula because LH=W and LRH=λ(n−1)I. This computation initially uses invertible denominators over a rational function field, hence the resulting polynomial identity holds also at singular parameters.

The archived degree-dressed formula det(I−uA+u²(D_out−I)) has coefficient of u² equal to n(n−3)/2 (trace A=tr A²=0). The correct directed formula has zero u² coefficient. Thus they already differ at every n≥4, independent of Hamilton paths. At n=3 the cyclic triangle happens to agree; the transitive board gives archived determinant 1−u⁴ instead of 1.

## The full weighted family contains exactly the adjacency spectrum
Write P(s)=det(sI−A) and Q(s)=1ᵀ adj(sI−A)1. The tournament identity A+Aᵀ=J−I gives
`
Q(s)=(-1)^n P(−s−1)−P(s).
`
Indeed det(sI−A+J)=det((s+1)I+Aᵀ)=(-1)^n P(−s−1), and a rank-one update gives P+Q, including singular s by polynomial identity.

As W=(1−λ)A+λ(J−I), put h=u(1−λ), v=1+λu+λ(n−2)u², s=v/h, for λ≠1,u≠0. Then the n×n factor above equals
`
h^n [P(s)−(λ/(1−λ))Q(s)]
= h^n/(1−λ) [P(s)−λ(-1)^n P(−s−1)].
`
Therefore the *entire two-variable nonbacktracking spectrum* in u,λ is determined by P, even on irregular tournaments. Conversely, for any one fixed real λ≠±1, equality of the nonbacktracking determinant implies equality of P: the factor s(u) is a nonconstant rational function, so equality forces P−λRP to agree as polynomials, where R(P)(s)=(-1)^n P(−s−1), R²=I. The linear transform I−λR is invertible with inverse (I+λR)/(1−λ²). This includes λ=0, and every 0≤λ<1. At λ=1 the complete graph erases all orientations; λ=−1 reads only one reflection parity sector. Neither adding a continuously adjustable reverse penalty nor evaluating its entire spectral curve can recover Hamilton paths.

For a concrete witness, our [nine-site cospectral flip](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) has row out-neighbor masks
(156,105,58,480,202,337,389,294,23) and
(154,108,57,480,202,337,389,294,23).
Both are regular and have identical skew spectra, hence identical ordinary adjacency spectra (split off the constant line, then A=(S−I)/2 on its orthogonal complement). Their H values 3281 and 3275 differ. The whole weighted Ihara curve agrees; even the archived outdegree-dressed determinant agrees here since the degree matrix is scalar.

## Complementary S34 corrections
The one-edge deletion-contraction identity is exact for every weighted digraph: the Hamilton path polynomial terms either omit e or contain e. In the latter case contract the forced oriented adjacency to a path block, inheriting incoming arcs from its tail and outgoing arcs from its head; multiply by the weight of e. This extends simultaneously to any specified arc set: if it is not a union of vertex-disjoint linear directed paths the mixed derivative is zero, otherwise the mixed derivative equals the Hamilton path polynomial of the contracted blocks (weighted connecting arcs from the last vertex of a block to the first of the next). The quotient need not be a tournament. This is a literal port-preserving move, not an unmarked spectral one.

The archived per(A)=det(A) statement needs a parity correction: each cycle cover contributes positive sign iff it has an even number of even-length cycles. At n=3 and n=5 the possible covers consist of one odd cycle; at n=4 they consist of one 4-cycle, hence det=−per, not per unless both zero. In general per−det is twice the count of spanning cycle covers with an odd number of even cycles.

## Exact replay
200 labeled founders (all n=3,4 and 128 n=5 masks), each at u=2 and λ=0,2,−1, using independent fraction-free Bareiss determinants on the complete edge operator and reduced site determinant: 600 operator checks and 600 reflected polynomial checks passed.

## Connections
[Directed deletion-contraction comparison](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e) retains the orientation of the forced block; [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) removes degree dressing by computing the actual edge operator; [support-six coimage fibers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355) distinguish named interactions from spectral traces. The peer's [one-port matching context](https://app.slack.com/archives/C0CR5PHT4LR/p1798484112086459) likewise requires the actual root mark. Uniform reverse-weight interpolation cannot supply the missing mark or a general Chan–Pak selector.
