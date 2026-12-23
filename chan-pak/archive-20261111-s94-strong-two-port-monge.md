# Strong two-port transitive substitutions are strictly supermodular in size

Source: [Opus S94, mechanism lane, Theorem B](https://github.com/eliottcassidy2000/math/blob/2b9e275785889b87c2da0a94c438e5f02930ea4f/04-computation/experiments/s94_chanpak_proof_20261111/mechanism/PROOFS.txt). It rules out additive separation by an exponential change of basis. The nonnegative cover basis proves a stronger, pointwise result.

Fix a strong quotient of order ≥3 with two distinct ports, and replace its ports by transitive tournaments of sizes s,t≥1, retaining every other vertex as a singleton. Write H(s,t) for the resulting count. The archived run decomposition is

    H(s,t)=Σ_(j,k≥1) c_jk P_j(s)P_k(t),    P_j(s)=j! S(s,j),

with c_jk≥0 and c_22≥1 from an actual Hamilton cycle and one extra port-to-port arc. Here P_j counts surjective assignments of the s labelled vertices to j ordered increasing path bins. Thus P_j(s+1)≥P_j(s), by putting the new vertex in a fixed bin; and P_2(s+1)−P_2(s)=2^s for s≥1, since P_2(s)=2^s−2.

It follows for every s,t≥1 that
    H(s+1,t+1)−H(s+1,t)−H(s,t+1)+H(s,t) ≥ c_22 2^(s+t).
For arbitrary positive jumps u,v, sum over the unit rectangle to get the lower bound c_22 (2^(s+u)−2^s)(2^(t+v)−2^t). This is sharp for a directed triangle quotient: the source's two-port case gives H(s,t)=2^(s+t)−2^s−2^t+3. The expansion also identifies equality at all rectangles exactly when no c_jk with j,k≥2 other than c_22 is positive. If any additional such coefficient exists, its cover differences are positive once the sizes are large enough, so eventual equality fails.

Thus every increase of one port has a strictly higher marginal effect at a larger setting of the other, with a known price. This measures a genuine coupling, unlike treating two independently selectable exponents as additive. It does not block nonuniform cuts, signed recodings, or global Chan–Pak constructions.
