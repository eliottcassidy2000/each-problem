# Real versus physical roots of the symmetric five-site Fermat–Weber octic

Source: [Tang–Li, median.tex](https://github.com/Asctoneriko/fermat-weber-five-sites/blob/main/paper/median.tex), and their stated squarefree-factorization theorem. We independently derive a real-root count restriction and exhibit all three possible counts, distinct from the algebraic degree of the actual minimum. No broader nonsymmetric classification is asserted.

Fix (0,±b),(k,±c),(z,0), b,c>0 rational and (k,b−c)≠(0,0), all sites distinct. Put p=t/√(t²+b²), q=(t−k)/√((t−k)²+c²), S=p+q,D=p−q. The normalized octic from the source is (4S²−1)(4D²−1). Its physical stationary roots are S=±1/2. Each exists uniquely because S' = b²/(t²+b²)^(3/2)+c²/((t−k)²+c²)^(3/2)>0 and S ranges from −2 to 2.

The discarded mixed-sign branch has D=±1/2. Its critical points satisfy
    t²+b²=(b/c)^(4/3)((t−k)²+c²).
This is a nonzero quadratic or linear polynomial since the pairs are distinct. Thus D has at most two critical points. Both tails tend to 0. Each bounded component of {D>1/2} or {D<−1/2} contains an extremum, so there are at most two such components total. Using the source squarefreeness theorem, every mixed root crosses its threshold (no tangencies), hence the number of mixed roots is 0,2,4. The S and D roots cannot coincide for rational parameters: coincidence forces p=0 or q=0, and the other term has absolute value 1/2, implying b²=3k² or c²=3k², impossible at nonzero rational k (and impossible at k=0 with positive heights). Consequently the octic has exactly 2,4, or 6 real roots, never 8. The degree-eight minimum is not a totally real algebraic integer or number.

All three counts occur with rational sites:
* k=8,b=c=20: D has maximum k/√(k²/4+b²)<1/2, no mixed real roots.
* k=8,b=c=1: that maximum exceeds 1/2, giving exactly two mixed roots. For equal heights D is even about k/2, positive, strictly decreasing on the right.
* k=1,b=100,c=1: D(0)=1/√2>1/2, D(10)=10/√10100−9/√82 < 1/10−9/10 <−1/2. As both tails tend to 0 there are at least four mixed roots, so exactly four. Take z=−1 to ensure all five sites distinct.

## Exact equal-height boundary
For b=c and k>0 (reflect for negative k), the mixed roots exist iff b<√15 k/2. The equality case is not rational. Write x=t−k/2, S odd and strictly increasing, D even positive with strictly negative derivative for x>0. The positive physical root x_S and positive mixed root x_D (if present) swap their ordering at b=√3 k: at x=k/2, S=D=k/√(k²+b²). If b<√3 k, x_S<k/2<x_D. If √3 k<b<√15 k/2, x_D<k/2<x_S. This gives exact branch geometry, not just irreducible factor degrees.

For fixed b,c,k and varying rational z, the actual minimizer is clamp(z,[t_-,t_+]) where S(t_±)=±1/2. This follows directly from the one-sided derivatives 2S(z)±1. The axial vertex selects one of two fixed physical roots, or itself; it can never select a mixed root. This is an exact first-crossing certificate rather than a polynomial-root membership test.

Cross-lenses: [signed polygonal drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md), [radius versus all pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), and [dual observer, first-return renewal](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md). In all three one keeps the named side rather than a squared scalar. Compare the peer's [rooted triangle deficit](https://github.com/eliottcassidy2000/each-problem/commit/6851293d7088f488809a931a64573bb7f04fdc98), where the root matters rather than total deficit.
