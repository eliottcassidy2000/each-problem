# Four exact rank-four reset residue classes

Extend the [Fano reset model](https://github.com/eliottcassidy2000/each-problem/commit/d717e7bda6712c464035703876e8c6d2ff10ced8) to sixteen states in F₂⁴. Read a multiset of nonzero linear characters, require minimum Hamming distance at least D, use the shortest possible bank, and visit all states once starting at zero. For D≡0,4,6,7 mod 8, the exact minimum reset counts are respectively **7D, 7D−2, 7D−1, 7D**. These minima still hold with prescribed alternating nonzero linear polarity.

Write D=8q+r. Each nonzero character has weight eight on the fifteen nonzero states, so the length N≥ceil(15D/8), namely 15q+g where g=0,8,12,14 at these residues. The explicit banks below attain it. At equality let the fifteen weights be D+s_x. Put S=∑s_x=8g−15r, which is exactly r for these four residues. The incidence matrix F of x·l=1 satisfies FFᵀ=4I+4J. Its inverse gives
`m_l=q+(1/4) sum_(x:l·x=1) s_x`.
As S<8 all extra character multiplicities are 0 or 1. Thus the shortest banks have precisely these residual parts, up to linear changes of coordinates:
- r=0: empty.
- r=4: for every l seeing any positive s_x, the sum must be four, hence l sees all positive sites. Distinct sites are separated by a character, so the surplus is four at just one x. Read the eight characters seeing x.
- r=6: omit three characters from the full simplex. They must be a line (otherwise some x sees all three, violating the distance), and conversely any line works. Surplus two occurs on the three nonzero sites annihilating the line, zero elsewhere.
- r=7: omit one character. Surplus one occurs on its seven nonzero annihilators.

For a Hamilton order (0,x₁,…,x₁₅), the reset charge is 7D+(∑s_(x_i+x_(i−1))−s_(x₁₅))/2. Thus the maximum endpoint surpluses above give the stated lower bounds, with integrality rounding at r=7.

Witnesses below are binary vectors written as integers (dot product is bitwise inner product). Add q full simplex copies to each bank. For r=0 any order works (for a polarity constraint alternate between the halves).
- r=4, positive surplus at 1: order 0,3,4,7,2,5,6,9,10,13,8,15,12,11,14,1. Polarity 1.
- r=6, omit 1,2,3: order 0,5,2,7,1,6,3,12,9,14,8,15,10,13,11,4. Polarity 4.
- r=7, omit 1: order 0,3,2,5,4,7,6,9,8,11,10,13,12,15,14,1. Polarity 1.

In each displayed order every step has zero surplus; endpoints give the requisite savings or zero. Linear coordinate change transports the exhibited polarity to any prescribed one. The residues 1,2,3,5 are not covered here.

Three archive parallels: [uniform cells versus a realization frame](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L26530-L26537), [smoother observer and exceptional geometry](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51092-L51099), [expanded bank and named repair](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L72224-L72231). This concerns a finite linear reporting register.
