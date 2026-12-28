# C004: reciprocal phase, the split seam, and the profinite prime/Collatz boundary

Source coverage: owner-supplied mathematical conversation lines 1501–2000, full chunk read, SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. Extracted abstract problem: encode the natural numbers on the compressed reciprocal-angle loop, preserve arithmetic and distinguish numerical position from the return sheet. No psychological inference is made.

## 1. The seam must split

Write z_n=-exp(2 pi i/n). Then z_1=lim z_n=-1, and the other positive integers are distinct. Multiplication of positive-integer labels cannot extend continuously to this actual closed subset of the circle while preserving the labels' operation: fix m>1. The sequence z_n approaches z_1 but the products z_nm approach z_1, whereas z_1 times z_m must equal z_m. The same obstruction holds for addition, since z_(n+m) approaches z_1 but 1+m has a different image.

Separate the initial point 1 from the endpoint infinity. K=N_(>0) union {infinity}, with the topology induced by 1/n in [0,1] and 1/infinity=0, is the smallest Hausdorff split of this seam preserving the entire ordinal coordinate. Both positive-integer addition and multiplication extend continuously, with infinity absorbing for either operation, since every other value is at least 1. In reciprocal coordinates they are xy/(x+y) (continuously zero at (0,0)) and xy. This is an arithmetic compactification, distinct from a finite-sheet root cover.

## 2. Exactly the finite height quotients survive without another sheet

Every continuous finite discrete quotient of K that respects addition on positive integers is a saturated threshold quotient: it is injective below some h and identifies every integer >=h and infinity. Indeed continuity at infinity puts a tail into one class. If i<j are ever identified, then by additive translation every i+t is identified with j+t, and every k>=i reaches the tail by repeated addition of j-i. Thus all k>=i have the tail class. Taking the first such member proves the classification. Conversely q_h(n)=min(n,h) is additive and multiplicative into the saturated operations q_h(a+b), q_h(ab). These quotients form an inverse limit recovering K.

No nontrivial reduction modulo m is continuous at infinity in K. The finite height observer cannot simultaneously serve as the exact modular clock.

## 3. Minimal simultaneous ordinal/modular compactification

Let Zhat=lim Z/m be the profinite integer ring. Embed positive integers as (1/n,n) in K times Zhat, using reciprocal coordinates in the first factor. The closure X is exactly the union of the original discrete integer points and {0} times all of Zhat. To see the latter, any basic neighborhood of a boundary residue fixes a compatible finite system of congruences; CRT gives an infinite progression in that cylinder, with arbitrarily large positive integers. There are no new finite-height points.

On X, the reciprocal formulas above and coordinatewise profinite addition/multiplication give continuous operations. Every compact Hausdorff compactification of the positive integers carrying the reciprocal-height map and all continuous residue maps factors continuously and surjectively onto X: combine the maps into the product, use density and compatibility of residue maps, and compactness. This is the minimal joint observer in the sense of compactification factors, not a finite-bit implementation or a claim of minimal algebraic presentation.

## 4. Prime geometry at the separated boundary

Using the classical Dirichlet theorem for reduced residue classes, the boundary closure of the positive prime points is exactly {0} times Zhat^times. If a boundary residue is not a unit, some finite prime modulus is zero; that cylinder contains at most one positive prime, which cannot converge to infinity. Conversely a unit residue gives a reduced class on any finite modulus, with arbitrarily large primes by Dirichlet. The composite boundary closure is ALL {0} times Zhat: in any residue class a mod m, choose a prime q coprime to m and any arbitrarily large b>=2 in class q^-1 a mod m; qb is composite in the target class.

Consequently the boundary traces of primes and composites intersect precisely on the full profinite unit group. Even retaining every fixed finite modular multiplication table and the exact compactified height cannot make the prime indicator continuous at a unit boundary point. This does not mean the entire residue vector of a finite integer fails to determine primality. It says finite-resolution local tests have no stable limiting yes/no decision there. No additional use of Dirichlet beyond its standard assertion is required.

## 5. The ordinary Collatz boundary is exact, but not an actual escape

For shortcut T(n)=n/2 when n even, (3n+1)/2 when n odd, define the same operation on Zhat. Parity is clopen; multiplication by 2 is a homeomorphism from Zhat onto 2 Zhat, so the indicated division is unique and continuous on each branch. Since T(n)>=n/2 at every positive n, T extends continuously to X by applying its profinite rule at boundary points and T to the literal integers.

For every k and any finite k-bit parity itinerary, exactly one residue mod 2^k realizes it. Inductively both parity branch maps send their input residue classes at precision k+1 bijectively to the lower-precision output residues; odd uses the invertible factor 3. Nested residues give one Z2 point per infinite tape. The profinite boundary therefore contains all infinite parity tapes (choose arbitrary other prime-adic coordinates). In particular the all-odd tape belongs to a boundary point with 2-adic coordinate -1, and other coordinates can also all equal -1, yielding a fixed boundary point. For each finite length k there is a literal positive seed 2^k-1 realizing the prefix; no actual positive integer realizes the infinite all-odd tape, which would require n congruent -1 mod 2^k for all k. This makes an explicit topological distinction between unbounded simulated computational histories and a single integer counterexample. The compactification contains artificial recurrent orbits, including -1, and does not establish ordinary Collatz universality, divergence, or termination.

## Finite replay and connections

600,000 exact saturated quotient addition/multiplication checks for h<=30 and a,b<=100; composite construction checked all 5,049 residues for moduli 2..100, with a prime witness for all 3,043 reduced classes in that range. The boundary proof is all-modulus, not extrapolated from those checks.

* [TCPC clock digraphs](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/procgen_tcpc_20261001_tournament_clock_prime_collatz.md): power-residue charts have a compatible inverse-limit boundary, but the literal Collatz height fixes an extra coordinate.
* [24/25 first-prime mesh](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/rh_twenty_four_twenty_five_transfer_atlas_20261209.md): this uses actual first-prime knots and their absolute heights; not merely unit-circle residues.
* [19/37 harmonic sandwich ray](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/chanpak_prime_geometry_harmonic_19_37_20261208/README.md): modular admissibility and physical realization are different, as witnessed by composite ray terms.
* [Euclid all-modulus displacement](https://github.com/eliottcassidy2000/each-problem/commit/fb3f5fca642bb0e2873ab0620ddf58bdd5c5c672): the unit-group compatibility constraints are genuinely additional boundary information, yet both prime and composite points approach all unit residues.

Next: to encode literal trajectories inside this compactification, a proof needs a quantitative height-to-residue coupling beyond continuity. One testable question: which allowed finite parity programs force a uniform bound on the minimum positive representative relative to its precision, under a simultaneous return-height guard? This is the actual missing numerical input, not another boundary label.
