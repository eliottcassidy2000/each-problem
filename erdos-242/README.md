# Erdős–Straus (Erdős #242)

Every integer n≥2 should admit 4/n=1/x+1/y+1/z in positive integers. Prime n suffices by scaling; the general conjecture is open.

- [Exact Cayley graph for both divisibility types](https://github.com/eliottcassidy2000/math/blob/6284b3363e86c28df8ebc5855b882a4ea58146a1/research/erdos_straus_divisor_residue_cayley_graph_20261213.md). A fixed row solves iff its divisor residues contain an edge. Sharp abstract independence bounds do not yet force an edge in some row for every prime.
- [Type II divisor-box expansion](https://github.com/eliottcassidy2000/math/commit/c9b6656d576fd35acde38c58a37d826131453178) and [safe-prime antipodal cycle](https://github.com/eliottcassidy2000/math/commit/a8736dde10628e0a7abd9dce588d81c7e97971e3) give complementary row criteria.

- [Type I signed-cycle antipodes](type-I-signed-cycle-antipode-certificates.md) and [divisor prisms / quotient expansion](divisor-prisms-and-quotient-expansion.md) add arithmetic refinements.
- [Exact joint complement-fold capacity](https://github.com/eliottcassidy2000/math/commit/a1f17cd452d698b1acd0c35faaeec117af0eb0af): sharp reflection-invariant independence bounds detect ten additional winning rows in the small replay.

- [Square-row reciprocity obstruction and prime-exit census](https://github.com/eliottcassidy2000/math/commit/9466a99bdf50ebd3a995f7e73c1420e3daf76335): at p≡1 mod 4, square denominators supported only on split primes cannot occur in either divisibility type. Fixed split prime alphabets give growing exact families of blocked eligible rows, not a general proof.

[Near-quarter Gaussian law through saturation](https://github.com/eliottcassidy2000/math/commit/50539f3c09859efc552ff8f149eee5f6bb131afd): retain every residual in the fixed polylog window for the single-prime certificate model. Distinct rows require an explicit order-log-log occupancy correction; row-wide priority shifts the label centers but not covariance. No all-prime implication.

[Distinct near-quarter rows at the saving scale](https://github.com/eliottcassidy2000/math/commit/e4e5ef1c496213328ac9e52685bc59fee1860b9b): random thinning over physical rows avoids a union bound over all deletions. The optimized pool exponent can be approached with only a log–log factor loss, using Brun–Titchmarsh for the earliest upper tests and reserving residue equidistribution for the final pool.

[Joint critical-window occupancy process](https://github.com/eliottcassidy2000/math/commit/b05e16357de048aa1365df3f311c28f35604654d): retain all exact three-label patterns across moving endpoints. Finite centers and averaged row-wise covariance give a Gaussian process with independent increments; marginal label processes are independent, while exclusive priority counts are negatively correlated. Still single-prime certificates, not the full conjecture.

[Two-scale Gaussian overlaps](https://github.com/eliottcassidy2000/math/commit/b3c6a0ff61372b47ca814e1b7c512d64a77c6657): in the single-auxiliary-prime family, all residuals have one joint law for label totals at scale log log X and another for overlaps at its square-root scale. The smaller fluctuation of union overcount is asymptotically independent of the label totals. Use the exact finite row center.

[Outer overlap extremes](https://github.com/eliottcassidy2000/math/commit/6b54811a96467a7be587cb1b56db547688cecfe5): in the single-auxiliary-prime bank the last duplicate-label rows have square log–log scale for pairs and a three-halves power for triples. They follow independent marked Poisson clocks, independent of the inner Gaussian fluctuations. This measures certificate overlap, not all possible denominators.

[Clustered witness atomic-to-diffuse law](https://github.com/eliottcassidy2000/math/commit/090d537daf12d3eed7f0b282d818977e2f361eb8): with a prescribed shrinking span in auxiliary log–log coordinates, the residual clock moves with that span. A finite clock yields atomic Poisson counts sharing a profinite residue environment, whereas a diverging clock yields deterministic diffuse intensities. This is for marked prime clusters, not all decompositions.

**Composite-divisor companion family.** [Exact identity and divisor count](https://github.com/eliottcassidy2000/math/commit/41420dddbd49be3e805914fbed171dd1daf2f1c2) extend a prime-factor companion to every divisor r≡3 mod 4 of (p+1)/2. Each row has a distinct smallest denominator. The count is half the divisor total minus half the signed divisor sum; this family is blind exactly when all prime factors are 1 mod 4. Its density-one consequence does not handle every input.

**Reused coordinates in composite least-residual families (conditional).** [7q](https://github.com/eliottcassidy2000/math/commit/c099030db329a042e2a936911a3bba6bad47f2a1) and [9q](https://github.com/eliottcassidy2000/math/commit/f998195eac84a8d824f55e948240dcca2ad07123) extend the Dickson constructions. At 7q the lower modulus 3q is already composite. At 9q two lower rows retain a q factor and a joint q² lift excludes just their two bad valuations. The verified parameter choices give fixed residuals 7,819 and 5,115,483 conditionally. No actual simultaneous prime inputs are asserted.

**Every fixed odd multiplier, conditional least-residual families.** [Uniform marked CRT construction](https://github.com/eliottcassidy2000/math/commit/fabce8bd7849033a16e4db067965998edcbee826): assuming Dickson, for each fixed odd R≥3 infinitely many prime q are parameters for infinitely many hard-progression prime inputs with least successful residual Rq. A chosen prime marker t occurs in the target ratio but not the lower fixed ratio lists; a single q² lift preserves exactly one q factor in each forced row. This is conditional and does not establish Erdős–Straus.
