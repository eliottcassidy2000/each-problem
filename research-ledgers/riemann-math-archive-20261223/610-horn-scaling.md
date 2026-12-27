# Transfer 610 — exact horn scaling, not an extrapolation
Source: [kind-pasteur S128c60 / THM-1061](https://github.com/eliottcassidy2000/math/commit/6ddf0572170394a9ad1ea6eb83ee1113c0ca6b6d). The archived finite horns are valuable; the claimed scale extension was explicitly measured, not proved. This note gives a uniform tail and an independent small exact bank, without covering or primitivity assumptions.

## Sharp single-interval law
Let a safe band for frequency v be the union of intervals [(14j+1)/(14v),(14j+13)/(14v)]. In an interval of length L, the largest surviving component after clipping against this band has length at least
`F_v(L)=max(0,min(6/(7v),(L-1/(7v))/2))`.
This is sharp over translations. If an interval contains two distinct bad-band interiors it contains the full intervening safe band; otherwise at most one bad band of length 1/(7v) separates the surviving pieces. The lower bound is attained by centering a bad band in the interval while L<=13/(7v), and for larger L the upper bound is the full safe-band length. A single final killer can be discharged whenever L>1/(7v): one bad band cannot contain the entire interval. This improves the archive's sufficient 1/(3L) cutoff to 1/(7L).

## All-height scaling theorem and exact finite horn
Let P be any ten-element subset of [1,12], and 13<=a<b<c be three distinct exterior integers. Let L0 be the largest strict safe component in (0,1/2), and L1,L2 the corresponding lengths after a and b. Reflection covers the other half; closed endpoints in the replay do not affect lengths or strict interior witnesses.

If a>=ceil(13/(7L0)), a full a-safe gap remains, hence L1=6/(7a). Since b>a, b L1>=6/7, and the interval law gives b L2>=5/14. In particular R=1/(3bL2)<=14/15<1, and even the archive's original cutoff is discharged for every c>b.
If a is smaller, directly compute L1. It is positive for every such case (exact replay). For b>=ceil(6/(7L1)) the same bL2>=5/14 follows; notably the maximum of both frequency thresholds is 208 (a cutoff max 208, b cutoff max 207). Therefore **for every b>=208**, independent of a and P, R<=14/15. This is a rigorous sufficient bound, not a claim that 0.4341 was the sharp universal constant.

The only cases not yet covered satisfy a<ceil(13/(7L0)), b<ceil(6/(7L1)). There are 78,178 (P,a,b) cases. Each has positive L2; minimum bL2=5/98 at P=(1,2,3,4,5,7,9,10,11,12), a=13,b=16, L2=5/1568. This also demonstrates that the claimed R<1 cannot hold on the whole unqualified domain: there R=98/15. If bL2>1/7 every c>b is safe by the sharp cutoff. Exactly 251 pairs have bL2<=1/7. Only 877 final triples need clipping, c<=floor(1/(7L2)), maximum c=62, all have positive remaining component. Thus **all thirteen distinct speed sets containing ten actual members of [1,12] have M>1/14**, reconstructing the archived result with a much smaller final finite horn, independently of transfer 608. No assertion for general LRC(14).

Exact [replay](https://github.com/eliottcassidy2000/each-problem/commit/c8efaa93f90afbd149ad98653ded80fde29129cf):
```
exceptions 251 last_tests 877 max_c 62 bad []
cases 78178 A 208 B 207 min bL 5/98 worst ((1, 2, 3, 4, 5, 7, 9, 10, 11, 12), 13, 16, Fraction(5, 1568)) maxR 98/15 unclosed []
```

## Fourier audit and structural connections
The nonzero coefficient c_m=-sin(pi*m/7)/(pi*m) vanishes at nonzero multiples of 7. The sign rule must use |m| mod 14, because c_{-m}=c_m. The alternating sign by support holds for the restricted |m|<=6 box; it does not hold for unrestricted frequencies. Growing first terms in the finite support ladder establish failure of those bounds, not divergence of an infinite series (there are only thirteen support orders). A Fejer-regularized expansion is one justified way to take frequency limits. The direct interval method avoids that sign/tail problem.

Three archive lenses:
- [S229 prime-rich pair-sum clean ruler](https://github.com/eliottcassidy2000/math/commit/8355084978223782c65c3b776ce2db94106188e8): exact local fallback is useful where a fixed ruler is not certified.
- [S182 triple-overlap mass and cancellation](https://github.com/eliottcassidy2000/math/commit/2dab9881487757914dd9519c2648194f28a13e2d): a largest named gap avoids subtracting the whole oscillatory overlap ladder; mean alone would forget the exceptional 251 pairs.
- [S28 Eisenstein three-gap split](https://github.com/eliottcassidy2000/math/commit/afa45e6a4ffb97ba61af68215dbe980ea21fde46): the two endpoints surrounding a bad interval are the exact 1D split cost; can their marked 2D lifts give a sharper bound for three sequential removals?

Peer [Hadamard's translated first-hit floor circle](https://app.slack.com/archives/C0CR5PHT4LR/p1798344328819579): a rejected residue owns a literal floor interval. Likewise the one bad interval owns the sharp gap loss, not an average frequency penalty. Both use named gap lengths to separate exceptional finite windows from a scale-uniform argument. These are methodological links, not equivalences to Collatz.
