# Plasma fair-walk coupling: one-window count error, one subpower coupling, and centered passage Berry–Esseen

Read pinned [fair_walk_coupling.tex](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p01_one_random_start/fair_walk_coupling.tex) L1–698 EOF. The source constructs the same-state restart with cumulative odd count and fair bits, conditional laws holding before the success event. It bounds cumulative errors by summing all overlapping lag errors, O(v_m^(2ε)) for chosen delay d(w)=floor(w^ε). We keep its exact coupling and sharpen that *deterministic* part. This is for uniform random positive starts, not almost-sure control of each fixed start.

## 1. Replace quadratic overlapping error by one named unresolved window

Let m=n∧τ and K_n^(s) be the source stage-s count, s<=m. On the joint success event, adjacent stages agree at time n whenever n>=s+1+d(v_s). For any still unexpired replacement, q=n−s>=1 satisfies q<=d(v_s) and v_s<=v_m+q because the height falls by at most1 per step. If d(w)<=C(1+w)^ε for 0<ε<1, this implies q<=C'ε(1+v_m)^ε, using q<=C(1+v_m+q)^ε; for q>1+v_m absorb q^(1−ε), otherwise directly bound by (2+2v_m)^ε.

Choose Q=ceil(C'ε(1+v_m)^ε) and h=max(0,min(m,n−Q)). Every replacement at stages s<h must have elapsed at time n, since n−s>Q. Thus the *original count* equals K_n^(h) by the source's exact pair agreement, not an estimate from summing unresolved stages. Both K_n^(h) and K_n^(m) contain the same first h fair bits. Their remaining counts are each in [0,n−h]: for m, the remainder counts m−h stopped bits and n−m actual steps. Hence if h<m their difference is <=n−h<=Q (when h=0, n<=Q); if h=m it is zero. We have proved the sharper bound
     
    |J_n(x)−K_n| <= C''ε (1+v_(n∧τ))^ε,
     
simultaneously for all n on the very same source success event. The old summation paid Q² even though all unresolved changes occupy one literal time window. The post-stop exact position/count agreement remains as in the source, delay O(r^ε).

## 2. One subpower-delay coupling works for every fixed exponent

The source residue estimate for modulus3 permits arbitrary fixed inverse powers of d, with constants depending on that power. Instead of a different coupling for each ε, choose increasing thresholds W_j, j>=2. On W_j<=w<W_(j+1) take d(w)=floor(w^(1/j)). Choose W_j large enough for d>=2 and for the source one-replacement total variation bound (rounding 2^-w plus C_P d^-P) to be <=w^(-j), by selecting P=2j² and absorbing its fixed constant. The thresholds are finite; effectivity depends on the residue constants. On the bounded initial range use any positive delay <=w. A single maximal coupling at each height with this d(w) gives exactly the source conditional laws; for every fixed A its one-replacement error is O_A(w^(-A−2)). Summing the expected visits to unit height intervals gives O_A(r^-A) global failure just as in the source.

For every fixed ε>0 this ONE delay schedule satisfies d(w)<=Cε(1+w)^ε (the finitely many earlier ranges are absorbed into the constant). The previous argument gives count discrepancy Oε((1+v_m)^ε) and exact common-tail delay Oε(r^ε) on a single success event for every fixed ε. This establishes a subpolynomial schedule without a hidden uniform-in-A residue assumption or a claim of a logarithmic delay. The schedule need NOT be monotone; only its upper envelopes are used. Source landing alignment proof can be retained with any fixed small ε. It does not turn the random-start failure estimate into a fixed-input proof.

## 3. Fair walk alone has exact-barrier centered Kolmogorov error O(b^-1/2)

Let b=v−r>=1, D_n=n−theta B_n be the drop (B_n fair binomial), M_n=max_(0<=j<=n)D_j, and τ=min{n:D_n>=b}. Put gamma=1−theta/2, sigma0=theta/2. The precise centered normalization is
     
    sup_s |Pr{τ<= b/gamma+s (sigma0/gamma) sqrt(b/gamma)}−Φ(s)|
       << b^(-1/2).
     
The key is NOT to bound M_n−D_n by r or log n and then pay that whole shift. Compare crossings directly. For M_n>=b but D_n<b, some time n−j has D_(n−j)>=b and the independent final j-step increment Y_j=D_n−D_(n−j)<0. Then D_(n−j) lies in [b,b−Y_j). For j<=n/2 the binomial mass bound for D_(n−j) implies, conditional on Y_j, probability at most C(1+|Y_j|)/sqrt n (the support lattice spacing is theta). Also |Y_j|<=j and Chernoff gives Pr(Y_j<0)<=exp(−c j) because it has positive drift. Summing over j<=n/2 costs O(n^-1/2). For j>n/2, discard the first-position constraint and sum exp(−c j), exponentially small. Therefore for all b and n>=1,
     
    0<=Pr(M_n>=b)−Pr(D_n>=b)<= C/sqrt n.
     
No independence between M_n−D_n and D_n is claimed; this uses only independent disjoint segments. Apply the source fair-binomial Berry–Esseen bound at a fixed n. For n comparable to b/gamma and n=floor(b/gamma+s sigma0 sqrt(b/gamma)/gamma), the usual normalized threshold is −s+O((1+s²)/sqrt b); more precisely its main term is −s sqrt((b/gamma)/n), so the interval between this value and −s has all magnitudes comparable to |s| away from bounded rounding error. The mean value theorem with Gaussian density yields O((1+s²)e^(−c s²)/sqrt b)=O(b^-1/2), uniformly in that comparable range. For n outside [b/(2gamma),2b/gamma], Chernoff and the crossing comparison (upper tail via final drop alone) give exponentially small tails, with small n covered by union-bound Chernoff over crossing times. This proves the uniform stated rate. The original fair-walk lemma centered at v/gamma instead, so necessarily incurs the shift r/sqrt v. The joint tilted-label law also has an O(r) post-restart delay; our centered walk result alone does not remove that error.

## Fresh archive bridges

- [S29 same-wall lag scan](https://github.com/eliottcassidy2000/each-problem/commit/7106d64dd96e56e6aef5d061c9c0c535a5baf864): the named first unresolved boundary is cheaper than summing every potential contributor.
- [Euclid one-deleted-shore interval energy](https://github.com/eliottcassidy2000/each-problem/commit/e15065e80867a087651d579900825e831ec8b891): exact support gap rather than aggregate estimates. Here first expired stage already supplies the whole earlier joint state.
- [Lagrange's variable strict tilt](https://github.com/eliottcassidy2000/math/commit/5123ed21ed46b958d2a0ba68309c6b0e9aa3dcd4) tracks constants before sending a scale parameter to zero; the diagonal coupling does not pretend the residue constants are uniform.
- [Cauchy's signed hard-core occupancy](https://github.com/eliottcassidy2000/each-problem/commit/9895ce883c88b5d5536ccdcf52ce71966ee1314f) similarly distinguishes dependence after conditioning from independent underlying bits.

Next source: arrival_time.tex. No fixed positive start's descent has been proved.
