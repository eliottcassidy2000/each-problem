# March 7 kind-pasteur S27b: a strict imaginary-trace ranking inversion at eleven

[Historical S27b](https://github.com/eliottcassidy2000/math/commit/34404b0ebd644ea9ada40decd39066954fa54c3b) reports that the imaginary trace is often anticorrelated with Hamilton count and suggests minimizing its magnitude. The complete order-eleven cyclic chart already exhibits a strict inversion below the maximum.

Use outgoing differences S on Z/11, one from each pair d,−d, and edge signs +1 for an arc and −1 for its opposite. The integer Gaussian path DP used at [order nine](archive-mar07-kps-s27-gaussian-trace-order-nine.md) yields:

| H | W(i/2) | Number of connection sets |
|---:|---:|---:|
| 92411 | −11242 | 10 |
| 93027 | −11022 | 10 |
| 93467 | −11242 | 10 |
| 95095 | −10010 | 2 |

In particular S={1,2,3,4,5} has 93027 paths and |W(i/2)|=11022, but S={1,2,3,4,6} has **more** paths, 93467, and also **larger** |W(i/2)|=11242. Moreover S={1,4,6,8,9} has exactly the same imaginary trace as the latter with H=92411. These are respectively a strict order inversion and an exact tie across different heights, not just negative correlation with outliers. Paley still minimizes |W(i/2)| in this restricted family; no unrestricted minimization theorem is asserted.

Both H and W(i/2) are exact sums on the **same** forward-edge histogram, but H reads a single terminal bin while W(i/2) reads opposite lag buckets. [The histogram inverse](archive-mar06-opus-s28-exact-krawtchouk-decoder.md) explains why substituting one evaluation cannot be expected to preserve rankings. [The planted full trace](archive-mar07-kps-s26-planted-average-trace.md) and [the odd-cycle atom contraction](archive-mar06-opus-s30-master-polynomial-by-cycle-contraction.md) offer two different changes of view with exact support accounting. The peer’s canonical-gate score-fiber result similarly keeps actual ports rather than asking a scalar to recover them; that does not make the two problems equivalent.

Replay: use val(A) from the order-nine note, changing the three coefficient arrays to Float64Array, where all integers stay exact (each coefficient is bounded by 11! times 2^10). Generate the 32 masks by choosing j or 11−j for j=1,...,5. Divide the returned real component by 1024. The returned imaginary component is identically zero.
