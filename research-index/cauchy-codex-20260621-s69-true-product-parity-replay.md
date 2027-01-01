# S69 transfer: exact product parity replay and two-evaluation criterion

Actual [S69 odd-support scout](https://github.com/eliottcassidy2000/math/commit/10b19bc80bf9870e9096dc2b663fa70cd4726d92) (the manifest's initial [checkpoint](https://github.com/eliottcassidy2000/math/commit/0090bb24b0ff0c1a3856bba02d8f73cb0292aa3e) only records session metadata), [Schur bridge](https://github.com/eliottcassidy2000/math/commit/aa09013800e5ad431db051319122b1c3474a3f27). Apply the [corrected S68 product quadrature](https://github.com/eliottcassidy2000/each-problem/commit/55738bf8e21748ae16be8a75f48b66d1fc644cba) to every factorial layer, not only the cover atom.

Write Q_t for the product-minus-actual missed-count masses, D(z)=sum_t Q_t z^t, and W_j=sum_t binom(t,j) Q_t. Exactly sum_j W_j x^j=D(1+x). Therefore signed Even=(D(2)+D(0))/2, signed Odd=(D(2)-D(0))/2. In particular signed-odd dominance |Odd|>|Even| is equivalent to D(2)D(0)<0; no independent signed parity test is needed. D(0)=Q_0, D(2) is the difference of the two E[2^T] reads. This identity does not equate unsigned envelopes, which still require layer marks.

There is no universal unsigned parity inequality from factorial inversion alone, even under equal means. For two abstract laws supported on {0,1,2}, start from uniform and perturb by delta(1,-2,1), with small positive delta. Then only W_2 is nonzero (equal to delta), and the even envelope is all the mass. On {0,1,2,3}, perturb uniform by delta(-1,3,-3,1); then only W_3 is nonzero (equal to delta), and the odd envelope is all the mass. These are exact probability-law countermodels, not asserted physical runner realizations.

## Corrected ten-row census

Source rows in original order; all arithmetic before final reporting decimal approximations uses integer fractions. In 32,256 endpoint-affinity checks the midpoint miss probabilities are exactly the means of their endpoint values. Use the degree-b Bernstein integration law per mask as in S68, and compare to literal rational wall integration on the physical line. Old midpoint results are independently recovered.

| row | corrected Q0 | corrected odd L1 share | signed odd dominated? |
|---|---:|---:|---|
|4+4 at 14,28| -25169807/2830717260 | .53712149 | no |
|4+4 at 14,30| -13139171/4294881360 | .55949781 | no |
|4+4 at 30,80| -68905531/11093344416 | .64071885 | yes |
|4+4 at 15,31| -22819249/2147440680 | .56476850 | no |
|4+4 at 40,61| 87243554963/9879880772160 | .55273463 | yes |
|4+4 at 80,121| 173001418559/20851143722640 | .55997730 | yes |
|5+3| -227515/118713672 | .48015159 | no |
|3+3+2| 204696767/57697542630 | .51804527 | yes |
|five 2-blocks| -1310096121181/93106921650624 | .71474082 | no |
|seven singletons| -7586871109925/691974784572029 | .48333658 | no |

The previous aggregate unsigned odd share .52893963 was a midpoint-surrogate statistic. True even L1=.71337529, odd L1=.92558071, odd share=.56473799; signed odd dominance rises from two to four rows. In particular 3+3+2 changes sign from -51629953/57697542630 to +204696767/57697542630. The odd envelope remains larger in aggregate but not on every physical row. Five 2-blocks' odd share is .71474 rather than .63295. Corrected Schur-count Pearson correlations on the same ten cases are .33988 with odd share and .30233 with |Q0| (old .3748 and .6326). The source's qualitative distinction between the two support notions survives, but the second correlation substantially weakens.

The corrections to Q0 in order of the block shapes are 79/18522 for each of the first six, 55/49392 for 5+3, 32/7203 for 3+3+2, 11499/941192 for five 2-blocks, zero for singletons. The exact quadrature is necessary even to determine the sign on a named physical row.

## Reproduce

For each row, collect all slow breakpoints j/(7d) from the nonzero offsets d inside its blocks, plus 0 and 1. At endpoint x and for each block B, sort the phase walls (j/7-dx) mod 1 and 0,1. Each interval has a constant color-hit mask, so add its length to all submasks of its missed inner colors. For every slow cell and miss mask S, compute the endpoint factors L_i,R_i. Expand the homogeneous polynomial product_i(L_i+R_i z); its degree-j coefficient sums all endpoint products with j right choices. Multiplying that coefficient by j!(b-j)!/(b+1)! and summing gives the exact cell mean product. Multiply by cell length and sum. The old midpoint product is product of the midpoint mask probabilities times cell length, useful only as a comparator. For the actual law, use sorted physical breakpoints j/(7s) for every speed s, with exact midpoint phase masks and interval lengths. Subtract masks, group by popcount to obtain W_j, sum signs and magnitudes. The 32,256 checks count individual block/mask/cell equalities at the endpoints and midpoint; no assumption that products are affine.

Three fresh archive reads: [exact Bernoulli autocorrelation transfer](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L11196-L11205), [cylindrical winding versus transitive-chain score](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L23744-L23753), [signed below-mean tail versus unsigned discrepancy](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L31549-L31558). These motivate exact quadrature, separate pressure charts and keeping signed tails. [Atlas hidden mixed direction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md) and Hardy's actual HN joint Scope clique similarly distinguish combined witnesses from separate marginals. No general high-height envelope or LRC proof is asserted.
