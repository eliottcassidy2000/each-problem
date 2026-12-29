# The first rare support shell at every fixed staircase defect

With the notation and component table in [the second coefficient proof](https://github.com/eliottcassidy2000/each-problem/commit/86301ed8da58a9e49cfa0551101cb7a27cb814bf), put d=2q+e, e=0 or 1, and S=7q+2e. Write F_d(z)=[y^d]exp(sum_{j>=1} y^j P_j(z)), omitting the ordinary defect-zero triple term. The top monomial of F_d is z^S/(140^q q!). The **next possible support**, S-3, has coefficient equal to the top coefficient times

    R(q,0) = (350/3)q + (1400/99)q(q-1);
    R(q,1) = (469/6)q + (1400/99)q(q-1).

For q>=1 these are positive. For d=0,1 there is no nonmaximal support.

## Why exactly these four repairs appear

Score the loss against S. Every positive even defect j individually has support <=7j/2, with equality only for the seven-index defect-two pentagon component. For j>=6 its bound 2j+3 leaves a loss >=6. At j=4 the only loss-three option is size 11. Every positive odd defect j individually has support <=7(j-1)/2+2, with equality only for the ordinary doublet (j=1). For j>=5 use 2j+1 from evenness of extra cycle length, and 2s=j mod 3; the loss is >=6. At j=3 the only loss-three option is size 6. Two odd components together cost another three sites compared with the even benchmark. This charges costs additively and leaves only these possibilities:

1. A defect-two component drops from size seven to size four. The ratio is q*(8/4!)/(36/7!)=140q/3.
2. Two doublets replace one prime-size-support defect-two component. The ratio is 140q/(2!) for e=0 or 140q/(3!) for e=1, because e doublets are already present.
3. A size-11 defect-four component replaces two defect-two components. Its ratio is q(q-1)*(28800/11!)/(36/7!)^2=(1400/99)q(q-1).
4. Only with e=1, the doublet and one defect-two component may become a size-six defect-three component. Its ratio is q*(42/6!)/(36/7!)=49q/6.

These exhaust support S-3. The component table through defect five is therefore sufficient for the first two support monomials at *unbounded fixed* d. Formal truncated exponential multiplication checks ratios for d=2,...,24 in addition to the proof.

## Observable implication

For a uniformly sampled pack of fixed valid defect d>=2, the probability its positive-defect components occupy fewer than S indices is R(q,e)/(2k)+O_d(k^-2). Indeed, on multiplying by exp(z^3/6), the ratio of the S-3 contribution to the S contribution is exactly R(q,e)/[2(k-S+3)], and the smaller supports contribute O_d(k^-2). For explicit polynomial coefficients use k=3r+s and m=(S-s)/3. The top two terms in the *falling factorial* basis after normalizing by k!/(6^r r!) are 6^m (r)_m/(140^q q!) and R(q,e)6^(m-1)(r)_(m-1)/(140^q q!). This is not uniform when defect grows with k.

Archive comparisons: [order-two and order-three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418) separates binary and ternary mechanism before taking a ratio; [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) warns not to infer uniformity from a fixed-defect expansion; [leading terms versus local traps](https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4) motivates checking the first term below the boundary rather than equating leading-degree data with the whole polynomial.
