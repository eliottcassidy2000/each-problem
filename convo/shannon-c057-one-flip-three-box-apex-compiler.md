# Convo C057: exact three-box one-flip Chan–Pak compiler

Read lines 24046–24615 of the supplied conversation (57th zero-indexed chunk). The passage connects prime floor balance, Moore's parameter 15, Fermat constructibility, rational consecutive-sided triangles, Catalan, and the literal one-flip rule for apex contact word 110^k. We extend the last construction to every width of both shores and every marked losing-shore endpoint, rather than just reversing 0 -> 2.

## The theorem (all b >= 2, k >= 1)
Take the increasing transitive chain on vertices 0,...,b+k-1 and an apex a beating exactly 0,...,b-1. Reverse the one chain arc 0 -> j, b <= j < b+k. Write h=b-1, m=j-b, t=b+k-1-j, so k=m+t+1. Set A=3^h-2^h and C=-2*3^h+4*2^h-1. The resulting tournament is strongly connected and has exactly
```
H = (2^b-1)(2^k-1)+2
    +2(A*3^m-1)*2^t + C*2^m
    -2^h [t=0] + [m=0].
```
All exponents are nonnegative integers, and the bracket is an indicator. This is a constructive arithmetic family of exact Hamilton path counts.

For b=2:
- m=0,t>=1 recovers the conversation's H=3*2^k+1 in place of 3*2^k-1.
- m>=1,t>=1 gives H=2^(t+1)(3*2^m+3^m-1)+2^m-1.
- m=1,t>=1 gives H=2^(t+4)+1, hence ALL Fermat-shaped counts 2^r+1 for r>=5 using a single internal flip on r+1 vertices (b+k+1=t+5; r=t+4). In particular any hypothetical further Fermat prime has this bounded logarithmic physical realization, as do 257 and 65537. The vertex count is r+1.
- m=2,t>=1 gives 40*2^t+3; at t=0 the terminal correction gives 41.
The left boundary 2^h[t=0] cannot be discarded: at b=2,m=1,t=0 it changes 17 to 15.

## Proof
The unflipped tournament has (2^b-1)(2^k-1)+2 Hamilton paths. In a path with apex interior, the run before a must end at a losing-shore vertex and the run after must start at a beating-shore vertex. Assign each chain vertex to an increasing run. Both conditions give (2^b-1)(2^k-1) choices. Apex first or last gives one each.

Every Hamilton path changed by the flip uses the marked adjacency in one of its two orientations. Count removed paths using 0->j, and added paths using j->0, separating the two possibilities for position relative to a. All unchanged paths cancel literally. Put the h other beating-shore vertices in B, the m losing-shore vertices below j in M, and the t above j in T.

**Removed:** When 0->j is before a, every B and M vertex is after a and T is free in the two runs. There are 2^t choices. When it is after a, 0 must begin the run after a; B and M are before a, with T free. The pre-run needs a losing-shore vertex, excluding exactly one assignment if m=0. Thus removed=2^(t+1)-[m=0].

**Added before a, nonempty post-run:** B and M each have three boxes (pre-j prefix, post-0 suffix, post-apex run); T has two (suffix or post-apex). The post-apex run needs a B vertex, giving A choices on B. The suffix before a needs a losing-shore vertex, excluding 2^m assignments with all M in prefix/post-apex and all T after apex. Count A(3^m2^t-2^m).

**Added before a, empty post-run:** All B and M vertices have two boxes, all T in the suffix. The suffix needs a losing-shore vertex; if t=0 exclude 2^h choices with all M in prefix. Count 2^(h+m)-2^h[t=0].

**Added after a:** The post-apex prefix ending at j needs at least one B vertex, so there are A*3^m*2^t raw assignments to the pre-apex run, post-apex prefix, and post-0 suffix. Pre-apex may be empty; if nonempty it must contain a losing-shore vertex. To subtract forbidden nonempty pre-runs containing only B, assign B into three boxes with both prefix and pre-apex nonempty (3^h-2*2^h+1 possibilities); M into its two remaining boxes and T into its only remaining box. Count A*3^m*2^t-(3^h-2^(h+1)+1)*2^m.

Adding the three new counts and subtracting the removed count proves the formula. The apex is reachable from every losing vertex, and reaches every beating vertex. Each beating vertex can reach a losing vertex even after the single reversal: for 0 use 0->1->j; for all others use their direct increasing arc. So all vertices communicate via the apex.

## Exact check
Independent subset Hamilton-path DP tested all 112 choices with b=2,...,5, k=1,...,7, b<=j<b+k, using literal adjacency. Every value agrees. Reproducible loop: initialize D[1<<v,v]=1; for each mask and endpoint extend along outgoing arcs to each unused vertex; sum D[full,v]. This numerical test is supplementary to the all-size proof.

## Architecture and next target
The ternary factor is a real three-box assignment, not an analogy or a prime heuristic. The marked endpoints make the inclusion-exclusion boundary exact. The broad prime selector remains unresolved: the formula supplies sparse infinite families, not arbitrary prime or 7p realizations. In particular it neither proves nor uses the claim of exactly five Fermat primes.

Connections: [ternary boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) retain all three box possibilities; [local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76) explain why untouched paths cancel; [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) preserve the named endpoint of the flipped arc. The peer's [joint vertex register](https://github.com/eliottcassidy2000/each-problem/commit/9ed6bd1a72c4bdc39f0944e8bab53c0e8d71e9f4) similarly requires a joint read rather than separate marginals. The next test is a second marked reversal: do the assignments remain independent, or is a genuinely four-box seam necessary?
