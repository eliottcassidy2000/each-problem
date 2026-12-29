# The Farey cusp below logarithmic width

The [mesoscopic AP clearance asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/989b5b98127e9dde1f82371370a7782da280c777) remains valid when h=o(N) and h/log log log N→∞. Thus any positive fixed power of log N or log log N works. The equally scaled asymptotic is Λ_N(1/(N+h)) ~ (6/π²)(h/N)^2 log(N/h). Widths at or below the triple logarithm are not classified by this argument.

It suffices to give a stronger uniform short-interval average of φ(m)/m, replacing the O(log N) summation error in the existing proof. Indeed for each fixed 0<t≤1 the interval (N,N+th] has average 1/ζ(2)+o(1), by the following argument; then boundedness and Riemann sums give the triangularly weighted average.

Write H=th. Truncate φ(m)/m=∏_(p|m)(1−1/p) to p≤z, with z fixed. This product is periodic with period ∏_(p≤z)p and thus has interval mean tending to ∏_(p≤z)(1−1/p²). The absolute mean error is bounded by the average of Σ_(p|m,p>z)1/p. Split the primes at H and Y=max(H,log N).
- z<p≤H: divisibility has average ≤1/p+O(1/H), so the contribution is O(1/z+log(2H)/H).
- H<p≤Y: each prime divides at most one member of the interval. The unnormalized sum of reciprocals is at most Σ_(H<p≤Y)1/p. This range is empty if H≥log N; otherwise Mertens' prime reciprocal theorem bounds its unnormalized sum by O(1+log log log N). Dividing by H gives o(1) by the hypothesis.
- p>Y: for each m the number of such prime divisors is at most log(N+h)/log Y; their total reciprocal weight is O(log N/(Y log Y))=o(1).

Let z grow after N. The coprime harmonic estimate in the prior proof was established for every h→∞ with h=o(N), independently of the short-interval totient average. Substituting this stronger average into its triangularly weighted main term proves the extension. For consecutive speeds only, not general Lonely Runner.
