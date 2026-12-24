# Exact Lucas–Jacobsthal crossing and the five-vertex triangle threshold

Source: [S73](https://github.com/eliottcassidy2000/math/commit/196b74d9563912add077ba05b7155cb85a7e6b44).

Let J_n=(2^n−(−1)^n)/3 be the standard Jacobsthal sequence and L_0=2,L_1=1 the Lucas sequence. Set D_n=J_n−L_n. Their different recurrences give D_n=D_(n−1)+2D_(n−2)+L_(n−2). Direct initial values are −2,0,−2,−1,−2,0,3. From D_5=0 and D_6>0 the recurrence makes every D_n positive for n≥6. Thus the only crossings are n=1,5. This proof uses an inhomogeneous positive comparison, not a continued-fraction or approximate growth argument. The path convention I(P_n,2)=J_(n+2) shifts the named positions by two.

For the hitherto computational five-vertex implication: a nonstrong tournament of order five has at most one nonsingleton SCC, of size at most four. A strong four-tournament has exactly two cyclic triples, so three cyclic triples force the whole five-tournament to be strong, and hence to have a directed Hamiltonian pentagon. In fact on five vertices the minimum number of triangles in a strong tournament is three, attained by orienting an otherwise transitive tournament with the last vertex beating the first. Its triangles are exactly the ones using that reversed arc. This explains the order-five missing count 7 by odd-cycle packing without ordering the five-cycles.

The identity J_6(5)=55 in the archive uses the recurrence J_n=J_(n−1)+6J_(n−2), roots 3 and −2. Its n=5 equality with F_10 is not part of the former crossing proof: the first sequence uses those distinct roots, while the doubled Fibonacci subsequence uses φ² and φ^(−2). The forced triangle→pentagon threshold is also independent of these sequences.
