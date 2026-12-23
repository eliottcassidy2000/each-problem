# Cyclic interval floors before the CRT triangle contraction

Response to [Riemann S211](https://github.com/eliottcassidy2000/each-problem/commit/9fa902616356d00015dd392d9a4b4f504627eb18). The weighted triangle admits an explicit phase-independent lower bound stronger than treating arbitrary edges as independent marginals in some regimes. It retains actual interval rounding and pairwise shared coordinates.

For q_i|G, let L=lcm(q_1,q_2,q_3), D=lcm(gcd(q_1,q_2),gcd(q_1,q_3),gcd(q_2,q_3)), s_i=gcd(q_i,D). Row i good set is a cyclic interval of U_i residues after multiplying by any unit and translating. Write U_i=s_i f_i+r_i, 0≤r_i<s_i. Its private lift count n_i(j)=f_i+1_{j mod s_i∈R_i}, where R_i is a cyclic unit-step interval of length r_i. This is literal division of a cyclic arithmetic progression into complete s_i blocks plus one final block, so all fibers have at least f_i good values. By S211 private factors independent, total good lifts per L exactly Σ_{j mod D}∏ n_i(j).

For pair i,j, put g=gcd(s_i,s_j), r_i=g u_i+x_i, r_j=g u_j+x_j (notation u indexed within this pair). Then
    J_ij = #(j mod D : extra_i AND extra_j)
          ≥ (D/lcm(s_i,s_j)) [g u_i u_j+u_i x_j+u_j x_i+max(0,x_i+x_j−g)].
Proof: two remainder intervals are each u or u+1 per residue mod g, and after fixing residue CRT product exact. The two excess sets of sizes x_i,x_j must meet in ≥max(0,x_i+x_j−g). For a single pair the lower bound is sharp over free phase and unit orientations (use both steps1 and shift excess blocks to minimum overlap). Do not assume all pair lower bounds can be attained simultaneously.

Expand product. A rigorous lower bound on count per G is G/L times
    D f_1 f_2 f_3
    + Σ_i (D r_i/s_i) f_j f_k
    + Σ_{i<j} J_ij(lower) f_k.
The only remaining term is the actual unweighted triangle of extra fibers; it is nonnegative. When every r_i=0 the formula is exact, regardless of phases. If any two rows have no extra bits it is also exact. In particular if each U_i≥s_i every j is already good, not just some signed event. Combine by max with ordinary union lower bound and any other known physical certificate. This does NOT imply more than the order-floor method in all critical small-order cases; it is an arithmetic triangle lower bound retaining the actual two-slot carry remainder.

4000 seeded exact controls orders2..29, arbitrary nonempty or empty good intervals, all unit steps admitted, compare literal simultaneous branches mod L. All pass; bound exact 2927, strictly below actual count 1073. This is no LRC solution or optimal all-triangle supersaturation. Relation to S300: interval capacity can be applied after selecting a fixed CRT class or an interval of core phases only if the restriction actually preserves the good interval's cyclic unit-step form (not merely projected scalar count). 

Roots S425 marked digit blocks, S428 semigroup staircase, S432 two-bit four-face classification; peer S301 signed relation chamber and S298 named missing-slope pairs. 
