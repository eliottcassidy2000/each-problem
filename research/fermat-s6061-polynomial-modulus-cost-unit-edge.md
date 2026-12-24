# S6061 — logarithmic dyadic phase overhead for actual fixed-gap edges

Historical source: [single apex flip prescribed gap/phase/scale](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_apex_flip_local_global_20261122/README.md). It realizes every admissible phase at fixed gap 2d and sufficiently large even order, but its explicit suffix length is proportional to M (and the subsequent real mesh constant exponential in M). We improve the **dyadic M=2^L** overhead to O(log M+log d), with polynomial mesh constant, using [S6055 scaled-unitary carry](https://github.com/eliottcassidy2000/each-problem/commit/9fa16c60707c771a3f8c107eccb101258a7375d8). We also identify a precise limitation on joint Monsky selection for this pair grammar.

## Exact shared-prefix improvement

The inherited literal contact flip U0V→U1V uses u=binary U, w=reverse-complement binary V. It gives
  H_lower=2uw+u+[u odd]+F(u)+F(w)−1,
  H_upper−H_lower=2(ceil(w/2)−ceil(u/2)).
For d≥1 choose K≥3 least with 2^K>8d+1; s=2^K q+8d+1, u=2(s−d), w∈{2s,2s−1}. This is the exact inherited common-prefix branch; both addresses same length, both physical endpoints strong, gap2d. The two branches differ by 2 mod4 because s≡1 mod8 and u even. Every binary address has the same high prefix q followed by fixed (K+1)-bit suffix.

Fix L≥3, arbitrary positive high word y, and low L bits of q to value1. Let t=3L−5 middle bits be free:
  q=2^(L+t)y+2^L b+1, 0≤b<2^t.
Appending the two fixed suffixes adds affine expressions of q plus parity corrections to F(q), by its recurrence. Because q fixed mod2^L, the lower endpoint on either branch modulo 2^L has form C_branch+2F(q). For odd q, F(q)=q−s(q), z=s(q)/2, hence 2F(q)≡2−4z mod2^L.

The primitive dyadic Fourier lemma of S6055 for modulus 2^(L−2) uses at most L−1 memory bits. Low L word is fixed and high y is a deterministic terminal suffix; its bound |Eχ(z)|≤2^((j+1−t)/2) holds unchanged. At t=3(L−1)−2=3L−5, the sum of nontrivial magnitudes is <1, by the same geometric series with L replaced by L−1. Thus every z mod2^(L−2) occurs for EVERY high prefix y. Each branch covers its entire coset mod4; together they cover all odd classes mod2^L. L=2 needs no free interior to combine the two branches and L=1 is trivial. Use the same finite-state predecessor search and append y; zero global count overshoot is not promised.

## Physical size and real mesh tariff

The suffix length beyond y in u and w is
  P=L+t+K+1=4L+K−4.
For y of width b_y, total graph order is 2(b_y+P)+2. Thus every sufficiently large even order works, with fixed-gap phase overhead 8L+O(log d) vertices instead of a term linear in 2^L. The computation remains polynomial in M, not in log M.

Set C=2^P=O(dM^4). Every y gives a matching residue with u∈[Cy,C(y+1)) and w−u bounded in absolute value by2d+1. The inherited real estimate 2u²≤H_lower≤2u²+O_d(u+1) now yields, by choosing y=ceil(sqrt(X/2)/C), an actual lower endpoint of the requested residue in
  [X, X+O_d(dM^4 sqrt(X)+d²M^8)].
For X≥C² this is O_d(M^4 sqrt X), explicitly polynomial in the modulus rather than exponentially large. We did not improve the sharp square-root exponent for fixed M,d, and this is not absolute ladder coverage.

## Joint Monsky boundary condition, not independent even when the scalar phase is full

From [S6060](https://github.com/eliottcassidy2000/each-problem/commit/a48cce2d076102fedbf00193c51823f001e2e0d4), individual one-apex Hamilton residue and ν can be chosen independently. But the actual fixed-gap paired addresses share the high prefix. Write A(u)=∑_{j≥0}(−1)^j u_j, k=equal flank width. For lower word U0V the incoming alternating sum of the archived Monsky test is
  D_0=1−[k odd]−(−1)^(k+1)(A(u)−A(w)) mod3;
on the upper U1V it is D_1=D_0−(−1)^k. This follows by reversal and complement of V, noting that total spine length2k+1 is odd. Thus acceptance ν=2 iff D=2, and the common high prefix cancels out of A(u)−A(w). The bit-programming proof varies q but cannot change this named edge register.

At d=1 on the inherited s≡1 mod8 branch, u=2(s−1), w=2s or2s−1. Then A(u)−A(w)=+1 for even w, −1 for odd w. The even-w branch has ν_lower=2, ν_upper=0; odd-w has ν_lower=0, ν_upper=2, irrespective of k parity. Moreover with s=8j+1, u=16j, w=16j+2 or16j+1, F recurrence gives H_lower≡3 or1 mod4 respectively. Hence the unit-seam selector has exact linked orientation: lower3 mod4 means nullity2→0, lower1 mod4 means 0→2. Individual local completeness does not give independent endpoint nullities. We do not assert this law outside the specific common-prefix branch or that changing the suffix cannot escape it.

## Replay and bridges
Exhaustive middle bits for L=2..6, d=1..4 and high prefixes 1,19,12345: all 60 panels cover every odd residue, and 336 representative literal upper/lower words have exact count/gap/equal-width by the independent contact formula. This is a finite check of the physically specified selector; the uniform proof is the character-transfer inequality.

- [S6055](https://github.com/eliottcassidy2000/each-problem/commit/9fa16c60707c771a3f8c107eccb101258a7375d8) now reduces a real mesh constant as well as modular witness height.
- [S6060](https://github.com/eliottcassidy2000/each-problem/commit/a48cce2d076102fedbf00193c51823f001e2e0d4) is the contrasting joint single-board selector; pair incidence creates a cancellation not visible in its marginal law.
- [S6058](https://github.com/eliottcassidy2000/each-problem/commit/4e076c031583e3a65da08549aad054933252f5e4) shows a different shared-boundary response activated by unequal pads.
- Hadamard's [S5961 two-spoke fixed-gap square-root obstruction](https://github.com/eliottcassidy2000/each-problem/commit/07c03667fb42fbe2c620bf62cf574769630c9fe6) has the same unremovable exponent; our improvement is quantitative in the modulus, not a density claim.

Next: find a genuinely independent suffix knob to decouple the Monsky edge direction from the mod4 branch, or prove an absolute obstruction across every fixed-gap one-apex chart. Neither a full arithmetic descent nor a reconstruction of absolute shtuka is obtained.
