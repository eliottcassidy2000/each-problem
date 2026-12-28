# Transfer 2500 — exact seven-sector deletion and the first full-permutation obstruction

Source: mac-mini S52, https://github.com/eliottcassidy2000/math/commit/fdff6f34d307883ed6fae8abebe9015a9f681f08. The archived gamma trick has a genuine arithmetic improvement: use the seven-sector clock before the fourteen-sector count rather than charging even speeds twice.

General bound: on t=(γ+j)/d, j∈Z/d, a runner s with g=gcd(s,d) has d/g distinct fractional positions, each repeated g times. The open bad interval ||st||<h has length 2h; hence at most g ceil(2hd/g) bad labels (an open interval of integer mesh length has at most that many mesh points). Thus for d=14,h=1/14 a nonmultiple runner with gcd 2 charges at most 2, not 4. gcd 1 charges 2 and gcd 7 charges 7. Equality endpoints can only reduce these charges.

More sharply set d=7,h=1/14. Split S into A (7∤s) and B=7C. For a fixed γ∈[0,1), B is safe at every j iff γ is safe for C at threshold h. Each s∈A excludes at most one j. If a=|A|≤6, every C-safe γ has at least 7−a lifts safe for S. Integrating yields
μ_h(S)≥(1−a/7)μ_h(C).
Positive μ for C therefore proves strict M(S)>h: finitely many boundary endpoints have measure zero. Even μ=0 but M(C)≥h implies M(S)≥h by a single safe phase. This is an exact reduction for arbitrary 7-divisible speeds, not just multiples of 14; no independence assumption.

At the first unresolved a=7 the entire conditional problem reduces to a permutation check. Away from finitely many half-integer ties sγ, the unique bad label for s is
j_s(γ) ≡ −s^{-1} round(sγ) mod 7.
Proof: ||s(γ+j)/7||<1/14 iff the integer s j mod7 cancels the uniquely nearest integer to sγ modulo 7. Hence the orbit has zero safe lifts iff its seven named labels are a permutation of Z/7. If two runners share a label, there is a safe lift; the exact positive-mass test is whether C-safe γ intersects a positive-length interval with such a collision. At half-integer ties that runner excludes no label, so a C-safe tie gives a witness automatically when a=7. Partition by γ=(2k+1)/(2s) and the C-safe endpoints; the entire problem is exact rational clipping with only O(sum S) breakpoints, rather than a search in joint modulus. This is a literal all-height recipe, not a uniform guarantee of a collision.

Parmenides' current four-triple regular trade (named endpoint incidence preserved but contact pattern changed) is the combinatorial analog: the seven counts of singleton exclusions do not decide whether labels form a permutation. Preserve the label, not only its mass. In Hadamard's sibling-center question the same distinction appears between residue agreement and overlap of actual values. The present reduction applies to the restricted runner phase branch only.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/7ce10cd88a24ecd50171ae2718398bd3d009deac — five-slot Bonferroni failure: conditioning on the literal phase avoids uncontrolled equidistributed moments
- https://github.com/eliottcassidy2000/math/commit/e0e37e3da094ef8c8f92ba824faa32c5a01074a0 — Beurling–Selberg signed cancellation: exact named bad labels retain the cancellation that absolute Fourier bounds lose
- https://github.com/eliottcassidy2000/math/commit/8f7e73b7589c84362992545318c6defb6c48db57 — Vieta aliquot carriers: choosing a smaller divisor clock changes the arithmetic representation without changing the physical test

Exact phase replay: 16942 cases s≤100, 7∤s, γ=k/197, 0≤k<197. Enumerate j=0,…,6 and compare direct integer bad-mask with the rounded inverse label; all pass.
