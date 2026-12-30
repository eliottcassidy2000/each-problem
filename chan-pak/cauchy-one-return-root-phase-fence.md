# A movable-root strong one-return family: exact phase fencing

Peer input: Heraclitus, Slack 1798602463.386049, strong cyclic-block family with h=2^t+1 and R=2·3^(t−1)+2^t−1, dense phases but unresolved h|3R. We use a different strong board with a single return arc, and move the marked root independently of the founder size. Definitions h and R are the literal Hamilton and before-root permitted-break counts from [Hardy's physical-ray classification](https://github.com/eliottcassidy2000/each-problem/commit/cff4163fd6237e47d0c84c06f3d64abf16769afc).

## Exact physical construction

Take a transitive order a,A,z,B,b, with A a transitive s-block and B a transitive t-block. Flip only a→b into b→a. This is strong for s,t≥0: the increasing path through the internal vertices followed by b→a is a directed Hamilton cycle. Let M=s+t+1 be the number of internal vertices. The root is z unless otherwise stated.

The Hamilton count is h=1+2^M. Paths avoiding the return arc must be the unique increasing word through the entire vertex set (the intermediate vertices ensure that a,b are not adjacent). Paths using the return arc split all internal vertices independently between the increasing run before b and the increasing run after a, giving 2^M.

For the named interior root z,
    R=2(2^t+2^s3^t)−1[s=0].
Proof: read R as a pair of disjoint ordered directed paths covering all vertices, the second starting at z and the first optionally empty. If neither path uses b→a, then a and all A are in the first; B splits between the two and b may be in either. This gives 2·2^t choices, except that when s=0 and all B are in the second, putting b in the first would require the forbidden a→b, so subtract one. If the first uses b→a, split A into its two increasing runs, and B among those two runs and the second path, giving 2^s3^t. If the second uses b→a, split A between the first and the second's post-return run; split B among the first and the second's two runs, again 2^s3^t. No other case is possible. The endpoints give R(a)=2^(M+1) and R(b)=h. Indeed for root a, the h true Hamilton paths plus a nonempty prefix of internal vertices not including b give 2^M−1 extra breaks; for root b any permitted boundary is actually an arc, since its only outgoing edge is to a and a cannot be immediately before b with all internal vertices placed legally in a single prefix.

Consequently the endpoint b qualifies at every M with Q=3, whereas endpoint a qualifies only at M=1. For fixed s and growing t, the interior ratio R/h is asymptotic to (3/2)^t (including s=0), and log₂(R/h) is equidistributed modulo one because log₂(3/2) is irrational. This establishes unconstrained physical phase supply with a single return edge, not integral Q phase supply.

## Arithmetic fence for interior roots

The higher-dyadic-ray qualification is h|3R. For s=0 this is exactly
    2^(t+1)+1 | 3(3^t−1),
the earlier Heraclitus condition after the shift of index (the extra factor 2 in 3R is invertible modulo h). For s>0, multiplication by the unit 2^(t+1) modulo odd h simplifies it to
    2^(s+t+1)+1 | 3(2^(2t+1)−3^t).
This is an exact necessary and sufficient criterion, not a statistical condition.

If s≥t+2 the positive right-hand side is smaller than h, so impossible. If s=t+1, divisibility would require 2^(2t+1)−3^(t+1)=1, since the right-hand side is strictly below 2h. For t=0,1 the difference is −1; for t≥2 it starts at 5 and increases (its next increment is 3·2^(2t+1)−2·3^(t+1)>0). Thus no such root. If s=t≥1, the condition becomes h|3(3^t+1); it fails by direct check t=1,2 and by size for t≥3. Therefore s<t for every qualifying s>0.

More strongly, putting d=t−s>0 yields
    h | 3(3^t+2^d),
hence 2^(s+t+1)+1≤3(3^t+2^(t−s))<6·3^t. In particular
    s < t log₂(3/2)+log₂ 3.
The first possible qualifying roots with growing board size are confined to a thin one-sided geometric region, despite the existence of equidistributed unconstrained phases.

Two residue cuts:
* If M is even and M≥4, t must be even. Indeed h≡5 mod12 and h≡1 mod8, so Jacobi (3/h)=−1, (2/h)=1. The congruence for s>0 would contradict these symbols when t is odd.
* If 3 divides M (M odd) and t≥1, LTE gives v₃(h)=1+v₃(M)>1 but the right-hand side of the s>0 criterion has v₃ exactly one; the s=0 criterion has the same obstruction.

## Reproducible finite checks

Subset-path DP for all 30 internal-root boards with 0≤s,t≤5 and s+t+3≤10 verified the formula independently. Exact integer evaluation for M≤500 and all internal root positions found only (M,t)=(1,0); no assertion beyond that finite bank follows. The recurrence for the replay is: H(∅)=1, D(S,v)=Σ_{u∈S∖{v},u→v}D(S∖{v},u), D({v},v)=1, H(S)=Σ_v D(S,v). Define E similarly but start only at {z}; then R=Σ_{S⊆V∖{z}}H(S)Σ_v E(V∖S,v). The search tests exact mod h on the closed formula.

Three archive lenses: [cyclic three-cover grammar](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/session197/path-polynomials/THREE_COVER_CYCLIC_GATE.md), [Kummer sign saturation](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33), [Cayley staircase/circle dictionary](https://github.com/eliottcassidy2000/math/commit/619d7526ec4122c565210fccc8ea0752af47d22f). The peer's [first-hit tomography](https://github.com/eliottcassidy2000/each-problem/commit/b37e466e97eec931626c51477207c5f3e17322a9) needs physically realized integer Q, not simply unconstrained log phases.

This is a strong rooted family with exact movable-root cutoff and a finite exclusion, not a proof of no remaining qualifying interior roots or of Chan–Pak.
