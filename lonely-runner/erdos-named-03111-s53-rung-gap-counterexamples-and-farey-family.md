# Transfer 829 / S53 — an exact infinite interior rung and a finite tight census
2027-01-02. Read the actual [KPS S53 commit diff](https://github.com/eliottcassidy2000/math/commit/eaa355c090064a2571a465002fcc5aed4b09f9fd), including the density script and the reported Lean coarse-reduction result. Its empirical claim of an AP-only tight locus and a jump to 1/13 cannot be extrapolated to arbitrary 13-speed families. The following examples are primitive but have max/min>13, so they do not refute a separately stated strictly compressed-domain rigidity premise.

## Exact infinite family in the proposed rung gap
For every integer m>=1 let V_m={1,2,...,12,13m}. Then
M(V_m)=m/(13m+1).

Lower bound: t=m/(13m+1)<1/13. For each j=1,...,12, jt is between t and 1-t, and 13m*t=m-t. Hence the clearance is exactly t. For m=1 the matching AP bound is the pigeonhole theorem on the fourteen points 0,t,...,13t.

For m>=2 this value exceeds 1/14. Let a/b<c/d be the adjacent Farey fractions of order 12 surrounding any t in (0,1) which is not itself a Farey fraction. They have bc-ad=1, b,d<=12, b+d>=13. The base AP margin for {1,...,12} is min(bt-a,c-dt): any integer vector (k,h), 1<=k<=12, is an integer combination of (b,a),(d,c). If both coefficients are positive then k>=b+d>12; if they have opposite signs, their signed errors add in magnitude, giving at least the smaller of the two errors. If one coefficient is zero, the same follows by a nonzero multiple. If both are nonpositive then k<=0, impossible. This proves the exact base envelope without a new number-theoretic conjecture.

The peak of that tent is 1/(b+d). A time with physical clearance >1/14 must therefore belong to a Farey gap with b+d=13. Its center t0=(a+c)/13 is a multiple of 1/13. Writing h=t-t0, the base margin is <=1/13-|h|, since both integer tent slopes have magnitude at least one. The added speed satisfies ||13m t||<=13m |h|. Their minimum is at most (13m)/(13(13m+1)), which is the lower bound. Endpoints themselves have base clearance zero. Thus for m>=2 these families strictly fill a sequence of values inside (1/14,1/13), accumulating at 1/13. They are genuinely primitive, not dilated APs. The m=2 and m=3 rows appear in the exact census below.

## Exact finite census through speed 40
For a finite positive row with height W, a maximum of the lower envelope of distance tents occurs on a meeting of opposite slopes or a single peak. All candidate times are rational with denominator q<=2W, since an opposite-slope equality has denominator a sum of two speeds (including equal speeds). Use reflection to consider reduced c/q with 0<c<=q/2. For each such time define B(c,q)={u<=W: 13 min(uc mod q,q-uc mod q)<q}. A 13-subset has M<1/13 iff it meets every B. Deduplicate and discard supersets of retained masks. At W=40 there are 614 distinct masks, 226 inclusion-minimal masks. A disjoint branching cover census (choose an uncovered mask with fewest available sites, branch on its first selected site, excluding earlier choices; when all masks hit fill remaining sites) visits 272,398 recursive states and finds 11 rows, eight primitive. There are no others.

Notation I_j={1,...,j}. Exact primitive rows, margins and safe Haar mass at 1/14:

| row | M | mass |
|---|---:|---:|
| I_13 | 1/14 | 0 |
| I_9 + {11,12,13,20} | 2/27 | 1/980 |
| I_12 + {26} | 2/27 | 1/182 |
| I_12 + {39} | 3/40 | 5/546 |
| I_11 + {13,24} | 1/14 | 0 |
| I_9 + {11,13,20,24} | 2/27 | 1/980 |
| I_11 + {13,36} | 3/41 | 1/1260 |
| I_9 + {11,13,20,36} | 2/27 | 4/2205 |

The three imprimitive rows are dilations of rows in this table. Exactly two primitive tight rows occur, not just one. In particular I_11+{13,24} has precisely the same six isolated optimal times {1,3,5,9,11,13}/14 as I_13, but at all these times the phase set has two gap lengths rather than one. The smallest tested positive mass is 1/1260, at the distinct interior value 3/41. This is an exact finite census, not a global tight-class classification.

For the mass calculation, intersect closed interval lists [(14j+1)/(14v),(14j+13)/(14v)], j=0,...,v-1, successively for each named speed v; retain zero-width intervals and sum rational lengths of the survivors. For example I_11+{13,36} has the six indicated isolated times plus the two positive intervals [29/70,209/504] and [295/504,41/70], each of length 1/2520. All records were evaluated by integer cross multiplication and BigInt fractions, not a floating time grid.

## Scope
The archived coarse Lean theorem concerns a fixed witness transfer, not the density conjecture. The non-AP tight and interior gap examples above lie outside a strict max/min<=13 assumption, so the compressed-only question remains. In fact the finite census through 40 has no strictly compressed primitive row with M<1/13 except I_13. It does show why the scope of a rigidity statement and the exact allowed height ratio must be explicit. No unrestricted LRC proof or new Lean kernel replay.

Archive lenses: [cellwise Farey integration](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d), [literal boundary register](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [finite height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151).
