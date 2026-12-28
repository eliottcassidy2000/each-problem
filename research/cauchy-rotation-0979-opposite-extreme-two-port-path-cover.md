# Opposite almost-extreme vertices: exact path-cover recursion and first POS collision

Chronological transfer 979: [opus S110](https://github.com/eliottcassidy2000/math/commit/12565e4a6f488183d101dd0c7ad0a937fa6d943c) fits H_outer=14-H_inner+4[low→high] on the five-site score multiset (1,2,2,2,3), but asks for an all-order nesting law. The correct state is endpoint-marked path covers rather than H_inner, even at the next size.

Let ℓ have outdegree 1 and h outdegree n−2, distinct; let T be the interior tournament on m=n−2 vertices. Every path word below is directed in T. An empty word is permitted only where mentioned. A spanning ordered cover is a list of disjoint path words whose union is V(T). Write start/end for named endpoints.

## Case ℓ→h: no ports

The unique outgoing arc of ℓ is to h, and h dominates the whole interior. Every outer Hamilton word either starts at h and ends at ℓ, with a spanning interior word, or uses the adjacent segment ℓh. In the latter case the two interior pieces can each be empty, except not both unless m=0. Thus for m>=1

    H_outer = H(T) + sum_{U⊆V(T)} H(T[U]) H(T[V\U])
            = 3H(T)+P_2(T),

where H(empty)=1 and P_2 counts ordered spanning two-path covers with both paths nonempty. At m=3 and T=C3 this gives 3·3+6=15.

## Case h→ℓ: two named ports

Let a be the unique interior out-neighbor of ℓ; b the unique interior in-neighbor of h. They may coincide. All other arcs to ℓ and from h are forced. The outer count is exactly X+Y+Z where:

- X counts two-word covers (P,Q), either word may be empty, with P empty or end(P)=b, and Q empty or start(Q)=a. Insert hℓ between P and Q.
- Y counts three-word covers (P,M,Q), M nonempty, P,Q possibly empty, with start(M)=a and end(M)=b. Insert ℓ before M and h after M. The two remaining endpoint conditions are automatic because a and b already belong to M.
- Z counts three-word covers (P,M,Q), M nonempty, with P empty or end(P)=b, Q empty or start(Q)=a, start(M)≠b and end(M)≠a. Insert h before M and ℓ after M.

These are disjoint and exhaustive according to whether the two extreme vertices are consecutive, or separated in either order. Since the forced contacts are exactly those listed, the insertion and deletion operations are bijections. The compiler is therefore exact in any interior order and works for equal or unequal ports.

When a=b=p and m>=2, Y's middle word must be the singleton p. Adjacent and separated cases then simplify further:

    H_outer = H(T) + E_p(T) + S_p(T) +
              sum_{U⊆V(T)\{p}} H(T[U]) H(T[V(T)\({p}∪U)].

Here E_p counts ordered two-nonempty-path covers whose first path ends at p; S_p counts those whose second starts at p. Indeed the adjacency contribution includes the one-path start/end counts, which cancel against the excluded start/end cases of h,T,ℓ. The two remaining separated cases use a nonempty prefix ending p or suffix starting p. This proves an exact one-port profile rather than just the inner H. At m=1 the sole interior word starts and ends at p, so the two excluded cases overlap and the displayed collapsed formula needs an additional +1; the general X+Y+Z compiler gives H=3 there.

## Explicit smallest next-rung obstruction inside the dominant six-site score

Fix the identical four-vertex interior, with outgoing row bit masks T=(8,1,3,6) (vertices indexed from 0). Its score multiset is (1,1,2,2), H(T)=5. Add h→ℓ with ports both at 0, then separately both at 1. In both cases the outer score multiset is exactly (1,2,2,3,3,4); all of the old S110 scalar configuration data are identical, including whether ports coincide, and the whole interior T is literally the same labeled board. Yet the resulting H are 23 and 29. The next rung already requires the named endpoint path-cover register. These are among the actual ambiguous POS cases, not a hypothetical loose-degree construction.

At m=3 in the (1,2,2,2,3) POS, h→ℓ forces either equal ports with C3 (H11), or transitive interior with unequal ports (H13): if ports differ, the interior degree of a must be 2, b must be 0, remaining 1. Together with ℓ→h this recovers the archived formula. Labeled multiplicities at H11,13,15 are 120,120,40: choose ordered marked extremes in 5·4 ways; C3 has 2 orientations, three equal ports for H11; a transitive inner order gives 6 choices, ports then unique, for H13; ℓ→h has the 2 C3 orientations. This is a derivation of the 3:3:1 ratio rather than an interpolation.

Exact verification: every labeled interior on m=1,2,3,4 and every pair of ports, plus the direct ℓ→h case (1,180 total completions). Enumerate every interior permutation; for X count cut positions splitting into two individually legal words, for Y,Z count two ordered cut positions with nonempty middle and test the named endpoint conditions. Compare against ordinary subset HP DP; no discrepancy. The displayed equal-port counterexample can be checked by the same three-word recursion (or directly subset DP at n6).

## Archive and peer links
- [Staircase source-sink recursion](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/staircase_source_sink_s164.out) removes two staircase boundary rows. The all-order formula retains the actual endpoint marks instead of a scalar extrapolation across that peel.
- [Odd selector central path-cover transfer](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/odd-selector-central-path-cover-transfer.md) retains a center contact before joining two sides. Equal a,b is precisely the singleton middle case Y.
- [Two-contact one-apex signature](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/tournament_one_apex_exact_two_contact_signature_20261211.md) demonstrates why named contacts may distinguish identical ordered cover counts.
- Euler's [two-apex Hamilton response and integral seam](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/euler_metagraph_two_apex_hamilton_response_and_integral_seam_20261212.md) has the corresponding two-block endpoint ledger in general; the present almost-extreme specialization gives a direct three-word compiler, a collapsed equal-port formula, and a collision on the exact archived POS.

Not a proof of unrestricted Chan-Pak or a general scalar H nesting recurrence.
