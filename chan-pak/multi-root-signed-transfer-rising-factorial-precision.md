# Rank-one proof of the signed transfer matrix and multi-root exchange
2026-12-28 · archive transfer 336/5413 · kind-pasteur S22 (2026-03-06)

Source [S22](https://github.com/eliottcassidy2000/math/commit/032a7fc68559ae62b71b7c8d38d6a4f210935a0f) found the Hopf/detailed-balance route blocked by negative signs and noted that Chapman's oriented monotone triangles and Striker's different posets do not by themselves define the proposed S3 equivariance. The later [THM-030](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-030-transfer-matrix-symmetry.md) already proves the two-root transfer symmetry by induction. We recover it as a short application of the [marked reciprocal identity / factorial denominator precision](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/session292_triple_bridges_20261113/triples/PROOF.md) and extend to any number of roots, with a root-count-dependent sharp prime-power cutoff. This is a signed combinatorial identity, not a new solution of Chan–Pak.

## 1. Integral complement transport

Take a c-tournament (edge weights t_ij+t_ji=c for i≠j, diagonal zero) over a commutative ring. Separate named roots R={r_1,...,r_h} from the remaining vertices U, and use the squarefree occupancy ring on variables x_u, u∈U. Put X=diag(x_u), A=adjacency restricted to U, and W=(I−AX)^(-1). All inverses are finite geometric expansions in the nilpotent ideal.

Let q=1^T X W 1 (nonempty unrooted paths), and for a root a define B_a(x)=1+t_{aU}XW1, counting paths starting at a with interior in U, and E_a(x) counting paths ending at a with interior in U. Products in the ring impose disjointness of all interiors. Write d=1+cq.

Then **E_a(−x)=B_a(x)/d**. Indeed path reversal gives E_a(−x)=1−t_{Ua}^T X(I+A^T X)^(-1)1. Use A^T=cJ−cI−A and factor
I+A^T X=(I−AX)(I−cX)+c1(1^T X).
Since X²=0, X((I−AX)(I−cX))^(-1)=XW, and rank-one inversion gives
X(I+A^T X)^(-1)1=XW1/(1+cq).
The complementary root row t_{Ua}^T=c1^T−t_{aU} yields the formula. This calculation uses no division by c or 2, so holds integrally and in all characteristics.

## 2. Multi-root exchange

For any subset S of named roots, put
G_S(x)=∏_{a∈S} E_a(−x) ∏_{a∈R−S} B_a(x).
Literally this counts a labeled partition of the occupied subset of U among h inward/outward rooted paths, with sign (−1) per occupied site on inward paths. Empty root paths are allowed; arcs between roots are never used.

The theorem above gives
G_S(x)=P(x)d^(−|S|),   P=∏_{a∈R}B_a(x).
Thus *all choices of exactly k inward roots give the same polynomial, before extracting any subset*. For two roots k=1, taking full support U recovers M[a,b]=M[b,a] in the old transfer matrix. The generalization is not a positivity argument and does not imply arbitrary relabeling of individual unsigned path counts.

## 3. Sharp precision depends on the number of reversed roots

Use the integral divided powers q^[j] counting unordered j-tuples of disjoint nonempty unrooted path supports. q^j=j!q^[j]; this is the divided-power identity proved in the linked session292. Consequently
d^(−k)=Σ_{j≥0} (−c)^j k(k+1)···(k+j−1) q^[j].
For k≥1 and modulus p^s, define
K_k(p,s)=min{j≥1: v_p(k(k+1)···(k+j−1))≥s}.
If c is a unit modulo p, this is the **optimal universal truncation index by divided-power order**; terms j≥K vanish and term K−1 cannot always be removed. More generally if v_p(c)>0 include j v_p(c) in the threshold. The exact valuation can be read via the factorial ratio (k+j−1)!/(k−1)!. In particular K_1 is the archived inverse cutoff, but e.g. k=2,p=2,s=1 gives K_2=1: no positive divided-power order survives.

*Sharpness.* Take |U|=K−1 and any unweighted tournament on U, with arbitrary root incidences obeying c=1 (or weighted edges for general integral nonzero c). The coefficient of x_U in q^[K−1] is 1, because each of its K−1 supports is a singleton and its path weight is 1. Multiplication by P does not change that coefficient (only its constant term contributes). Thus the omitted order K−1 has nonzero coefficient modulo p^s by definition of K. When c is nonunit the same proof applies using the extra j valuation. For K=1, the constant term is indispensable. This statement is only about cutting off *divided-power order*, not bounding occupied support size or computation time.

## 4. Exact positive reconstruction via ghost root counts

For a fixed coefficient x_U, define f(k)=[x_U]P(1+cq)^(−k) for all integer k. This is a polynomial in k of degree at most |U| over rational coefficients, with integral values for integral weights. The physical inward-root counts supply values at k=0,...,h. Its evaluations at negative k are the coefficients of P(1+cq)^m with m=−k≥0.

The Newton expansion
f(−m)=Σ_j binom(m,j) c^j [x_U]P q^j
has forward difference at m=0 of order j equal to c^j[x_U]P q^j, which is c^j j! times the actual number/weight of rooted paths plus j unordered disjoint unrooted paths covering U. In particular for ordinary tournaments (c=1) this recovers positive pack counts exactly by finite differences. If h≥|U|, the physical signed register k=0,...,|U| already determines that entire positive sequence by polynomial interpolation, without any extra oriented-root picks.

This is a concrete bridge from the S22 lack-of-positivity problem to an augmented positive observable; it does not make Feng's stochastic theorem applicable or prove the unspecified S3-equivariance question. It also retains the archive’s Sierpiński carry mechanism: multiplication of the divided powers obeys the binomial/Kummer law; changing the number of reversed roots changes the rising-factorial valuation, without changing the underlying occupancy guards.

## Transfer scope

The all-order identity proves the old two-root symmetry in a different way and extends to a multi-root port exchange; the existing result remains credited. The earlier alpha_1=3 classification and H=7,21 gaps were dealt with in transfer335, so no duplicate claim is made. A natural next Chan–Pak use is to demand equality of this full multi-root register during a physical port replacement, rather than equality of just the two-root signed entries. A natural Collatz analogy is the need to retain all disjoint tape supports before summing signed inverse receipts; no Collatz convergence inference is made here.

Other archive sources: [tournament matrix classic-results atlas](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/07-reflections/tournament-matrix-classic-results-atlas-codex-s210.md) and [complement walk-function fixed point](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/07-reflections/the-walk-function-is-the-complement-shift-monad-s8.md).
