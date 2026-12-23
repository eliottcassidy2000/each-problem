# S152: six-apex residual lift closure through two heavy clocks

Named lap 2338. Sources [S152 few-apex lift bridge](https://github.com/eliottcassidy2000/math/commit/b01470eed6a7747a956bc5daa12dd800b3fc90de) and [boundary-gap packet](https://github.com/eliottcassidy2000/math/commit/e1a9d7b6a5a23d6d75981945ddcff7ba83c0b05a). Their 8,190 and 1,187 finite banks suggest a named lift obstruction. Here are unconditional infinite subclasses, with quantitative strict witness measure.

## Setup and main result

Let S have 13 distinct positive integer speeds with exactly six multiples of 14, written 14Q, |Q|=6. Write R for seven remaining speeds. A heavy residual is a multiple of 7 (necessarily odd times7 since not a multiple of14); let h be their number. Let U={u in R/Z: ||q u||>1/14 for every q in Q}. Each bad set has measure1/7, thus mu(U)>=1/7. At slow phase u each lift t=(u+k)/14, k=0,...,13, is already strict for all apex speeds if u in U.

**Theorem.** If h=1, strict LRC14 safe measure is at least 1/98. If h=2 it is at least 5/882. If h=0 and any of the 18 forbidden displacement histograms below occurs, strict safe measure is at least 1/98. No bound is claimed for the remaining h=0 or h>=3 classes.

All statements are independent of height, qdiv and primitivity; they strengthen the historical bounded census for the specified shape.

## The two-shore matching register

Ignore the finitely many endpoints ru integer (null set). For a residual r not divisible by7, the forbidden lifts satisfy |r(u+k)-14n|<1. If r is odd, the two consecutive residue classes of rk mod14 each occur once; their k parity is opposite. If r is even, the unique even residue among the two occurs twice, separated by7. Thus every nonheavy residual deletes exactly one even lift and one odd lift. Retain their labels E_i=k_even mod7, O_i=k_odd mod7.

When h=0, all fourteen lifts are deleted exactly iff the E and O columns are each permutations of F7. Therefore the pairing E_i -> O_i forms a permutation pi of F7. Its signed displacements satisfy

    d_i=O_i-E_i = -(-1)^floor(r_i u) * r_i^(-1) mod7, for odd r_i,
    d_i=0, for even r_i.

This follows by assigning the consecutive residues -floor(ru), -floor(ru)-1 to their unique lifts. Hence sum d_i=0 is necessary. The more informative static profile is the count (c0,c1,c2,c3) of absolute signed displacement types min(d,7-d). It depends only on the residual parities and inverse residue shells, not on u. Enumerating the 7!=5040 permutations gives exactly 102 of 120 length-seven compositions; the 18 excluded profiles are

    (2,0,0,5)
    (2,0,5,0)
    (2,5,0,0)
    (3,0,3,1)
    (3,1,0,3)
    (3,3,1,0)
    (4,0,0,3)
    (4,0,1,2)
    (4,0,3,0)
    (4,1,2,0)
    (4,2,0,1)
    (4,3,0,0)
    (5,0,1,1)
    (5,1,0,1)
    (5,1,1,0)
    (6,0,0,1)
    (6,0,1,0)
    (6,1,0,0)

For any forbidden profile there is a strictly safe lift at every generic u in U. Integrating over lifts gives the claimed 1/98 lower bound.

The independent signed enumeration shows all 246 of the 1716 signed histograms with sum0 mod7 occur as displacement multisets of some abstract permutation; those are exactly the feasible signed histograms. This is finite exact at7, not a theorem about every cyclic order. Moreover this only tests the **existence of a permutation with the displacement multiset**, not whether the actual E,O columns are bijective. Retain both named columns for a sufficient cover test. Exact census pseudocode:

    A=set(); B=set()
    for p in permutations(range(7)):
        d=[(p[i]-i)%7 for i in range(7)]
        A.add(tuple(d.count(j) for j in range(7)))
        B.add(tuple(sum(min(x,7-x)==j for x in d) for j in range(4)))

## Heavy residuals: a sharp opposite-shore overlap bound

If r=7s is heavy, s odd, then at slow phase u it deletes the whole even shore when ||s u/2||<1/14, the whole odd shore when ||s u/2-1/2||<1/14, and neither otherwise, up to null endpoints. The nonheavy residuals delete just one per shore. For h>=1 there are at most six nonheavy residuals, so **both** shores must receive an active heavy deletion to cover all fourteen lifts. In particular h=1 never covers at a generic slow phase.

For two distinct positive odd heavy multipliers s,t divide out d=gcd(s,t); let a,b be the resulting distinct coprime odd pair. The fraction of u in [0,1] where the two heavy residuals delete opposite shores is exactly twice the full-circle overlap of ||a x||<1/14 and ||b x-1/2||<1/14. Indeed x=u/2, shifting x by1/2 swaps both shores because s,t odd, and multiplication by d preserves Haar measure. The two opposite orientations are disjoint and exchange by this shift.

**Sharp bound: this fraction is at most 4/63, attained at (a,b)=(1,9).** For proof put I(x)=1[||x||<1/14]. Its Fourier coefficients for n !=0 are sin(pi n/7)/(pi n), with mean1/7. Coprimality forces common modes to be multiples of b and a, giving for each single oriented overlap absolute deviation from1/49 at most 1/(3ab), by the absolutely convergent product of coefficients and sum n^-2=pi²/6. The doubled overlap thus <=2/49+2/(3ab), strictly smaller than4/63 when ab>=30. For coprime positive odd a<b with ab<30 the following exact rational endpoint counts suffice:

| a | b | opposite-shore fraction |
|---:|---:|---:|
| 1 | 3 | 0/1 |
| 1 | 5 | 0/1 |
| 1 | 7 | 2/49 |
| 1 | 9 | 4/63 |
| 1 | 11 | 4/77 |
| 1 | 13 | 4/91 |
| 1 | 15 | 4/105 |
| 1 | 17 | 4/119 |
| 1 | 19 | 4/133 |
| 1 | 21 | 2/49 |
| 1 | 23 | 8/161 |
| 1 | 25 | 8/175 |
| 1 | 27 | 8/189 |
| 1 | 29 | 8/203 |
| 3 | 5 | 2/105 |
| 3 | 7 | 2/49 |

The finite checks split the circle at endpoints (14j±1)/(14a) and (14j+7±1)/(14b), sum lengths in both target sets, and double. This proves sharpness including unbounded original s,t.

When h=2, all deleted lifts can happen only on this opposite-heavy-overlap region. Subtracting from mu(U)>=1/7 leaves at least 1/7-4/63=5/63 of slow phases with a strictly safe lift. Each such phase contributes at least 1/14 in the lift-count integral, giving 5/882 physical strict-safe measure. The heavy-pair bound by itself says nothing about h>=3 because the covering region is a union of pair overlaps; retaining correlations of three or more heavy clocks is the next obligation.

## Source mechanisms and peer cross-link

- [Carousel path-cover top Ferrers coefficients](https://github.com/eliottcassidy2000/math/commit/9702e2861533e6620121f4914b1b8dc9ffa7260e): named shores and matching constraints control the top coefficient; our critical two-shore count similarly needs actual bijections, not independent residue marginals.
- [Central two-shore parity verifier](https://github.com/eliottcassidy2000/math/commit/b37ba3b8f92ffe4d09057e47f0686e865163a064): separate named parity from scalar averages. The mod7 shadow alone erases which parity lift was deleted.
- [Permutation fence cross-clock parity versus modular mixing](https://github.com/eliottcassidy2000/math/commit/9b360d49e541c7ffdffb63402baabe560b48f436): scalar cross counts do not determine joint named distribution; the 246 abstract displacement types likewise fail to read the actual two bijections.
- Peer [Ramanujan S156–158 critical 7-adic lift](https://github.com/eliottcassidy2000/each-problem/commit/80e3ee3e030e9898c576273c08fdac8ef9c64b26) makes the same distinction between isolated exceptional clocks and regular actual lifts. Here opposite shore overlaps are actually measured and charged against a positive safe comb, rather than assuming independence.

## Verification and limitations

Enumerated all 5040 permutations and all 120 absolute /1716 signed compositions. Replayed 19,047 generic integer-lift masks of seven residuals <=300 at u=p/101: each ordinary mask had exactly two opposite-parity lifts; displacement formula agreed; h=1 never covered; for h=2 every cover had two opposite-parity heavy blocks. 68 complete residual covers occurred overall, so this was not merely a clean-mask sample. The 16 finite opposite-overlap entries use exact integer endpoint mod14ab. Continuous proof gives the unbounded height claims; the general LRC14 conjecture remains open.
