# S6365 — The total square-sum edge count has an O(sqrt n) remainder

Source: [archive](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/aliquot_square_sum_birth_coincidences_20261130). Exact result in stated carrier.

The original archive used a coarse growth lower bound to certify e_n=s(n) only at {1,3,20,30}. In fact the all-order square-sum edge count has
e_n=(2(√2−1)/3)n^(3/2)+O(√n).
Proof: exact rail decomposition: for j²≤n+1 the number of unordered distinct positive endpoints is floor((j²−1)/2); for n+1<j²≤2n−1 it is n−floor(j²/2). Define f(x)=x²/2 for 0≤x≤√n, f(x)=n−x²/2 for √n≤x≤√(2n), and zero after that. Each rail differs from f(j) by at most an absolute constant, including the possible boundary near √n; there are O(√n) terms. Therefore e_n=Σ_{j≥0} f(j)+O(√n). On every unit cell within one quadratic piece, trapezoid error is bounded by the constant second derivative; the at most two cells meeting the kink or endpoint contribute O(√n), because f is Lipschitz with constant ≤√(2n). Endpoints are zero, so summing the trapezoid estimates gives Σ f(j)=∫ f+O(√n). Evaluating the two polynomial integrals gives the coefficient above. There is no O(n) term, unlike a naive independent floor-sum estimate on each rail.

As s(n)≤n log n, e_n−s(n) has the same leading n^(3/2) term and eventually exceeds any specified fixed additive offset. Comparing with the archived ~ (3/(4π²))√N(log N)² divisor-contact count, the fraction of all square-sum edges that are divisor contacts is ~[9/(8π²(√2−1))] (log N)²/N. The arithmetic edge predicate is far sparser than equality of aggregates. This is a census asymptotic, not a claim that aliquot paths follow graph edges.
