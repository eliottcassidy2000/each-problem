# S6093 — optimal binary swap bank for a ternary terminal-address coset

**Proved, all k≥1.** The true signed accelerated Collatz valuation-word inverse can embed *any* finite binary subset-sum code modulo 3^k using disjoint adjacent swaps, with all words having the same length m and total binary clock A and distinct positive valuation labels. With r=ceil(log₂ 3^k) swaps, a choice of weights 1,2,4,…,2^(r−1) reaches every one of the 3^k terminal residues in a single coset modulo 3^(m−k), with exact fibers floor(2^r/3^k) or ceil(2^r/3^k). No smaller binary swap bank could cover that many residues. This is a direct arithmetic ternary/binary carrier, not a statement that a single Collatz trajectory realizes all codewords.

Source: [November 22 bucket interchange](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_ternary_buckets_20261122/BUCKET-INTERCHANGE.md).

## Compilation of an arbitrary code

Fix k, weights c_1,…,c_r in Z/3^k. Take k distinct positive prefix guards and then r disjoint adjacent pairs; let m=k+2r. In a pair (u,v) starting after i guards of total sum s, changing it to (v,u) changes the carry in the inverse 3^m x=2^A y−σC by precisely
ΔC=3^(m−i−2) 2^s (2^v−2^u).
Because the pair sum is invariant under exchange, later pairs' preceding total clocks are independent of earlier binary choices. Thus simultaneous swap changes add exactly; no cross-interaction in this disjoint-pair model.

Choose u positive and unused, and require
2^v ≡ 2^u + 2^(−s) 3^(i+2−k)c_j mod 3^(i+2).
Here i≥k, so the right side is a unit modulo 3. The element 2 generates every unit group mod 3^a (order 2·3^(a−1), as in the source). Hence v exists modulo that order, and can be taken positive and distinct from every previous guard and u by adding multiples of the order. Continue sequentially; no enormous integer powers need be materialized to choose v. This realizes ΔC≡3^(m−k)c_j mod 3^m.

The terminal congruence is y≡σ2^(−A)C mod3^m. All terminal classes therefore differ by a fixed unit multiple of 3^(m−k) times the prescribed subset sums mod3^k. Equal subset sums imply exact common terminal class; choose an arbitrarily large odd integer in that class, yielding positive seeds for every word in its fiber by the actual backward recurrence. The full inverse congruence ensures every intermediate backward division by three is exact (successively reduce the inverse expression modulo three and cancel); the backward values are odd, so the guards are exact. Different words occupy distinct dyadic seed classes by parity coding. All these are finite actual trajectories, not formal maps ignoring legality.

For c_j=2^(j−1), binary choices enumerate 0,...,2^r−1, giving the claimed fiber counts and complete coset, up to the common unit permutation. The lower bound r≥ceil(log₂ 3^k) is pigeonhole. If instead c_j=3^j twice for each j<k, the fibers have product weights 1,2,1 for the three ternary digits; this makes the independent ternary digit structure explicit at a cost of 2k swaps.

## Replay

Modular exact compilation k=1..5 gives respectively (r,m)=(2,5),(4,10),(5,13),(7,18),(8,21); all 3,9,27,81,243 terminal residue classes, minimum/maximum fiber sizes 1/2. For k=1 prefix [1], guard pairs (2,14),(3,111) suffice; k=2 prefix [1,2], pairs (3,27),(4,220),(5,491),(6,17502). The replay obtains discrete logarithms by lifting a mod-3 exponent through each next ternary digit, testing three candidates separated by the lower-level unit order; then checks the modular carry increments. Later examples need much larger guards, so the theorem is not a short-height budget.

Three roots: the literal 541/555 common tail at 19, the signed tripling bucket, and the bracket-label difference 21−7. [Hadamard's noisy shared-address receiver](https://github.com/eliottcassidy2000/each-problem/commit/5db4d8fa90dd3e4a72bc8017ba15a3b664e3c6de) prices reads on already certified exit charts; here the finite valuation words themselves compile a prescribed ternary terminal-address coset. The arbitrary positive final terminal in each residue class can also be constrained to a shared eventual basin by the earlier source's basin construction when its hypotheses hold. Neither the code nor the optimal swap count proves universal descent or physical tournament adjacency.
