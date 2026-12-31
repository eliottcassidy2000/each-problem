# Two prime marks in a shrinking Euler angle, preserving the exact shared-divisor graph

This extends the [one-prime bulk construction](https://github.com/eliottcassidy2000/each-problem/commit/b134f3cd16071ae5598e35b0c695e4767c17dc5c) and [marked valuations](https://github.com/eliottcassidy2000/proven-conjectures/commit/68faa2f5c04383a8b8ba24b95514d4b01aa44ae3). It is a family theorem, **not** Euler's assertion for each N. In particular, the two roots have fixed difference, not the two primes.

Take r distinct fixed positive odd offsets d_i. Mark s,t with D=d_t−d_s>0. For A divisible by four and p≡1 mod 4 set

    N=(A−d_s)²+2p,   a_i=A−d_i,
    P_i=(N−a_i²)/2=p+(d_i−d_s)(A−(d_i+d_s)/2).

Choose λ>0, 0<η<2/3 and H=R^(1/3+η). Take R²<p≤2R² and λ√p<A≤λ√p+H. All a_i/√N approach θ=λ/√(λ²+2) with error O(H/R); θ can be any interior angle parameter 0<θ<1.

Use a fixed CRT cell A=A₀, p=p₀ (mod M), 4|M, obeying the dyadic restrictions, with both p and P_t reduced modulo M. Include all primes through a sufficiently large fixed B>2 max d_i in M. At its primes assume the cell fixes the desired pairwise gcd valuations, zero except for the specified common divisors. Named individual valuations may likewise be imposed. For example, outside named guards use A=0 and choose 2p+d_s² a nonsquare at small odd primes. At each distinct named large guard q one can impose a singleton or two positive valuations not involving s,t: prescribe the values of P_i and P_j modulo a sufficiently large power (their difference determines A uniquely, since q∤d_i−d_j). For a singleton choose A avoiding all other roots, then solve for p. For an edge the quadratic has exactly those two roots among the offsets mod q. These choices leave both sentinels units.

**Theorem.** The number of marked pairs (A,p) in the box and cell with both p and P_t prime and no common prime outside M between any two P_i is asymptotic to

    D H R² / [φ(M) φ(DM) (2 log R)²] · ∏_{q prime, q∤M} (1−binom(r−2,2)/(q−1)²).

Enlarge B if necessary so every factor is positive. In particular there are ≫ R²/log²R different represented N≡3 mod 8 under all these restrictions.

## The thin direction

Fix any further finite residue refinement, using a modulus M' multiple of M. For fixed p in its prescribed reduced class, P_t runs through one reduced class mod DM' in an interval of length h=DH starting at y(p)=p+D(λ√p−(d_s+d_t)/2). Its class can depend on p mod DM', but is always reduced since every prime divisor of D divides M.

Apply [Koukoulopoulos, Primes in short arithmetic progressions, Theorem 1.1 and the discussion immediately below](https://arxiv.org/pdf/1405.6592#page=2), with fixed Q=DM', x of order R² and h≫x^(1/6+η/3). The integral of the worst log-weighted error over starting positions in this range is O_A(hR²/log^A R) for every fixed A. The starts y(p) are separated by at least one, so the sum over prime p is bounded by that integral (use disjoint unit intervals, with finitely many dyadic ranges) plus O(R² log R) for endpoints: translating by at most one changes at most two prime terms. This is o(h R²/log R). Removing the log weights uniformly and applying fixed-progression PNT to p proves the displayed main term **without its product**, with M' in place of M. No estimate on prime pairs at a specified gap is used.

## Exact local factor and tails

For q∤M, the map (A,p)→(p,P_t) is invertible mod q, so the two unit conditions leave (q−1)² equally weighted cells. No common factor involving a prime mark is possible since any such factor divides a nonzero difference of order at most R times a fixed constant, while the marked primes have order R². For any remaining pair i,j a common q forces A=(d_i+d_j)/2 and one unique p mod q. Both marks are units there, and distinct pairs give distinct cells since a quadratic has only two roots. Taking M'=M times the product of finitely many extra primes gives precisely the finite Euler product.

For each unmarked pair and each q>Y outside M, its forced p residue is nonzero. For q≤√H, Brun–Titchmarsh bounds the number of possible p by O(R²/(q log R)). Given one, P_t is confined to an interval of length DH and one nonzero residue mod q, giving O(H/(q log R)) choices by the same bound. The total is O(HR²/(Y log²R)). For q>√H note that q divides the fixed (for that p) nonzero integer 2p−(d_i−d_s)(d_j−d_s): substitute the forced midpoint into P_i. Hence there are O_η(1) such q per p. Each allows at most H/q+1 choices for A. This tail is O_η(R²(√H+1)/log R), negligible. Let Y tend to infinity. Absolute convergence gives positivity.

Finally N=(λ²+2)p+O(RH), so fixing N restricts √p to an interval of length O(H), hence also A to O(H) choices. Each determines p. Dividing by this multiplicity bound proves the distinct-target assertion.

### Scope

The proof separates the narrow P_t interval from the macroscopic p average. Three prescribed prime marks would require another input: the third value is then an affine function of the two primes already selected. This argument supplies no third-prime asymptotic.