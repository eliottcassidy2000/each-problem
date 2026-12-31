# Sharp denominator tariff for marked arithmetic triangles

**Status:** unconditional integer-lattice theorem for the specified logarithmic-weight model. Does not prove abc, a new geometric definition, a general rational cubic decision algorithm, or positive Collatz.

## Source receipt

S7087, base 2385, [marked arithmetic triangles](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/abc_marked_arithmetic_triangles_20261208/README.md), read in full. It identifies the primitive admissible slope gap W/E for a+b=c and the unbounded Fermat-family loss for integer local weights. We compute the exact loss in that restricted weight model, including allowing common rational denominators.

## Theorem

Let a,b,c be pairwise coprime positive integers with a+b=c. Put r_x=rad(x), e_x=x/r_x, E=e_a e_b e_c. For x>1 define

    g_x=gcd_{p|x}(v_p(x) r_x/p),  l_x=e_x g_x.

Set r_1=e_1=1, g_1=l_1=0. The local logarithmic reading is D_w(x)=x sum_{p|x} v_p(x)w_p/p. Each w_p is an arbitrary integer, with a common weight for each named prime, and the constraint D_w(a)+D_w(b)=D_w(c) is imposed EXACTLY. Then the attainable determinants W=aD_w(b)−bD_w(a) form exactly E I Z, where

    I = gcd(r_c g_a g_b, r_b g_a g_c, r_a g_b g_c)
        / gcd(l_a,l_b,l_c).

This index is always a positive integer. The least positive common denominator bound for rational weights that permits a primitive determinant W=E is EXACTLY I: if all w_p belong to (1/M)Z, a primitive reading exists iff I|M. The least nonzero metric diameter in the integer-weight model is I c/R where R=r_a r_b r_c. For rational weights with no fixed denominator restriction a primitive reading always exists, but this formula prices its common denominator.

Local simplification: write h_x=gcd_{p|x} v_p(x). Then for x>1,

    g_x=h_x times product of p|x such that
         v_p(v_p(x))>v_p(h_x).

Thus the local gcd involves the named exponent p and not just the multiset of exponents. For a prime not dividing x, its valuation in g_x equals its valuation in h_x. For p|x, taking the minimum of the p-index term and the other terms shows the valuation rises by exactly one iff the displayed strict inequality holds. This also works for a single prime power (empty competing terms).

## Proof

Pairwise coprimality ensures that the prime banks on the three legs are disjoint. Integer weights on each separate leg yield exactly l_x Z by Bézout, including the zero leg x=1. Write A=l_a u, B=l_b v, C=l_c w, u,v,w integers. The allowed lattice is the kernel of the first row of the two-row matrix

    L = [l_a, l_b, -l_c]
    M = [-b l_a, a l_b, 0].

The output W is its second row. The matrix has rank two even if a=1, since b,c have nonzero l. Let d=gcd(l_a,l_b,l_c). A unimodular column change sends L to (d,0,0); the image of M on ker L is then the gcd of the last two transformed M entries. The gcd of the original maximal minors equals d times this output gcd, since it is invariant under unimodular transformations. The three unsigned minors are c l_a l_b, b l_a l_c, a l_b l_c. Divide by E and d to obtain I. The archival primitive lattice theorem establishes E|W for all admissible readings, so the index is integral; this also follows directly from pairwise coprimality and A,B,C divisibility. Every multiple is attained by Bézout in the kernel basis, not merely bounded below.

For rational weights in (1/M)Z, multiply every weight and reading by M. Additivity survives and the integer determinant becomes M W. By the exact integer image, W=E iff E I divides M E, equivalently I|M. Scaling the integer generator returns an actual set of rational coefficients with denominator dividing I. If the requirement is a primitive W and a fixed reference, the index cannot be removed by reference shift, since W is invariant under it.

## Application to the 8/9 signed Collatz rail

For n>=1 take a=8^n, b=9^n−8^n, c=9^n. This pairwise coprime triangle is the actual denominator of the two-step signed-cycle bank (1,2)/(2,1) of [C108](https://github.com/eliottcassidy2000/each-problem/commit/7661137b7674109f38317d587a6ffc0b249cd6db). Its two prime-power leg gcds are 3n,2n; the radicals are 2,r_b,3. Substitution yields

    I_n = n gcd(g_b,6n r_b)/gcd(e_b g_b,6n).

Indeed gcd(9n g_b,4n g_b,6n²r_b)=n gcd(g_b,6n r_b), and gcd(l_a,l_c)=6n. This covers n=1 and b=1 with g_b=0.

For every prime p not dividing b, the p-valuation of I_n is EXACTLY v_p(n): the two gcd factors have equal p-valuation since e_b,r_b are p-units. In particular if n=ell is any prime >=5, Fermat's little theorem gives b=9^ell−8^ell=1 mod ell, so v_ell(I_ell)=1. No fixed common denominator, even beyond integer weights, suffices on the whole family of actual signed-cycle denominators. This is a direct structural obstruction to a bounded-denominator local arithmetic derivative, not an abc counterexample.

The loss is not simply n either. For n=20,

    9^20−8^20 = 11004743954450081825
     = 5²·11·17·29·41·61·101·491·641·1021.

All factors checked by trial division and multiplication. Here g_b=1, e_b=5; hence I_20=4. At n=1,...,11 the same exact computation gives I_n=n. The first eleven values alone would incorrectly suggest an all-n formula. The denominator debt can be restored or removed by *actual* prime-power multiplicity in the middle leg. The formula expressly retains that mark.

## Independent exact replay

For all 13,709 coprime unordered positive triples with 3<=c<=300, independently compute the determinant image using an explicit integer kernel basis instead of minors. Choose u l_a+v l_b=d12=gcd(l_a,l_b). The basis vectors are (l_b/d12,−l_a/d12,0) and (u l_c/d, v l_c/d,d12/d), d=gcd(d12,l_c). Their M-images have gcd E I in every case. Direct factorization also confirms the eleven rail examples. These computations test the formulas, not convergence or archimedean smallness. The source's polynomial derivative has a degree bound; no height bound for the integer weight generator is supplied by the Smith index alone.

## Three archived mechanisms and peer connection

- [Five/seven/twelve/seventeen Moore quotient](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/five_seven_twelve_seventeen_moore_splitting_20261203/README.md): the same spectral contrast 7 persists across two marked quotient refinements without constructing the Moore graph. Here a common reference is not the entire admissible read lattice.
- [Prescribed 30011/30013 window](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/prescribed_prime_30000_20261116/README.md): two arc changes have a genuine mixed correction +2492; the sum of marginal changes misses it. The minors similarly observe joint additivity rather than separate per-leg gcds.
- [Dyadic cones and Pillai chain](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s20_dyadic_cones_pillai_20261109/README.md): actual dyadic port closure has a restricted coverage window; allowing a denominator supplies a wider address register but not a uniform height bound.
- [Euler's three-register cubic norm](https://github.com/eliottcassidy2000/each-problem/commit/f52daa141ddcf15ef68062b5c3ee8342b9d47a78) likewise has an integral lattice condition beyond the scalar norm equation. The Smith tariff here computes that distinction for an additive arithmetic triangle, not a cubic or BSD solution.

Next: quantify the smallest archimedean norm of the actual Bézout weight vector after paying the exact denominator tariff, rather than assuming that a primitive reading can be produced with uniformly small coefficients.
