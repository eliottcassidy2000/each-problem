# Complete tightness classification of all single upward AP swaps

[Archive S612, HYP-2177](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68975-L68980) asks whether a fixed pinch lattice answers the sporadic swap problem, and asks explicitly about n=6 non-doubling sporadics. The [previous complete one-swap theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/3595b1ac7cfeb61ac1d9d2cad969ae5df4f0235d) established M≥1/n for each V={1,...,n−1} minus a plus b (n≥3, b≥n). Here we classify exactly all equality cases, including low-entry deletions.

**Theorem.** For high a≥n/2, equality is characterized by the [all-multiplier prime-cover formula](https://github.com/eliottcassidy2000/proven-conjectures/commit/1351cea23e9b6c64d6b143ff48d774a624608ce4): b must be a multiple ca, and B_min≥c(n−a). For low a<n/2, the only tight tuples (n,a,b) are
[
(3,1,4),\qquad(5,2,7),\qquad(6,2,9).
]
In particular every low-entry deletion a≥3 is strictly above the floor, with no height restriction on the new runner. This is a full all-orders classification for one upward swap, not for two swaps or general LRC.

## Low-entry classification proof

First a=1. The retained strictly-safe interval around zero is exactly 1/(2n)<t<1/n, up to reflection, by the AP gap and retained tent formula. If the new runner is never strictly safe in that interval, the image b·(1/(2n),1/n) lies inside a single closed bad interval of width2/n. Its length b/(2n) forces b≤4. Since b≥n, the only candidates n3,b3,4 and n4,b4 remain; multiples of n are strict by the prior theorem. For n3,a1,b4 the speeds {2,4} have maximum1/3 by rescaling {1,2}, so tight.

Now 2≤a<n/2. Let h=n−a, and for p a unit modulo a let B_p be the largest original speed ≤n−1 with p B_p≡−1 mod a. Put B=min_p B_p and D=2h−B. The exact retained strict-safe window in the positive orientation of each p-cylinder is
[
 t=(p+ε)/a,\qquad 1/(2n)<ε<h/(nB_p).
]
The upper endpoint is ≤1/n since B_p is in the final a-site block [n−a,n−1]; the interval is nonempty since B_p≤n−1<2h. The reverse orientation is covered by reflection. By the one-swap theorem, a tuple is tight iff every such open interval lies inside one of the replacement runner's closed bad intervals of width2/n in b·t units.

At the shared lower endpoint, all the phases b(p+1/(2n))/a must have distance≤1/n. For any p,p' the difference b(p−p')/a has distance≤2/n<1/a, so being rational with denominator a it is an integer. In particular p=1,p'=−1 yields a|2b. Write d=2b/a≥1 integer; for odd d the divisibility b integer implies a even. If d is even, b/a integer; if d odd, all units p are odd. In either case all phases at the lower endpoint are congruent to d/2+d/(4n) mod1. Their increase on the longest window is dD/(4nB), so tightness forces
[
dD≤8B.
]
Here B≤n−1 and D≥3. Indeed D≥n−2a+1≥2, and equality D=2 would require n=2a+1 and B=n−1=2a, which is divisible by a and cannot carry an inverse unit label. Hence d<4n.

If d is even, write d=2c, c=b/a>2. The lower phase is c/(2n) mod1 with 2<c<2n. Distance≤1/n forces c≥2n−2, hence d≥4n−4; impossible because d≤8B/3≤8(n−1)/3<4n−4. Thus d is odd and a even. The lower phase can be represented by 1/2+d/(4n), lying strictly between1/2 and3/2; n≥5 so it must be within1/n of the integer1. Thus d∈{2n−3,2n−1,2n+1,2n+3}. The whole longest window must remain inside that same bad interval, giving the sharper upper endpoint inequality
[
 dD≤(2n+4−d)B.
]
Since D≥3, B≤n−1, this excludes d≥2n−1 immediately: (2n−1)·3>5(n−1). Thus d=2n−3. For n>5, D≥4 would imply 4(2n−3)>7(n−1), so D must be3. For n=5 only a=2 possible, giving D=3 directly.

Now D=3 implies 1≤n−2a≤2. If n=2a+1, the final block is [a+1,2a]; its first representative a+1 is a unit residue, so B=a+1. D=2(a+1)−(a+1)=a+1=3 forces a=2, n=5, b=ad/2=7. If n=2a+2, D=3 forces B=2a+1; but for a≥3 the final block [a+2,2a+1] contains 2a−1 whose residue a−1 is a unit, contradicting that minimum. Hence a=2, n=6, b=9. In both cases there is only one unit p=1; the image of the entire actual strict interval is [3.85,4.2] for (5,2,7), respectively [4.875,5.1] for (6,2,9) (open interior). Both are contained in the corresponding width2/n closed bad interval centered at4 or5. So the candidates are genuinely tight, and none is a mere necessary-pattern artifact.

## Structural conclusion

The exact high-entry result identifies a prime-cover obstruction in a named interval; the low-entry case instead forces a|2b by comparing all named unit-residue lower endpoints, and the remaining phase-budget inequality has only two solutions. This replaces the archive's unsupported all-swap fixed (2n−1) pinch lattice conservativity with a rigorous continuum argument. For n=6 the old {1,3,4,5,9} sporadic is precisely the lone low-entry case with a=2; n=5 has {1,3,4,7}. At n=8 any other sporadic outside the high-multiplier one-swap class must involve more than one replaced entry or a different model.

Related archived structures: [exact one-swap tent compiler](https://github.com/eliottcassidy2000/proven-conjectures/commit/3595b1ac7cfeb61ac1d9d2cad969ae5df4f0235d), [primorial tower](https://github.com/eliottcassidy2000/proven-conjectures/commit/1351cea23e9b6c64d6b143ff48d774a624608ce4), [named modular residue versus absolute phase](https://github.com/eliottcassidy2000/proven-conjectures/commit/ebb72edf04078b2b3b0e9c485bc613842cf4328e).