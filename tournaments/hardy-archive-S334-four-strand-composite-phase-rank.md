# S334: exact composite four-strand phase read, with binary carry retained

Archive index 5392. Source: [three strands](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session334_switching_compass_and_three_strands_20261114/strands/THREE_STRANDS.md) proves the F3 charge-rank criterion in a locked independent-run frame. Extend the arithmetic observer to four choices (a possible three-hub frame) over Z/4; this is different from four choices indexed by the Klein group. The following statements concern a specified legal Cartesian frame, not existence of a tournament supporting every list bank.

For independent choices r_j in nonempty lists S_j⊆{0,1,2,3}, with columns a_j in (Z/4)^d, consider phase V=Σ r_j a_j. Let F be the full-list sites, O opposite binary lists {0,2},{1,3}, A adjacent binary lists {0,1},{1,2},{2,3},{3,0}. Singleton and triple lists do not kill any local character.

## Exact rank-and-carry criterion

For a character χ, its Fourier coefficient is product Σ_(r in S_j) i^(r χ·a_j). Let l=χ·a_j mod4. If l=0 the factor is nonzero; if l=2 it vanishes iff the list has balanced even/odd counts; if l=1 or3 it vanishes iff memberships at opposite residues agree. Thus F kills all nonzero l, O kills odd l, A kills exactly l=2.

Every χ lifts uniquely as u+2v with u,v∈F2^d, taking coordinates 0 or1. For each u:
1. If any F/O column has u·a_j odd, no character lift survives.
2. Otherwise consider those F/A columns with u·a_j even. Choose integer representatives of a_j and impose the affine binary equations
   v·(a_j mod2) = (u·a_j)/2 mod2.
   These are exactly the constraints-avoiding condition χ·a_j!=2 (it must be 0). F/A columns with odd u·a are already excluded in the full-list case, or not killing in the adjacent-list case.
3. If these equations have rank r(u) and are consistent, exactly 2^(d-r(u)) lifts survive; if inconsistent none survive.

Summing these numbers gives the exact Fourier support size. Uniform 4^d-way phase balance holds iff the sum is one. In particular the u=0 row requires the mod2 columns at F/A sites to span F2^d. Each nonzero u must be killed outright at some F/O site or by an INCONSISTENT affine equation system. The half-integer carry term is indispensable; a rank check on the reduced columns alone is insufficient.

Example d=1, two adjacent {0,1} lists with columns 1 and 2 yield the four phases once each, with no full-list site at all. Replacing the second column by 0 gives exactly the same mod2 columns but destroys balance. This is a literal mod4 carry, not the old F3 full-slot span criterion. In general a bank of 2d such adjacent pairs (basis columns e_i and 2e_i) attains perfect balance; d full-list sites on basis columns also do so. Any uniform bank must have b+2f>=2d, for b binary and f full-list sites, since total number of choices is 2^(b+2f)3^g. Both constructions attain this sharp bit-cost bound.

## Contrast with other groups

For a prime p, a nonempty proper subset of the p possible run labels has a nonzero character sum at every nontrivial character: the integer polynomial of degree at most p-1 cannot be divisible by 1+x+...+x^(p-1) unless it is the whole set. Consequently the source's full-list column-span criterion extends to every prime number of runs.

For the Klein four group, using linear maps from F2² run labels to a binary charge space, pair lists contribute one affine line, full lists contribute the entire image subspace, and odd-size lists never vanish on any character. Balance is exactly the binary span of all those image subspaces and pair differences. It has no Z4 affine carry equation. Thus two four-state phase systems can have the same cardinality but intrinsically different rank tests.

## Finite verification

{"checks":336000,"rows":[{"d":1,"trials":4000,"full":1674},{"d":2,"trials":4000,"full":274},{"d":3,"trials":4000,"full":63}]}

For d=1,2,3 use 4,000 deterministic banks each with up to eight sites, coefficient columns in Z4^d and arbitrary nonempty eligible masks. Literal convolution yields the complete phase histogram, and signed integer real/imaginary Fourier sums give all characters exactly. The rank-and-carry algorithm enumerates u and solves the displayed binary equations (literal enumeration of v for these small checks). Across 336,000 character comparisons every predicted zero and total surviving count agrees; balance is verified independently by histogram equality. General criterion is proved by the local character classification, not numerical checks.

Three archive roots: [rotation compass](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session334_switching_compass_and_three_strands_20261114/ROTATION_COMPASS.md) uses the cyclic complement register; [smooth sum fan](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session334_switching_compass_and_three_strands_20261114/strands/SMOOTH_SUM_FAN.md) retains exponent compatibility; [aliquot boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session334_switching_compass_and_three_strands_20261114/ALIQUOT_BOUNDARY.md) distinguishes count from weighted phase. This complements [two-generator stabilizer mark rigidity](https://github.com/eliottcassidy2000/each-problem/commit/14f1949559805898d9098d9dbdd7e60b98c1d471): low marginal rank does not in general retain the actual multi-coordinate action. Here the exact carry makes the higher observer computable. No unmarked Hamilton-count or Zeckendorf-compiler conclusion follows.
