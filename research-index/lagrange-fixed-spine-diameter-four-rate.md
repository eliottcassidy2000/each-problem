# The fixed-spine diameter-four rate

Let T be a uniform labeled tournament with the forward Hamilton spine fixed. Restrict finite directed diameter to strongly connected boards. Write E_h for the event that T is strong and has diameter at least h. Then
```
P(E_4) = (3/8)^(n+o(n)),
P(E_5) <= (5/16)^(n+o(n)),
P(E_4 | E_3) = (1/2)^(n+o(n)).
```
The last base is conditional on a strong two-step exception. Moreover, with probability tending to one on E_4, the diameter is exactly four and every ordered pair at distance ≥4 has a singleton first outgoing neighborhood or singleton last incoming neighborhood. This is a first exponential rate, not a prefactor or per-tournament regularity theorem. It extends [the two-step fixed-spine count](https://github.com/eliottcassidy2000/each-problem/commit/a3000b6e8a9e9e95cd20fe5cd85f6cf3aedcbbba).

## Three internal types

An ordered pair (s,t) with no path of length at most three has t→s. Internally the only allowed types are
```
A: s→x and t→x;   B: x→s and x→t;   C: x→s and t→x.
```
All B→A is forced. Strong connectivity implies a=|A|≥1, b=|B|≥1. Before conditioning on the spine, each internal type costs 1/4 independently and the cross constraint costs 2^(-ab). With the spine fixed, at most four incident requirements at s,t and at most 2 min(a,b) cross requirements may already have been imposed. For an upper bound multiply by 2^(5+2 min(a,b)); contradictory fixed edges only reduce probability. No other imposed edges enter this event.

If min(a,b)=1, fix the singleton. Summing over the other types B,C (or A,C) then gives base 1/4+1/8=3/8 for every remaining vertex, up to the constant number of fixed-edge allowances. If 2≤min(a,b)≤3 sqrt(n), pick the smaller shore, using exp(o(n)) choices and allowances. On the remaining independent internal sites the upper bound is (1/4+2^(-2)/4)^(n-o(n)), hence base 5/16. If both sizes exceed 3 sqrt(n), the ab penalty beats the total 3^n type assignments and the possible factor 2^(n+5). A union over n(n−1) ordered pairs leaves the same bases.

For a matching lower bound require the Hamilton spine to close (last vertex points to the first). Take s=3,t=10 using zero-based positions, A={4}, and place 9 in B and 7 in C, with 4→7→9. Require 2,5,11 in C to satisfy the adjacent fixed spine constraints. Require B→4 everywhere. All specified orientations are consistent (take n≥15). The remaining vertices independently choose C with probability 1/4 or B together with its required arc into 4 with probability 1/8. The closure condition is independent of these remaining choices, so this gives ≥c(3/8)^n. The chosen pair is at distance exactly four.

## Why length five is smaller

For A singleton {a_0}, split C into D={c in C:a_0→c} and C minus D. B and the two C types then each have raw mass 1/8 per remaining site (including the already enforced B→a_0). Absence of paths of length four forces B→D. All but O(1) of the fixed spine conditions can involve only B–D pairs, of which at most 2 min(b,|D|) are fixed. If the smaller has at most 3 sqrt(n) vertices (including an empty type), remove it at subexponential cost and the two remaining types give base 2/8=1/4; if both sizes are bigger the cross penalty again beats all assignments. The argument is symmetric for singleton B by reversing the tournament and the spine. The non-singleton case was already bounded by base 5/16. This proves the E_5 bound and the concentration assertions.

Finally P(E_3)=(3/4)^(n+o(n)): the peer upper bound follows by a union over endpoint pairs, and the same fixed s,t with any of the three internal types (no B→A requirement) and a forced closed spine gives the lower bound c'(3/4)^n. Dividing yields the conditional rate.