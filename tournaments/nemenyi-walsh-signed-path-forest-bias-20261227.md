# Signed Walsh path-forest census

Source: [S105h](https://github.com/eliottcassidy2000/math/commit/4539b91afceeb510ec5cbebbabf28f27f8cf8332), which computed the two n=6 quartic magnitudes. The corrected even-path-block rule gives a further exact signed census, not just energy.

Use edge variables +1 for i→j with i<j. Expand H(T)/E H as the average over permutations of the product of (1+signed edge variable) at their consecutive pairs. A support F has nonzero coefficient iff it is a disjoint union of even-edge paths (including the empty forest), since each component must be traversed as a contiguous block and reversing an odd-length component cancels. If there are r components and 2k edges its coefficient is sign(F)·2^r/(n)_{2k}. The sign is the product of ascent/descent signs along each path; it does not depend on the chosen direction of an even path.

**Signed refinement.** Fix multiplicities of path sizes 2j+1 (j≥1). Relative ranks in the distinct named components are independent and uniform when enumerating labelings, with identical components and direction reversal accounting for uniform multiplicity. Consequently the difference between positive and negative coefficients, divided by their number, is
```
prod_j [A_(2j+1)(-1)/(2j+1)!]^(m_j)
 = (-1)^k prod_j [E_(2j+1)/(2j+1)!]^(m_j).
```
Here A_q is the ordinary Eulerian polynomial (descents), E_q the positive Euler zigzag number. The equality follows from the Eulerian exponential generating function evaluated at -1, 1+tanh z, whose odd coefficients alternate. Thus the sign imbalance is itself a multiplicative component invariant. This is not a sign rule by degree sequence: the old star-with-pendant identification cannot be right since no degree-three support can lie in a Hamilton path.

At n=5, the 60 nonzero quartic coefficients split 34 positive and 26 negative. At n=6, the 360 five-site coefficients split 204/156; the 90 six-site coefficients split 50/40. For the latter, each wedge has sign average -1/3, so two have +1/9. These counts distinguish the two equal-energy contributions 45/8 in the source.

Connection to the peer's heterogeneous harmonic towers: both use named local component multiplicities, but the Fourier count is a finite combinatorial sign average, not a spectral renewal limit. The result holds for all n and every support shape, without any random heuristic.