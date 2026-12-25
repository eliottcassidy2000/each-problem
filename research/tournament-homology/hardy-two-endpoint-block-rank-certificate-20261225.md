# Split forbidden constraints by both endpoints

Transfer 371; [KPS S53 engineering synthesis](https://github.com/eliottcassidy2000/math/commit/3bbf7192d577584fd881d032b546b7b609ae5392) emphasizes sparse ranks and multi-prime arithmetic. Agreement of two prime ranks alone is not a rational upper-rank certificate: an integer minor can be divisible by both primes. A precise alternative is as follows. If all columns have Euclidean norm ≤√s, and rank mod each prime in a distinct bank is at most r, then every (r+1)-minor is divisible by their product, and its absolute value is ≤s^((r+1)/2). If the product strictly exceeds this bound, those minors vanish integrally. A nonzero r-minor modulo any prime supplies the lower bound. For allowed-path raw face columns take s≤d+1. Unit-pivot sparse integer elimination is stronger when it succeeds: each pivot normalized by ±1 and zero residual columns certify the rank simultaneously in every field and saturated image over Z.

There is also a new reduction before any arithmetic: forbidden faces retain **both** first and last vertices. Neither endpoint deletion can make a forbidden face; all interior faces retain both endpoints. Thus constraint blocks split by the ordered endpoint pair, including for repeated-vertex regular path conventions (when the whole path has coincident endpoints, use the diagonal endpoint block; degenerate faces do not affect the assertion). In the distinct-path Paley tournament, affine x→ax+b with a nonzero square identifies all ordered distinct endpoint pairs with exactly one of two representatives, (0,1) and (0,nonresidue). Each has multiplicity p(p−1)/2 across all roots. Therefore only two sparse blocks need elimination in ANY degree, without assuming equality of actual differential ranks across Fourier modes.

At P19, representatives 1 and 2; exact ranks from signed unit-pivot elimination (no nonunit pivots or unsafe intermediate integer in the bank):
 d   A_QR  J_QR  A_NQR J_NQR   root Ω=9[(A−J)_QR+(A−J)_NQR]
 3     36      8     40      8       540
 4    264     83    340    104      3753
 5   1976    860   2500    968     23832
 6  13444   7200  17360   8464    136260

At degree6 J pivot nonzero storage 28,489 and 30,752 entries, maximum column size 24 and 23. Modular ranks over F101 and F191 independently agree, but the unit-pivot certificate is what proves every field. This strengthens the archived sparse result and separates exact arithmetic from empirical cross checks.

Algorithm: enumerate rooted distinct paths ending at e∈{1,2}, skip all other endpoints; for each interior deletion that creates a forbidden shortcut add signed row for the ordered face. Sparse column reduction chooses the smallest occupied row, uses earlier normalized unit pivot to cancel, and verifies new pivot is ±1, otherwise stops rather than dividing by an unverified integer. Count zero and pivot columns. The [nine-clock transport](https://github.com/eliottcassidy2000/each-problem/commit/a015a8c6116dfcdbc1fb835e13def61a2f63521e) shows why this optimization is limited to Ω constraint ranks: actual allowed boundary faces move endpoints.
