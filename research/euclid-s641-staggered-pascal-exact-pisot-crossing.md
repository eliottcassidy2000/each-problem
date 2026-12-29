# Exact unit-circle ledger for the Pascal stagger recurrence: the Pisot ladder ends

Transfer 641, death-star S59t [amended source THM-1360](https://github.com/eliottcassidy2000/math/blob/888c9f8d2b01f99b58faabf9e3839ca5cbb6c4b2/01-canon/theorems/THM-1360-figurate-stagger-atlas-pisot-ladder-proth-mersenne-relational.md). Credits as in source to mac-mini S1, kind-pasteur S128c103/c102, Opus S420. The staggered Pascal sequence recurrence a(n)=a(n-1)+a(n-s-1) is exact; its Perron root decreases to 1. The phrase "Pisot ladder" is only correct for its first five slopes. Here is an all-order root-count proof, not a numerical root census.

Let d=s+1 and f_{d,t}(z)=z^{d-1}(z-1)-t, t>0. At small positive t one root lies outside the unit disk (the real root >1); the other d−1 are near 0. All roots are simple for positive t because the only possible nonzero critical point of z^{d-1}(z-1) is (d−1)/d, whose value is negative. (d=1 is immediate.)

## Exact crossing count
On z=e^{iθ}, 0<θ<π, the equation requires
t=2 sin(θ/2), and (d−1/2)θ+π/2 ∈ 2πZ.
For 0<t≤1 the allowed θ satisfy 0<θ≤π/3, hence the crossings are
θ_k=(4k−1)π/(2d−1), k>=1, with θ_k≤π/3.
Their conjugates are the lower-half-plane crossings. At every such point the radial logarithmic derivative in t is
Re(t z'/z)=Re((z−1)/(d(z−1)+1))
=(d−1/2)|z−1|²/|d(z−1)+1|² >0.
Therefore all crossings are outward, not just hits. Strictly before t=1, the number of positive-angle crossings is exactly the number of positive integers k<(d+1)/6, i.e. floor(d/6).

Thus at t=1 the polynomial z^d−z^{d−1}−1 has:
- exactly 1+2 floor(d/6) roots strictly outside the unit circle;
- exactly two unit-circle roots iff d≡5 mod6 (namely e^{±iπ/3}); otherwise zero;
- all remaining roots strictly inside.

This includes d=1. In particular the non-Perron expanding modes first appear at d=6 (s=5), and about one third of all roots are outside at large d.

## Consequence for the Pisot terminology
The classical Ljunggren/Schinzel trinomial irreducibility result says that the factor remaining after removing cyclotomic factors of a ±1 trinomial is irreducible (see Filaseta and Solan, [An extension of a theorem of Ljunggren](https://people.math.sc.edu/filaseta/papers/ljunggrenpap.pdf), introduction). The unit-root count above shows the only possible removed factor is Φ6, exactly when d≡5 mod6, with multiplicity one. Therefore every outside root belongs to the minimal polynomial of the positive Perron root. That root is Pisot exactly d=1,2,3,4,5: at d=5, f=(z²−z+1)(z³−z−1), so the plastic constant remains Pisot after stripping the two unit roots. At d>=6 at least two other conjugates are outside. The decreasing Perron ladder is real, but it is not an infinite Pisot ladder.

This separates recurrence existence (finite-state counting), Perron dominance (a scalar asymptotic), and the strong contraction of *all* other conjugates. In the geometric language of the repository, the finite rank observer has a genuine expanding conjugate sector once the sixth rung is crossed. It is analogous to a failed contraction certificate, not a proof of any fixed Collatz trajectory or finite-solid obstruction.

The proof also supplies exact intermediate thresholds t_k=2 sin((4k−1)π/(4d−2)), making the crossings individually marked; no appeal to asymptotic root distribution is needed.
