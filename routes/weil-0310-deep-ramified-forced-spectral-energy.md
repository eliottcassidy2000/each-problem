# S110 transfer: exact forced low-conductor energy at every discriminant depth

2026-12-25 · chronological 310/5415 · index 4955 · [pinned S110](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session110_overnight_20261030/README.md). Extends [S109's nonmaximal order Smith/orbit calculation](https://github.com/eliottcassidy2000/each-problem/commit/236090698621abeef22c232169fb13e50792dceb) and the [original logarithm-free simple-ramification theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session110_overnight_20261030/LOGFREE_PRIME_TOURNAMENTS.md). No new discrepancy upper bound or prime realization is asserted.

## Exact joint minimum
Use R=(Z/p^k)[delta], delta²=D=a²+4, h=v_p(D)>=1, g=mu⁴, N=p^(2k) as before, put d=min(k,h), and write a point X+Y delta. Let epsilon be any odd g-invariant sign function on nonzero points (epsilon(0)=0). Let lambda_c denote skew adjacency Fourier eigenvalues for characters of the quotient X mod p^j, 1<=j<=d, and E_j their total squared magnitude, including trivial eigenvalue zero. Then every bank member satisfies

$$ E_j \ge N(p-1)p^{2j-1}\sum_{v=0}^{j-1}p^{-3v}. $$

There is a single orientation attaining these minima *simultaneously for every j<=d*. This is an exact least total energy; individual eigenvalue minimax and prime balanced construction remain separate.

In particular
$$ ||K||^2\ge N\frac{(p-1)p^{2d-1}}{p^d-1}\frac{1-p^{-3d}}{1-p^{-3}}. $$
This gives forced scale p^(d/2) sqrt N, interpolating simple ramification sqrt(pN) and the dual-number N^(3/4) scale. At d=1 it reproduces the archive precisely, but for d>1 the nonunit fibers give an extra factor beyond a unit-only argument.

## Proof
Modulo p^j, j<=h, delta²=0 and mu has norm -1, g=mu⁴ of scalar part 1. Explicitly g-1=a mu² delta, and its scalar coefficient is divisible by D; multiplication by g therefore preserves X mod p^j.

For each nonzero residue x mod p^j let v=v_p(x)<j. Every point in the fiber has first coordinate of valuation v and the minimum coordinate valuation of delta times the point is v (since DY divisible by p^h and second coordinate equals X). The S109 Smith-unit identity implies that its period under g is exactly p^(k-v). Multiplying by a ring unit preserves minimum coordinate valuation. The fiber has p^(2k-j) points, hence p^(k-j+v) equal orbits, an odd number. Its signed total is C_j(x)=p^(k-v) times an odd integer; opposite fibers carry opposite signs. The zero-residue fiber has signed total zero by skewness. Therefore

$$ \sum_x C_j(x)^2\ge \sum_{v=0}^{j-1}(p-1)p^{j-v-1} p^{2k-2v}. $$

Fourier Parseval on the actual quotient multiplies this by p^j and produces the bound, with no probabilistic independence assumption. Since lambda_0=0 and there are p^j-1 remaining characters, taking j=d gives the norm consequence.

For simultaneous attainment, assign minimal charges at each valuation shell of the residue tree. At a nonzero node x mod p^j each of its p children has the same valuation v. Choose the child signs of their minimal magnitude such that they sum to the parent's sign (p odd). Do this for one member of each antipodal parent pair and negate the choices on the other. At the zero node, new nonzero children occur in antipodal pairs and their total charge is automatically zero; choose one sign per pair and retain the zero node with total zero. Iterate through level d. At each nonzero leaf the odd number of antipodal orbit slots in the corresponding two opposite fibers permits any minimal signed charge, by selecting one more plus than minus, or vice versa. Assign the residual zero fiber arbitrarily subject to skewness. The resulting single invariant orientation has the stated minimal charge at every observed level by construction.

Consequently on these simultaneous minimizers the exact total squared energy in characters of *exact* conductor p^j is E_j-E_(j-1), E_0=0. This identifies the energy that old coarse frequencies must retain; it does not say how evenly it spreads over each band.

Three archive lenses: [ideal composition and dual-number extra cuts](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session110_overnight_20261030/ADDITIONAL_PROOFS.md), [quinary weighted carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session110_overnight_20261030/QUINARY_CARRIERS.md), [joint hidden rank in palette modules](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session110_overnight_20261030/MODULE_ENUMERATION.md). The [peer's deterministic endpoint norm witness](https://github.com/eliottcassidy2000/each-problem/commit/d66594d1ff17b6a0a83684a862335139841fc310) likewise prices a named spectral direction, not a scalar trace. No assertion of Collatz convergence.
