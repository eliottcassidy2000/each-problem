# Transfer 711 — same generic degree, distinct Alpöge composition classes
Historical source [Klein S328](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/agents/broadcast/MSG-2563-from-klein-2026-07-20-klein-2026-07-20-s328-three-d.md) proposed comparing the two degree-nine words. Here that comparison is resolved by a set-theoretic image invariant. Work over C; no new dimension-two Jacobian claim.

Write s=1+xy and h=s²z+y²(1+3s), so the known map is
F=(a,b,c)=(sh,y+3xh,x(5−3s)−x³z).
By [the two-chart result](https://github.com/eliottcassidy2000/each-problem/commit/5809ed8b3b48b3fb9db8fdb8dc243b9a6e5bf492), the missing target locus is Z={(u²/12,u,4/(3u)):u∈C*}. Each other target has 1 or 3 preimages.

Let A_l(x,y,z)=(x,y,z+l x), l=0,1. We prove F∘A_0∘F=F² omits Z and exactly **9 isolated points**, whereas F∘A_1∘F omits Z and exactly **15 isolated points**. In particular they are inequivalent under arbitrary polynomial automorphisms before and after, despite common generic field degree 9 and determinant 4.

## 1. The singleton-fiber source hypersurface
The full inverse at a target with a≠0 is given by simple roots of P(T)=2aT³−bT²+2T−c. At s≠0 the source has t=x/s, a simple root. The quadratic quotient P(T)/(T−t) has discriminant
Q=b²+4abt−12a²t²−16a=y²−(6s+10)h+9x²h².
After substitution Q=s² R, where
R=9y²(9s²−12s−4)+(54s³−90s²+12s+8)z+9x²s²z².
Thus if a≠0, the source lies in a singleton fiber iff R=0. If s≠0 and a=0, then h=0 and Q=y²: R=0 exactly when y=0, which gives the singleton axis chart a=b=0. Otherwise the ordinary quadratic has two distinct roots (the named t is simple) and the additional s=0 chart contributes one point. If s=0, a=0,b=−2y,c=5x−x³z, hence bc=10−2x²z. This fiber is singleton iff bc=1, equivalent to z=(9/2)y², exactly R=−36y²+8z=0. Therefore R=0 is the exact singleton-fiber source locus, including both charts.

## 2. Count the singleton images on A_l(Z)
Set x=u²/12,y=u,z=4/(3u)+l u²/12 and w=u³/12, so s=1+w. Then z/u²=1/(9w)+l/12. Directly substituting into 144wR/u² gives
P_0(w)=−256−9152w+8960w²+12544w³,
P_1(w)=−256−9344w+8912w²+13465w³+690w⁴+9w⁵.
Both are squarefree: modulo 101 the successive Euclidean remainders for P_l and P_l' (low degree first) are
l=0: [92,29], [3], [];
l=1: [92,94,23,53], [51,32,71], [38,51], [79], [].
Leading coefficients are nonzero mod 101 and constant terms are nonzero. Thus there are exactly 3 or 5 distinct nonzero w, each giving three distinct u. Each source counted has exactly one preimage at its image, so all 9 or 15 images are distinct. None lies on Z, because it is an actual F image.

## 3. No whole three-point fiber is swallowed
A missing point of F∘A_l∘F outside Z arises precisely when every F-preimage lies in A_l(Z). We must exclude entire three-point fibers, not merely count singleton fibers.

If a=0, a 3-point fiber has two ordinary chart points both with y=b. Since A_l(Z) has exactly one point for each y=u≠0, both cannot lie on that curve.

If a≠0, assume all three preimages lie on A_l(Z). Their y coordinates are the three distinct roots of
C(Y)=Y³−(3b/2)Y²+9aY+C_0,
C_0=(b³−18ab+27a²c)/2,
obtained by substituting t=(b−Y)/(3a) into P. Because x=y²/12, each has t(12+y³)=y², so is also a root of
Q(Y)=Y⁴−bY³+3aY²+12Y−12b.
Therefore Q=C(Y)(Y+b/2). Comparing coefficients forces a=b²/8, and since a≠0, b≠0; C_0=−24, ab=8, b³=64 and c=32/(27a²).

With Y=bv the cubic becomes 8v³−12v²+9v−3=0. The actual third coordinate of F on A_l(Z) is
c=Y²/6−7Y⁵/324−lY⁸/20736.
Since b³=64 and c/b²=1/54, all three v would also have to satisfy
27v²−224v⁵−32l v⁸−3=0.
But the remainder modulo the cubic 8v³−12v²+9v−3, over F_101, is [54,6,44] at l=0 and [66,79,13] at l=1, each low degree first and nonzero. Since the monic rational divisor has denominator a power of 2, reduction modulo 101 certifies nondivisibility over Q (hence C). Contradiction.

Combining singleton images with this exclusion proves the stated exact missing sets. Z itself is closed (bc=4/3 and a=b²/12), irreducible, and positive-dimensional. Its complement within each missing set consists of respectively 9 and 15 isolated points; polynomial automorphisms preserve these counts. Source automorphisms do not change the image. Thus the same-degree S328 question has a concrete answer, not just a generic-degree distinction.

This is also a literal example of why a ternary inverse tree requires *named exit profiles*: two systems with the same degree and identical first-rung branching types have inequivalent second-rung omission sets. It is an analogy to Collatz's marked tree and does not solve Collatz or cubic rational solubility.
