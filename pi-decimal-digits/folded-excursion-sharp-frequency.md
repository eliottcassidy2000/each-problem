# A sharp frequency staircase for folded excursions of a 6/7 tail

For an eventual 6/7 decimal tail, let d_j=‖9·10^j x‖ after the onset of that tail. As in the [mean tests](./nine-multiplier-discrete-moment.md), 0≤d_j≤1/10 and either d_(j+1)=10d_j (digit agreement) or d_(j+1)=1−10d_j (digit switch). Define

    c_m = 10^(m−1)/(10^m+1),    m=1,2,…

These increase from c_1=1/11 towards 1/10. If c_(m−1)<z≤c_m, with m≥2, the sharp upper frequency of d_j≥z is **1/m**. In any finite window of length L there are at most ceil(L/m) such excursions. For 0≤z≤1/11 the sharp upper frequency is one. At z≥1/10 the upper asymptotic frequency is zero.

If d_j≥z>c_(m−1), the next step cannot be agreement, so d_(j+1)=1−10d_j<1/(10^(m−1)+1). For ℓ≥1 we always have d_(j+ℓ)≤10^(ℓ−1)d_(j+1): distance to the nearest integer can grow by at most a factor of ten under multiplication by ten. Consequently at every ℓ from 1 through m−1, d_(j+ℓ)<c_(m−1)<z. This proves the exclusion spacing and the finite bound.

For equality take the periodic decimal word made of m copies of 6 followed by m copies of 7. After multiplying by nine and folding, the distance sequence has period m: a switch at c_m takes the distance to 1/(10^m+1), then m−1 agreements multiply it back to c_m. All other entries are at most c_m/10. Thus this tail attains the stated bound, including each upper endpoint. At z=1/10, a hit forces the next distance to be zero permanently, so there is at most one.

This shows why the alternating clock need not optimize a more selective observable: alternation maximizes the first two mean moments, but for every z between 1/11 and 10/101 it has no excursions, whereas the 6677 clock attains frequency 1/2. So a new sufficient test for π is to prove a frequency above 1/m at any one of the thresholds in the m-th interval. The result is a constraint and a sharp extremal example for hypothetical tails, not a proof about the actual frequency for π.
