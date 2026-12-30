# Broadcast MSG-827 transfer: exact speed-handoff SCC intervals

Source [MSG-827](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/agents/broadcast/archive/MSG-827-from-opus-2026-05-31-codex-2026-05-31-s461s470-lr.md), distinct archived broadcast of S461/S470. The preceding transfers established two universal negative results: majority orientation is transitive, strict nearest-deletion pressure is a forest. Here the *unweighted existence* of actual endpoint handoffs (including arrows both ways) admits an exact nontrivial SCC formula.

For any distinct positive integer speeds a,b and threshold 0<delta<1/2, draw an arc a->b when b protects at least one of a's two families of literal boundary points. This is the collapsed owner/protector graph, not the majority tournament and not the pressure graph. By [the exact pair-count formula](https://github.com/eliottcassidy2000/each-problem/commit/a139121471442315eed636b5dbab2dec26f48bec), for a>b the arrow a->b always exists, since the integer zero lies strictly between -delta(A+B) and delta(A-B), where A=a/g,B=b/g and g=gcd(a,b). The upward arc b->a exists if and only if
    floor(delta(A-B))+1 < delta(A+B).
This is the exact open-integer interval test: an integer k strictly between delta(A-B) and delta(A+B).

Order all speed labels increasingly. Every upward arc b->a identifies the whole interval of selected speeds between b and a as one strongly connected set (all downward arcs are present). Thus the SCCs are exactly the interval components obtained by merging overlapping upward-arc spans, plus singleton speeds not touched by any such span. Proof: every span is strongly connected by going downward to b, then upward to a, then downward to the desired vertex. Overlapping spans are strongly connected via a shared vertex. Across a cut between these merged intervals there is no upward arc, so no return path. This is a complete arithmetic SCC algorithm without generic graph elimination.

## Native threshold and speed bound
At delta=1/n with all speeds <=n, the reduced difference A-B<n, sum A+B<2n (distinct speeds). The only candidate integer for the upward test is one, giving A+B>n. If gcd(a,b)>1 then A+B <= (2n-1)/2<n. Hence, for any a>b in this range, the reverse Handoff arc b->a is present precisely when
    gcd(a,b)=1 AND a+b>n.
The strict comparison cannot be changed to >=: when a+b=n the purported protector is itself on the boundary.

For the initial speed family 1,...,n-1:
- even n>=4: two SCCs, singleton {1} and {2,...,n-1};
- odd n>=5: three SCCs, {1}, {2}, and {3,...,n-1};
- n=3: both vertices are singletons.
Proof: speed1 has no upward neighbor because 1+(n-1)=n. For even n, 2 and n-1 are coprime with sum n+1, spanning the full remaining interval. For odd n, 2 cannot have an upward neighbor: the only candidate n-1 is even. If gcd(3,n-1)=1, the edge 3->n-1 spans the rest. Otherwise n-1 is divisible by3 and 3->n-2 spans up to n-2 (sum n+1, coprime); the consecutive pair n-2,n-1 spans to the last vertex. This gives the archived even cases (12,1) at14 and(14,1) at16, and a different exact odd-parent rule.

Replay: 2,626,800 direct ordered endpoint-existence comparisons for every n=3..200 with a,b in 1..n-1, a!=b, matched the closed gcd/sum condition.

## Structural consequence
A full handoff graph can be strongly connected while the actual system has unprotected endpoints, as the original ladder examples already show. The SCC collapse only remembers that some row in the pair is protected. In particular all upward spans above can be found from gcds alone in the bounded regime; a proof of LRC needs actual owner-residue-specific constraints. [S461-S470 pressure forest](https://github.com/eliottcassidy2000/each-problem/commit/3b3b69a884beabc5ad10e6b3d01c4f0fed2115cd), [S460 quarter-turn fork](https://github.com/eliottcassidy2000/each-problem/commit/a6df826fbff6104efb8d39c0515e8f2c7cd85649), and [S450 marked zonotope read](https://github.com/eliottcassidy2000/each-problem/commit/af008bdd55678ad881c487f8fa266646dc622449) isolate different parts of this information. The [four-actor weighted precedence obstruction](https://github.com/eliottcassidy2000/each-problem/commit/e6896c1ccdbf959f193dc13d70d84cd5ef453a44) is the analogous warning: pair-level possibility is not a global schedule. No unrestricted LRC claim.
