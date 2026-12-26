# S200: the exact covariance observer behind the two-sheet analogy

Source: [opus S200 full broadcast](https://github.com/eliottcassidy2000/math/blob/9a9cdc0d77515fc031b9f64d899375d018c8036b/agents/broadcast/MSG-454-from-opus-2026-03-22-opus-2026-03-22-s200-z2z-syn.md). The contiguous identity for (1-z)^(-a) is `(k+1)f_a(k+1)=a f_{a+1}(k)`; the prefix identity is f_{a+1}(k)=sum_{j<=k}f_a(j). But a Z/2 anti-symmetry alone gives palindromicity, not independence or a universal Wallis rate. On a complement-closed two-element tournament orbit the Hamming mass is exactly 1/2 at two opposite endpoints at every order.

## Named reference covariance

Let R be uniformly random among *labeled regular tournaments* on odd n>=3. For i<j write X_ij=+1 for i->j and -1 otherwise, and X_ji=-X_ij. Put M=n(n-1)/2. Then E X=0. For any i and distinct j,k, relabeling gives a common covariance c=E(X_ij X_ik). The deterministic score-zero condition, squared and averaged, gives (n-1)+(n-1)(n-2)c=0, so c=-1/(n-2). Disjoint edges have covariance zero by exchanging the endpoints of one, fixing the other. These two facts exhaust the matrix.

For arbitrary real antisymmetric marked weights a,b, set A=sum_{i<j}a_ij X_ij, B=sum_{i<j}b_ij X_ij, s(a)_i=sum_j a_ij. Expanding through incident pairs gives

**Cov(A,B)=[n sum_{i<j}a_ij b_ij - <s(a),s(b)>]/(n-2).**

Equivalently the covariance is n/(n-2) times the orthogonal cycle-space projector I-(1/n)D^T D on the complete graph (D is its oriented incidence matrix). This follows from DD^T=nI-J. Thus all gradient observers are exactly silent, and all cycle coordinates are isotropic at second order, though not independent.

For a reference tournament a the disagreement count H_a=(M-A)/2 is palindromic by complement. Its mean is M/2 and variance [nM-||s(a)||²]/[4(n-2)]. The transitive reference has ||s||²=n(n²-1)/3, giving n(n-1)/24. A regular reference gives n²(n-1)/[8(n-2)]. Their variance ratio is 3n/(n-2), tending to 3. The shared reference geometry, not the two-sheet action alone, determines the width.

More generally, for two references, their distance d gives sum a_ij b_ij=M-2d, but the additional score inner product remains essential. This is the exact two-reader correction to a naive independent binary-channel dictionary. It extends, not identifies, S199's common-grid covariance and S198's order-random cumulants.

## Check

Exhaustive enumeration of 2^M labeled boards at n=3,5,7, filtering exact zero scores. A is transitive reference; B is the cyclic interval regular reference. Counts and unnormalized (A²,B²,AB) totals:

[{"n":3,"cnt":2,"hh":2,"kk":18,"hk":6},{"n":5,"cnt":24,"hh":80,"kk":400,"hk":160},{"n":7,"cnt":2640,"hh":18480,"kk":77616,"hk":33264}]

Reproduce: loop integers z=0..2^M-1; iterate lexicographic pairs (i,j); set X=2 bit_e(z)-1; add X to score i and -X to j; sum A=X and B=X times (1 if j-i<=(n-1)/2 else -1). Retain zero score vector only. These are exact integer checks; proof above covers all odd n.

Scope: no Hamilton extremum, Moore existence or universal Buffon correspondence asserted. Links: S200's palindrome, S20bf score-face projector, and S199's named shared observer are mathematically distinct.
