# Transfer 605 (S110e): exact linear-shell energy asymptotics and the surrogate gap
Full source [S110e](https://github.com/eliottcassidy2000/math/commit/08b04c0e32b924050c43dff24d8d49c8b3c6d665) read (actual code and outputs; output aborts after correct small level-four census due to NameError). It identifies all-even block magnitude 2^r (n−2k)! but still hopes the false 2(n−2k)^k scalar extrapolation will hold. Here quantify its error on linear shells of uniform-tournament Walsh energy.

For k/n→α∈(0,1/2), g=n−2k, β=g/n, put
 r*=g+k−sqrt(g²+k²), 
 v*=[1/(g−r*)+1/(k−r*)+2/r*]^(−1),
 F(r)=r log2+g H(r/g)+k H(r/k),
 H(x)=−x log x−(1−x)log(1−x).
Exact shell energy E=E_(2k)/E_0 is B(g,k)/(n)_(2k), where B=Σ_r 2^r C(g,r)C(k−1,r−1), from the [even-path support mixture](https://github.com/eliottcassidy2000/each-problem/commit/c722c8203d6e1635b53b634f348905980f87f567). The following equivalent is valid (full leading prefactor):
 B(g,k) ~ sqrt(gk v*)/[sqrt(2π) k sqrt((g−r*)(k−r*))] exp(F(r*)).
Consequently
 E ~ sqrt(g/n) · sqrt(gk v*)/[sqrt(2π) k sqrt((g−r*)(k−r*))] · exp(F(r*)+2k+g log(g/n)) n^(−2k).
In particular with s=α+β−sqrt(α²+β²), natural logs give the limiting exponential correction
  [log E+2k log n]/n → s log2+β H(s/β)+α H(s/α)+2α+β log β.

Proof: the exact adjacent-weight ratio is 2(g−r)(k−r)/(r(r+1)). On |r−r*|≤n^{3/5}, use the consecutive ratio or Taylor expansion of F to get exp(−(r−r*)²/(2v*))(1+o(1)) relative to its central expression. The leading Stirling coefficient at r* is
 (r*/k) sqrt(gk)/(2π r* sqrt((g−r*)(k−r*)))
because C(k−1,r−1)=(r/k) C(k,r). On the central window that prefactor is asymptotically constant. The global decreasing log ratio has slope at most −c/n on the support, so outside this window the weights are bounded by a Gaussian envelope exp(−c' n^{1/5}) times their central scale, with at most n terms. Sum the central Gaussian by Riemann approximation √(2πv*), and Stirling g!/n! yields the last formula. All asymptotics hold for k/n contained in compact subintervals of (0,1/2).

For comparison the archive surrogate 2g^k/(n)_(2k) is TOO LARGE by exp(k log n+O(n)) at these degrees: exact B is at most 3^g 2^(k−1)=exp(O(n)), and at least 2g; while 2g^k=exp(k log n+O(n)). Also for any fixed δ>0, the **random** total squared Walsh mass above degree 2δn is exp(−2δ n log n+O_δ(n)) using B≤3^g 2^k and n!/(n−2k)! ≥ exp(2k log n−O(n)), and lower bound at the first eligible degree. (δ<1/2 for nonempty tail.) This does not control absolute signed high-degree terms for deterministic regular tournaments. It quantifies the specific historical scalar extrapolation and why a random variance bound cannot establish the deterministic t=1 remainder.
