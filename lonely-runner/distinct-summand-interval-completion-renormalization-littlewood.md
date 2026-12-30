# Exact affine renormalization and fold visibility in distinct-summand interval completion (S585)

Source [S585/HYP-2118](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57122-L57129) records width 13→23→43→83 and translating APs moving visible payload into virtual sum shells. The entire tower has an exact invariant and sharp visibility transition.

Let I(q,k)={q,...,q+k−1}, q≥1,k≥4 integers. Let C(I) be sums of two DISTINCT members. Every integer between 2q+1 and 2q+2k−3 occurs: for relative sum 1≤s≤k−1 use (0,s), and for k≤s≤2k−3 reflect a representation of 2k−2−s. Thus I_r=C^r(I)=I(q_r,k_r) with
    q_r=2^r(q+1)−1, k_r=2^r(k−3)+3.
The affine ratio lambda=(q_r+1)/(k_r−3)=(q+1)/(k−3) is invariant. This is exact index stratification rather than an assumed fractal continuum.

Visible distinct-summand folds correspond to relative indices 0≤i<j<k_r with i+j≤M_r=k_r−1−q_r=2^r(k−q−4)+3. The upper bound j<k_r follows from q_r≥1. For M≥0 the number of nonnegative i<j with i+j≤M is floor((M+1)^2/4) (sum over parity of the pair-sum); for M<0 it is zero. Hence
    V_r=floor(max(0,2^r(k−q−4)+4)^2/4).
Three regimes follow:
- q<k−4 (lambda<1): V_r grows on the 4^r scale, with V_r/k_r²→(1−lambda)^2/4.
- q=k−4 (lambda=1): exactly FOUR visible folds survive at every depth, despite exponentially many sites.
- q>k−4 (lambda>1): visible folds become permanently absent once 2^r(q−k+4)≥3; q=k−3 at r=2, q=k−2 at r=1, q≥k−1 already initially.
At k=13 and q=1,...,13 this exactly reproduces the archived 36,30,25,20,16,12,9,6,4,2,1,0,0.

**Exact hidden collisions.** Let m_s be the number of distinct unordered summand pairs of relative sum s. For 1≤s≤k−1, m_s=floor((s+1)/2), and m_(2k−2−s)=m_s. Translation leaves all multiplicities unchanged. The number E(k) of unordered pairs of different representations of a common sum is therefore
    E(2h)=4 binom(h,3)+binom(h,2),
    E(2h+1)=4 binom(h,3)+3 binom(h,2).
Counts 1,...,h−1 occur four times each; h occurs once for even k or three times for odd k. This is the precise distinct-pair 4-term collision count, not ordered additive energy. For k=13 E=125, as archived. Along the tower E(k_r)~k_r³/12. The largest multiplicity floor(k_r/2) occurs on the central sum 2q_r+k_r−1 when k_r is even, and that sum and its two neighboring sums when odd. At lambda=1 the visible count remains exactly4 while hidden collision count grows cubically. For lambda>1 hidden collisions continue growing even after all visible folds vanish.

The affine normal form changes if repeated summands are allowed. These are exact recursion and cardinality identities, not a maximin formula. The [hidden common-sum phase theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/cfde259d42018b45ec330965f9c115eccb72dd3d) supplies separate analytic meaning for a named hidden node.

Connections: [S585 recursive summand geometry](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57122-L57129), [S583 primitive-fold Bernoulli correction](https://github.com/eliottcassidy2000/proven-conjectures/commit/6d0e607b3ec28fded89cf113842c2706c78bc0b1), [S584 named hidden phase](https://github.com/eliottcassidy2000/proven-conjectures/commit/cfde259d42018b45ec330965f9c115eccb72dd3d). The parameter lambda is a genuine affine conjugacy invariant of a discrete tower, analogous to a negative reference displacement under a Collatz block, but these dynamics are distinct.
