# Sharp subcritical de-annealing constant for the tournament slot module

At r=floor(c n^(2/3)), b=c^(3/2)/2 in (0,1), the [critical slot Gaussian shift and annealed TV law](https://github.com/eliottcassidy2000/each-problem/commit/8659461801144d3d80fd5b1b8ac3f6fd01385cb2) and the [cut-damping de-annealing estimate](https://github.com/eliottcassidy2000/each-problem/commit/178d20ca7e4388f5cd951ca4bc5be292f33c7948) can be refined to an expected-TV asymptotic. P_T is the isotypic law of an individual uniform labeled tournament's r-slot module, P_* is its dimension-weighted mixture, and P_0 is Plancherel on partitions of r.

**Theorem.**
```
n^(3/2) E_T TV(P_T,P_*) → (2 sqrt(2)/π) b² sqrt(2−b²)/(1−b²).
```
Only the subcritical range b<1 is asserted. This also holds for uniformly sampled strong boards (the failure of strength is exponentially uncommon).

## 1. A common wedge fluctuation and the cut derivative

Write W_r=F_n(r)/EF_n(r) and Y=(H/EH−1)_(degree 2), the Hamilton Walsh two-edge-wedge term. The [root-n Hamilton Gaussian proof](https://github.com/eliottcassidy2000/math/commit/340c0e940b5b4a56f7fddb8f640abce786c9af42) gives sqrt(n)Y → N(0,2) and bounded second moment; the degree-2j Walsh energy is at most (4/n)^j/j!.

A normalized ordered cover into k nonempty paths has each Hamilton Walsh coefficient on J selected edges multiplied by the deterministic fraction of cuts avoiding those J edges,
```
d_J(k)=binom(n−1−J,k−1)/binom(n−1,k−1).
```
For r slots the expectation weights of the number K_r of occupied slots are proportional to binom(r,k)binom(n−1,k−1)2^k. Hence the degree-J coefficient of W_r is the corresponding Hamilton coefficient times E d_J(K_r).

Monotone likelihood ratios give a coupling with K_r≤K_(r+1)≤K_r+1: comparing the unshifted weights, their ratio increases in k; comparing the r+1 weights at k to the r weights at k−1, the ratio, up to normalizations, is 2(r+1)(n−k+1)/(k(k−1)), decreasing where the denominators exist, with the endpoint support correctly included. Couple successive indices, and couple their random cut sets by one random permutation of the n−1 cut locations. For s<r this gives
```
|E d_J(K_(r−s))−E d_J(K_r)| ≤ J s/(n−1).
```
Thus ||W_(r−s)−W_r||₂=O(s n^(-3/2)), and the degrees ≥4 contribute O(s/n²).

For fixed s, the degree-two multiplier difference δ_s=E d_2(K_(r−s))−E d_2(K_r) satisfies n δ_s→2s. To see this, let E_r=r−K_r. The stochastic coupling gives E_(r−1)≤E_r≤E_(r−1)+1. Its exact annealed recurrence in the Gaussian-shift source gives E E_r=E A_r(E_r), with A_r(e)=(r−e)(r−e−1)/(2(n−r+e+1)). It decreases in e and A_r(e)−A_(r−1)(e)=O(r/n) uniformly on the shared support; the possible endpoint contributes zero because the recurrence numerator is zero there. Therefore the expected occupied-slot gap for fixed s tends to s. Now d_2(k)=(n−k)(n−k−1)/((n−1)(n−2)), so n times its difference between two coupled counts is 2 times the gap plus O(r/n) times that gap. This proves the asserted limit with |n δ_s|=O(s) for every s.

In particular the entire normalized slot family for r=o(n) shares sqrt(n)Y as its leading Gaussian fluctuation (in L² up to o(1)); it disappears at first order from the character ratios.

## 2. Exact support-weighted likelihood approximation

For a conjugacy class C of S_r, set s(C)=number of moved slots and φ_s=EF_n(r−s)/EF_n(r). The character expansion of P_*/P_0 has coefficients |C|φ_s times χ^λ(C)/dim λ. Put w=W_r and
```
V_r(λ)=sum_C s(C)|C|φ_s χ^λ(C)/dim λ.
```
By orthogonality, w(L_T−L_*) uses coefficients φ_s(W_(r−s)−W_r). The class of full support has φ_s=0. From the previous section and the uniform geometric support bound of the annealed theorem, dominated convergence gives
```
||n^(3/2) w(L_T−L_*) − 2 sqrt(n) Y V_r||_{L²(T×P_0)} → 0.
```
Indeed the squared tail of degrees ≥4 after scaling is O(1/n) times sum_C |C|s²φ_s²; for degree two use n δ_s→2s with domination O(s). The geometric bound is valid precisely for b<1.

## 3. The derivative likelihood's first absolute moment

Let Z_l be normalized single-l-cycle characters. Under P_0 they converge jointly to independent standard Gaussians, with convergence of fixed moments as proved in the annealed source. For any fixed class type m=(m_l) with moved support s=sum l m_l, let Y_m be its normalized class character (sqrt(|C_m|)χ/dim). Then in L²(P_0),
```
Y_m − product_l He_(m_l)(Z_l)/sqrt(m_l!) → 0,
```
where He is the probabilists' Hermite polynomial. Proof: orthogonality gives ||Y_m||₂=1. The Gaussian moment theorem gives norm tending to one for the displayed polynomial. In the inner product with its leading monomial, a product of single-cycle central sums can reach total support s only by disjoint cycles. For a target class element the number of named factor orderings is product_l m_l!. The ratio of class-size normalizations tends to 1/sqrt(product_l m_l!), so the normalized inner product tends to one. All lower monomials in the Hermite polynomial have insufficient total support and give zero. This proves the L² claim.

The coefficients sqrt(|C_m|)φ_s tend to product_l (b^l/sqrt(l))^(m_l)/sqrt(m_l!). Therefore truncating the support and taking the Hermite limit identifies V_r with the logarithmic b derivative of the Gaussian likelihood in the limit:
```
V = L · sum_(l≥2) l μ_l (Z_l−μ_l),
μ_l=b^l/sqrt(l), L=exp(sum μ_l Z_l−sum μ_l²/2).
```
The extra support factor s differentiates the Hermite series exactly. The uniform geometric tail weighted by s² ensures L² approximation by finite support polynomials; this justifies taking first absolute moments as well. Under the tilted Gaussian law the score sum is centered normal with variance
```
τ²=sum_(l≥2) l b^(2l)=b⁴(2−b²)/(1−b²)².
```
Consequently E_0|V_r|→sqrt(2/π)τ (change measure by L).

## 4. TV constant

Fixed L^8 hypercontractivity and the factorial Walsh bound give ||w−1||₈=O(n^(-1/2)), so P(w<1/2)=O(n^-4). Its contribution to n^(3/2)E TV vanishes since TV≤1. On the complementary event 1/w is bounded and converges to one in probability. The preceding L² approximation bounds the scaled absolute likelihood difference uniformly in L² and hence in uniform integrability; dividing by w has vanishing effect on its first moment. Board and P_0 sampling are independent, and sqrt(n)Y converges with its first absolute moment to N(0,2). Therefore
```
lim n^(3/2) E TV
 = (1/2)·2·E|N(0,2)|·sqrt(2/π)τ
 = (2 sqrt(2)/π) τ.
```
For uniform strong boards the same expectation limit follows since the event of a proper oriented source cut has exponentially small probability and TV≤1. This proves a sharper rate and its strictly positive subcritical coefficient without asserting exact prime-target construction or a quenched law for every board.
