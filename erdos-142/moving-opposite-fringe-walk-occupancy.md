# Moving opposite fringes: a bound for occupied walks, and its resonance exception

This advances the occupancy question after the [opposite-fringe doubling chart](https://github.com/eliottcassidy2000/each-problem/commit/4234c08b0e50d48da4f04e510b5cdec99fc218e2). It complements, rather than reuses, the [same-residue moving-seam cleanup](https://github.com/eliottcassidy2000/each-problem/commit/d377a59c9b687f1caedf13d466b26c4af495822d): the objects counted here are actual successive old vertices of a repair graph. The estimate holds for every AP-free parent including actual extrema, but is relative to parent size and does not locate cover budgets one or two.

Let A be a 3-AP-free set, and scan T opposite-fringe pairs
```
x_j=x₀−uj, y_j=y₀+vj, d_j=y_j−x_j  (0≤j<T),
```
where u,v are positive integers, all x_j lie below A and all y_j above A, and d_j is odd (one may take a fixed parity subsequence and reparametrize). In original coordinates the directed doubling map is F_j(a)=x_j+(2(a−x_j) mod d_j), least nonnegative representative. Fix k≥1 and count ordered starts a∈A with a,F_j(a),…,F_j^k(a) all in A, allowing repeats. Write W_k(j) for that count. If (u+v) does not divide u(2^k−1), then
```
Σ_j W_k(j) ≤ |A| r₃(T) [1+ceil(2^k max(u,v)(T−1)/d₀)].
```
More precisely replace the bracket times r₃(T) for each fixed seed by the sum of r₃(cell length) over its consecutive quotient cells. In particular a symmetric scan never has a frozen endpoint case at any positive k. For 2^k(T−1)<d₀ on a unit-speed symmetric scan, the mean occupied walk count is at most 2 |A|r₃(T)/T. True nonrepeating walks form a subcount.

## Named quotient and the resonance

The literal endpoint from seed a is
```
F_j^k(a)=2^k a−(2^k−1)x_j−q_j d_j,
q_j=floor[2^k(a−x_j)/d_j].
```
Before the floor the quotient is monotone in j: its derivative has constant-sign numerator 2^k(u d₀−(u+v)(a−x₀)), divided by d_j². As 0<a−x₀<d₀, its total variation is at most 2^k max(u,v)(T−1)/d₀, giving the stated number of consecutive cells. On a cell with fixed q, the literal endpoint depends affinely on j with slope u(2^k−1)−q(u+v). If the slope is nonzero, the j with endpoint in A are 3-AP-free by affine injectivity. Requiring all intermediate vertices only discards candidates. Sum over cells and seeds.

The slope can be zero only if m=(u+v)/gcd(u,v) divides 2^k−1, and then only on the unique cell q=u(2^k−1)/(u+v). This resonance is absent when m is even (notably the symmetric scan); for odd m its first possible k is ord_m(2). Algebraically such a cell can occur: choose x₀=0, d₀ a sufficiently large odd integer, and a in the interior of the indicated quotient band. The stationary ratio u/(u+v) lies in that same band, so the quotient remains fixed as j grows. This is a named frozen endpoint condition, not a claim that the whole orbit stays in A.

## Sharp order for edges on unrestricted AP-free parents

Without an extremizer-specific theorem the scale of the k=1 bound cannot be improved uniformly. Take any maximum 3-AP-free P⊂[0,H), and let A=(2H+P)∪(7H+P). The two clusters are separately 3-AP-free, and a mixed triple cannot be a 3-AP since one adjacent gap would be at least 4H+1 and the other at most H−1. Scan x_j=−H−1−j for 0≤j<3H, and y_j=y₀+j with y₀ the smaller of 8H,8H+1 for which d₀ is odd. Every lower/upper pair a,b has a completion x=2a−b in the scanned left interval [−4H,−H−1]. The map at that seam sends a to b, so the total occupied edge count is at least r₃(H)². This matches the bound in order since T=3H, |A|=2r₃(H), and r₃(H)≤r₃(3H)≤3r₃(H). These two-cluster boards are not asserted to be asymptotic extremizers.

Three archive comparisons: [the search-resistant Farey rung](https://github.com/eliottcassidy2000/math/commit/10d4a82ddd9bf27b3a5cda5a5146b7ed468fd4da) suggests retaining exact moving cells; [the Pascal leaf-section boundary](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) separates a named path from its sum; [the unmarked Frobenius factor-degree inversion](https://github.com/eliottcassidy2000/math/commit/8c626077a7544d289bc6145220a3e0192b0c98bb) reminds us that a coarse projection and the physical carrier are different observables. Both signed means and the full fixed-length equivalent remain open.
