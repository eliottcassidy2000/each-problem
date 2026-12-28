# Smaller-root canonicalization improves the lower-tail count for unbounded nearest gaps

Companion to the [unbounded finite nearest-gap rail](https://github.com/eliottcassidy2000/each-problem/commit/18b79cb4fddaf79f002ef485f395d52c6818d53f) and the peers' [two-gate refinement](https://app.slack.com/archives/C0CR5PHT4LR/p1798489035571809): for r≥24 a nearest ghost q_r=d_r+5 must reach the negative magnitude fixed point 1 under U(z)=z/2 for even z and (3z−1)/2 for odd z, with total even count E∈{r,r+1} before first hit of 1. Conversely qualifying E-layer roots give eligible rivals. This can be turned into a sharper density lower-tail obstruction by canonicalizing the E-layer minimum, without bounding the negative stopping time.

For E≥24 define q*(E) as the least positive integer that reaches 1 with exactly E evens before first hit. This minimum exists (2^E is a witness). If q*(E) is not divisible by3, then it MUST be odd and congruent to2 mod3 (so in particular ≡5 mod6).

Proof: whenever m>1 with m≡1 mod3, the exact odd predecessor v=(2m+1)/3 is an odd integer, 1<v<m, and U(v)=m. Prepending this odd step to a finite path reaching 1 preserves its E, contradicting minimality if m was its root.

For an even candidate q=2^j u coprime to3, u odd, j≥1, take an intermediate m=2^a u with a∈{0,1} and m≡1 mod3, which always exists by the two-cycle of 2 mod3. If u>1, then m>1. Replace m by its smaller odd predecessor v, then redouble j−a times to get a new q'<q. The reverse construction has exactly the same E: the initial a doublings from u to m in the original root correspond to the same forward tail from m; only the new odd step is inserted. If u=1 (q a power of two), take m=4 instead, valid because E=j≥24, and replace by its odd predecessor3. This gives q'=3·2^(j−2)<q with E unchanged. So no even coprime-to3 candidate can minimize the large E layer.

## Count possible small minima jointly across the two gates

Let Q=D+5. For every r≥24 with d_r≤D, some E=r or r+1 has its layer minimum q*(E)≤Q. By the theorem either q*(E) is a multiple of 3, or an odd number ≡5 mod6.

All multiples of3 ≤Q can be grouped by their odd part u divisible by3. If u reaches1, every q=2^j u in this same doubling chain qualifies at E=E(u)+j. For 0≤j≤J=floor(log₂(Q/u)), the allowable r values E or E−1 form an interval of exactly J+2 consecutive integers; if u does not reach1, it contributes none. Thus even after counting ALL multiples of3 (not only minima) the number of depths accounted for is at most

# multiples of3 ≤Q + # odd multiples of3 ≤Q
= floor(Q/3)+floor((Q+3)/6).

The remaining possible minima, q≡5 mod6, each give at most two depths, so add 2 floor((Q+1)/6).

Consequently

**#{r≥24 : d_r≤D} ≤ floor((D+5)/3)+floor((D+8)/6)+2 floor((D+6)/6) = (5/6)D+O(1).**

This replaces the previously straightforward 2D upper bound (two depths per unconstrained root) by a substantially stronger count, still valid without assuming all negative ghosts converge. For the first R rail depths starting at24, the largest d_r is at least (6/5)R−O(1), and in any interval of R consecutive depths at least half have d_r≥(3/5)R−O(1). In particular limsup d_r/r≥6/5. This does NOT imply monotonicity or a uniform-in-r pointwise lower rate; the original theorem of unbounded nearest gap is independent of that stronger question.

The improvement uses the literal odd predecessor and one named even-power class, not an approximation to inverse-tree density. It complements the universal upper macro construction and the entropy threshold proved for that method, and remains a restricted equal-clock statement, not Collatz convergence.
