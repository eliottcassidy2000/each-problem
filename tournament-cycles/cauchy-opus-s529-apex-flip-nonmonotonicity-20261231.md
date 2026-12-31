# Opus S529: the apex flip need not increase Hamilton count

Source [S529 apex tile](https://github.com/eliottcassidy2000/math/commit/2233802e83f284e28bedc19245310496cb8de313) reports higher Hamilton counts on sampled anti-aligned apex boards. The sign is not universal even when a named Hamilton spine is retained.

For a directed edge a→b, define for S contained in V\{a,b} the count P_a(S) of Hamilton paths through S∪{a} ending at a, and Q_b(S^c) of Hamilton paths through S^c∪{b} starting at b, where complement is taken among the other vertices. The number of Hamilton paths destroyed by reversing a→b is
 D_ab=Σ_S P_a(S)Q_b(S^c).
There is a bijection by splitting immediately at the consecutive apex arc. The gain is D_ba in the reversed board, equivalently computed using the same unaffected path banks ending at b and starting at a. All other paths are unchanged, so ΔH=D_ba−D_ab. This is a named split, not a scalar cycle tally. The counts are computable by subset path DP.

If the original board contains a fixed Hamiltonian spine a→...→b, reversing the apex closes the spine into a new directed Hamiltonian cycle. Deleting each of its other n−1 edges gives n−1 gains using the new arc. But the lost paths need not number at most n−1. Smallest strict decrease occurs at n=5:
spine 0→1→2→3→4, aligned apex 0→4, all other skip arcs reversed. Its adjacency rows as outgoing bitsets are [18,4,9,19,6]. H=11. Remove 0→4 and add 4→0: six paths are lost (04123,04231,12304,23041,30412,31204) and four gained (12340,23401,34012,40123), so H=9. The gained paths are precisely the four spine-cycle cuts.

Exhaustive aligned-apex fixed-spine enumeration using exact integer subset DP gives counts (decrease,tie,increase):
n=3: (0,0,1);
n=4: (0,1,3);
n=5: (2,4,26).
This verifies minimum order five for strict decrease; the named spine itself is preserved. Thus closing the polygon is not a monotone Hamilton ascent operation. The observer/clearance arc and arbitrary fixed-spine apex should also not be identified without specifying the actual endpoints. No Hamilton-maximality or unrestricted LRC theorem follows.
