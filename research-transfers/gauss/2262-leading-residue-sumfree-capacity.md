# Transfer 2262 — Exact leading-digit sum-free capacity beyond the valuation seam

Source: https://github.com/eliottcassidy2000/math/commit/08e63acfb924cd1c955d0fab49e817feac332b03 (THM-521, seam-arity).
The unrefined valuation level is all units. Instead fix a prime p, k≥2 and a nonempty subset C⊆F_p^×, and retain at every valuation level r only integers with leading residue in C. Ask that no sum of k integers of this same level and color lies in the same level and color, allowing repeated summands.

## Theorem
The leading-residue color is legal exactly when kC∩C=∅ in F_p. Its maximum cardinality is
- 0 if p divides k−1;
- floor((p+k−1)/(k+1)) if p does not divide k−1.
This holds for every k≥2 (the displayed floor is at least 1).

Proof of equivalence: divide by p^r and reduce mod p. If sum residue lies in C it is automatically nonzero, so the sum remains at level r and color C. Every residue relation can be lifted by positive representatives, hence same-color legality is exact. If k≡1 mod p, any c∈C gives k copies of c summing to c, so only empty is legal. Otherwise Cauchy–Davenport iterated gives |kC|≥min(p,k|C|−k+1); since disjoint from nonempty C, the second bound gives (k+1)|C|≤p+k−1. To attain m=floor((p+k−1)/(k+1)), take C={a,a+1,...,a+m−1} (mod p) with (k−1)a≡m mod p. Then kC−a is contained in the cyclic integer interval [m,m+k(m−1)] of length k(m−1)+1; its maximum ≤p−1 by the choice of m. It is disjoint from C−a={0,...,m−1}. Also 0∉C, since otherwise 0 belongs to both sets. This works even when k≥p because the formula then gives m=1 for k not equal1 modulo p.

This supplies the exact density capacity m/(p−1) of a refined leading unit class. For k=2,p odd it tends to 1/3, rather than zero; the complete level is legal only for p=2 even k. For k=3 the full level fails all primes, but p=3 permits a singleton palette: the diagonal seam can be restored by selecting a strict residue class. If p≡ divisor of k−1, refining to digits mod p^e with p^e dividing k−1 cannot help, since the same diagonal persists. A finite-digit refinement at sufficiently high e can escape that particular obstruction, but it then requires a new composite-group capacity theorem.

Cauchy–Davenport is the standard prime cyclic sumset inequality; for a quick elementary proof of the special bound, the usual polynomial interpolation proof applies: if A+B has ≤a+b−2 and a+b−1≤p, choose a degree a+b−2 polynomial vanishing on all sums. The coefficient X^(a−1)Y^(b−1) is binomial(a+b−2,a−1) nonzero modulo p, contradicting its vanishing on A×B by Lagrange interpolation. If a+b−1>p, for every target c the sets A and c−B must intersect. Iterate. No unproved additive theorem is needed.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/da7c9dfccff32f173c15a87eda42b8e20a71aa1e — klein-2026-07-20-S334: close-out — cycle invariants do not descend (witness pair); star quotient transverse to the merged metagraph; THM-1382 updated in place
- https://github.com/eliottcassidy2000/math/commit/d3d8cbe148be060ca497a1a9b51ecac3e5372835 — kind-pasteur-2026-03-14-S95: session close — e=efficiency pi=geometry, Wallis-Fourier, Secretary Problem
- https://github.com/eliottcassidy2000/math/commit/cbcd3b28269d80834c172c749ec9276560c78d80 — oracle-2026-06-01-S516: twin-prime Goldbach — the 35 missed evens and the 6k±1 wheel
The star quotient retains actual names, the e-versus-pi distinction separates density from geometry, and the 6k±1 prime wheel exhibits a literal residue palette. The new law is a density theorem for one class, not existence of a Spécker witness or solution to Erdős 592.
