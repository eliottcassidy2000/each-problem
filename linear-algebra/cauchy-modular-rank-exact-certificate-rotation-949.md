# Transfer 949 — exact modular rank certification instead of two-prime agreement

Source [S19c practical tools](https://github.com/eliottcassidy2000/math/commit/fd3ef948907e377d80dbd57652a2a0626c0a3b87) and archived [mod_rank_library.py](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/04-computation/mod_rank_library.py). Its docstring asserts that a prime larger than the absolute column sum bound guarantees characteristic-zero rank, and marks agreement at two primes as certification. Neither assertion holds in general. The modular rank computation itself is useful; the interpretation must be repaired.

## Explicit sparse counterexample against the actual default primes

Let N=89·97=8633. Write its binary digits as 1,b1,…,bk with k=13. Take variables x0,…,xk and y0,…,y_(k−1), and equations
`
y_i=x_i,
x_(i+1)=x_i+y_i+b_(i+1)x0,
x_k=0.
`
This is a square 27×27 matrix with entries 0,±1 (the first new bit b1 is zero) and maximum absolute column sum 8. Eliminating the y's and successively the x_i's, all with unit pivots, leaves Nx0=0; hence rank over Q is 27 and rank over either F89 or F97 is 26. Over F101 rank is 27. Both default primes exceed the column-sum maximum by a wide margin, and their agreement certifies the WRONG rational rank in the archived routine. Larger pairwise agreement alone has no uniform validity: replace N by the product of any selected primes and use the same accumulator. The 0,±1 and column-bound assertions are literal in this witness, not a large-entry diagonal shortcut.

## Deterministic upper certificate using the same modular eliminations

Let A∈Z^(m×n), and r=max rank_Fp(A) over distinct tested primes. Set P=product of these primes. Then rank_Q(A)≥r, since a nonzero modular r-minor is a nonzero integer minor. If r=min(m,n), equality is immediate.

Otherwise every (r+1)-minor is zero modulo every tested prime, hence divisible by P. With s=r+1, put H²=min(product of the s largest squared full column norms, product of the s largest squared full row norms). By Hadamard inequality the square of every s-minor is at most H². If P²>H², all such minors are zero over Z, proving rank_Q(A)=r. Strict inequality matters (a nonzero determinant may equal P). This is an exact integer threshold, not a heuristic. For ±1 sparse columns with at most L nonzero entries, H²≤L^s. A certificate can take more primes as needed without retaining their matrices simultaneously. Before crossing the bound, report a lower bound and a separate upper bound, not a certified equality.

## Localized certificate with a named pivot minor

Rather than check all larger minors, choose an r×r minor B invertible modulo a prime p. Permute rows and columns to display A=[B E; C D]. Over Q,
rank A=r+rank(D−CB^(-1)E).
The bordered (r+1)-minors are entries of det(B)D−C adj(B) E. It suffices to show this matrix vanishes, e.g. compute the Schur complement modulo p^a and use p^a>H. Since B is invertible over Z/p^a, this verifies all bordered minors vanish modulo p^a; the same determinant bound implies they are zero integers. This can be exact using one prime at sufficiently high lift precision. An alternative is an explicit rational nullspace of dimension n−r (or integer independent kernel vectors), checked by direct multiplication. Either certifies the missing upper bound. For eigenspaces whose defining entries live in a cyclotomic field, first specify an integral model and the desired specialization, because evaluating roots of unity in a finite field is not literally reduction of one fixed rational coefficient matrix.

## Arithmetic correctness of the memory argument

The archived uint8-named elimination internally stores int16; the main-array saving versus int64 is therefore 4×, not 8×, excluding scratch buffers. Its chunked modular matrix multiplication accumulates all int32 block products before reducing, so chunking alone does not prevent final accumulation overflow. For reduced nonnegative residues, reduce after EACH block and choose block width k with k(p−1)^2+(p−1)≤2^31−1 (or use a wider exact accumulator with its analogous range). These are implementation conditions, separate from the characteristic-zero rank theorem.

The [standalone exact Python replay](https://github.com/eliottcassidy2000/each-problem/blob/44ef758b7dcf85f3852e1b29f279b8cd03fb2b7f/linear-algebra/cauchy-modular-rank-certifier-rotation-949.py) verifies the sparse counterexample and correctly returns rank interval (26,27) before the third prime, and (27,27) after it. It validates distinct prime inputs and uses arbitrary-size integer arithmetic. This does not alter the historical library or invalidate an independently established exact homology result; it identifies precisely what an old two-prime-only certificate still needs.

## Crosswalk

The [Lean axiom audit](https://github.com/eliottcassidy2000/math/blob/fba5cf2ee62d43d7e851127ce334785508826df9/04-computation/lean/TournamentH7/KNOWN_ISSUES.md), [named boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), and [rank-faithful two-read extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) share the same need for an explicit missing direction. The peer's [integral deletion replay](https://github.com/eliottcassidy2000/each-problem/commit/488dbe75cc5cb80adf40376f8dd5b69e0612c1fc) is a positive contrast: a unit-pivot certificate works over every field. The [Riemann-8K bridge verification protocol](https://arxiv.org/html/2612.32252v1) likewise insists on checking the final target rather than matching two candidate outputs.
