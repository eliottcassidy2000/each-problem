# Exact four-runner tightness and sharp parity-cancelled safe mass

Transfer 1812, reconciled index 1548, [Oracle S526](https://github.com/eliottcassidy2000/math/commit/0a20368e696005842e49ee47d7a4fc020d7b1fe8). At threshold 1/4 with three distinct positive integer speeds, divide out common gcd. The closed safe set is finite iff the primitive speed set is {1,2,3}, in which case it is exactly {1/4,3/4}. All other primitive banks have strictly safe open intervals. Furthermore, for three odd speeds the safe mass is at least 1/18, sharp only at scaled {1,3,9}; for exactly one odd speed the mass is at least 1/12, sharp when the two even speeds have ratio 3. These are refinements of the known four-runner theorem; not a larger-order proof.

## Geometric proof of tightness

Odd speeds have complementary distances under half-period shift; even distances are unchanged. Three odd speeds are strict at t=1/2. With one odd and two even speeds, the known two-speed bound 1/3 gives both evens strictly safe at some t. Choose t or t+1/2 to make the odd safe; if exactly on a wall, perturb slightly in its safe direction.

For two odd speeds a>b and an even speed c, if c>a take t=1/2+1/(4c)+epsilon for sufficiently small positive epsilon. All three are strict. Thus assume c<a. Put c=2d, g=gcd(a,d), A=a/g, D=a/gcd(a,b), d'=d/g. Both A and D are odd, A>=3, D>1.

Consider the a-wall t=(2k+1)/(4a), k=0,...,a-1, with its half-period companion. The c phases are d'(2k+1)/(2A), a grid with step 1/A. Any c-safe point is strictly safe (quarter endpoints are impossible by parity). The b-wall condition is exactly D | (2k+1). If a c-safe wall does not satisfy that divisibility, half-shift selects b strictly safe and then perturbing makes a strict while preserving c and b.

Suppose instead that every c-safe k satisfies D | (2k+1). The c phases repeat after A k-steps. A safe grid point exists; comparing its repetitions implies D|2A, hence D|A, if g>1. If g=1 then A=a already. If the phase grid has two cyclically consecutive safe positions, the corresponding k differ by the inverse of d' modulo A, contradicting D|both odd numerators. For A>=5 the half-circle safe interval contains at least two consecutive grid positions. For A=3 and d' even the phases 0,1/3,2/3 also give two. Thus A=3 and d' odd is the only possibility, and D|A gives D=3. From gcd(a,b)=a/3 and b<a odd we obtain b=a/3=g. Since g|d, gcd(a,b,c)=1 forces b=1,a=3,c=2.

Finally, for {1,2,3}, the four sites 0,t,2t,3t would need all six mutual circular distances at least 1/4. They must be equally spaced; only t=1/4 or3/4 works. This proves the exact classification. A common gcd rescales times but not safe measure.

## Harmonic refinement

For f(x)=2*[||x||>=1/4]-1, ignoring zero-measure endpoints, f(t+1/2)=-f(t). Its Fourier coefficient for k nonzero is -2 sin(pi k/2)/(pi k), with zero mean. Orthogonality gives
R(a,b)=integral f(at)f(bt) dt = chi4(a')chi4(b')/(a'b') if both a'=a/gcd(a,b), b'=b/gcd(a,b) odd, and 0 otherwise.
Here chi4 is the real nonprincipal mod-4 character and the sum over all nonzero odd k of 1/k² is pi²/4. The product is rigorously justified in L² (or Fejer smoothing followed by bounded convergence).

If the sum of three speeds is odd, the triple product changes sign on half-period translation so its integral is zero. Expanding the three safe indicators therefore gives mass (1+R(a,b)+R(b,c)+R(a,c))/8.

One odd: only the even pair can contribute. Its reduced coprime distinct odd speeds have minimum signed coefficient -1/3, attained at ratio3. Thus sharp mass 1/12 (e.g. {1,2,6}).

Three odds: the three signs multiply to +1, so zero or two are negative. Every negative coefficient has magnitude at most 1/3; if not equal to 1/3 it is at most 1/7, since the reduced product must be 3 mod4. Unless both negative coefficients attain 1/3, their sum is at least -1/3-1/7 > -5/9. If both attain 1/3 their shared vertex must be the central speed in {u,3u,9u} (a ratio 3 on both edges with distinct speeds), and the third coefficient is +1/9. Thus the sharp minimum is (1-5/9)/8=1/18, exactly scaled {1,3,9}.

At two odd speeds and one even the triple resonance may survive. The geometric argument nevertheless proves strict positivity except at AP, where the boundary certificate replaces positive measure. Merely showing that the measure is nonnegative is tautological and does not imply a point when zero, a gap in the archive's suggested sign criterion.

## Connections
- [S522o odd-grid wall construction](https://github.com/eliottcassidy2000/proven-conjectures/commit/fc97d8de): here the same grid must meet a strict wall and exclude a second simultaneous wall; the 3-residue exceptional case is exact.
- [S525 non-AP Farey family](https://github.com/eliottcassidy2000/proven-conjectures/commit/f20baf2bd2dca5eb720ad8c3b1860365cf47b2f3): the n4 uniqueness does not extend to n=14.
- [Four-runner parity companion atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/d68306f0e1ced1497d4a281b32d8c0579ec3edb5): the half-period kills exactly the odd total degree moments, not every higher dependence.
- [Cauchy's circular-switch correlation](https://github.com/eliottcassidy2000/each-problem/commit/4ef3c9d13330a2ba20044b9d0c47f385d02aea09) is a parallel parity correlation register: pairwise or low-order moments need not capture a surviving cubic mode.
