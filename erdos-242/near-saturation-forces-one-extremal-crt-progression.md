# Near-saturation of the universal Type II upper bound forces a common early CRT bank

Let m≥4 be fixed, p prime and 1≤K<p. Let S count Type II decompositions with smaller scaled denominator at most K. Put E=K+floor(K/m)−S. This is a nonnegative **deficit in witnesses**, not a count of missing rational labels. The [sharp universal upper bound](https://github.com/eliottcassidy2000/math/blob/e1501f012abd1b258115955d2acef891b35a8944/research/erdos_straus_sharp_universal_short_type_ii_pell_descent_20261214.md) holds for arbitrary prime residues.

**Inverse statement.** For a constant c_m>0, there is a single choice ρ∈{−m,−1/m} such that
```
p ≡ ρ  (mod mY−1)    for every  1≤Y≤c_m K^(1/5)/(E+1).
```
Fractions denote modular inverses. The assertion is meaningful when the displayed range is nonempty. This is unconditional given the deficit, and in the equality case it forces one common extremal progression on a growing prefix. It says nothing about existence of a first witness at a general prime.

## Proof

Take a fixed prime Q>2 coprime to m(m²−1); the two candidate residues are distinct modulo Q. A row y not attaining its pointwise maximum (one, or two when m|y) costs at least one unit of E, so there are at most E defective rows.

For a row of the form y=mℓ with ℓ prime, the [inverse Pell classification](https://github.com/eliottcassidy2000/each-problem/blob/e07bbd3142a1b132bfc27e4ecb7aa107f0a18fe4/erdos-242/short-type-ii-complete-pell-collision-orbits.md) shows that a two-witness row can arise only from a base collision: a non-base row has y/m=L A B with A,B>1, which is composite. Its base common divisor g is 1 or ℓ. The resulting residues are exactly −1/m and −m modulo m²ℓ−1. This direction does not require p>mK²: the ordering filter can discard a divisor pair but cannot add any.

Fix a target Y and set D=mY−1 and R=lcm(D,Q). Pick a power Q^a with E+1≤Q^a<Q(E+1), allowing a=0. Choose all reduced classes mod RQ^a that are congruent to (m²)^(-1) mod R. There are Q^a of them, since Q already divides R; each is a unit. [Linnik’s theorem with exponent 5](https://arxiv.org/abs/2404.02329) gives a distinct prime ℓ in each class with ℓ≤C(RQ^a)^5. As RQ^a≤m Q² (E+1)Y, the bound Y≤c_m K^(1/5)/(E+1) ensures every row mℓ lies in [1,K], choosing c_m sufficiently small. There are at least E+1 such rows, so one is not defective. Its modulus m²ℓ−1 is divisible by both D and Q. Reducing the two possible residues modulo Q fixes which of them p can occupy, independently of the target Y, and reducing the same identity modulo D proves the assertion.

This combines the [CRT gluing of total menus](https://github.com/eliottcassidy2000/math/blob/c654d72463bc37f8d992a2d77c8c362f4d2110b4/research/erdos_straus_finite_rational_menu_rigidity_20261214.md) with a different input: only a small set of marker rows is assumed saturated, specifically those with prime quotient. The proof buys E+1 distinct markers per target instead of assuming every linking row is good.

## Small explicit prefix, m=4

Take Q=7 and E=0. For each Y≤100, compute the least prime ℓ≡16^(-1) modulo lcm(7,4Y−1). A direct sieve finds the worst case at Y=90: ℓ=45077 (class 2356 mod 2513). Thus **K≥180,308 forces a single extremal residue over all of the first 100 moduli**, irrespective of p beyond K, whenever p attains the full bound. Further direct-sieve controls: prefixes 32, 500 and 1000 require at most K=45,964, 1,329,764 and 5,767,484 respectively via this same sufficient test. These are sufficient thresholds, not minimal ones.
