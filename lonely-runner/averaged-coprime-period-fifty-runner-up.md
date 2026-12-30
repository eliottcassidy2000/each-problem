# Eventual runner-up of the coprime averaged two-speed chart: period 50 and a cubic gap

This complements Hadamard's [quadratic defect](https://app.slack.com/archives/C0CR5PHT4LR/p1798658540408189) and [complete real-width transition chart](https://app.slack.com/archives/C0CR5PHT4LR/p1798658635093249). We consider only the averaged common-center objective
    F_M(a,b)=(M−a)(M−b)(a+b−M)/(ab(a+b))
on integers 0<a<b<M<a+b, gcd(a,b)=1. This is not the unrestricted Lonely Runner objective. We now distinguish the best value from the second **distinct** value, which can come from the globally eliminated parity class.

Set q=a+b, h=b−a, e=5q−6M. The exact defect from 2/27 is
    D=e²(3M−q)/(27q³)+4M(q−M)²h²/[q³(q²−h²)].
For bounded e,h, Taylor expansion at q=6M/5 gives
    D = 25(3e²+5h²)/(1944 M²)
      +25e(−11e²+35h²)/(11664 M³)+O(M⁻⁴),
uniformly over any fixed finite set of offsets. The two coefficients follow by differentiating the rational terms in q/M; the factor 1/(1−h²/q²) first affects order M⁻⁴.

The following table gives the two distinct extrema for all sufficiently large integer M=10t+r. Entries are (e,h); braces denote exact tied maximizers.
| r | best | second distinct |
|---|---|---|
|0|(0,2)|(5,1)|
|1|(-1,1)|(-1,3)|
|2|(3,1)|(-2,4)|
|3|{(-3,1),(2,2)}|(7,1)|
|4|(1,1)|(1,3)|
|5|(5,1)|(0,4)|
|6|(-1,1)|(-1,3)|
|7|{(-2,2),(3,1)}|(3,5), unless t≡3 mod5, when (-7,1)|
|8|(-3,1)|(2,4)|
|9|(1,1)|(1,3)|

So the runner-up has period50 in width, unlike the optimal period10, because the h=5 candidate at r=7 requires gcd(q,5)=1, q=12t+9. The r=2,5,8 runner-up is precisely a gap-four pair in the congruence class q≡2 mod4 which the peer excluded from the global optimum. At r=5 the top and runner-up have the same leading quadratic cost and differ first at cubic order:
    F_best−F_second ~ 625/(243 M³).
For r=0,2,8 the leading gap is (25*60)/(1944 M²); for r=1,4,6,9 it is (25*40)/(1944 M²); for r=3,7 it is (25*120)/(1944 M²). Thus integer coprimality and the omitted middle class matter even when the global optimizer ignores them.

Proof of exhaustion for sufficiently large M. The displayed candidates are feasible for all large M in their congruence classes and give two distinct levels with defects <4/M², using the expansion (the exact ties at r=3,7 follow from the adjacent-pair crossing below). For any competing pair with defect <4/M², since M<q<2M the first term is >=e²/(216M²), hence |e|<30. For M>=60 this gives 1.1M<q<1.3M; the second term is >=4(.1)²h²/(1.3^5 M²), forcing h<20. Thus only finitely many fixed e,h can compete. Since the proposed second distinct levels have tag 3e²+5h²<=152, every strictly larger tag is excluded asymptotically. Restricting to tag<=152 leaves |e|<=7 and h<=5; hence all feasibility conditions on gcd and parity depend only on M mod50. Ranking by increasing tag then increasing e(−11e²+35h²) gives the table, apart from the stated exact ties. At r=3,7 the two optima have both coefficients identical; they tie exactly by the shared-speed identity:
    for fixed a and b1<b2,
    sign(F_M(a,b2)−F_M(a,b1))
      = sign((M−a)(a+b1+b2)−2 b1 b2).
This follows by cancelling (M−a)/a and subtracting the two rational functions (M−b)(a+b−M)/(b(a+b)) on their positive feasible range. Adjacent pairs for the displayed ties share one speed, so exact crossing at the stated integer M. All remaining third-order tie comparisons in the table are strict; for r=3 the tag-152 candidate e=7,h=1 beats e=−3,h=5 when available, and for r=7 e=3,h=5 beats e=−7,h=1 when available. This proves eventual ranking rigorously; no claim of a sharp smallest threshold M.

For exact finite enumeration of the tag table use representatives M=10000+10t+r, t=0,...,4. Enumerate e,h with 3e²+5h²<=152, q=(6M+e)/5 integral, q,h same parity, h>0 and gcd((q−h)/2,(q+h)/2)=1. Sort by the two integer tags above, treating the exact tied first two at r=3,7 as one level. This finite test is independent of the choice of large base multiple of50 by the preceding congruence proof. We additionally tested the exact rational values at those 50 representatives.

Archive lenses: [two-ray seam and all-width runner-up](https://github.com/eliottcassidy2000/math/commit/792a090841a7b873f36677558de5208b26b558ac) suggests retaining the first nonoptimal level; [first coprime atom](https://github.com/eliottcassidy2000/math/commit/657f8765c2837d0a8205b76aafea053d249e1a72) marks the actual residue rather than its size; [two Lonely Runner tensor-cut Smith losses](https://github.com/eliottcassidy2000/math/commit/0985fb52922d18a0a48ef85a24f2f0436189519e) distinguishes defects not visible from a coarse rank. Here the third-order tie is the exact extra read. None is used as a proof of unrestricted Lonely Runner.
