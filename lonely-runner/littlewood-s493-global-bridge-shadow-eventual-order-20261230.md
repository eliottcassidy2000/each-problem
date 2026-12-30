# S493: all owner rows have an affine-periodic bridge shadow

Source [S493 owner row shadow](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc_n18_abstract_certificate_s493.out) and actual owner_delta_report in [the S493 source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_n18_abstract_certificate_s493.py). The local six residual gate endpoints do not distinguish bridges6 and12. The signed global table now has an exact continuation and a sharp eventual sign.

For threshold 1/18 retain fan F={1,5,7,9,11,13,17}. For any owner u≥1, let Δ(u) be the count of its distinct endpoints protected by F∪{6} minus those protected by F∪{12}, counting strict protection as in S493. Define signed function χ(t)=1 if unprotected by F and protected by6 alone, −1 if unprotected by F and protected by12 alone, zero otherwise. Thus by reflection Δ(u)=2Σ_{m=0}^{u−1}χ((m+1/18)/u).

## Exact interval and boundary compiler
All walls have denominator dividing P=18·lcm(F∪{6,12})=55,135,080. Partition the circle into open cells between distinct walls. χ is constant on each open cell; evaluate walls separately because all protection tests are strict. If an open cell (a/P,b/P) has sign z, the owner-positive sample count there is
    max(0, ceil((18ub−P)/(18P)) − floor((18ua−P)/(18P)) −1).
A wall a/P is sampled iff 18u a−P is divisible by 18P. Multiplying these by signed values and summing, with the overall factor2, gives the exact Δ for every u. No averaging of boundary marks is used.

For reproducibility, all nonzero open-cell triples (a,b,z) and all nonzero walls (a,z) are:
    [[4476780,4733820,-1],[8717940,8933925,1],[9444435,9549540,1],[13528515,14039025,-1],[17867850,18038020,1],[18718700,18888870,1],[22882860,23191740,-1],[27057030,27312285,1],[27822795,28078050,1],[31943340,32252220,-1],[36246210,36416380,1],[37097060,37267230,1],[41096055,41606565,-1],[45585540,45690645,1],[46201155,46417140,1],[50401260,50658300,-1]]
    [[4476780,-1],[4733820,-1],[8717940,1],[8933925,1],[9444435,1],[9549540,1],[18038020,1],[18718700,1],[22882860,-1],[23191740,-1],[27312285,1],[27822795,1],[31943340,-1],[32252220,-1],[36416380,1],[37097060,1],[45585540,1],[45690645,1],[46201155,1],[46417140,1],[50401260,-1],[50658300,-1]]
Generate the same table by listing endpoints (18m±1)/(18v) mod1 of every v∈F∪{6,12}, scaling by P, sorting, and testing the strict integer distance predicate on each exact midpoint and wall.

### Sharp eventual law
The 16 nonzero open cells consist of 10 positive and 6 negative cells, length numerators 1,833,370 and 2,152,860 respectively; there are 22 nonzero boundary points. Therefore
    Δ(u+P)=Δ(u)−638,980
for every positive u, since each cell count increases by its length numerator and each boundary congruence repeats. More directly,
    |Δ(u)+638980 u/P|≤76.
Each open-cell count differs from its length times u by at most one, each boundary adds at most one, and there are 38 signed entries. Hence Δ(u)<0 for u≥6558. The exact floor/ceiling formula on 1≤u≤6557 gives the last strict preference for bridge6 at u=636 and the last tie at u=839; **every owner u≥840 prefers bridge12 by aggregate count**. The initial 2..18 rows reproduce every literal S493 difference: −2,+2,+4,+2,−2,+6,−4 at u=7,8,9,10,11,12,16 and zero elsewhere. This is a finite certificate followed by an analytic all-height tail bound.

At u=P no wall coincides with a positive endpoint (18u a/P−1 is not divisible by18), and the physical symmetric difference of bridge-added protection labels has exactly 2(1,833,370+2,152,860)=7,972,460 elements, while aggregate count difference is just −638,980. Thus eventual scalar preference does not subsume the marked owner constraints. More generally any two fixed finite speed banks and rational threshold have this affine-periodic owner count law, via common-denominator cell decomposition, even when their mean coverage agrees (then a purely periodic shadow persists).

This extends the [general single-protector endpoint tariff](https://github.com/eliottcassidy2000/each-problem/commit/88222b4f56fa068e6afcbe273677ef0291cbffe6) to simultaneous fan-masked coverage exactly. [Prime-factor bridge cover](https://github.com/eliottcassidy2000/each-problem/commit/70e479795f0799e0d8d39bff75e8dfe62535ba50) explains why the gate cannot tell these bridges apart; [all-skip anchor depth](https://github.com/eliottcassidy2000/each-problem/commit/bf6ec1548a66eed1fce7810a57d1e422ba93df6a) uses the same strict lattice counting idea; [joint gate-cover counterexample](https://github.com/eliottcassidy2000/each-problem/commit/ea28759ea643e948d0539063a93371637658ef11) warns against claiming an infeasibility certificate from these limited owner rows. This is a property of the two specified banks, not the general LRC18 obstruction.
