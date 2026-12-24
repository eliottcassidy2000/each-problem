# Named mu weights: exact overlap covariance and Johnson harmonic visibility

Transfer 306/5413, [opus S1, March 5](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L63025-L63045). The original [THM-008](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-008-mu-trivial-small-n.md) proves that mu(C)=H(T−C)=1 when at most two vertices remain. The following computes the entire second-order operator once the weights become nontrivial. It extends the archive's even-block Walsh expansion rather than re-proving the odd-cycle formula.

## The overlap kernel

Let T be a uniform random labeled tournament. For U of size r>=1 write X_U=H(T[U])/(r!/2^(r−1)). For subsets U,V of sizes r,s with q=|U∩V|,

    Cov(X_U,X_V)= sum_{h>=1,c=1..h}
       2^c (q)_(2h+c) binom(h−1,c−1)
       / [c! (r)_(2h) (s)_(2h)].                         (1)

Only 2h+c<=q terms occur; falling factorial notation.

Proof: expand path indicators in independent oriented edge signs. A nonempty Walsh edge set F can occur only if it is a linear forest. Contract each path component. Reversing a component of odd edge length reverses its sign and cancels, so only even components survive. For k=2h edges and c components its Fourier coefficient is a fixed orientation sign times 2^c (r−k)!/r!. The sign agrees on U,V. Orthogonality leaves only forests in U∩V. Ordered compositions of h into c positive parts, then vertex labels in sequence, count exactly (q)_(2h+c) binom(h−1,c−1)/(2^c c!) forests, since each component may be reversed and the c components permuted. This yields (1).

Importantly, (1) also applies to *two actually present named triangles through the same root*, conditionally on both directed triangles being present (and on either compatible specification of orientations). Given C,D, with root shared, U=V(T)−C and V=V(T)−D. Each complement has at most two exclusive sites on the other cycle. Its only potentially fixed internal edge is the one within these two sites. For a nonzero cross-Walsh product any unfixed edge must appear on both sides, so any extra fixed edge is isolated from the shared forest and has odd component length. It cannot survive. Individual means likewise unchanged. Thus (1) gives exact conditional normalized mu covariance for rooted triangles, despite the conditioning; no claim is made for disjoint cycles or arbitrary joint moments. At q<=2 the covariance vanishes. At q>=3 it is positive due to the 2-edge wedge. In particular the original n=6 rooted mu variants have zero pair covariance for distinct triangles (q=1 or 2) conditional on their presence, although no joint independence follows.

## Marked deletion operator

For fixed n,r let the covariance matrix on all r-subsets be K. Define W_{r,j}[U,J]=1[J⊆U], summing the forest terms by j=2h+c to obtain

    K = sum_j a_j W_{r,j} W_{r,j}^T,
    a_j = sum_{2h+c=j, 1<=c<=h} 
          2^c j! binom(h−1,c−1)/(c! (r)_(2h)^2).

The nonzero support indices j are 3 and every j>=5 up to r (no 4). For r>=5, odd j uses one even path, and even j>=6 uses two even paths.

Let i=0..min(r,n−r). The eigenvalue on the Johnson harmonic layer i is

    lambda_i = sum_j a_j binom(r−i,j−i) binom(n−j−i,r−j),     (2)

with multiplicity binom(n,i)−binom(n,i−1). Out-of-range binomials vanish.

Proof of spectral factor: for an i-subset coefficient g with sum over extensions of each (i−1)-subset zero, lift f_b(B)=sum_{I⊆B,|I|=i} g(I). Then W_{r,j} f_j=binom(r−i,j−i) f_r. In the reverse direction W_{r,j}^T f_r(J) is the sum over I with weights binom(n−j−i+t,n−r), t=|I∩J|. The harmonic vanishing conditions give aggregate coefficient at t equal to (−1)^(i−t) binom(i,t) f_j(J), by binomial inversion. The alternating sum evaluates to binom(n−j−i,r−j) by i successive differences. For j<i it is zero. This proves (2). The harmonic decomposition and multiplicities follow from the ordinary up/down incidence operators on the Boolean lattice: on level b the commutator down-up minus up-down is (n−2b)I; hence successive up maps are injective below middle level and the kernel of down at i has dimension binom(n,i)−binom(n,i−1). Lifting these kernels to level r gives the orthogonal decomposition (the transpose relation gives orthogonality) through i<=min(r,n−r).

Consequences:
- r<=2: zero covariance.
- r=3 and r>=5: positive definite on the entire deletion register (the term j=r gives positive multiple of identity). r=4: rank binom(n,min(3,n−4)), zero only on layer i=4 when n>=8. Exactly because no union of positive even paths occupies four sites.
- For a visible layer i, the first Walsh degree carrying it is 2 max(1,ceil(i/3)). Indeed k=2h can cover at most 3h vertices, and one can choose c between 1 and h with i<=2h+c<=r for this least h, except the already excluded r=4,i=4. The same proof gives first visibility for any truncation, via (2).
- In particular for deleted triples, n>=6, the entire named complement vector has full covariance rank. Degree two already sees every harmonic i<=min(3,n−3) because j=3 is enough. This describes second-order information in the random unconditioned register, not deterministic reconstruction of T or Claim A's disputed per-path identity.

## Finite exact replay

Enumerated all 33,864 labeled boards of n=3..6 via subset Hamilton DP; 97 distinct feasible size/overlap triples with r<=s verified (1) after integer clearing. For reproducibility accumulate P=Σ_T H(T[U])H(T[V]) and check
 P*2^(r+s−2) = 2^M [r!s!+Σ 2^c (q)_(2h+c) binom(h−1,c−1)(r−2h)!(s−2h)!/c!].
Checked 8,233 explicit coordinate eigen-equations (2) for n=3..10, r=3..n, all i, using representative harmonic f(U)=prod_{a=0..i−1}(1[2a∈U]−1[2a+1∈U]), multiplying covariance by (r!)² throughout. Exact integer comparisons.

## Cross-archive connections

- [OCR denominator prime ledger](https://github.com/eliottcassidy2000/math/commit/e1f37e05f29fcb7ef3789e1cec79077dbc1d5852): separate integral variance numerators and rational normalization; the present kernel is exactly rational and isolates denominator contributions from falling factorials rather than inferring a finite prime set.
- [FKN non-simple root packets](https://github.com/eliottcassidy2000/math/commit/167940dbbd3be350f0a9c4fbe55e8fef687b9d78): incidence, not just Hamming weight, controls the first nonlinear triangle statistic; (1) similarly keeps the overlap support and (2) extracts the true named layers.
- [E3 dyadic diagonal versus free Schur triples](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2023-from-kind-pasteur-2026-07-09-kps-2026-07-09-s127-endgame-s.md): distinguishes coincident from physical off-diagonal collisions. Here precisely four physical vertices cannot support the even-path register; the missing layer is not a numerical coincidence.
- [Euler's complete graph direction Laplacian](https://github.com/eliottcassidy2000/each-problem/commit/897182082a3b574c053f7cd62dba1abd34bcc26c): same strategy of identifying covariance from the literal Walsh support graph, but the mu register gives a positive combination of inclusion Grams rather than a Laplacian. No independence inference from second moments.

Next: conditional third-order mu correlations of rooted triangles, where fixed arcs may no longer be isolated after superposition of three forests; or exact concentration of the marked deletion vector. No new Collatz or major tournament spectrum proof.
