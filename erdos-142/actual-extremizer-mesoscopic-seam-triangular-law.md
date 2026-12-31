# Actual near-extremizers have a mesoscopic cross-seam constant 1/4

Write R(N) for the maximum size of a 3-AP-free subset of [0,N), d=R(N)/N, and A for any such set of size >=(1-delta)R(N). Fix integers k,m with 3km<=N. Let E be the occupancy in the two endpoint intervals of length km. Subtract N on the far end, use common residues modulo m, and index each side's k slots in each residue from the seam, starting at 0. For 0<=t<=1 let B(t) count cross pairs on the same residue with slot sum <tk. Thus B(1) is exactly the sum of wrap corrections at spacings m,2m,...,km. This construction does not require m to divide N.

Take a good dyadic shell as in [simultaneous partition stability](https://github.com/eliottcassidy2000/each-problem/blob/79da22e28aff8d69513162c87d147251a088d2b2/erdos-142/mesoscopic-partition-stability-and-oscillatory-control.md): 2^j<=N<2^(j+1), M=2^(j-h), and F_(j+h)-F_(j-h)<=eta. Assume h grows, eta,delta ->0, and 2^(j-h/2)<=k<=N/3. Put c=km/N and suppose (eta+delta+2^-h)/c ->0. In particular this includes any macroscopic c bounded below and every m that leaves k in the mesoscopic range. Then uniformly over all these named partitions, carriers with the stated deficit, and t,

    E = (2+o(1)) m k d,
    B(t) = (t^2/2+o(1)) m (k d)^2,
    B(t)/(E R(k)) = t^2/4 + o(1).

There is a strict gap at t=1 from the independent-shore constant 1-1/sqrt(2). The sharp independent profile and its [quadratic stability](https://github.com/eliottcassidy2000/each-problem/commit/8182d164752d6c51c353eaa91440ac15f78639ab) cannot be attained by these actual near-extremizers even at one such width. The limiting conditional law of the normalized wrap stride is triangular, with CDF t^2. This is a cumulative law, not a claim at each individual named stride.

## Proof and uniform error

Take an integer Q, with 2<=Q<=k/M. On each side of each residue, cut the k slots into Q consecutive bins whose lengths differ by at most one, using identical cuts in slot coordinates. These are 2mQ arithmetic progressions. The leftover middle interval is one more progression; they form one partition of the ambient board. If a bin has l slots, the good-shell partition proof bounds its occupancy by d_minus(l+M), where d_minus=R(M)/M and d_minus/d=1+O(eta+2^-h). Since |A| differs from dN by at most delta dN, summing positive deviations above the baselines dl and using the total deficit bounds the sum of absolute deviations over all bins by
     
    O(d[(delta+eta+2^-h)N + m Q M]).
    
This is an aggregate bound for all named residue bins, not a separate relative estimate for each sparse bin. Each rail mass is O(dk) since M<=k. Replace the observed bin masses by the baselines, and compare both the lower and upper staircase approximations to the triangle: in each product use ab-a0b0=(a-a0)b+a0(b-b0). After summing all selected products, the errors are at most O(dk) times the aggregate absolute deviation, because a fixed bin is paired with at most the entire mass on the corresponding opposite rail. Dividing by m(dk)^2 gives O((delta+eta+2^-h)/c+QM/k). With baseline masses, the staircase approximation differs from t^2/2 by O(1/Q+1/k), uniformly in t: only O(Q) rectangles of side at most 1/Q+1/k cross the diagonal. The same occupancy estimate gives the stated E. Choose Q going slowly to infinity with QM/k ->0; this is possible uniformly since k/M>=2^(h/2). Finally R(k)/(kd)=1+O(eta+2^(-h/2)) by the same good-shell comparison.

No random independence of rail occupancies is used. This replaces the independent pair coefficient on actual mesoscopic extremizers, not on microscopic seams, not in exceptional shells, and not for the full nonlinear deletion or overflow. The missing progression-specific signed mean estimates in [issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) do not follow.

Archive parallels: [hypercube pair-type contraction](https://github.com/eliottcassidy2000/math/commit/3fe96afde8ea9486e5d9c23ffaa9497083879cde) retains product cells by marked relative displacement; [bandwidth-three block products](https://github.com/eliottcassidy2000/math/commit/1fd96034f4dd0eabfb194fde2d36c496bc62be8e) retain the exact pair bank instead of just a marginal density; [thin-orbit discrepancy on opposite signed rails](https://github.com/eliottcassidy2000/math/commit/ddd6c5db29cb2d424c8594d27500e852b5cb200c) has a different carrier and uses a per-rail ballot argument, highlighting why a uniform scalar norm alone was not enough here.
