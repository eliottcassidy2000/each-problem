# Energy-weighted component law

Source: [S105j](https://github.com/eliottcassidy2000/math/commit/9169dd44d11a36b3f855f13d0488cd2a28d1f0e0). It reports 360 inherited and 90 new level-four supports at n=6. The hereditary recursion double-counts smaller supports at larger n; grouping by exact number of components fixes it.

For degree 2k, set s=n−2k≥1. A forest of r nonempty even paths uses 2k+r vertices. The number of such forests is (n)_(2k+r) binom(k−1,r−1)/(2^r r!), by ordered compositions of k, ordered vertex lists, and reversal/component permutation quotient. The squared normalized coefficient is 4^r/(n)_(2k)^2. Hence the total normalized energy of the r-component stratum is exactly
```
  2^r binom(s,r) binom(k−1,r−1)/(n)_(2k).
```
The counts at k=2,s=2 give equal masses at r=1,2 as observed. Conditioned on a degree, the energy-weighted r has Fisher's noncentral hypergeometric law (odds 2): choose k items from s successes and k−1 failures, weighting each success by 2.

**Stronger: R is a sum of independent Bernoulli variables.** Write P(z)=sum_r binom(s,r)binom(k−1,k−r) z^r. It is the degree-k elementary symmetric function in s copies of z and k−1 copies of 1. If Im z>0, the polynomial in t, (t+z)^s(t+1)^(k−1), has roots in the closed lower half-plane and the intersection of their convex hull with the real line is at most {-1}. Gauss–Lucas applied repeatedly shows its (s−1)-th derivative cannot vanish at t=0. That derivative at 0 is (s−1)! P(z). Therefore P has only real roots; nonnegative coefficients imply nonpositive roots. There is exactly one zero root. After normalization P(2z)/P(2), each negative root −a gives a Bernoulli factor (a+2z)/(a+2), plus the obligatory component z. This proves independent-sum concentration, including Var R≤(min(s,k)−1)/4 and P(|R−ER|≥u)≤2 exp(−2u²/(min(s,k)−1)) when min(s,k)>1 (Hoeffding).

The exact successive mass ratio is 2(s−r)(k−r)/(r(r+1)). The first mode is ceil((2(s+k)+1−sqrt((2(s+k)+1)^2−8sk))/2), with a second adjacent mode if ratio equals 1. Thus for k/n→α∈(0,1/2), r_mode/n→1−α−sqrt((1−2α)^2+α²). Ratios also imply exponential concentration of R/n at this value: a positive fixed distance on either side gives ratio bounded away from 1, so the associated geometric tail is exponentially smaller than the mode. This does not bound the deterministic high-degree Walsh tail of a fixed tournament.

Exact replay: for 3≤n≤160 and 1≤k<n/2, evaluate each integer mass, check first maximal index against the ratio cutoff. 6,320 (n,k) cases agree.

Separate peer bridge: spectral smoothing by heterogeneous regular founders retains the component multiplicity at each node; here the energy observer has a real-rooted distribution across the number of literal components, and no independence of physical edge events is assumed.