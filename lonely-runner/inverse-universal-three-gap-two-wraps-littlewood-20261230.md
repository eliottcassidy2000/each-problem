# Inverse three-gap rigidity: two wrap chambers detect arithmetic progression (S548o)

Transfer 1846, [Oracle S548o](https://github.com/eliottcassidy2000/math/commit/7b18734302e4a48edf0b4309fc173a4b57938dc5). The archive proposes three-gap rigidity as the signature of repeated addition. Here is an exact converse, with small-card exceptions.

Let S={s_0<...<s_(n−1)}⊂Z, n distinct. At each collision-free circle time t, arrange the phases st mod 1 and include the wrap gap. Suppose at every such time there are at most three distinct gap lengths. Then:
* n≤3: automatic.
* n=4,5: equivalent to reflection symmetry S=L−S after subtracting the minimum (L=max S).
* n≥6: equivalent to S being an arithmetic progression.

The sufficiency for AP is the classical [three-gap theorem, with lattice proof by Marklof and Strömbergsson](https://indico.ictp.it/event/a14293/session/303/contribution/926/material/0/0.pdf), with step equal to the common difference times t. Sufficiency in orders 4 and 5 follows by reflecting the set of phases about Lt/2. An order-reversing involution pairs circular gaps, with at most two fixed gaps: for even n at most n/2+1 gap orbits, for odd n exactly at most (n+1)/2. These bounds are ≤3 here. At collisions, one may remove repeated phases; the same upper bound survives as the limit from nearby times with zero-length gaps removed. We use only collision-free times for necessity.

**First wrap**. Write s_0=0, s_(n−1)=L, consecutive positive gaps g_i=s_i−s_(i−1), i=1,...,n−1. At t just above 1/L, only L wraps around, the order being 0, Lt−1, s_1 t,...,s_(n−2)t. The gap affine forms have slopes:
L (the new first gap), −(L−g_1) (next gap), the original interior g_2,...,g_(n−2), and −(L−g_(n−1)) (wrap gap).
Distinct slopes give distinct lengths outside finitely many times in this open chamber. L exceeds all interior gaps, positive and negative slopes cannot coincide, so at most three distinct gaps requires g_1=g_(n−1)=a and g_2=...=g_(n−2)=d. For n≥4 the interior is nonempty. When n=4 or 5 this is exactly central symmetry.

**Second wrap**. For n≥6, the remaining candidate is
S={0,a,a+d,...,a+(n−3)d,L=2a+(n−3)d}.
At t just above 1/(L−a), exactly the two highest speeds L−a,L have wrapped, with ordered phases
0, (L−a)t−1, at, Lt−1, (a+d)t,...,(L−a−d)t.
The gap forms are X=(L−a)t−1 twice, Y=1−(L−2a)t once, Z=1−(L−a−d)t twice, and dt at least once. All four slopes are distinct unless a=d: L−a>d, and the two negative slopes differ by d−a. Thus a≠d necessarily gives four distinct lengths at generic times in this chamber, contradicting the premise. Hence AP.

This proof in fact detects every failure using one of just two explicit chamber neighborhoods near the first and second wrap. It does not require following the whole continued-fraction orbit. Exact finite replay for all 5,720 normalized speed sets of orders 4–8 with max≤13: enumerate rational collision walls k/(s_i−s_j), and on each open chamber count the distinct affine gap forms (not numerical sample lengths). Zero disagreements with the classification. The proof makes the all-order statement independent of that census.

The result clarifies three old registers: the marked radial braid's metric information, the doubled polygon's reflection symmetry, and the two-step / first-hit boundary in Gilbreath and Ferrers carries. It gives a genuine structure theorem for repeated addition, not a classification of all tight LRC speed sets: non-AP tight sets can and do have four-gap phases.
