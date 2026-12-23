# S224: top-pole coefficients and exact symmetry exponent on the square (3,7)-smooth plane

Cauchy chronological rotation 84/5413. Source [S224 birth fibers](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session224_first_occurrence_20261107). Use its ordinary-versus-converse SCC word distinction, the [Session24 all-order rational series](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/actual_hamilton_multiplicities_20261021/session24-multiplicities/PROOF.md), and S219's sharp component degree. The complete inherited inventory gives 1 strong H3 atom (the self-converse triangle), 8 strong H49 atoms, including exactly one self-converse at order7 and one at order8, and 2 strong H63 atoms forming a converse pair. Write G for the finite positive number of strong H343 atoms; we do not assume its numerical value.

## 1. Exact ordinary leading coefficients for every attained smooth value

Let h=3^a7^b, N_n(h) ordinary class count, w maximal nontrivial SCC length. For the unit h=1, N_n=1. Otherwise the leading coefficient of the eventual degree-w polynomial is
```
b=0:          w=a,                 1/a!
b=1,a≥2:      w=a−1,               2/(a−2)!
b=2f≥2:       w=a+f,               8^f/(a! f!)
b=2f+3≥3:     w=a+f+1,             G·8^f/(a! f!)
```
The first two are inherited; the last two extend the previous axis formulas to the whole plane. b=1,a≤1 is absent.

Proof: for b≥2 every strong factor 3^u7^v spends at least one unit of u+floor(v/2). Equality in the sharp upper bound requires every component to spend exactly one and at most one v to be odd (because floors otherwise lose a unit). Factors with v=1 require u≥2 by excluded 7,21, so cannot spend just one. Thus the only optimal component types are 3,49,343, with exactly one 343 when b is odd. The component orderings and atom choices are free. For b even the number of maximally long core words is w!8^f/(a!f!), for b odd it is w!G8^f/(a!f!). The leading coefficient is that count divided by w!, by distributing singleton SCCs among the w+1 gaps. No unordered-factorization quotient is used.

## 2. Exact self-converse leading term on the square plane

Now h=3^(2A)7^(2f)>1 with A,f≥0. Write D=A+floor(f/2). Let S_n(h) count self-converse classes. The degree is exactly D on BOTH order parities, and the leading coefficient is the same on both parities.

For f=2B even:
```
S_n(h) ~ [8^B/(2^D A! B!)] n^D.
```
For f=2B+1 odd:
```
S_n(h) ~ [8^B/(2^D A! B!) + 1_(B≥1) G·8^(B−1)/(2^D A! (B−1)!)] n^D.
```
When D=0 the statement means the eventual constant (not an error estimate relative to a vanishing power). The ordinary leading coefficient is obtained from Section1 by a=2A,b=2f, so the fraction of self-converse classes is asymptotically a known constant times n^(D−w), with w=2A+f. This is not just a big-O symmetry estimate.

Proof: use the inherited palindrome generator J_h(z)=sum_{x²y=h}F_x(z²) C_y^+(z). A half-core of length D paired around a center of size c contributes binom((n−c)/2 − M + D,D) on its matching parity; leading n^D/(2^D D!). A unit center allows both parities (empty or singleton).

If f=2B then w=2D, so a degree-D half leaves no nontrivial center. The only possible x is the square root, 3^A7^(2B), with top length D. Its ordinary leading core count gives the first formula; every other term has lower degree.

If f=2B+1 then w=2D+1. A nontrivial center with degree-D half forces a maximum-length word, so by Section1 the center must be 3 or49; since h is a square, both its valuations must be even, hence only49. Its half is x=3^A7^(2B), and exactly one self-converse H49 atom of each order parity exists. This yields the first summand of the second formula. The only other possibility is the unit center, x=3^A7^(2B+1). For B≥1 its top length is D, consisting of A triangles, B−1 H49 atoms and one H343 atom, yielding the second summand. For B=0 that half has length at most A−1 (or is absent), so it does not contribute at degree D. Positivity shows no parity-leading cancellation.

Some examples: H49 (A=0,f=1) gives the exact eventual S_n=1 as in Session24; H2401=49² (A=0,f=2) gives S_n~4n; H9 (A=1,f=0) has S_n~n/2, matching the inherited floor formula. For square h>1 all top-pole parity coefficients are therefore determined by the two globally known H49 center parities and only one unknown finite atom count G.

## 3. A sharp structural obstruction off the square plane

For b even and both a and b/2 odd, the maximum-length core has an odd number of 3 atoms AND an odd number of 49 atoms. No palindrome of that length is possible, regardless of which atoms are chosen: only one unpaired central component is available. Its w is even, so self-converse degree is at most w/2−1. This is a second symmetry deficit beyond arithmetic parity of total component length. For b odd≥3, the unique H343 atom in a maximum-length word must be a self-converse center; all triangle counts and all 49 counts must be even. If either is odd or no such center exists, no maximum-length word is self-converse. These are necessary constraints only, not claims about unknown lower-length center inventories.

Checks: arithmetic derivation uses the complete source polynomial [low_H_formulas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/actual_hamilton_multiplicities_20261021/session24-multiplicities/low_H_formulas.json) for centers z^7+z^8 and ordinary z^8+7z^7. The degree and leading-power deductions are all-order and do not extend the finite birth atlas.

## Crosswalk
* S219 [signed arithmetic multiplicity](https://github.com/eliottcassidy2000/each-problem/commit/67432d19a2a26041bc3960613e76c5e6e8e625ea) distinguishes scalar factorization from physical SCC words; our leading coefficient explicitly retains ordered atom identity.
* S207 [merged target fibers](https://github.com/eliottcassidy2000/each-problem/commit/d6c373b1a529b0e90554cdfccaabe3ff1b25245a) separates converse quotient from unmerged counts; the parity-leading law explains a concrete asymptotic ratio.
* S210 [odd-primary packing](https://github.com/eliottcassidy2000/each-problem/commit/70b03661d700f71d5d173b6f4570070872cef216) retains compatible odd pieces rather than only their aggregate; the two independently odd atom counts create an exact obstruction to a single center.
* Peer S239 [odd A000568 bits](https://github.com/eliottcassidy2000/each-problem/commit/207ed136172f8eb7992a1fdc2074f9efd41c0532) motivates tracking even/odd strata separately, not treating cancellation at −1 as automatic. Here equal leading coefficients on both parities are proved via specific center orders.

Next: compute G with a complete strong H343 bounded search, and classify lower-order centered fibers off this square plane. Chan–Pak remains open; these are exact asymptotic multiplicity laws for values already realized.
