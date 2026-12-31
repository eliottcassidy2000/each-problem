# Macroscopic cubical truncations of the tournament metagraph

The [projected square completion](https://github.com/eliottcassidy2000/each-problem/commit/8ef02ec4b24a78020ed554a404e11382e2cbb8c0) kills loops, not all higher classes. Here is the incremental Betti law even when the dimension is a fixed proportion of the **number of arcs**. The fraction of top cells contributing new homology is then strictly below one. This refines the sparse-dimensional incidence argument. Compare [edge orbit vs simple quotient](https://github.com/eliottcassidy2000/each-problem/commit/06dfd683aa6bda816500fade6b535f806df74312).

## Convention and answer

Write m=binom(n,2). Let G be vertex relabelings with or without global converse, acting on the orientation cube by signed coordinate permutations. Let X be the flag complex of the simple flip graph on vertex orbits. Adjoin one cubical cell for each **distinct induced embedded** cube image of an actual coordinate face of dimensions 2 through r, identifying its boundary with the corresponding faces. An elementary cube image here is injective on vertices with no extra graph edges; its faces have the same property. Call this Y_r. Keep the original flag simplices.

For 2≤r<m, put u=(m−r)/m and suppose u² n / log n tends to infinity. Over Q or **any odd-characteristic field**,

    β_r(Y_r) − β_r(X)  ~  [ (m−r)/(m+r) ] binom(m,r) 2^(m−r) / |G|.

The same leading expression is a lower bound up to 1−o(1) for the increment over F₂. In particular at r/m→1/2 it is one third of the asymptotic number of r-cells, not all of them. No upper estimate on the old flag term is needed.

## 1. Uniform control of an entire random face

Put F_j=binom(m,j)2^(m−j). A labelled r-face is a string on {0,1,*}, with stars the free coordinates. Call it clean when for every nonidentity g at least three coordinates are fixed in both the face and its g-image with incompatible bits. Then every pair of vertices x,y in this face satisfies d(x,gy)>2 for g≠1. In particular the face projects to an induced cube, its subfaces are clean, and no other face orbit projects to that image: align one vertex by G and lift its neighbors. Each neighbor lifts uniquely to a neighbor of the aligned vertex by the same distance condition; the r directions determine the face.

The proportion of unclean faces is smaller than every inverse power of n. First choose stars independently with probability 1−u, then condition on their count r, a mode of the binomial law costing at most m+1. A vertex permutation moving s≥2 sites moves at least s(n−2)/2 pair coordinates (only fixed-fixed pairs and transposed pairs can be stationary). Along the nontrivial cycles of the coordinate permutation take disjoint directed pairs of neighbors, at least s(n−2)/6 pairs. For each, independently, a signed mismatch of two fixed bits occurs with probability u²/2. The probability of ≤2 mismatches is bounded by a polynomial in m times exp(−c u²sn), by the binomial formula. Sum over at most 2n^s group elements at support s. Pure converse mismatches all m−r fixed bits. This also proves the analogous bound at r−1.

Crucially the count of bad **orbits** is o(n^(-A) F_r/|G|) for every fixed A, by Burnside on the invariant bad set: the nonidentity fixed-face sum is bounded by the same union sum before taking the union. Thus the number of induced r-cells is asymptotic to F_r/|G|, since each is represented by a face orbit.

## 2. Replace only the new boundary matrix

The Betti increment is the nullity of the boundary on the new r-cells: for r≥3 their rows at dimension r−1 are cubical, separate from the old flag rows, and no higher simplex hits them. For r=2 a combination can also be filled by old triangles; this changes the pure nullity by at most the number of triangles. Vertices with a triangle must have a signed displacement ≤3 by lifting the three edges, since the cube has no triangles. The same mismatch estimate with r=0 and cutoff 3 gives superpolynomially few such vertex orbits, each rooting at most binom(m,2) triangles. The change is negligible.

Compare with the full oriented cubical boundary on chain coinvariants under G (quotient by gx−x, including orientation signs). This is an algebraic comparison, not an identification with the geometric quotient. On clean columns and clean rows these matrices agree up to basis orientations: the face incidence is literal there, including for edges. Clean columns have no unclean boundary faces. Removing the unclean columns in either model changes nullity by at most their count; each bad orbit contributes at most one dimension. Consequently it suffices to compute nullity on the full coinvariant complex, within an additive error smaller than every inverse polynomial times F_r/|G|.

## 3. Decompose by active coordinates, not by orientations

In each coordinate use the midpoint (v₀+v₁)/2 and difference v₁−v₀ in degree zero and the oriented edge in degree one. The boundary sends edge to difference. This is the step requiring odd characteristic or characteristic zero. A tensor summand is marked by the set J of coordinates not in the midpoint state. It is a subcomplex, permuted as a whole under G. At j=|J|≥r its r-chain dimension is binom(j,r), and its r-kernel dimension is binom(j−1,r): the differential is contraction by the all-ones functional on exterior powers, so take a basis with just one vector evaluating to one.

A generic J has trivial vertex-permutation stabilizer. To see the correct **weighted** meaning, sample J with weight binom(|J|,r)/F_r: first choose a uniform r-subset R and add each remaining coordinate with probability 1/2. Equivalently before conditioning on |R|=r, membership in J is iid with probability 1−u/2. In the same disjoint coordinate pairs as above the mismatch probability is u(1−u/2)≥u/2. A mismatch prevents stabilization of J. The argument in §1 therefore bounds the sum of all nonidentity permutation fixation probabilities by o(n^(-A)) for every A. Weighted Burnside bounds exceptional J-orbits with the same relative error, using the relabeling group alone.

For a free permutation orbit of J, the coinvariant chain is exactly one copy of its summand: transport every component to the chosen representative by the unique permutation. **No division by n! in the field** is needed. For the converse-merged convention, pure converse acts on this summand as (−1)^j, since each active site changes sign regardless of degree. Only even j survive. The difference of the even and odd labelled kernel sums is (−1)^(r+1), by extracting degree r<m from

    sum_{j=1}^m binom(m,j) (−1)^j (1+x)^(j−1) = ((−x)^m−1)/(1+x).

The exception and parity errors are negligible. Thus in either convention the answer to leading order is the labelled nullity divided by |G|.

## 4. The nontrivial coefficient

For J as above, j=r+B with B binomial(m−r,1/2). The labelled nullity divided by F_r is exactly

    E[binom(j−1,r)/binom(j,r)] = E[B/(r+B)] ~ (m−r)/(m+r).

For instance use relative concentration of B about (m−r)/2 with relative tolerance (m−r)^(−1/4), whose exceptional probability is exponentially small in √(m−r). This proves the formula. For characteristic two use the integer cubical boundary in the actual induced-cell model: rank cannot increase modulo two, so its nullity gives the stated lower bound.

Checks: the labelled nullity sum agrees with descending exactness of the full cube and the parity identity for every 1≤r<m≤68. For m=780 the labelled ratios at r=260,390,520 are about 0.499759, 0.333143, 0.199877.

~~~python
from math import comb as C
for m in range(2,69):
    k=0
    for r in range(m,0,-1):
        assert k==sum(C(m,j)*C(j-1,r) for j in range(r+1,m+1))
        if r<m:
            assert sum((-1)**j*C(m,j)*C(j-1,r) for j in range(r+1,m+1))==(-1)**(r+1)
        k=C(m,r)*2**(m-r)-k
~~~

The two exceptional-set arguments have different input distributions: a partially oriented face for the geometric comparison and an unoriented subset for the algebraic comparison. Neither a random free vertex nor a scalar flag census substitutes for them. The remaining questions are equality in characteristic two and the thin regime m−r=O(m√(log n/n)).

Archive: [identity term versus perturbations](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L62081-L62084), [restricted boundary ranks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L65283-L65286), [face-curl ledgers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49322-L49325).
