# S6364 — Square-divisor contacts have a sharp elementary square-root logarithmic count

Source: [archive](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/aliquot_root_contacts_square_cut_hierarchy_20261130). Exact result in stated carrier.

Let C_square(N) count exact contacts d<n≤N with d|n, d a square, and d+n square. Then
C_square(N) = (1/2)√N log N + O(√N).
Proof: write d=r², n=a r² with a≥2. The square condition becomes a+1=u² for an integer u≥2 (because rational square roots of integers are integral). Thus all such contacts are exactly (r²,(u²−1)r²) with u≥2,r≥1 and (u²−1)r²≤N. Uniqueness follows from d and quotient. The exact count is Σ_{2≤u≤√(N+1)} floor√(N/(u²−1)). Dropping floors costs O(√N). Since (u²−1)^(-1/2)=1/u+O(u^-3), summation gives √N(log√N+O(1)). The larger endpoint can never be square: u²−1 lies strictly between (u−1)² and u², and multiplying by r² preserves its nonsquare class. Thus primitive square-vertex Pythagorean edges and square-divisor contacts are disjoint families: the former can certify rational torsion, the latter is a multiplicative pruning of ordinary square-sum births. Comparing with the source's C(N)~(3/(4π²))√N (log N)² shows square divisors form asymptotic proportion 2π²/(3 log N) of all divisor contacts.
