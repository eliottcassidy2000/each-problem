# S330 — exact Smith form of the repeated-wrapper slot observer

Source: [Hidden composition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session330_hidden_composition_20261114/HIDDEN_COMPOSITION.md). It proves that a common triangle wrapper lowers first distinguishing slot by one, and that repeating a fixed nonempty companion W and reading H recovers the whole Q polynomial. We give the **integral** cost, all prime-power precision losses, and a sharp finite observation count on the parity polynomial lattice (not on actual isomorphism classes).

Fix W, let R(z)=Q_W(z), and let L be the linear wrapper on input polynomial P:
 L(P)(z)=z[P(z)R(z)+(P(z+1)-P(z))(R(z+1)-R(z))+(P(z-1)-P(z))(R(z-1)-R(z))].
For input degree at most n and the correct parity with zero constant term, write n=epsilon+2(m-1), epsilon=1 for odd n, 2 for even n. The integral lattice is all P=sum c_j z^(epsilon+2j), j=0,...,m-1. Read H_d=(L^d P)(1) for d=0,...,m-1. This is a square integer linear map.

**Theorem.** Its Smith factors (in divisibility order) are
 D_j=(prod_(i=1)^j i[R(i+1)-R(i)]) (j+1)^(epsilon-1)(2j+1)!, j=0,...,m-1.
For a singleton W, D_j=j!(j+1)^(epsilon-1)(2j+1)!. In particular the odd-order factors start 1,6,240,30240,... and the even-order factors start 1,12,720,120960,... . The first list is the odd double-factorial observation tariff after the additional ascent factorial, not the raw interpolation determinant alone.

**Proof.** Use the monic integer basis polynomials
 B_j(z)=z^epsilon prod_(i=1)^j (z^2-i^2).
The change from powers is triangular unimodular. Each B_j vanishes at positive integers <=j, and
 B_j(k)=(2j+1)! k^(epsilon-1) binom(k+j,2j+1) for k>=j+1.
Thus every value is divisible by E_j=(2j+1)!(j+1)^(epsilon-1). For epsilon=2 use the exact identity
 [k/(j+1)] binom(k+j,2j+1)=binom(k+j+1,2j+2)+binom(k+j,2j+2).
At k=j+1 the quotient B_j(k)/E_j is one.

On integer slots L is a tridiagonal matrix, with coefficient from row i to column i+1 given by g_i=i[R(i+1)-R(i)] and other coefficients integers. Slot 0 can be ignored since P and every LP vanish there. A d-step weighted walk from slot 1 only reaches slots <=d+1. Thus H_d(B_j)=0 for d<j, and at d=j only the all-up walk reaches a nonzero B_j, giving H_j(B_j)=prod_(i=1)^j g_i times E_j=D_j. Each g_i is a positive integer because adding an available slot gives new covers for nonempty W. For d>j, every contributing walk must reach some slot >=j+1; in doing so it crosses each directed up edge i→i+1 for i=1,...,j. Its integral weight is divisible by the product of those g_i, and its terminal value is divisible by E_j. Every entry in column j is therefore divisible by D_j. The resulting matrix is U diag(D_j) with U lower unitriangular integral, so U is unimodular. The consecutive D_j divide each other: the g_i multiply the existing product, and E_(j+1)/E_j=(2j+2)(2j+3)((j+2)/(j+1))^(epsilon-1) is an integer. This proves the Smith form directly, with no prime-specific casework.

**Consequences.**
- Over Z/M, exact kernel size prod_j gcd(M,D_j) and image size M^m/prod_j gcd(M,D_j). These refer to the full parity coefficient lattice modulo M.
- For p^a, precision lost in coordinate j is min(a,v_p(D_j)), where
 v_p(D_j)=v_p(j!)+sum_(i=1)^j v_p(R(i+1)-R(i))+(epsilon-1)v_p(j+1)+sum_(r>=1) floor((2j+1)/p^r).
 The coinvariant arithmetic is thus not merely a count of observation depths.
- At most degree n and parity n, m integer evaluations suffice over Q and m are necessary for arbitrary coefficient vectors by rank. In actual tournaments the leading coefficient is one: subtract the fixed top basis term and the first m-1 reads suffice; the above Smith factors truncate accordingly. No matching lower bound on number of reads for the actual sparse set of tournament polynomials is asserted.
- Mod p, all coordinates with 2j+1>=p are lost even for a singleton companion; earlier factors can vanish for a specific companion. Repeated wraps cannot restore a coefficient that lies in the kernel of **all integer evaluations** mod M. The basis above makes that distinction precise: the additional up-edge factors g_i are a potential extra observation loss beyond evaluation loss in E_j.

The theorem is for a *fixed* repeated companion. Varying W between rounds changes the walk weight divisibility; it need not have these same Smith factors. The observation never recovers more than the slot polynomial.

## Cross-archive lenses
[S64 guarded ancestry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S64.md): mixed-precision Newton bank, here the monic square-root Newton basis diagonalizes an actual wrapper.
[S115](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S115.md): all-reset entry optimization retains observer weights; the g_i are the entrance tariff.
[S258](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S258.md): Zeckendorf carry registers and endpoint constraints distinguish accessible routes from abstract arithmetic; every nonzero walk must cross the named ascent edges.
Ramanujan's [prefix-excess entropy](https://github.com/eliottcassidy2000/math/blob/5b96e7c1fd7944cf4e8091a75a8b76bef81087b5/research/ramanujan-collatz-prefix-excess-joint-entropy-sharp-carrier.md) also charges every earlier cut, not merely the total resource budget. Here each mandatory cut supplies a literal common divisor of the observer column. This establishes an arithmetic observation theorem, not a Collatz or Chan–Pak proof.
