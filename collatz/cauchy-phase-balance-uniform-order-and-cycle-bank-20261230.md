# Uniform-order phase discrepancy and simultaneous cycle-bank balance
2026-12-30. Follow-up to the [Haar all-affine synchronization theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/54c0018654c3a51756262d35595b32f6a2d71eba), independent [sharp joining-time tail](https://github.com/eliottcassidy2000/proven-conjectures/commit/a90d0480e9c3dace35d6a56b3fdf5d480a96174e), Hadamard's phase balance, and Ramanujan/Parmenides's log-power phase discrepancy. The new point is *uniformity in the order and all marked cycles*, rather than a constant allowed to depend arbitrarily on a chosen observable.

## Uniform hypotheses from finite cylinders
Let T be the ordinary positive shortcut and f:N→C obey |f|≤1, f(Tn)=ωf(n), where ω has order r≥2. Write A(X)=X^−1Σ_{n≤X}f(n). By the fixed-relations all-affine tail, synchronous joins for (n,n+1) and (n,3n) fail on at most O(X/√log X) integers up to X, using the half-logarithmic cylinder sampler. The constants are independent of f and ω: a join gives exact equality and a failure costs at most 2. The fixed residue classes mod 2 and 3 therefore share their leading averages up to the same error, so
A(2X)=ω^−1 A(X)+O((log X)^−1/2), A(3X)=A(X)+O((log X)^−1/2).
These errors are uniform in r and the observable. The even identity f(2n)=ω^−1 f(n) gives the first, fixed tripling coalescence gives the second. Endpoint interpolation for bounded sums gives |A(Y)−A(Z)|≤O(|log(Y/Z)|+1/min(Y,Z)) when their scales are close.

## Theorem: uniform phase order
Use any fixed exponent μ>0 for which ||q log2/log3||≥c q^−μ. For example μ=4.117 is explicitly stated in [Fan–Queffélec–Queffélec, Theorem 2.1, citing Wu–Wang](https://ems.press/content/serial-article-files/47663#page=11). Define η=1/[2(μ+1)]>0. Then for every f as above, uniformly in r,
|Σ_{n≤X} f(n)| ≤ C X min(1,r (log X)^−η),
where C is independent of f and r. With μ=4.117 the exponent exceeds 0.0977. This uses the same fixed-relation tail as the preceding proofs, not a new proof of that tail.

Proof: choose j∈{1,…,r−1} with |1−ω^−j|≥1 (a root of unity far from 1 always exists). We do not insist on j=1, which would lose another factor r. Put β=r log2/log3, K≥2, and let q≤K be its last continued-fraction denominator. Then ||qβ||<1/K and ||qβ||≥c(rq)^−μ imply q≳K^(1/μ)/r. The first q rotation points are within 1/K of a permuted 1/q grid. Thus choose k<q taking −j log2/log3 to within O(r K^−1/μ). Put a=j+rk and choose nonnegative integer b nearest a log2/log3. Then a,b=O(rK) and |a log2−b log3|=O(r K^−1/μ). If this error is not small, the desired bound is trivial after enlarging a universal constant. Otherwise compare A(2^aX), A(3^bX), using the iterated uniform errors at the larger scales. Since ω^a=ω^j,
|A(X)|≤C r[K/√log X+K^−1/μ].
Choose K=(log X)^[μ/(2(μ+1))]. The trivial |A|≤1 completes the uniform bound.

## Corollary: joint balance of every cycle bank of bounded order
For any finite or countable family of named cycles of a single period r, label phase j consistently around each cycle. Let N_{C,j}(X) count positive integers ≤X that eventually reach cycle C with phase j, and N_C their sum. Define F_{C,k}=Σ_j exp(2πikj/r)N_{C,j}, k=1,…,r−1. For each fixed k, choose unit coefficients c_C (depending on X) so c_C F_{C,k}=|F_{C,k}|. The observable on the union of the basins given by c_C times the phase character, and zero elsewhere, still satisfies |f|≤1 and the SAME phase eigenrelation of order r/gcd(r,k). The uniform bound therefore gives
Σ_C |F_{C,k}| ≤ C X min(1,(r/gcd(r,k))(log X)^−η).
Fourier inversion and summation imply
Σ_C Σ_j |N_{C,j}−N_C/r| ≤ C r² X (log X)^−η.
There is no factor for the number of cycles. Indeed finitely many of the coefficients are needed on each finite prefix, and the definition on all other cycles can be arbitrary. Summing over periods ≤R yields O(R³ X/(log X)^η). Thus all such cycles jointly have asymptotically balanced phases whenever R=o((log X)^(η/3)), even without a density for their union or any individual basin.

For any family of periods dividing R, spread each phase count equally among its R/r congruent lifts modulo R: the Fourier modes then vanish unless their character is compatible with that period, and the same argument applies using one bank of R−1 frequencies. Total balance defect for this mixed divisor family is O(R² X/(log X)^η), allowing R=o((log X)^(η/2)). The lifted L1 distance equals the original within-cycle L1 defect by equal spreading and summation.

## Short interval and adaptive scale corollaries
The normalized discrepancy over any interval [X,X+Y] with 0<Y≤X is bounded by O(min(1,r X/[Y(log X)^η])) for an individual observable, so phase balance extends to sufficiently long moving subintervals without assuming density. Also the elementary continued-fraction proof supplies the finer order-fixed bound min_{j:r∤q_j}(q_j/√log X+1/q_{j+1}) along convergents of log2/log3, with constants depending on r; in particular infinitely many scales attain O_r((log X)^−1/4) by taking log X=q_j^4 and q_j with r∤q_j (infinitely many since consecutive denominators coprime). These are quantitative scope extensions, not a total positive-basin count.

Three archive lenses: [Wang-based endpoint phase discrepancy](https://github.com/eliottcassidy2000/math/commit/345978bde5e1e292ee0bcda0eda50e685a7afc48), [Dirichlet prime-phase entropy budgets](https://github.com/eliottcassidy2000/math/commit/75f8223d7dd55ca184a0a041b24af6f4ebffc34d), [Rule 30 marked phase observables](https://github.com/eliottcassidy2000/math/commit/b6de0724929f6fa020cbae9a370ddeea8cf3e38e). The common-leaf equity is a signed finite-cylinder property; neither ordinary Collatz convergence nor Gilbreath prime adjacency is implied.
