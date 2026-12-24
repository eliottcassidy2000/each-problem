# Exact optimal adjacent transfer distance with a cyclic cut

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/farey_collatz_residue_repairs_20261201/README.md

For positive compositions a,b of p into q slots, unit transfers across cyclically adjacent slots preserve positivity. Write δ_i=a_i−b_i and prefixes S_i=Σ_{j=0}^{i−1}δ_j, i=1,...,q (S_q=0). Then the minimum number of unit transfers on the cyclic graph is

min_{z∈Z} Σ_{i=1}^q |S_i−z| = Σ_i |S_i−median(S)|.

Proof: orient edges cyclically; any repair has signed net edge flow f with divergence δ, hence f_i=S_i−z. The move count is >=Σ|f_i|. Choose an integral median, making at least one f_i=0; the remaining directed nonzero-flow edges contain no directed cycle. Decompose the resulting integral acyclic flow into directed unit paths from surplus coordinates to deficit coordinates (follow positive flow to an endpoint, subtract the path); send a unit successively along each path. Internal slots first receive then pass it onward; sources spend only excess above b_i>=1. Thus positivity is never broken and every edge tariff is paid exactly once. This gives both exact distance and a shortest constructive route. For a linear path omit the cyclic edge and force z=0. For rotation classes (necklaces), minimize over all rotated b, since rotations act isometrically and quotient moves can be lifted one by one. The formula gives an O(q² log q) median-bank algorithm instead of a composition-graph BFS for any *specified* target necklace. It does not identify the nearest prime-divisibility chart or a positive Collatz cycle.

This is a signed minimum-cost transport form of the source's Farey repair, retaining each boundary cumulative difference rather than only the loop numerator.
