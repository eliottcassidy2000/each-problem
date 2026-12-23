# Radical clocks: exact reduced-numerator phase sweep

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_radical_clock_cylinder_packing/README.md) sweeps continuous grid shifts. We can compute the exact maximum over reduced rational numerators without enumerating them.

Use q=sM and B=10^L. Every prime of q divides s by the definition of D. A reduced numerator u has scaled phase (u mod s)/s. Conversely every a/s with gcd(a,s)=1 comes from reduced numerators, since all a+js are coprime to q. By the radical-clock orbit theorem these M points constitute the entire sampled grid.

Consider a constant plateau [e/B,f/B) in the original endpoint sweep. The exact number of admissible phases in it is

    Σ_(d | rad(s)) μ(d) [ ceil(sf/(Bd)) − ceil(se/(Bd)) ].

Indeed this counts integers in [se/B,sf/B) divisible by d before inclusion-exclusion. The half-open convention includes entering endpoints and excludes a=s. Keep only plateaus with positive count. Their largest height is the exact rational maximum A_red(q,L); grouping by height gives the rational phase histogram. Given the prime divisors of s, the added cost is O(2^L 2^ω(s)) arithmetic evaluations with no loop over s or q.

The source's prefix obstruction holds with k=A_red(q,L)<M: the hypothetical approximation forces k+1 distinct grid points into the clean cylinders at one admissible phase. The discrete mark is the accessibility check; the tallest continuous plateau is irrelevant if it contains no reduced phase. This remains an obstruction, not a supplier of late π approximants.
