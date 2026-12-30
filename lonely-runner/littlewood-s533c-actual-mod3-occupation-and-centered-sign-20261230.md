# The actual mod-3 channel occupation law at six runners

Transfer 1822, reconciled index1558, [Oracle S533c](https://github.com/eliottcassidy2000/math/commit/e6f24757cd18f1040ca4fec861c9ae83816d721a). The full-support residue gate is exact, but the archived inference from supported frequencies to nonzero centered moment is false. Here is the literal physical channel formula, an unconditional positive mass bound for the two-active class, and exact examples showing all three signs at the same ordered mod-6 pattern.

Take five distinct positive integer speeds (six sites including observer), divided by common gcd, threshold h=1/6. Write f=1[||t||>=1/6], g=3(f-2/3), so g=1 on safe, -2 on bad. A speed is active if nonzero mod3, inert if divisible by3. Write inert speeds 3c_i.

## 1. The physical occupation formula

Group times into orbits t+j/3, j=0,1,2 and identify them by u=3t mod1. At each active speed a there is exactly one bad shift a.e.: the three phases are a permuted equally spaced triple, and the danger interval has width1/3. Ignoring tie boundaries (measure zero), its bad shift index is

    b_a(u) = -a^(-1) round(a u) mod3,

because |a(u+j)/3-integer|<1/6 iff the nearest integer to au equals -aj mod3. Inert flags depend only on u, not on the shift. Let m_j(u) be the number of active speeds whose bad shift is j, and B(u) the set of occupied bad shifts. Then exact orbit averaging yields

    safe mass = integral_0^1 [ (3-|B(u)|)/3 ] product_inert f(c_i u) du;
    full centered moment = 3^(-5) integral_0^1 [ sum_j (-2)^m_j(u)/3 ] product_inert g(c_i u) du.

The first is an actual common safe-phase compiler; the second is precisely the full-support covering contribution (integral of product(f(vt)-2/3)). They are not the same statistic. The expressions are periodic in u even though the shift names rotate globally as u changes by1, since every b_a changes by the same amount.

If there is one active runner the centered product orbit factor is (−2+1+1)/3=0 and the safe mass factors by 2/3. This is the [all-order support and independence gate](https://github.com/eliottcassidy2000/proven-conjectures/commit/0ffe39dc4e14f3578244634e8c2cfad4e3b43ca6) in physical coordinates.

If there are two active a,b the orbit factor is 2 if they select the same bad shift and -1 otherwise. Thus

    full centered moment = 3^(-5) integral (3*1[b_a=b_b]-1) product_three_inert g(c_i u) du.

The safe orbit fraction is 2/3 for coincidence and 1/3 for different bad shifts. In particular, a safe inert core always admits a safe phase for both active runners, without any assumption of independent bad shifts.

## 2. Sharp pair guard and positive-mass theorem for two active speeds

For two distinct positive speeds, normalize A<B by their gcd. Each danger set at threshold1/6 has measure1/3. Its pair intersection is at least 1/15, with equality exactly at normalized ratio1:5.

Indeed Fourier expansion of danger indicators gives 1/9 plus the pair resonance. Its absolute correction is at most

    (3/(4 pi² AB)) sum_{k!=0,3 not dividing k} 1/k² = 2/(9AB)

because the coefficient sine is zero at multiples of3, otherwise magnitude sqrt3/2. If AB>=6 the lower bound is >=2/27>1/15. For AB<6 the only distinct coprime pairs are (1,2),(1,3),(1,4),(1,5), whose exact intersection masses are respectively 1/6,1/9,1/12,1/15. This can be read directly from the [two-speed interval theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/d3c4dfe2e8a4a6054884f13e9cd4307532835fb5) or by the elementary endpoint sweep. This proves sharpness.

The three inert speeds' danger union has measure at most 1 minus the overlap of any two of them, by inclusion of the third danger set of mass1/3. Hence their safe mass is at least1/15. Combining with the at-least-one-unoccupied-shift theorem yields the explicit unconditional bound

    safe mass >= 1/45

on all normalized five-speed banks with exactly two active speeds modulo3. This is a uniform strict positivity assertion, not merely a nonnegative-measure identity; no claim that the full bound is sharp. It covers an infinite genuine n6 two-active lane, without resolving all banks.

## 3. Identical modular state, three different actual signs

For three distinct primitive banks with ordered residues [1,3,0,1,0] modulo 6, the full centered moment has respectively positive, zero and negative values:

| speeds | exact full centered moment |
|---|---:|
| 1,3,6,7,12 | +1/3402 |
| 1,3,6,7,18 | 0 |
| 1,3,6,13,18 | -5/2106 |

All have two active speeds and hence supported full exact resonances by the mod3 criterion. The moment values follow from an exact interval sweep: use L=lcm(6v_i), split at danger endpoints (6k+1)L/(6v_i) and (6k+5)L/(6v_i), and integrate the integer product of the five g's. The signed numerators in these three cases are respectively 36, 0, -810 at periods L=504,756,1404, so divide by 3^5 L. This is a direct verification, not a bounded frequency cutoff. It disproves both "support exists iff centered moment nonzero" and "ordered mod6 speed residues determine the debt sign". The complete occupation process in u, not just its unmarked residue histogram, is required.

An exact sweep over 11,301 primitive distinct banks in the limited box [1,19] with at least two active speeds found the displayed examples; only three explicit witnesses are needed for the logical conclusion.

Three archive links: [S529b hexagon lattice](https://github.com/eliottcassidy2000/proven-conjectures/commit/7382ee316deaef5ec58e3d849a8c56c69c2e7489), [S531 modular support and valuation peeling](https://github.com/eliottcassidy2000/proven-conjectures/commit/0ffe39dc4e14f3578244634e8c2cfad4e3b43ca6), [Gauss folded pair wall](https://github.com/eliottcassidy2000/each-problem/commit/026a86a6d2b3a9d006c9ac596990165e6877f188). The same one-shift-per-active-runner idea is a literal ternary channel and a concrete analogy to named 2-adic/3-adic Collatz states; the relation alone proves no Collatz convergence.

No unrestricted higher-runner conjecture is asserted. The positive bound and the support-versus-actual-moment distinction are exact.

## 4. Improved three-inert-core bound (independent audit refinement)

Among any three distinct inert-core speeds at least one pair has danger overlap >=1/10. For normalized coprime A<B with AB>=20, the Fourier bound in section2 proves this. For AB<20, using the exact pair integral leaves exactly four ratios B/A with overlap<1/10: 4,5,11,17, with respective overlaps 1/12,1/15,1/11,5/51. If all three pairs of an increasing triple were below 1/10, the largest-to-smallest ratio would be a product of two ratios in that set, but no such product belongs to it (minimum product16 and the only permitted ratio >=16 is17). Contradiction. Hence the inert-core safe mass is >=1/10 and the two-active five-speed safe mass is actually **>=1/30**, strengthening the earlier bound. Equality is not claimed for the full bank.

Independent arithmetic_bridges audit verified every orbit formula, the three exact sign examples (uniform midpoint grids of lengths 504,756,1404), and supplied this sharper three-core bound.
