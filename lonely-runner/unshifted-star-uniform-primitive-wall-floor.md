# The primitive-wall floor also covers a largest center

Use the unshifted star of [the simultaneous primitive-wall proof](https://github.com/eliottcassidy2000/each-problem/commit/22811097308fb50ea0e4857e1f2c24831b05cf2f): q>=3 is odd, the center speed is C=qm, there are q leaf speeds each coprime to q, and the strict clearance threshold is 1/(2q). Write W for the largest leaf and V=max(C,W). Then for any fixed q the strict common-safe measure is at least a constant depending on q times phi(2V)/V^2 up to replacing the totient by its usual uniform lower bound: in particular it is Omega_q(1/(V log log(3V))) and Omega_(q,epsilon)(V^(-1-epsilon)). More precisely the primitive-wall part is Omega_q(phi(2W)/V^2) when W>V/2, and there is an Omega_q(1/V) interval bound otherwise.

If two leaves coincide, the known duplicate-leaf bound is a positive constant. If W<=C/2, the two reflected intervals immediately after the first center wall, out to 1/(qC), are center-safe and all q leaves remain dangerous. The occupancy-defect identity gives safe measure at least (q-1)/(qC). Hence assume a unique largest leaf and W>V/2.

At a primitive W wall strictly inside the center-safe set, only W changes its dangerous indicator: no smaller leaf shares a primitive W wall and inside the set it is not a center wall. The separation of distinct walls of *all* the speeds is at least 1/(2qV^2), using cross multiplication in the common denomination 2q. The two intervals of this length next to each primitive wall give at least this much total absolute defect, and the neighborhoods of distinct W walls are disjoint. Thus the prior CRT wall count yields exactly the same lower bound with W^2 replaced by V^2:

    S >= phi(2W) U / (2q V^2 phi(N)),
    N=2W/gcd(m,2W),
    U=#{u in (Z/N)^*: 2q min(u,N-u)>N}.

It remains to ensure a uniform positive proportion U/phi(N). Since W>V/2>=C/2, N>=2W/m>q. For odd N choose (N-1)/2; for N divisible by four choose N/2-1; for N=2 modulo four choose N/2-2. All are units. The last ratio might be only 1/6 at N=6, but is strictly good for q>=5; if q=3, N=6 is impossible since N divides 2W and W is coprime to 3. The other ratios are all strictly good. Inclusion-exclusion gives U/phi(N) -> 1-1/q as N tends to infinity at fixed q, so this removes every finite obstruction. The usual totient lower bound and W>V/2 give the uniform claimed floor; no minimum over all unrestricted runner systems is implied.

The explicit finite-unit choices were checked for q odd from 3 through 21, 1<=m<=150 and every coprime W in (qm/2,qm): 532,275 exact checks.
