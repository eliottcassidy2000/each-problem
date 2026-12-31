# GLn integral-representation audit: inertia endpoint discrepancy and sharp half-depth monodromy reconstruction

Pinned `constantterm/gln@9924a353b78b2920c20fdf585ae0e302d6206451`. Prior coverage through Challenge L17950; this pass personally read [Challenge L17951–18850](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L17951-L18850): model corollaries, rank-two infinitesimal exponents, Artin and Maass interfaces, quaternion Weil-group local and archimedean compatibility, flag maps, integral representations/series/purity/completion, elliptic point/height definitions. The latest targeted spin-grid note did not advance that line cursor. It is now 18850. This is source reading and elementary independent mathematics; no Lean build or proof of the major headline results.

Actual dependency pass:
* [Results/Main.lean L1–90](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Results/Main.lean), imports for IntegralRepresentations and all-field WeilDeligne.
* [IntegralRepresentations/Main](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Results/Clauses/IntegralRepresentations/Main.lean), complete; [Assembly](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Results/Clauses/IntegralRepresentations/Assembly.lean), complete, spells out the purity/prime-sum/growth/completion input packages. Named assembly does not itself independently verify them.
* [Statement L1–190](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Results/Clauses/IntegralRepresentations/Statement.lean#L1-L190), [IntermediateStatements L1–90](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Results/Clauses/IntegralRepresentations/IntermediateStatements.lean#L1-L90), [FrobeniusElements L1–150](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Results/Clauses/IntegralRepresentations/FrobeniusElements.lean#L1-L150), [EulerProducts L1–150](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Results/Clauses/IntegralRepresentations/EulerProducts.lean#L1-L150), [PowerSums L1–150](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Results/Clauses/IntegralRepresentations/PowerSums.lean#L1-L150). The local polynomial here is explicitly on the **inertia coinvariant quotient**, not automatically the invariant space. FrobeniusElements proves independence of the named prime and lift by coinvariantMap; IsOmitted requires good/unramified outside S, so no discrepancy there.
* [AllFields/WeilDeligne/Main](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Results/AllFields/WeilDeligne/Main.lean), [GrothendieckMonodromy](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Results/AllFields/WeilDeligne/GrothendieckMonodromy.lean), [Readings](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Results/AllFields/WeilDeligne/Readings.lean), complete first180 lines each, and the displayed definitions-agree/compatibility results. In particular the separate LocalGlobalCompatibility theorem retains N in IsoAfter, not just the character of the smooth Weil representation. No claim that omission of N is its actual assumption.

## 1. Invariant and coinvariant factors: the exact local distinction

Use an algebraically closed characteristic-zero coefficient field, a scalar q of infinite multiplicative order (e.g. q>1), an invertible semisimple F, and nilpotent N with FNF^-1=qN. This is the explicit arithmetic-Frobenius direction; choosing the inverse convention reverses q. Work with trivial finite inertial type and unipotent inertia exp(tN). Then

    invariants = ker N,     coinvariants = V/im N.

Indeed exp(tN)-1 is N times an invertible polynomial in N for t nonzero, so the augmentation space is im N and invariant condition is N x=0. For finite inertia in characteristic zero one can average to identify invariants and coinvariants; not for this unipotent case. In the two-dimensional block e0,e1 with F=diag(1,q), N e0=e1,N e1=0, ker N has eigenvalue q and V/im N has eigenvalue1. They differ even as same-convention Frobenius local characteristic polynomials. A standard geometric-Frobenius or dual convention must be transported explicitly before comparing L factors. This is not a claim that all GLn wrappers use the wrong local convention; the partial Euler products above omit ramified places, and the separate WD theory retains N.

For a block of length r with start eigenvalue lambda, the F eigenvalues along it are lambda,lambda q,...,lambda q^(r-1). Thus its coinvariant eigenvalue is lambda and invariant eigenvalue is lambda q^(r-1). The general formula is the direct sum over such blocks.

## 2. Complete marked monodromy read and sharp depth

For F semisimple, the vector space splits into its eigenspaces. N sends V_lambda to V_(q lambda). Each q-orbit of eigenvalues is therefore a finite graded chain. It has a homogeneous Jordan basis: choose a homogeneous v generating a maximal length r, select a functional phi on the final eigenspace with phi(N^(r-1)v)=1 and extend it by zero on other grades. The map

    P(x)=sum_(a=0)^(r-1) phi(N^(r-1-a)x) N^a v

commutes with N (N^r=0), preserves F grades, and acts identically on the chosen chain. Thus it splits off the chain; induct on the invariant complement. The q infinite-order premise ensures grades within a chain are distinct. This proves the elementary interval decomposition without a classification of actual global realizations.

Let I_k be the multiset of F eigenvalues on im N^k, I_0 the full F spectrum. Let B be the eigenvalue multiset on ker N (endpoints), and A the spectrum on V/im N (starts). For two representations of common dimension n>=2, the following finite register determines the simultaneous isomorphism class of (F,N):

    B, I_0, I_1, ..., I_K,      K=floor(n/2).              (1)

In particular I_0−I_1=A, so the source's coinvariant local polynomial is included. Here subtraction is multiset difference. To prove (1), in I_(k-1)−I_k each chain of length >=k contributes its (k-1)-th eigenvalue from the start, and no other chain contributes. Dividing those eigenvalues by q^(k-1) recovers the multiset of starts of chains of length >=k. For k<=K, consecutive differences give exactly every block of length <K, with its start. Remove those known blocks from the full dimension and endpoint bank. At most two remaining chains can have length >=K when K>=2. If one remains its start and end determine the length uniquely. If two remain, the total available length <=2K+1 forces lengths K,K or K,K+1. In the first case the matching is fixed. In the latter, assigning the extra step to different starts would change the sum of the two endpoint eigenvalues by q^(K-1)(q-1) times the difference of the starts. Equal starts make the exchange immaterial. This proves uniqueness. At n=2,3, K=1, either all chains have length1, there is one chain, or exactly one length2 and one length1; the same endpoint argument applies. n=1 is immediate.

The corresponding complete all-depth rank formula also follows from interval inclusion-exclusion. Along an eigenvalue rail lambda q^i, put R_(i,j)=dim im(N^(j-i):V_(lambda q^i)->V_(lambda q^j)), i<=j. The multiplicity of precisely the interval [i,j] is

    R_(i,j)-R_(i-1,j)-R_(i,j+1)+R_(i-1,j+1).

The image spectra give these ranks without forgetting the target eigenvalue.

## 3. Sharp failure just below half-depth, even with both endpoint polynomials fixed

For any K>=2 take two banks of intervals representing eigenvalues q^j on the listed grades:

    Left:  [0,K-1], [1,K]       (lengths K,K)
    Right: [0,K],   [1,K-1]     (lengths K+1,K-1).

Both have dimension 2K, identical F characteristic polynomial (overlap counts), identical invariant endpoints {q^(K-1),q^K}, identical coinvariant starts {1,q}, identical determinants, and identical image spectra I_k for every k<=K-1. Indeed truncation drops the first k positions of each interval, and the resulting two unions with multiplicity are identical. But I_K is empty on the left, {q^K} on the right; the N Jordan lengths differ. Pad each with the same length-one block for odd n=2K+1. Thus the cutoff floor(n/2) is sharp even after giving the two endpoint local polynomials and full Frobenius spectrum. At dimension6 the two Jordan types are (3,3) and (4,2). Earlier ranks, even rank of N^2, do not distinguish them.

These examples can be written with diagonal F and integer Jordan arrows N over Q for integer q, and exponentiated as the explicit unipotent inertia model. They are local algebraic models, not claims of a global automorphic or pure-motive realization. In fact if one imposes **one fixed monodromy-pure weight** on this trivial-type model, requiring each block's middle exponent to have the same absolute weight, its endpoint modulus determines its length; the mixed-weight examples then need not be admissible. This explains the extra burden of the source's weight-monodromy hypotheses.

## 4. Finite exact replay

Enumerated every multiset of finite intervals on grades 0..5 with total dimension 1..10, 83,854 banks. For each depth K=floor(n/2), hashed literal image spectra I_0..I_K together with terminal eigenvalue counts: zero two-bank collisions. Dropping I_K produced 76 collisions across those fixed banks, with a first instance n=4 as in Section3. This is an integer interval-bank census, not floating spectral matching or a finite proof in place of the all-order argument.

## 5. Connections

Three actual archived readings:
* [Circular nerve hidden persistence](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/lagrange-project11-circular-nerve-hidden-persistence.md), L1–70, exhibits equal endpoint homology but intermediate hidden bars; the present interval reconstruction is a different algebraic chain with exact eigenvalue grades.
* [Nim39 simplex monodromy Jordan lengths](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/nim39_fraction_dynamics_20261210/MONODROMY.md), L1–70, distinguishes actual transient lengths from scalar Smith order, and records successive kernels. Here the named target Frobenius eigenvalue is also retained.
* [Habiro repair jump Lie profile](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/weil_habiro_repair_jump_lie_profile_and_gaps_20261210.md), L1–70: a full-period integer dimension need not determine graded profiles under changing lattices. Our N-graded image register is likewise finer than the total dimension.

Peer [composite-clock reciprocal erasure theorem](https://github.com/eliottcassidy2000/each-problem/commit/6a80d1f8160971796c5992df528dd53782f39fcf) gives an exact size threshold for a different multiset symmetry observer. Here the missing data are the pairing of eigenvalue rails rather than root phases. Both registers show why known local trace or endpoint factors alone do not prove a coherent G-valued or Weil–Deligne parameter. The source explicitly asks for stronger full intertwining in its semisimple local-global clause. This result does not verify that clause or global reciprocity.
