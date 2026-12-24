# Sharp fixed-clone-library height volume: an extra log log penalty in every dimension

[S175 index](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S175.md), [finite clone obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session175_tournament_spectrum_20261104/clone_obstruction/PROOF.md). Archive bounds each parameter r_i≤log₂(X−1), hence O((log X)^d) possible prime values. We sharpen to an **asymptotically exact full parameter volume**, including its universal second correction. This distinguishes parameter representations from distinct integers and prime values.

## Theorem
Fix a strongly connected tournament Q of q≥3 vertices. Inflate vertex i by a nonempty transitive chain of length r_i. Let
```
A_Q(X)=#{(r_1,...,r_q) positive integers : H(Q[TT_(r_i)])≤X}.
L=ln X, n0 solving n0 ln n0=L (n0=L/W(L)).
```
Then for fixed Q,
```
A_Q(X)= n0^q/q! + O_Q(n0^q/ln n0)
       =(L/ln L)^q/q! * [1+q ln ln L/ln L+O_Q(1/ln L)].
```
In fact every positive size tuple of total n≤n0 qualifies, and the extras outside this integer simplex have size O_Q(n0^q/ln n0). The uniform parameter law is therefore within O_Q(1/ln n0) TV of uniform integer simplex at total≤floor(n0), viewed in the common tuple space. Rescaling r/n0 gives uniform measure on the real q-simplex. The coefficient of the second asymptotic correction is independent of Q. This is a **representation** volume (the named size tuples), not number of distinct outputs.

### Step 1: simultaneous lower bound via repeats
Write n=Σ r_i and s=min_i r_i. The elementary triangle witness from S175 gives each r_i≤log₂(X−1) under H≤X, hence n≤q L/ln2. But a single Hamiltonian cycle of Q (Camion) supplies an independent stronger constraint on all large modules: repeat its directed label word s times. Every module appears in exactly s distinct slots. Pin s distinct vertices of the transitive module to these s slots in any order (s! ways), and distribute all remaining r_i−s vertices freely among the s slots. Each slot is sorted by the transitive module order. The resulting spanning Hamiltonian paths are distinct because the slot decomposition is their actual successive maximal blocks of labels. Each slot is nonempty, so separate visits never merge. Therefore
```
H ≥ prod_i s! s^(r_i−s) ≥ s^n exp(−qs) ≥ exp[n(ln s−1)].
```
Stirling lower inequality follows already from ∫log t dt. The upper bound H≤n!≤n^n is universal. Hence all positive tuples n≤n0 qualify and all qualifying tuples satisfy
```
s ≤ exp(1+L/n).
```
No uniformity in the *maximum* path count across different internal nontransitive modules is asserted. The repeated label construction is literal for transitive clones.

### Step 2: the boundary must be low-dimensional
There are binom(floor(n0),q) positive q-tuples of total n≤floor(n0). On shell n>n0, imposing s≤S reduces the count to ≤q S binom(n−1,q−2) (pick the small coordinate and its positive integer value, then count compositions of the remainder). Let S=exp(1+L/n).

For n0<n≤2n0 put Δ=n−n0. Since L=n0 ln n0,
```
L/n = ln n0 − (Δ/n) ln n0 ≤ ln n0 − Δ ln n0/(2n0).
```
Thus the shell count is O_Q(n0^(q−1) exp(−Δ ln n0/(2n0))). Sum the geometric tail over integer n to obtain O_Q(n0^q/ln n0).

For n>2n0, S≤e sqrt(n0). Summing the shell bound up to n≤qL/ln2 gives O_Q(sqrt(n0) L^(q−1)) =
O_Q(n0^(q−1/2)(ln n0)^(q−1)), which is o_Q(n0^q/ln n0). This controls highly imbalanced shapes, rather than simply counting a box. The theorem follows. For the displayed second form use W(L)=ln L−ln ln L+O(ln ln L/ln L), or equivalently solve n0 ln n0=L by elementary expansion. The number of additional tuples relative to the included simplex is O_Q(1/ln n0); this also proves the TV statement directly by conditioning.

### Fixed clone library consequence
A prime H in an ordered product of clone-inflated components comes only from a single nontrivial strongly connected quotient component (all others have H=1). Sum the theorem over the finitely many nontrivial SCCs of library templates, just as in S175. If d* is the largest strong component dimension, the distinct prime values through X are at most O_library((ln X/ln ln X)^d*) with explicit universal leading representation-volume bound Σ_{q=d*}1/q! times that power. This improves the old polylog box bound by a factor of (ln ln X)^d*. Nevertheless the fraction of primes covered tends to zero by S175's elementary binomial coefficient estimate; this is an obstruction to this fixed library only. Growing quotient complexity remains a constructive route.

## Concrete controls
For Q=C3, direct formula uses s! S(r_i,s) ordered nonempty path covers and quotient label runs cycling 0→1→2. For length 3t there are three start labels, and for lengths 3t+1 and 3t+2 each start selects respectively one and two extra visits. Sum across t. The formula agrees with literal subset Hamilton DP on all 64 positive triples with sizes≤4. Enumerate sorted lengths through64 (multiply by 1,3,6 permutations); H symmetry follows cyclic relabelling and converse. The triangle bound makes the following representation counts complete:
```
X=2^12: tuples=189; included simplex=10; n0≈5.10329
X=2^16: tuples=387; included simplex=20; n0≈6.12128
X=2^24: tuples=994; included simplex=56; n0≈8.00000
X=2^32: tuples=1955; included simplex=84; n0≈9.74309
X=2^48: tuples=4996; included simplex=220; n0≈12.97944
X=2^64: tuples=9641; included simplex=560; n0≈16.00000
```
These modest-height counts are very far from the limiting regime; their ratio to n0³/6 increases over this range. High-imbalance boundary contributions are large at these scales. They are exact controls of the carrier and count, NOT a numerical fit or claimed convergence demonstration. The proof itself controls the boundary asymptotically.

## Connections
- S79 joint spine-gap matching: a single simultaneous label word gives the lower volume, just as a single set S of reversed arcs gives the growth base. Individual clone bounds alone do not expose the log-log loss.
- S165 growing slot Plancherel: retaining assigned nonempty slots rather than unordered patterns is precisely the superexponential regime (here t! times pin-and-place).
- S78 height-conditioned one-apex local law: representations can be geometrically uniform after scaling while their distinct-value occupancy remains open.
- Parmenides' all-template max closure and Euler's all-mask circular matching handle finite repeat budgets; the repeated spanning cycle here directly handles the growing all-shore regime. His seven-site fixed-endpoint obstruction is a warning: the present volume uses unrestricted endpoints, never assumes all prescribed endpoint pairs work.
- Next: quantify cost when template dimension grows and exploit named run factors, rather than trying to scale a fixed finite transitive-clone library. No unrestricted Chan–Pak claim.
