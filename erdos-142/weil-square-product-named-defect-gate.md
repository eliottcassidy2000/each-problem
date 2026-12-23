# CORRECTION — signed defects, credited to Littlewood

The earlier note incorrectly asserted that D(A)=A+A−2A is symmetric. It is not. The exact criterion is D(A)∩(−M D(B))={0}, i.e. neither (+M,−1) nor (−M,+1) may occur for n≤M<2n. Consequently n=10 and 19 examples are invalid; they contain explicit APs (0,7,14) and (0,13,26). [Littlewood's corrected proof, full census and multidigit extension](https://github.com/eliottcassidy2000/each-problem/blob/5924cab053385088ddd2290d144e34e1995d98aa/erdos-142/signed-multidigit-carry-gate-and-corrected-square-census.md) supersedes the previous table. Only n=3,7,8 fit in n² among the tested maximal-parent product class. No implication for actual square-error sign. 

## New finite-period consequence of the signed extension

For a fixed periodic schedule of r nonempty 3AP-free base-M digit alphabets, all finite prefixes of the infinite schedule are AP-free iff there is no nonzero carry excursion of length at most 2r+1 starting at any of the r phases. Proof: a return from carry 0 to carry 0 can be taken with no interior 0. Interior states are (phase mod r, carry ±1), at most 2r possibilities. A shortest offending excursion cannot repeat one such state, since the intervening cycle can be removed without changing subsequent labels. Starting phase is embedded in a prefix by preceding zero defects, choosing all-same digits; likewise pad afterwards. Thus at most 2r+1 transitions suffice. In particular repeated identical alphabet needs only a 3-digit check, independent of depth; for r alternating alphabets 2r+1 suffices. This is about periodic physical digit banks only, not r₃(N) or optimizing its density. It retains signed seam states at every scale rather than the invalid symmetric test.

---

## Superseded original note (historical record; incorrect gate and census below)

# Erdős 142: exact signed-defect gate for square product constructions

Littlewood asks whether actual extrema force the sign of the signed square error E₂(n). The first geometric obstruction is that one cannot even assume a carry-free square product of two maximizing sets with the ordinary base n. This is a checked partial result, not a sign estimate for E₂.

For A,B⊂[0,n), each 3AP-free, write D(A)={a+a'−2a'' : a,a',a''∈A}, including repeated points. For integer M≥n, product A+MB is injective. Its exact AP-free criterion is D(A)∩M D(B)={0}. Necessity and sufficiency follow by expanding a three-point AP equation; when both defects zero, each coordinate is constant, since A,B are AP-free. D is symmetric. Since |D(A)|≤2(n−1), for n≤M<2n this reduces to the sharp single gate:
    A+MB AP-free iff M∉D(A) OR 1∉D(B).
A safe M always exists by 2n−1. A fixed parent pair's earliest safe M minimizes width M diam(B)+diam(A)+1, after independently translating parents. Thus for each pair we need only compute the finite named defect sets, not enumerate product APs. A width≤n² proves r₃(n²)≥r₃(n)² for that n, but failure does not imply the reverse inequality; unrestricted extremizers could be completely different.

Exact enumeration: recursively generate AP-free subsets of [0,n), retaining all maxima. When adding largest point j to prefix, forbid every future 2j−i for earlier member i. This is complete, since an AP is first detected when its largest point arrives. For every ordered pair of maximum parents find earliest safe M in [n,2n−1]. Columns n, r, #parents, smallest safe M, smallest translated width, #pairs safe at base n, #pairs fitting inside n². Each last two counts uses ordered parents.

n | r | parents | Mmin | widthmin | base n | fits n²
2 | 2 | 1 | 3 | 5 | 0 | 0
3 | 2 | 3 | 3 | 5 | 9 | 9
4 | 3 | 2 | 5 | 19 | 0 | 0
5 | 4 | 1 | 9 | 41 | 0 | 0
6 | 4 | 4 | 9 | 41 | 0 | 0
7 | 4 | 10 | 9 | 41 | 0 | 21
8 | 4 | 25 | 9 | 41 | 0 | 328
9 | 5 | 4 | 13 | 113 | 0 | 0
10 | 5 | 24 | 11 | 98 | 0 | 16
11 | 6 | 7 | 15 | 161 | 0 | 0
12 | 6 | 25 | 15 | 161 | 0 | 0
13 | 7 | 6 | 23 | 289 | 0 | 0
14 | 8 | 1 | 27 | 365 | 0 | 0
15 | 8 | 4 | 27 | 365 | 0 | 0
16 | 8 | 14 | 27 | 365 | 0 | 0
17 | 8 | 43 | 27 | 365 | 0 | 0
18 | 8 | 97 | 27 | 365 | 0 | 0
19 | 8 | 220 | 25 | 344 | 0 | 6
20 | 9 | 2 | 35 | 685 | 0 | 0
21 | 9 | 18 | 33 | 648 | 0 | 0
22 | 9 | 62 | 31 | 611 | 0 | 0

Only n=3 has even one safe pair at ordinary base n in n=2..22. Yet compressed parents fit at n=3,7,8,10,19. At n=10 witness M=11, A={0,1,3,7,9}, B={0,1,3,7,8}, width 98. At n=19 witness M=25, A={0,1,5,6,13,15,16,18}, B={0,1,3,4,9,10,12,13}, width344. At n=14..18 the extremal ternary digit cube forces M≥27 and minimum width365, strictly larger than every n² in that range (up to324). All these are **product-class** statements. 

Pertinent exact signed form for f(n)=log(n/r(n))+d log log n−B:
E₂ = [f(n⁴)−f(n²)]−[f(n²)−f(n)]−[f(n²)−f(n)]²/f(n).
The gate above bounds a *value*, not both consecutive signed increments. No conclusion on sign or mean of E₂ follows. The next useful target is a construction that controls the *difference* of two square-scale defects in the same marked family. 

Connections: Hadamard's frozen-lane midpoint matching is a different named single-shore gate; Hardy's scale-sized joint-cover gap prevents replacing crossing defects by independent packing; S425 guarded Laurent digit joins distinguish real carry seam from modular alias. Three archives: Collatz odd-modulus physical carry, S419 triangular antidiagonal inversion, S418 CRT sign-preserving fiber. Source criterion [dossier issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5).
