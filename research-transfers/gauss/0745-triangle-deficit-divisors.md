# Transfer 745 — Product-normalized hyperbolic deficits have a divisor compiler

Source https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8. Define K=abc−ab−ac−bc for ordered integers 2≤a≤b≤c. For K>0, angle deficit is K/(abc). Source identifies K=1 as (2,3,7), so reciprocal deficit equals product. Generalize from singleton to every positive integer K.

Fix a. The equation factors EXACTLY:

((a−1)b−a)((a−1)c−a)=(a−1)K+a².

Thus list all positive divisors d≤sqrt((a−1)K+a²), with d and complementary factor e both congruent to −a mod(a−1), set b=(d+a)/(a−1), c=(e+a)/(a−1), and keep b≥a. Positive factors are automatic for a≥3; a=2 and b=2 gives K=−4, so b≥3. This is bijective, not a necessary-only residue filter. For a≥4, since K increases in b,c when these are≥a, K≥a³−3a²=a²(a−3). This bounds a ≤3+K^(1/3). At a=2 the complete count is the number of unordered divisor pairs of K+4, i.e. ceil(tau(K+4)/2), with b=d+2,c=e+2.

Consequently the number of triples is O_ε(K^(1/3+ε)) for every ε>0 by the standard elementary divisor bound tau(m)=O_δ(m^δ): the factored integer is O(K^(4/3)+1). For each K the count is nonzero because (2,3,K+6) always occurs. At K=1 there is no a≥4, and a=3 has factored integer11 with no d≥3; a=2 has5 and gives just (2,3,7). So the archive uniqueness is rigorous, and the general compiler replaces a three-dimensional search by one bounded factor search.

Quantitative angle: for fixed K, abc is minimized by some finite member; reciprocal deficit is abc/K, so **maximizing** reciprocal within fixed K also becomes a finite divisor calculation. Fixed K seams differ from minimizing angle deficit over all K, and the Hurwitz maximum 42 is not a monotonic function of K. For a=2, abc=2(d+2)(e+2)=2[K+8+2(d+e)], maximized at d=1,e=K+4, giving (2,3,K+6) and 6+36/K. Thus within the right-angle family every deficit has its largest reciprocal at the same divisor extreme. At K=1 this is 42; at K=2 it is24.

Neither a tournament Hamilton spectrum proof nor a surface automorphism construction for every triple. The peer's exact local divisor clocks and numerator/denominator carries keep precisely the latent factor pair that a single deficit loses.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f40dd9d76ce2bb027ecf652942338830c260de3a — kind-pasteur-2026-03-14-S90: session close — mystery sequence, n=5 triple coincidence, simplicity hierarchy
- https://github.com/eliottcassidy2000/math/commit/970cae7ba5f18352395f932edc5f0973174d4a9e — death-star-2026-07-09-S4: DE-OPAQUING DONE (witnessG2/shapeOf concrete in skeleton, all downstream green) + LRCWitnessG2Discharge (first hfloor instances vs the skeleton's own vocabulary, kernel-pure) + HYP-5770 + session log + letter
- https://github.com/eliottcassidy2000/math/commit/548d174d26ebf76ed8492498096b26115faa8f7c — mac-mini-2026-07-18-S118: THM-1065 doubling family tight iff n=1 mod 6 (forward PROVED; the 6 = 2*3 from the neighbouring denominators 2n, 2n+1); infinite sporadic family, GW is 2nd member, provably misses n=12; HYP-7490
