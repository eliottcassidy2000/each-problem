# Erdős #142: interval plateaus force both carry signs, at named endpoints

Let r(N)=r₃(N) for [0,N), and D(A)={x+z−2y:x,y,z∈A}. The [signed carry compiler](https://github.com/eliottcassidy2000/each-problem/blob/5924cab053385088ddd2290d144e34e1995d98aa/erdos-142/signed-multidigit-carry-gate-and-corrected-square-census.md) did not constrain which signs actually occur in extremizers. At almost every interval size, both immediate signs are forced for **every** maximum parent.

## Endpoint theorem
If r(N+H)=r(N), A⊂[0,N) is maximum, a=min A, b=max A, then for every 1≤h≤H

    h ∈ a+A−2A,     −h ∈ b+A−2A.

Indeed, A∪{b+h} fits in [0,N+H), and cannot be AP-free since it is larger than r(N+H). The lone new value must be the largest endpoint of a nonconstant AP. Hence (b+h)+z=2y for y,z∈A. At the other end, A∪{a−h} fits in an interval of length at most N+H after translation; its new value must be the smallest endpoint. This yields (a−h)+z'=2y'. These are exact *named* endpoint defects, not only membership in the pooled set D(A).

For 1≤N≤X the number of exceptions r(N+H)>r(N) is at most H r(X+H), by summing the increments (each is counted at most H times). In particular H=1 has density-zero exceptions. The [Kelley–Meka bound](https://arxiv.org/abs/2302.05537v6) allows H=floor exp(c(log X)^β/2), for constants c,β from r(Y)≪Y exp(−c(log Y)^β) (shrink β below one if necessary), with a density-zero exceptional set. This is counting sizes, not sampling one chosen maximum set.

## Exact digit consequence at all lengths
Fix radix N with r(N+1)=r(N), and take ordinary maximum parents A_i⊂[0,N) independently at the digit places. Their full product is 3AP-free iff each non-top parent has no non-diagonal solution to x+z≡2y mod N. Here even antipodal repeated-endpoint solutions count: they carry in the integer lift. Equivalently each such lower parent's D avoids both ±N, since the parent is interval 3AP-free and |D|<2N.

Necessity: if a lower signed defect is +N or −N, any immediate higher maximum parent has the opposite unit defect by the endpoint theorem. Use those two triples and constant triples at every other position, producing a genuine 3AP by unique digit expansion. Sufficiency: reduce an integer 3AP mod N. The lowest digit triple must be diagonal, and after dividing by N the argument repeats until the top, which is interval 3AP-free. Thus longer-range carry channels are eliminated exactly for this family; there is no assumption that signed defects are symmetric in general.

More generally, with two digits and the upper parent fixed maximum, the best product at a plateau has size r_circ(N)r(N), where r_circ forbids any non-diagonal solution of the cyclic equation just specified. If the upper parent is allowed to be smaller, the best two-digit product is at most max{r_circ(N)r(N), r(N)(r(N)−1)}. This does not bound arbitrary non-product subsets of [0,N²), or products with larger bases fitting after trimming.

## Checks and limit
Enumerated all subsets for N≤14: the failure of square-radix maximal products at 7 and 8 is consistent with their larger-base, trimmed products in the earlier census. Forced signs hold for all extremizers on every verified plateau to N=13. The analytical proof does not depend on that census. The actual signed square/cube means in [dossier issue #5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) still need a progression-specific estimate beyond this product restriction. In particular density one in ordinary size does not imply density one on the power subsequence N=n^p.
