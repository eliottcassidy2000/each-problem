# S650: exact two-long-edge Hamilton formula and score-neutral nesting law

Actual archive [S650](https://github.com/eliottcassidy2000/math/commit/182b49e355103beaaea41a462f34c791c6020ddf) studies the n-2 triangle witnesses after reversing one long edge of a transitive tournament. The next operation is a literal pair of reversed chords with four distinct endpoints.

For a<b<c<d, put x=b-a-1,y=c-b-1,z=d-c-1. Reverse two edges of the increasing transitive tournament; write H_D,H_C,H_N for the disjoint (a,b),(c,d), crossing (a,c),(b,d), and nested (a,d),(b,c) choices respectively. Then

    H_D=(2^x+1[x>0])(2^z+1[z>0])
    H_C=1+2^(x+y+1)+2^(y+z+1)+2^(x+z+1)3^y
           -1[z=0]2^x-1[x=0]2^z
    H_N=1[y>0]+2^(x+y+z+2)-2^(x+z+1)+2^y+2^(x+z+1)3^y.

The outer vertices before a and after d cause no factor, since every arc across those cuts remains increasing. More importantly, crossing and nested tournaments have the SAME NAMED SCORE VECTOR (a,b each lose one outarc; c,d each gain one) and the same cyclic triangle count x+2y+z+2. Nonetheless H_N>=H_C, with equality exactly when y=0 and either x=0, z=0, or x=z=1.

**Proof of formulas.** A Hamilton path consists of increasing runs separated by one or both reversed arcs. If the two chords are disjoint, every arc across the intervening cut is increasing, and the two single-chord counts multiply. A chord with t interior points has 2^t paths using its backward arc (assign each interior point to either increasing run), plus one fully increasing path unless t=0, when that adjacent forward arc is absent.

For crossing chords, the all-increasing path is legal. If only c->a is used, there are 2^(x+y+1) run assignments, except when z=0 the forbidden b->d adjacency appears for exactly 2^x assignments (b in the second run and every vertex between b and c in the first). If only d->b is used, symmetry subtracts 1[x=0]2^z. If both reversed arcs are used, either order has three runs: every x or z interior position has two available runs; every y position has three. The endpoints of the two reversed arcs occur in separate prescribed runs, so no missing forward adjacency can occur within one run. This gives 2*2^(x+z)3^y.

For nested chords, the all-increasing path is legal iff y>0. Using only the outer d->a gives 2^(x+y+z+2) assignments; the forbidden b->c adjacency occurs exactly when both endpoints are in one run and all y intervening vertices in the other, subtracting 2^(x+z+1). Using only c->b gives 2^y assignments. Using both in either order again gives 2^(x+z)3^y per order. This proves H_N.

To compare the Hamilton counts, put A=2^x, B=2^z. The difference at y=0 is

    D0=2AB-2A-2B + 1[z=0]A + 1[x=0]B.

It is zero when A=1 or B=1; otherwise D0=2((A-1)(B-1)-1)>=0, equal only when A=B=2. For y>0 the difference is

    D0 + (2^y-1)(2A-1)(2B-1) + 1 > 0.

A triple cannot contain both reversed edges since they have four distinct endpoints. Each alone creates precisely its number of interior vertices in triangles, so the common triangle count follows directly. This is a score-neutral, triangle-neutral but generally Hamilton-increasing two-edge nesting move from the transitive founder. No monotonicity for arbitrary starting tournaments is claimed.

## Exact replay

Held–Karp on every quadruple of endpoints in orders 4..10, for all three chord matchings, gave 1386 exact comparisons with the displayed formulas, no discrepancies. One can reproduce by taking the transitive adjacency, reversing the indicated two arcs, and computing dp[mask,last] by the ordinary path-extension recurrence.

Archive lenses: [path-reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md). The [S647 planted sparse-bank expectation](https://github.com/eliottcassidy2000/each-problem/commit/67a098c13dbfb721ea4478153b91d1e1c66733c3) is a different averaged question. Here the actual ordered interior vertices produce the ternary factor 3^y; score and triangle count do not retain this run-choice register. Neither the arithmetic Heegner analogy nor the general Hamilton extremal problem is resolved by this move.
