# S224: fixed-H class sampling, a binomial core-size observer and the exact retention law

Status: PROVED all attained H, exact finite formulas and literal subset controls. This extends the earlier fixed-H SCC word census to random induced subboards and a recoverable distribution of the physical strong-core size. No claim about all H attainment.

Primary sources [S224 first-birth recursion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session224_first_occurrence_20261107/proof/PROOF.md), [Session24 multiplicity formulas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/actual_hamilton_multiplicities_20261021/session24-multiplicities/PROOF.md), [S214 positive extension theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session214_chan_pak_combined_proof_20261107/forced-shuffle/PROOF.md). Session24 already proves rational multiplicities and their leading polynomial degree; not claimed new.

Fix attained h>1. Delete singleton SCCs from a tournament T, yielding its ordered nontrivial strong skeleton C. Let M(T) be the number of vertices in C. For each r,m let B_(h,r,m) count ordered strong skeleton classes with r components and m total vertices, H product h. This is a finite inventory (Busch strong-order bound; source Session24). The exact ordinary count is N_n(h)=Σ B_(h,r,m) binom(n−m+r,r) with zero for n<m.

## 1. Exactly which deletions preserve H

For every subset U of vertices,

    H(T[U])=H(T) iff U contains ALL vertices of the nontrivial strong skeleton.

Indeed a singleton SCC may be deleted without changing H by ordinal multiplication. Every vertex v in a nontrivial strong SCC lies on a directed triangle in that SCC: otherwise in-neighbours would dominate out-neighbours, contradicting strongness. Therefore the S214 positive insertion criterion applied to T−v→T gives strict H(T−v)<H(T). Any additional deletions cannot raise H, by the ordinary path-insertion injection. This proves the iff. It strengthens the qualitative multiplicity grammar: a physical core's entire set of names is precisely the H-retention support. For H=1 all vertices are singleton SCCs and the criterion is vacuous.

## 2. Exact finite recovery of core-size histogram

Choose an ordinary class T uniformly among the N_n(h) classes, then choose a uniform k-subset U of its actual n vertices. No uniform labelled weighting is being substituted. Let P_(n,k)(h)=Pr(H(T[U])=h | H(T)=h in this ensemble). A fixed skeleton of m vertices survives with probability binom(k,m)/binom(n,m). Thus

    N_n(h) P_(n,k)(h)
      = Σ_(r,m) B_(h,r,m) binom(n−m+r,r) binom(k,m)/binom(n,m).

Set W_m(n)=Σ_r B_(h,r,m) binom(n−m+r,r), the actual number of classes with physical core size m. The exact normalized retention function is a binomial transform, invertible at every n:

    W_m(n) = binom(n,m) N_n(h) Δ^m[P_(n,k)(h)] at k=0
           = binom(n,m) N_n(h) Σ_(j=0)^m (−1)^(m−j)binom(m,j)P_(n,j)(h).

Proof: Δ^m binom(k,j) at k=0 is 1 if j=m and zero otherwise. Thus a whole sampling observer reconstructs the COMPLETE core-size histogram; it does not reconstruct the individual core class (H9 birth has two distinct size5 atoms, fixed any size observer).

In particular n·Pr(H(T−v)<h)=E[M(T)], with v a uniform named vertex. Deleting d random vertices preserves H with expectation of (n−M)_d/(n)_d. Exact factorial moments of the number of deleted core vertices are hypergeometric: E[(J)_a]=(d)_a E[(M)_a]/(n)_a. This supports physical rather than scalar-only measures of criticality.

## 3. The limiting core geometry and induced count

Let w=max attainable skeleton length, b_h=Σ_m B_(h,w,m). Session24 proves that top skeletons dominate ordinary classes. More precisely each particular top skeleton C of size m has weight binom(n−m+w,w)=n^w/w!+O_h(n^(w−1)), hence the finite top skeleton is asymptotically **uniform over its b_h distinct ordered classes**, with total variation O_h(1/n). Conditional on a chosen C, the w+1 singleton run counts are a uniform weak composition of n−m. Their vector divided by n converges to the uniform simplex distribution Dirichlet(1,...,1), by ordinary lattice Riemann sums. This is an exact distinction between a typical class's large order and its bounded active component carrier. Since self-converse classes are lower order in Session24, the same limiting statements hold after merging converse pairs, for converse-invariant readouts (the ordered skeleton itself is then identified with its reverse-converse).

For k/n→α∈[0,1], retention has limit

    P_(n,k)(h) → (1/b_h) Σ_m B_(h,w,m) α^m.

More generally, finite named core vertices in a uniform k-subset converge jointly to independent Bernoulli(α) marks: every specified subset pattern with a present,b absent has exact probability (k)_a(n−k)_b/(n)_(a+b), whose limit is α^a(1−α)^b. Singleton survivors multiply H by1. Thus the entire induced Hamilton count distribution converges to the finite mixture over uniform top skeletons C, where for each component take an independent Bernoulli(α) induced subgraph and multiply their Hamilton counts (empty=1). This obtains an exact sampling law without any independence assumption about random tournament arcs.

Concrete:
- h=3^a: top skeleton uniquely a C3s. Limit H(T[U])=3^B, B~Bin(a,α³), since any proper triangle subset is transitive. Retention α^(3a), first-deletion critical coefficient 3a.
- h=7·3^a, a≥2: dominant skeletons from Session24 are one of the two strong H63 atoms (both order8) and a−2 C3s. Core size3a+2; limit retention α^(3a+2), critical coefficient3a+2. This complements the two-degree multiplicity deficit: multiplying the pure 3^a ray by 7 adds two active vertices and removes one dominant strong component, two fewer than the naive prime-factor count a+1. No exact distribution within the 63 atom is presumed.
- h=9: two size5 strong atoms, one top ordered pair of triangles size6. Exact finite P = [2(n−4) binom(k,5)/binom(n,5)+binom(n−4,2) binom(k,6)/binom(n,6)] / [(n−4)(n−1)/2], omitting zero terms for small n. At birth n=5 the retention is α-like size5, at growing n the limiting exponent is6. This is a concrete distinction between first creator and typical class.
- h=49: Session24's exact global strong inventory is seven order7, one order8. No factor7 is possible. Limit retention (7α^7+α^8)/8 and critical coefficient57/8, not an integer. The old ordinary count 8n−49 is thereby a direct physical sampling prediction.

## 4. Literal checks

Every labelled tournament through order6 (33,867 boards) and every retained subset (2,131,018 comparisons): independent all-subsets Hamilton DP, and core mask computed from the union of directed-triangle supports. Equality H(subset)=H(full) holds exactly when subset contains that mask. The latter union is the nontrivial strong core by the triangle-through-each-vertex fact; no classification is inferred from H equality first. Exact low-H inventory polynomials are from pinned [Session24 low_H_formulas.json](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/actual_hamilton_multiplicities_20261021/session24-multiplicities/low_H_formulas.json), not extrapolated.

S224 first-creator ambiguity, S214 triangle-bootstrap support, S24 SCC words, and S150's triangular mean observer meet in this new binomial inversion. Riemann's recent S150 mean-read recovery similarly requires the sample-size parameter, while this receiver recovers physical core-size multiplicities exactly but not every named core. This does not settle first-creator genealogy at order11, strong attainment for every h, or Chan–Pak.
