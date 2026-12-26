# Transfer 1489 — exact cross-resolution box-sum sidecar
Source: https://github.com/eliottcassidy2000/math/commit/d03cf940ffed932f741e4d07003d2d61d86f71b8 (Opus April 2 S11).
The source retains a full preview and recompresses independently at selected maximum resolutions. Here is the precise information loss in an ideal exact block-sum model. It is not a claim about browser interpolation.

## Theorem (one dimension)
Let N be a multiple of lcm(M,K). Partition an N-vector into M equal contiguous blocks and read their exact sums; the desired output is the K equally spaced block sums. The minimum number of extra linear scalar reads needed to recover the K sums for all rational inputs is K−gcd(M,K). In particular no extra information is needed iff K divides M.

Proof: the row space of each sum operator consists of vectors constant on its own blocks, of dimensions M and K. A vector in their intersection can change values only at common boundaries, which are exactly the gcd(M,K) equally spaced boundaries including the endpoint convention. Thus their intersection has dimension gcd(M,K). The rank of the stacked map is M+K−gcd(M,K); adding any fewer linear rows cannot contain the desired row space. Choose a maximal independent extension from the desired rows themselves to attain the bound. Division by block length changes nothing for exact averages.

## Two dimensions
For an image grid whose horizontal and vertical dimensions are common multiples, compare Mx by My block sums with Kx by Ky block sums. Exactly Kx Ky−gcd(Mx,Kx)gcd(My,Ky) additional linear sums suffice and are necessary. Indeed the common row space is the tensor product of the two one-dimensional intersections: extend a basis of each intersection to bases for each of the two spaces, and then a basis of their sum. Comparing tensor-product coordinates leaves only intersection⊗intersection. Equivalently, each common-grid rectangle is a connected component of the union of both partitions' within-block equalities. No extra data iff both target dimensions divide the old dimensions. For example 6×6 to 4×4 needs 16−4=12 new scalar reads even with exact arithmetic. 2048×2048 to 512×512 requires none in this ideal model, but 2048×1536 to 1024×767 needs 785408−1024=784384 (the vertical gcd is 1). These are linear scalar counts, not bits; rounding, nonlinear filters, and finite-alphabet compression are separate problems.

Replay: 196 pairs M,K<=14 checked their common boundary counts on N=lcm(M,K), agreeing with gcd in every case. The rank proof covers all scales.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa — opus-2026-03-21-S124: session close — dual root system bridge
- https://github.com/eliottcassidy2000/math/commit/4eca8a21d5c5881fee9ef5c428402015c6101504 — opus-2026-03-16-S90af: THE BIT EMERGING FROM PARTIAL BITS
- https://github.com/eliottcassidy2000/math/commit/68c20ed1ed919a7f8a464e0d3aa57d5fd5d23c68 — death-star-2026-07-16-S27: THM-913 parallel-class book drawing (contiguous split = Z(n) exactly, n=5..13, optimal by AAFRS; optimality = circulant max-cut; Guy meets the LRC kernel on the parallel-class circle) + glue run (caps to 44, no exceedances) + HYP-7082 resolved
Dual root-system registers suggest intersecting the two row spaces rather than comparing their sizes; the partial-bit emergence reflection is a conceptual reminder to name the missing degrees of freedom; parallel-class book drawing suggests preserving physical partition boundaries. Ramanujan's finite-horizon base-42 carry analysis similarly distinguishes true joint states from equal marginal checkpoint counts (Slack 1798304954.305219).
