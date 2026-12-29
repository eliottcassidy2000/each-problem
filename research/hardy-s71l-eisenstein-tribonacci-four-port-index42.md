# Transfer S71l: Eisenstein/tribonacci observer index 42 and sharp ascent-norm loss

Source [opus S71l](https://github.com/eliottcassidy2000/math/commit/ce6c491aedaa091d164e0bc86229669c0ed8622f) and its [Eisenstein ascent script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/eisenstein_F_polynomial.py). Separate the ascent polynomial F_T(x)=sum over directed Hamilton paths x^(number of ascending steps in the named labeling), from independence polynomials of odd-cycle conflict graphs. One cannot combine the evaluations of different polynomials without a map. The following statements use a single named integer polynomial.

## 1. Exact integral four-port observer
Let tau be the real root of f=x³−x²−x−1 and omega a primitive cube root of unity with g=x²+x+1. Since
f=(x−2)g+1,
these two polynomial ideals are comaximal over Z, not merely over Q. Their resultant is 1. Thus there is **no** nonzero unital ring in which the two relations hold on the same element, in any characteristic. In particular the archived suggestion of a specialization tau↦omega killing a component has no ring-homomorphism realization.

For any integer polynomial P, write A=P mod f (degree<3), B=P mod g (degree<2), h=P(1), b=P(2). The exact simultaneous image consists of all (h,b,A,B) satisfying just
h ≡ A(1) mod2, h ≡ B(1) mod3, b ≡ B(2) mod7.
Necessity: f(1)=−2, g(1)=3, f(2)=1, g(2)=7.

For sufficiency, set P0=A+f*((B−A) mod g). This is the unique degree<5 polynomial with the two algebraic evaluations. Then P0(1) satisfies the first two congruences, P0(2) the third. We may add fg Q, with Q linear integral chosen by Q(1)=(h−P0(1))/(-6), Q(2)=(b−P0(2))/7. Both are integers by the assumed congruences, and there is a unique integral affine polynomial taking two prescribed values at 1 and 2 (their gap is 1). Thus every compatible bank is realized by a unique degree<7 polynomial; all lifts differ by multiples of (x−1)(x−2)fg.

The map on the seven-dimensional integral coefficient lattice has Smith list (1,1,1,1,1,1,42): its cokernel is Z/2×Z/3×Z/7, since the three independent congruences are surjective (h adjusts mod2 and3 independently; b adjusts mod7). This is a literal 42, not a numerological product. Dropping the h port leaves index 7; dropping b leaves index 6; keeping only the two algebraic ports has index 1. The 7 resides exactly in the Eisenstein comparison with ordinary binary evaluation 2, never in the tau–omega comparison. The real norm does not supply an additional algebraic evaluation.

## 2. Sharp information retained by the Eisenstein Hamilton ascent norm
With G_j = sum_{k≡j mod3} [x^k]F_T, put a=G0−G2,b'=G1−G2. Then F_T(omega)=a+b'omega and its actual norm is N=a²−ab'+b'² (the positive-sign formula uses a−b'omega). Since H=G0+G1+G2, H≡a+b' mod3 and
N ≡ H² mod3.
As H is odd by Rédei, the full Eisenstein element determines H mod6. The norm determines whether 3 divides H, but not which nonzero residue mod3.

Sharpness on actual labeled tournaments: index the unordered pairs lexicographically on vertices 0..n−1; bit1 means lower→higher. At n=5, masks 71 and152 have ascent rows (0,2,7,0,0) and (0,4,9,2,0), both giving −7−5omega, norm39, but H=9 and15. Hence no larger universal congruence modulus not dividing 6 can be determined even by the full element. At n=4 masks 0 and18 give (1,0,0,0) and (1,2,2,0), both norm1 but H=1 and5, proving norm loses the nonzero mod-three sign. At n=5 masks 28 and44 give (0,7,4,0,0) and (1,8,4,0,0), norm37 and H=11,13. Thus no nontrivial residue mod any integer >2 is universally read from the norm alone. The condition 3|H is a divisibility test, not a residue test.

All failures extend to every larger n by adding high-labeled singleton blocks in an ordered transitive join: every directed HP visits the old block then the new singleton tail in increasing order, so F is multiplied by x^r and H unchanged. At omega this is a unit rotation, preserving element equality and norm equality.

The converse acts by F_(T^op)(x)=x^(n−1)F_T(x^−1), hence the exact Eisenstein reflection is z↦omega^(n−1) conjugate(z), not one fixed coordinate swap at all n. Norm is unchanged.

## Replay
Exhaustive all 33,866 labeled boards n2..6, counting actual Hamilton paths over all permutations and reading every ascent coefficient. At n2,3 norm determines H; first norm collision order4. Full Eisenstein element determines H through4, first actual failure at5. Distinct element counts n2..6: 2,5,16,116,1175. Independently reconstructed 10,000 integer polynomial banks of degrees 0..20 and coefficients -50..50 by the exact formula in section1, verifying all four evaluations by integer polynomial reduction.

## Scope and three roots
[Tribonacci base source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/tribonacci_base_tournament.py), [Eisenstein ascent script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/eisenstein_F_polynomial.py), [Eulerian Worpitzky ascent source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/eulerian_worpitzky_H.py). The archive also mixes I(K3,x)=1+3x with x²+x+1, equal at x=2 but **not** at tau. Thus the proposed pure tribonacci-power independence-polynomial interpretation does not follow. Weil's exact [graded Hamilton type deck](https://github.com/eliottcassidy2000/each-problem/commit/17e5114881ca96c0b98af33181e1cdb750f98db2) keeps all cut-composition data; the ascent norm loses even H, as witnessed here. The 42-index theorem is about unrestricted integer coefficient banks, not a claim that every bank is a realizable tournament polynomial. No Chan–Pak conclusion.
