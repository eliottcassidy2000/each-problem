# Exact two-port response without three-run tables

For the named S,T attachments in [the exact three-run transfer](https://github.com/eliottcassidy2000/each-problem/commit/5ca9f80b04c2344994ea914259ab7d89a4136851), write U for the m inner vertices. For each subset X of U, use its adjacency matrix A_X, R=(I-zA_X)^(-1) as a formal series, u_i for inner-to-port adjacency, and v_i^T for port-to-inner adjacency, for i=S,T. All vectors are restricted to X. Then define

    B_i = 1 + z 1^T R u_i
    E_i = 1 + z v_i^T R 1
    K_ij = z A_ij + z² v_i^T R u_j.

The exact response is the coefficient of z^(m+1) in

    sum_{X subset U} (-1)^(m-|X|) (B_S K_ST E_T + B_T K_TS E_S).

Here each summand counts walks that use each port exactly once and use only inner sites in X. The port order divides a walk uniquely into a prefix, bridge, and suffix. Inclusion-exclusion cancels walks missing an inner site. The requested length is m+1 edges, so any surviving walk uses every vertex exactly once. Empty X and empty inner runs are included by the constant/direct terms. The formula works with coincident exception ports and over every residue ring, with no divisions: R is computed by repeated multiplication by A_X. For S→T the vectors are e_a, 1-e_b, 1-e_a, e_b in the order u_S,u_T,v_S,v_T. Therefore only the resolvent on the named probe bank (1,e_a,e_b) is needed, not the full matrix nor 3^m ordered partition tables. Streaming costs O(2^m m³) ring operations and polynomial space with dense adjacency; this is not a polynomial-time algorithm or a proof of Chan–Pak.

Checked all 1,104 cases from m=2,3,4, every inner tournament and ordered exception pair, against direct Hamilton path enumeration.

Historical comparisons: [sector hit-count kernel](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L52820-L52829) likewise uses signed cancellation to enforce coverage; [arc-flip Betti split](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L36140-L36152) suggests retaining the two order sectors before summing; [direct AP diameter floor](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L24372-L24382) replaces a full census by one exact conditioned certificate, analogous to keeping only the three marked resolvent probes.
