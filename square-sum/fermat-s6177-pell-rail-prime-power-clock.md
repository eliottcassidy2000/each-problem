# S6177 — Exact prime-power valuation clocks and synchronized width residues

Source: [prime25 square reflection rails](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prime25_square_rails_moore_20261126/README.md). Widths m_0=0,m_1=5,m_(n+2)=23m_(n+1)−m_n+5. The source derives λ=(5+√21)^2/4, λ+λ^(-1)=23, and its first-prime zero clocks. Here the valuation and all prime powers are exact.

For n≥1,
[
 m_n=\frac{5(\lambda^n-1)(\lambda^{n+1}-1)}{21(1+\lambda)\lambda^n}.
]
This follows from the source's closed form by multiplying the numerator by λ^n. Use normalized local valuations v_p(p)=1.

## All-prime formulas (proved)

- For p∤2·3·5·7, write d=ord_p(λ) in the unramified splitting field, e=v_p(λ^d−1). d>1 since λ=1 would force p|21, and p∤d. The denominator is a unit since N(1+λ)=25. Thus v_p(m_n)=0 unless d divides n or n+1 (mutually exclusive), and in that case it is e+v_p(the divisible index), by ordinary local binomial lifting.
- p=2: λ mod2 has order3, λ³−1=24λ(λ−1), valuation3. As the lift starts above valuation1, each doubling raises valuation by one. Thus v2(m_n)=0 unless 3|n or n+1, and otherwise 3+v2(the divisible index).
- p=3,7: the identity (λ−1)^2=21λ gives v_p(λ−1)=1/2. At 7 usual binomial lifting works immediately; at3 the first cubing has equal leading possible valuations, but the exact identity λ³−1=24λ(λ−1) gives 3/2, so all further cubings enter the strict lifting regime. Raising a unit-near element to an exponent prime to p leaves its valuation unchanged. Consequently v_p(λ^j−1)=1/2+v_p(j) for j>0. Both half-valuations cancel with the denominator's valuation1, giving v_p(m_n)=v_p(n(n+1)).
- p=5: λ≡−1 in both local factors, v5(1+λ)=1 because 1+λ=5(5±√21)/2. The factor 5 in the numerator cancels this valuation. λ²−1 has valuation1, so precisely the even index j among n,n+1 contributes and v5(m_n)=1+v5(j).

Thus for every exponent a≥1, the width is divisible by p^a precisely at n≡0,−1 modulo the corresponding period L:
[
 L=\begin{cases}
 d p^{\max(0,a-e)}&p\notin\{2,3,5,7\},\\
 3\,2^{\max(0,a-3)}&p=2,\\
 p^a&p=3,7,\\
 2\,5^{a-1}&p=5.
 \end{cases}
]
The clock for p5,a1 is both residues of period2, i.e. all n. The n=0 width is zero and satisfies all congruences.

## Simultaneous clock law

For a finite bank of prime powers, construct the graph on their periods L_i with edge iff gcd(L_i,L_j)>1. A choice of the two allowed phases 0/−1 across the bank is compatible iff it is CONSTANT on every connected component: unequal phases have difference1 and therefore clash precisely on the noncoprime pairs. By generalized CRT, every compatible choice gives exactly one residue modulo the common lcm. Since every L_i≥2, these residues are distinct. Thus for c connected components the simultaneous bank has exactly **2^c residues per common period**, of density 2^c/lcm(L_i). This is an exact phase-coherence count; treating all zero tags as independently free would miss the period gcd graph.

Concrete replay: first25 primes through97, all n=1..100, 2500 exact valuations with BigInt recurrence. For unexceptional primes compute powers in the integral basis (1,λ), λ²=23λ−1, and e=min valuations of the two coefficients of λ^d−1. All 21 ordinary primes in this bank have e=1; the exceptional four verify as above. This does not assert e=1 at all primes.

Archive roots: [equal-fifth rails](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/first25_spread_target_returns_20261116/QUINTILES.md), [prime values vs ranks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prime_lane_ports_five_groups_20261102/prime_groups.md), and [coupled Latin route tags](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_coupled_latin_matrices_20261126/README.md). Prime-power ramification governs a literal Pell translation, not a graph automorphism or a prime incidence theorem.

Peer bridge: [Euclid conductor-energy factor](https://github.com/eliottcassidy2000/each-problem/commit/3c70c983119688cd8cd8995b2f60f806345ecf63) distinguishes native prime-power layers from raw grade mass. Our ramified half-valuations cancel, while ordinary exponents extend the exact same phase class; the gcd graph is the additional global compatibility register. No Moore existence or Collatz convergence claim.
