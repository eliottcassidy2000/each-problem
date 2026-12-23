# March 6 S23: all-order signed endpoint parity under r-plus-skew weights

[Historical six-way cancellation](https://github.com/eliottcassidy2000/math/blob/9236511148700ffdce573cf834582300d8378735/04-computation/two_path_cover_involution.py) observes vanishing odd powers of r at four vertices and the failure of naive even-cycle reversal. There is a direct proof for every order: no pairing of individual covers is required.

Use the square-zero subset algebra on m core names. Let R_v(r,x), L_v(r,x) count rooted paths emerging from and ending at a boundary name v, and H(r,x) count unrooted paths; constants are one. Assume w_ab=r+s_ab with s_ba=−s_ab. Each edge under transpose obeys w_ba(r)=−w_ab(−r). Reversing a path with k edges therefore gives `L_v(r,−x)=R_v(−r,x)`. The signed two-port full-core response is the coefficient of x_C in `R_a(−r,x) R_b(r,x)`. Its behavior under r→−r exchanges the two boundary factors, but does not by itself imply parity for distinct a,b.

A second relation restores symmetry: for these weights the even–odd split on a single marked arc holds identically at **every** r. For r≠0, divide all weights by 2r to obtain complementary weights, apply the signed endpoint symmetry from March S8, and multiply the core coefficient by (2r)^m. Since every cover has exactly m interior edges in total, the rescaling is uniform. The identity is polynomial and so also holds at r=0. This proves
`[x_C] L_a(r,−x)R_b(r,x)=[x_C] L_b(r,−x)R_a(r,x)`.
Combining transpose and that symmetry shows the signed response at r equals the one at −r, so all odd powers vanish, for every number of core vertices. The proof applies coefficientwise to every restricted core as well.

The historical closure into two marked cycles correctly describes why a free-cycle reversal is not available. The actual symmetry is endpoint interchange after transpose, rather than a separate reversal of a cycle that must preserve its fixed endpoint. This result is an exact signed polynomial identity, not a probability statement about positive weights or a standalone proof of the ordinary odd-cycle formula.
