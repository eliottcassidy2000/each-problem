# Gap-sensitive parity descent for actual runner phases

Source https://github.com/eliottcassidy2000/math/commit/66c9e21c09050c608929d23b2bd96c76585e9bbf (S4). Write the distinct occupied 2-adic valuation levels of an integer speed set as v₁<...<v_t, with r_i speeds at level v_i. Let A_i be the safe set for the normalized odd speeds at level i at clearance h, 0<h≤1/4. Put g_i=v_(i+1)−v_i and Q_i=2^g_i.

For any u on the circle, the preimages under x→Q_i x form a shifted Q_i grid. Every odd speed permutes the grid and gives exactly one circular forbidden interval of length 2h per normalized phase. The number of grid sites on its open forbidden arc is at most ceil(2h Q_i) (if the length is an integer, endpoints excluded ensure this). Thus at least max(0,Q_i−r_i ceil(2hQ_i)) of the preimages are jointly safe at that level. Conditioning on any safe event from higher levels gives a uniform relative surviving measure at least
\[
\max(0,1-r_i\lceil 2hQ_i\rceil/Q_i).
\]
Inductively the full safe mass is bounded below by the product of these factors and the true last-level odd-safe mass (itself ≥max(0,1−2hr_t)). Empty levels cost nothing, and long valuation gaps approach the precise union-bound cost rather than a constant loss per dyadic rung.

In particular with distinct 2-adic valuations r_i=1 all levels universally retain at least half the mass at h≤1/4; with g_i≥2 and h=1/14, each costs at most one quarter when g_i=2 and at most ceil(2^g_i/7)/2^g_i generally. The consecutive-powers case at h=1/4 has safe mass exactly 2^(−t), by the alternating adjacent binary digit condition, so the one-half guarantee cannot be improved uniformly over that clearance range. This is an unconditional restricted runner result, not a proof for arbitrary valuation profiles. It improves the abstract product recursion with an actual every-fiber lower bound whenever the tariff is positive.
