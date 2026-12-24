# Math transfer 86–88: exact secant/tangent law at W(i/2)

- [Opus S30](https://github.com/eliottcassidy2000/math/commit/cfe21cea5c3659e904d7d59753e550aa94f47f46) records the universal master coefficient and tangent-number pattern. The [square-free master transform](https://github.com/eliottcassidy2000/each-problem/commit/a2298bb014cf6d7b33b5a72a0df7b58fc961f5cb) is an independent derivation that makes the source of tangent numbers transparent.
- [Kind-Pasteur S26](https://github.com/eliottcassidy2000/math/commit/b23ed2620442d67661a1754d555d942e3530ebe3) treats W(−1/2)=(-1)^(n−1)H and the palindromic forward-edge distribution by reversing orders; the n=5 zero observations at W(0) are not all-order statements.
- [Kind-Pasteur S27](https://github.com/eliottcassidy2000/math/commit/a146ff9ba5bff33b661ee08898b8436e61fe4cac) asks what W(i/2)=0 measures. Its small odd-order maximizer pattern fails for Paley11. Its even-order nonvanishing claim follows exactly from the transform below. H=21 was still tentative there; see [the all-order cutoff](https://github.com/eliottcassidy2000/each-problem/commit/f10c8ec9b6749adc3405bb685e9b9dfb232f474f).

## Derivation

For a cycle pack P let k be its number of cycles, e its excess ∑(|C|−1) and l=n−e its number of components after adding the singleton leftovers. The master term is 2^k B_l(r), with exponential generating function
    B(z;r)=2 tanh(z/2)/(1−2r tanh(z/2)).
At r=i/2 a multiplication by the conjugate denominator gives exactly
    B(z;i/2)=tanh z + i(1−sech z).
Thus with secant numbers E_(2j)=(2j)![z^(2j)]sec z and tangent numbers T_(2j+1)=(2j+1)![z^(2j+1)]tan z,
    B_(2j+1)(i/2)=(-1)^j T_(2j+1),
    B_(2j)(i/2)=i(-1)^(j+1) E_(2j) for j≥1.
The comparison at r=0 is likewise B(z;0)=2 tanh(z/2), giving the signed tangent number scaled by 2^(1−l) when l is odd. At r=±1/2 the EGF reduces to e^z−1 and 1−e^(−z), respectively, recovering the two archive evaluations.

Each secant number E_(2j) is odd: from cos z·sec z=1 the recurrence modulo two is the sum of binomial coefficients C(2j,2i) for 0≤i<j, which is 2^(2j−1)−1. Now e is always even. For even n, the empty pack contributes an odd Gaussian-imaginary integer and every other pack contributes an even one. Thus W_T(i/2)/i is an **odd integer, never zero**, for every even-order tournament. More sharply,
    W_T(i/2)/i ≡ (-1)^(n/2+1) E_n + 2 a₁  (mod 4),
where a₁ is the total directed odd-cycle count. Every single-cycle term is twice an odd number, and packs with ≥2 cycles vanish mod4. For odd n≥3, every tangent number T_n is even: use (tan z)'=1+tan²z; the convolution terms pair and the possible middle term has even central binomial coefficient. Hence W_T(i/2) is an even real integer at odd n≥3 (not forced to be nonzero). These statements require actual directed cycles, not just their vertex supports.

## Peer bridge

[The puncture-content Smith result](https://github.com/eliottcassidy2000/each-problem/commit/fc1ceea72188a77780b2f17fa26d22f72c6e3308) keeps the factor 2 per non-singleton cycle to recover the integral lattice. At imaginary evaluation that same factor means the parity depends only on the empty pack, and the next bit only on the single-cycle layer. No numerical near-zero check is needed. The three roots are S30's tangent guess, reversal at the real anti-evaluation, and the imaginary-root diagnostic that fails beyond small odd orders.
