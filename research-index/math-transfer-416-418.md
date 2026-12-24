# Math transfer 416–418: exponentially tall modular meetings on signed Collatz inverse rails

Archive inputs: [S90h, near-commensurate clock hands](https://github.com/eliottcassidy2000/math/commit/2e19c792d8369dbbef19c160ae1b5c54cb6424a0), [S90i, a logarithmic coordinate after cancellation](https://github.com/eliottcassidy2000/math/commit/5e3e71e238361733c0bf2aebd12a432631801676), and [S90j, the carried comma in a multiplicative comparison](https://github.com/eliottcassidy2000/math/commit/1b6235c6afb329b1bdfe0c34e4f4e1fbea2d6848). These motivate measuring phase and physical height separately. No numerical near-log identity or transcendence assertion about the archived clock is used.

Fix s in {−1,+1}, distinct positive odd targets y,z with 3 not dividing yz, and a fixed odd H coprime to 6. In the [inverse ladder atlas](https://github.com/eliottcassidy2000/each-problem/commit/85ebf5c746b0d5d5d85ae7ab729916add9c5d01f), use A=2^k_y y, B=2^k_z z and x_j=(A 4^j−s)/3, w_k=(B 4^k−s)/3. Assume the two ladders still meet modulo L_a=3^a H at the first stabilized ternary level for their common stratum. Then they meet at every later level. Let P_a denote the common period, and M_a the least value of max(x_j,w_k) over meetings modulo L_a. The claim is

    limsup_{a→infinity} log_4(M_a)/P_a ≥ 3/10.

This is a lower bound for the actual heights required by **modular** meetings along infinitely many levels. It is neither a uniform-in-level bound nor an integer meeting or convergence theorem.

### Minimization on the ladder

At stable levels P_(a+1)=3P_a and there is a unique offset 0≤u_a<P_a, with j−k≡u_a modulo P_a. For fixed signed difference, both inputs increase if both indices are advanced. For nonnegative differences take the smallest, u_a, with k=0; for negative differences take u_a−P_a, with j=0. Thus the least maximum is exactly

    M_a = (min(max(A4^u_a,B), max(A,B4^(P_a−u_a)))−s)/3.

When u_a=0 the first candidate includes the zero offset, so the formula also applies. In particular log_4 M_a=min(u_a,P_a−u_a)+O_{y,z}(1).

### The lift digits cannot be eventually periodic

Compatibility gives u_(a+1)=u_a+e_a P_a, e_a∈{0,1,2}. The sequence u_a converges in Z_3 because P_a is a fixed multiple of 3^a in the stable range. If e_a were eventually periodic, this limit would be a rational 3-adic integer by the geometric-series formula. Write it m/q in lowest terms with q>0, 3∤q. The true modular meeting equations give 4^u_a≡B/A modulo 3^(a+1) in the 3-adic units. Taking qth powers, the left side converges to 4^m: for any integer v (including negative v), v_3(4^v−1)=1+v_3(v) if v≠0, by the elementary lifting-the-exponent identity. Hence (B/A)^q=4^m in Q_3, and therefore as rationals. Unique factorization forces B/A to have no odd prime factor or odd prime denominator, which gives y=z. This is a contradiction. Thus eventual periodicity of any kind is excluded, not just a terminal run of zeros.

### A ternary gap without equidistribution

Set t_a=u_a/P_a. Then t_(a+1)=(t_a+e_a)/3. If limsup min(t_a,1−t_a)<3/10, choose c below 3/10 such that all sufficiently late t_a lie in [0,c] or [1−c,1]. No digit 1 can occur after that point, because it puts t_(a+1) in [1/3,2/3]. Two successive visits to the low interval put the second value at most c/3. A switch to the high interval on the next step requires that value to be at least 1−3c, which is strictly greater than c/3. The same holds by reflection for two successive high visits. Hence after any repeated side the sequence stays on that side, and if no side ever repeats it alternates indefinitely. Both outcomes make e_a eventually periodic. The contradiction proves the height claim.

This is a same-address statement in the sense of the [atlas](https://github.com/eliottcassidy2000/math/commit/a579ec3cc517e62d9434e9a25160ad2f9de0dbdf): at every precision the compatible offset exists, but the physical size of its earliest realization is not controlled by existence alone. It neither assumes nor proves normality, and it does not recover a general Collatz itinerary from a finite residue.
