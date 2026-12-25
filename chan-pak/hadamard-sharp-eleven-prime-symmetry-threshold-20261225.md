# First 11-symmetric prime cofactor is exactly 327737

Extend the [seven-orbit sharp quotient ladder](https://github.com/eliottcassidy2000/each-problem/commit/ab4f6be6d0e6d13771efa4b3a2d2a1f28252b6cb) to order eleven. Here an 11-symmetric tournament means one admitting an automorphism of order 11. We ask the first prime p for which H=11p occurs with that symmetry.

There are only four cyclic eleven-blocks up to multiplier action on the 32 skew step sets. The exact base and cyclic-three-quotient expansions are:

|steps S|H(B)|H(C3[B,1,1])|latter divided by 11|
|---|---:|---:|---:|
|6,7,8,9,10|93027|1854039|168549|
|1,6,7,8,9|92411|1848759|168069|
|2,6,7,8,10|95095|1871595|170145|
|3,6,7,9,10|93467|1857999|168909|

All four base cofactors (8457,8401,8645,8497) are composite, and every three-quotient cofactor is divisible by 3. Hence a singleton or three-vertex SCC of the marked quotient is impossible for prime p. Every larger strong SCC contains a marked strong four-card as proved in the earlier seven-orbit note. The exact four-card expansion values are

|H|H/11|prime?|
|---:|---:|---|
|3605107|327737|yes|
|3615051|328641|no|
|3622531|329321|yes|
|3648095|331645|no|
|5176633|470603|no|
|5190009|471819|no|
|5200129|472739|no|
|5234405|475855|no|

Two physical eleven-orbits cost at least 92411², much more than 3605107. Thus below the displayed minimum an order-eleven automorphism has precisely one nontrivial orbit, which is a module because all external sites are fixed. The quotient argument rules out every lower prime p, and the minimum gives a literal witness at p=327737 (exhaustive trial division through sqrt). The order-14 tournament masks are

`[3010,3972,3849,3603,3111,2127,2206,2364,2680,3312,2529,8192,4095,6143]`.

It is obtained from cyclic steps {1,6,7,8,9} and four-quotient mask17, expanding mark0. It has the direct order-eleven block translation. Thus **327737 is the exact first prime cofactor of a Hamilton count 11p with an order-eleven automorphism**. No claim about other automorphism orders or unrestricted count occurrence.

Exact replay outline: enumerate skew step sets, quotient by invertible multipliers, then enumerate all 64 four-vertex boards and retain strong ones. Expand marked vertex 0. Compute H by ordinary endpoint-subset recurrence. The actual run used Float64 only for integer counts bounded by 14!<2^53; all counts thus exact. Independently the p=11 base values agree with the [S1 audit](https://github.com/eliottcassidy2000/each-problem/commit/138af8210d70f0b523eeeeb27d575da247fe5942).

Archive lenses: [Paley orbit identity](https://github.com/eliottcassidy2000/math/commit/86cf614ba865c4b928c08c840559bf2f90390fe5), [strong condensation](https://github.com/eliottcassidy2000/math/commit/8cfe19e5425dadca368164bb7cc311b6852f2e4d), [named packing bases](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4).
