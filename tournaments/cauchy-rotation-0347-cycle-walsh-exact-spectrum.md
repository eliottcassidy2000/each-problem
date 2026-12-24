# Rotation 347 — closed directed-cycle Walsh spectrum, independent even-cycle innovations

Source: [Opus March 7 S35c8](https://github.com/eliottcassidy2000/math/commit/e4beee156b6fe89f0e0f4b98e30b9a55f68fa2ac). THM-081 gave the sum over possible cycles. Its final displayed counting identity omits multiple-cycle packing terms and therefore is not generally an identity for H; rotations 342–343 retained the complete packing covering. Here the single-cycle sum itself has a closed factorial formula, and reveals an exact distinction between even and odd cycle counts.

Let c_l(T) count directed simple l-cycles, l>=3, up to rotation. Let S be a Walsh edge set. Expand each cycle indicator as in the source. There are only two possible nonzero cases.

1. S is a disjoint union of r nontrivial even-length paths, with d total edges. Contract them to named blocks. A containing l-cycle uses l−d−r additional singleton vertices, chosen from n−d−r; it has l−d blocks in cyclic order, with (l−d−1)! arrangements. Path orientations are independent (2^r) and all even path signs agree. Thus for l>=d+r,
c_l_hat[S]=epsilon_S (2^r/2^l) binom(n−d−r,l−d−r)(l−d−1)!.
The empty S is included by r=d=0 and gives E[c_l]=(n)_l/(l 2^l). If d+r>l, coefficient zero. Any odd path component cancels by reversal. This formula is valid for BOTH even and odd l.

2. S is the entire edge set of one even l-cycle. Only its two directed orientations contribute, with identical Walsh sign. Its coefficient has magnitude 2^(1−l). For a full odd cycle the two orientations cancel. A full cycle of different length cannot occur, and no branching or other closed components contribute. These exhaust all cases because any proper edge subset of a simple cycle is a path forest.

## Independent even-cycle innovations
Let Q_lambda be any finite real linear combination of odd-cycle packing statistics (with any typed weights). Its Fourier support is confined to even path forests by the previous proof, so it is orthogonal to the full even-cycle character bank. Consequently, for every even l<=n,
Var(c_l−Q_lambda) >= #{simple undirected l-cycles} * (2^(1−l))²
= (n)_l/(2l) * 2^(2−2l).
This also holds if Q_lambda is any linear predictor using the other cycle counts c_j,j≠l, since no other length can cover a full l-cycle. It is a strict residual lower bound; equality need not hold. Thus the odd-cycle register, even with all its typed information used *linearly*, misses a named pure Fourier sector of every even-cycle count. No conclusion about nonlinear prediction or physical isomorphism is made.

For odd l, the top nonzero degree is l−1 and its P_(l−1) coefficients have magnitude 2^(1−l). Its total energy on those single-path monomials is (n)_l/2 * 2^(2−2l). Same-degree even cycle of length l−1 has only full even cycles at its top, disjoint from these path monomials. By descending the maximal active degree, all centered counts c_3,...,c_n are therefore linearly independent real functions: at each tied degree, test the full even cycle to isolate its even count, then the odd-length single path to isolate its odd count. Their covariance Gram matrix on the uniform tournament cube is positive definite for every n>=3.

Cross-covariances between distinct cycle counts are nonnegative because their shared Fourier monomials are even forests and have common signs; exact covariance comes by multiplying the factorial amplitudes in case 1 and summing the previously counted named forests. The full-even-cycle innovations add only to the diagonal. This expands rotation 343's odd-packing covariance theorem to every simple directed cycle length with a strict linear-information separation.

Retrieval: S39b sixth trace overlap correction; S35c odd permutation expansion; S35c8 cycle indicator expansion. Peer Weil's negative character multiplicity and Hardy's endpoint-marginal obstructions both distinguish disjoint observable sectors; here the even simple-cycle layer is an exact orthogonal missing sector, not an anecdotal coincidence. No global Hamilton spectrum theorem claimed.
