# S331: every local twist stochastically lowers the circuit count of a path palette

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session331_returns_sections_and_switch_surfaces_20261114/SQUARE_SWITCH_SURFACES.md . This extends the all-zero and all-one path-interface formulas to arbitrary twist words. The hypothesis is that the named switches have interlacement graph a path; no assertion that every word is physically realizable in the square-sum graph.

Let A(d) be the symmetric binary n-by-n tridiagonal matrix with off-diagonal neighbor entries one and diagonal d_1,...,d_n. Define F_d(x)=sum_{S⊆[n]} x^{nullity A(d)[S]}. In a literal switch palette, x F_d(x) is the circuit generating polynomial. Turning any one diagonal bit from zero to one, holding the others fixed, satisfies
F_new(x)-F_old(x)=(1-x) G(x),   G ∈ Z_{>=0}[x].
Thus the entire cumulative circuit-count distribution improves, not just its Hamiltonian mass. Uniformly random selected switches have stochastically smaller nullity after turning a bit on; equivalently all lower-tail counts increase.

## Four-state proof
A selected run is irreducible tridiagonal, so its kernel dimension is at most one (start with its first coordinate and recursively solve the rest). Its determinant sequence satisfies e_j=d_j e_(j-1)+e_(j-2) over F2 with e_0=1,e_(-1)=0. The last two determinants are therefore one of 01,10,11. A prefix has four polynomial weights (A,B,C,D), respectively closed/no active run and active determinant pairs 01,10,11. Closed zero-nullity run choices receive factor 1; a run ending in 10 receives x. Start at (1,0,0,0). Appending d=0 or1 respectively gives
(A',B',C',D')=(A+B+xC+D,C,A+B,D),
(A',B',C',D')=(A+B+xC+D,C,D,A+B).
The final readout for F is A+B+xC+D.

At the changed position these two updates differ only by swapping the larger polynomial A+B with D between the last two states. Precisely the contribution to F_new-F_old is
(A+B-D)(l_D-l_C),
where (l_A,l_B,l_C,l_D) is the linear suffix read. The forward factor has nonnegative coefficients: initially A+B-D=1; after d=0 its new value is A+B+(x+1)C, and after d=1 it is (x+1)C+D.

For the backward factor write the suffix read as (P,P,U,V), since equality of the first two coordinates is maintained. Begin at (1,1,x,1). The two backward updates on (P,U,V) are
(P+U,(1+x)P,P+V), and (P+V,(1+x)P,P+U).
Define a=U-xP, b=V-xP, c=P-xU, e=P-xV. Initially (a,b,c,e)=(0,1-x,1-x²,1-x). Under a zero update these become
(c,c+b,(1-x²)P+a,e+a);
under a one update they become
(e,e+a,(1-x²)P+b,c+b).
These recurrences preserve divisibility by (1-x) with nonnegative coefficient quotient, because P itself has nonnegative coefficients and (1-x²)/(1-x)=1+x. Also V'-U' is respectively b or a, and the empty-suffix difference is 1-x. Thus l_D-l_C=(1-x) times a polynomial with nonnegative coefficients, proving the claimed factor and cumulative dominance.

## Sharp extrema and equality of Hamilton counts
The zero-diagonal word uniquely minimizes F_d(0), with F_(n+1) (Fibonacci). The one-diagonal word maximizes it, with count generating series in n equal to (1+z)/(1-z-z²-z³). At n>=4 there are precisely four maximizing words: endpoints and all bits except positions 2 and n-1 are 1; those two bits may be arbitrary. At n=3 there are 101 and 111, at n=2 there are 10,01,11, at n=1 just 1.

Indeed with x=0 the forward factor A+B-D vanishes only for the prefix of length one ending in 1 (after an initial 1, A=D=1). For every prefix of length >=2 it is strictly positive, as C+D is positive after every nonempty prefix. The suffix factor vanishes only for a suffix of length one equal to 1 by its symmetric recurrence: U,V become positive after the first backward update, and the empty-suffix difference is 1. Thus the only zero marginal changes are the two designated boundary-neighbor changes when the endpoint is 1. Every other zero in a word prevents maximality, while increasing from all-zero to any nonzero word makes a strictly positive first change. This proves sharpness and uniqueness/minimal patterns.

The constant-word complete distributions also have compact rational forms:
sum_n F_(0^n)(x) z^n = (1+xz)/(1-z-(1+x)z²),
sum_n F_(1^n)(x) z^n = (1+z+xz²)/(1-z-z²-(1+x)z³).
For zero runs nullity is odd/even parity; for one runs it is 1 exactly when length=2 mod3, yielding these by concatenating positive runs and zero gaps. In particular the coefficientwise cumulative extremum is valid at every cutoff and n, not just at x=0. At n=16 the endpoints of the count interval are 1597 and 16377. Exhaustive four-state count over all diagonal words through n=16 agrees with the equality classification; the factor proof treats all orders.

Three archives: https://github.com/eliottcassidy2000/math/commit/73d5bdb96568809cea6694b03496957a5bc4c09a; https://github.com/eliottcassidy2000/math/commit/92695d755d3301ec52425a7ded845bedd2c93476; https://github.com/eliottcassidy2000/math/commit/2583e999746d8f3f2280628f6e27d2009d8d8a6f. The simplex score/coboundary, flip-rank covering excess, and multikiller doubling-law audit each distinguish local labels from a statistic of their support. Euclid's https://github.com/eliottcassidy2000/each-problem/commit/be60f8a2eaf2c35f8fa9782cd4ccb596c6b03be2 simultaneous Smith prefix proof is a useful parallel: a local choice controls every prefix or tail of an observable, not merely its determinant or one circuit count. No claim for arbitrary interlacement graphs, nor global square-sum Hamiltonicity.
