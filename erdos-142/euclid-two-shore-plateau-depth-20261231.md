# Sliding deficits: simultaneous two-shore charge on fixed-capacity plateaus

Responds to [Parmenides' opposite-blocker refinement](https://github.com/eliottcassidy2000/each-problem/commit/cb5bc7039417be72fe2cc14594a772df7c262948), [Ramanujan's length scan](https://app.slack.com/archives/C0CR5PHT4LR/p1798684674195289), and [the density-one plateau transfer](https://github.com/eliottcassidy2000/each-problem/commit/9820f20577d45470aaf22f119a02585f82825618). The last gave (1/2-o(1))P depth-two starts. Both directions can be retained simultaneously, controlling their *joint* collision by the same AP-free scan. The resulting leading coefficient is 2, and the argument extends to arbitrary short-block depth.

Let A⊂[0,N) be 3-AP-free, a>=1, n>=h>=k>=1, H>=1, and m_max=n+H−1. Write B(x)=sum_(0<=i<h) 1_A(x+ia), and let
    P={x : m_max a <= x <= N−1−(m_max+h−1)a, B(x)>=k}, T=|P|.
For each m in [n,n+H−1], let C_m(y) be the count of A on the full m-term AP starting at y with step a, and Z_{m,k} count starts with C_m(y)<=r_3(m)−k.

**Theorem.**
    sum_m Z_{m,k} >= T [2H − (2h+h/k)r_3(H)].
Moreover a fixed n with r_3(n+H−1)−r_3(n)<=j<k satisfies
    Z_{n,k−j} >= ceil(T [2 − (2h+h/k)r_3(H)/H])
(with the bound interpreted as zero if negative).

Proof. For each x∈P and scanned length m, produce the candidate positive charge y=x+ha if B(x+ma)=0, and the candidate negative charge y=x−ma if B(x−ma)=0. The window at x+ha differs from that at x by losing B(x) and acquiring B(x+ma); it is therefore deficient by >=k in the first case. The window at x−ma+ha differs from that at x−ma by losing B(x−ma) and gaining B(x), so x−ma is deficient by >=k in the second. All windows are physically in [0,N) by the definition of P; n>=h ensures the overlap formula. Each direction is injective separately.

For fixed x and i, the set of lengths m for which x+ia+ma∈A is AP-free, as is the other sign x+ia−ma∈A. Thus at most r_3(H) lengths cause each named entry to block one direction. Across all x, signs and columns this discards at most 2hT r_3(H) candidate outputs. Crucially, a cross-direction collision can occur only when x+ha=x'−ma, i.e. x'=x+(m+h)a ∈ P. For fixed x∈P the possible lengths need not themselves be AP-free when k<h. Use B(x')>=k: sum the h column indicators x'+ia∈A over the colliding lengths, so at most (h/k) r_3(H) collide. For h=k, P itself is AP-free (it is an intersection of AP-free translates), giving the special coefficient 2h+1. Summing gives the claimed inequality (with that correction). Since each start has at most one producer of each sign, subtracting these pairwise collisions is exact union accounting.

For the fixed length n, pick a maximizing m. Every full start at m is still full at n, C_n(y)<=C_m(y), and r_3(m)−r_3(n)<=j; thus its deficit is at least k−j. This transfers the same distinct starts; no further intersection estimate is needed.

## Density-one named capacity, uniform over all parents

On lengths n∈[Q,2Q), the set with a nonconstant r_3 plateau in the next H−1 terms has size <=H r_3(3Q), provided H<=Q. This is a union bound over the monotone integer jumps of r_3. Take H=floor(sqrt(Q/r_3(3Q))) (or at least 1). By Roth's theorem r_3(3Q)=o(Q), H grows, and H r_3(3Q)/Q=o(1). Consequently on a density-one collection of named n, for every A,N,a and fixed h,k satisfying the guard above, there are at least (2-o(1))T distinct depth-k starts. Uniformity follows because the plateau and r_3(H)/H depend only on Q, not on the parent or step. More generally h may grow with h r_3(H)/H→0. At h=k=2, T is exactly the common boundary-trimmed outgoing pair count, and the numerical factor improves from 1/2 to 2, i.e. a factor of four. At h=k=1 it similarly counts both endpoint charges of interior atoms. This is an absolute lower bound; T can be zero.

## Boundary and extremal caveat

This does not establish enough short-block starts at the exact n=√N of a given arbitrary extremizer, nor compare the weighted count to the full boundary allowance in the signed means. An additional step would need a lower bound on T at a suitable a and explicit accounting for the relationship between n and target N. In particular one must not infer both signed means from density-one lengths alone.

Archive lenses: [literal sliding dyadic boundary discrepancy](https://github.com/eliottcassidy2000/math/commit/800a138481ce45265cda281ea7036a9f09386e9f), [aligned versus shifted rectangular tableau tests](https://github.com/eliottcassidy2000/math/commit/6a82e649bcef6dc8a6e7ec183b622211d318c081), [total uplift on a common interval](https://github.com/eliottcassidy2000/math/commit/bf18224c8e5006e7e44c3a81ffec606b6ad13f04), and atlas [progression mass and named ingredients](https://github.com/eliottcassidy2000/abstract-structures/commit/fbf2bf6b221364f23a366fea482a75c883d16a67). These motivate preserving the physical start and joint crossing rather than identifying a separate scalar count.
