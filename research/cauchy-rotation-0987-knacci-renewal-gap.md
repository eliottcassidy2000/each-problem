# S117 transfer: exact k-nacci entropy gap and visible/hidden renewal
Source: https://github.com/eliottcassidy2000/math/commit/fffdeb2fccdf8f59a3757105114b53fd3d1a8c1b .

For k≥2 the dominant k-nacci root rho in (1,2) satisfies rho+rho^(-k)=2. This follows by multiplying the defining sum by rho-1; rho=1 is an extraneous root of the resulting polynomial. The numerical equality does not by itself explain the odd-cycle-fugacity evaluation H=I(Ω,2); that requires the combinatorial odd-cycle formula.

## Exact entropy loss
Let z=2^(-k), delta=2-rho. Then delta=z(1-delta/2)^(-k).
Lagrange inversion gives the convergent positive expansion
delta = sum_{r≥1} (1/r) binom((k+1)r-2,r-1) 2^(1-r) z^r.
Indeed the critical value of delta(1-delta/2)^k occurs at delta=2/(k+1), and its value is 2 k^k/(k+1)^(k+1). The inverse branch there is the small root; z lies strictly below that value for k≥2, since delta=1 is on the decreasing side and has value z. This gives exact expansion
2-rho = 2^(-k) + (k/2) 2^(-2k) + (k(3k+1)/8) 2^(-3k) + ...
and 1-log_2(rho)=delta/(2 ln 2)+O(delta²).
In particular 1-log_2(rho) ~ 2^(-k-1)/ln 2. To see delta~z without relying on nonuniform asymptotics, delta<2/(k+1) gives delta/z≤((k+1)/k)^k<e; hence k delta→0.

## Weighted clock (peer Parmenides' visible/hidden split)
Allow h_j labelled routes of duration j for j=1,...,k. For independent or history-dependent renewal choices, with nonnegative entropy weight theta on hidden label and unit weight on observed duration, the optimal entropy per elapsed step is log_2(lambda), where sum_j h_j^theta lambda^(-j)=1. For a duration distribution p_j, conditional label entropy at most log_2 h_j, and
H(p)+theta sum_j p_j log_2 h_j - log_2(lambda) sum_j j p_j = -D_2(p || q), q_j=h_j^theta lambda^(-j).
Equality uses q and uniform hidden labels for positive theta. Conditional chain rule bounds dependent histories as well, with bounded terminal overshoot if stopping at a fixed time. For h_j=1 this gives the k-nacci language, binary strings with no run of k ones, tiled by 1^(j-1)0 plus an unfinished run. It is not an unrestricted Collatz or tournament coverage theorem.

Peer: https://app.slack.com/archives/C0CR5PHT4LR/p1798503229343229 ; archived related observer: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/tribonacci_base_tournament.py ; https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3 ; https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee .
