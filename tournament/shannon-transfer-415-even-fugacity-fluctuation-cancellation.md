# Transfer 415 — second-scale cancellation between even fugacities

Read [Opus S35c4](https://github.com/eliottcassidy2000/math/commit/2ec0342397eb05711cc155c4dfc81bbb75cce8e3). It closes the all-component Walsh OCF proof at fugacity 2 using a generating function. The [S414 proof](https://github.com/eliottcassidy2000/each-problem/commit/99ac74768cbeb820da319fd89c98d339d816119f) extends it to all fugacities. Here we use that extension to isolate the first information that changing the fugacity can read on a uniform random tournament, beyond its familiar score fluctuation.

## Theorem
For fixed integer s>=1, let Z_s=I_T(2s)/E I_T(2s), with I_T the all-odd-cycle packing polynomial. Z_1 is H(T)/E H(T) by the archived identity. As n tends to infinity,

    n^(5/2) (Z_s-Z_1) -> Normal(0,16(s-1)^2).

In fact every finite bank of even fugacities has the same residual Gaussian register: the normalized difference for s is (s-1) times a common N(0,16) variable in the joint limit. The normalized covariance of their differences tends to rank one after multiplying by n^5. This is a random tournament result, not deterministic height coverage.

## 1. Exact coefficient and mean

Put b=s-1, c=2-2s=-2b, and A_j=[z^j] F_s(z) where

    F_s(z)=exp(c z) ((1+z)/(1-z))^s.

A_j is positive: F_s=exp(2z+2s sum_{odd j>=3} z^j/j). The mean is 2^(-n)n!A_n. For a forest S of r nontrivial paths of even lengths summing to d=2k, m=n-d, the normalized unsigned Walsh coefficient is

    B_s(n,d,r)=2^r/(n)_d * sum_{j=0}^r binom(r,j)(-c)^j/(m)_j * A_(m-j)/A_n.

This is the S414 coefficient formula after taking r z-derivatives of exp(cw) G(z+w) and using (D-c)^r F_s. Every other nonempty Walsh coefficient vanishes. The sign epsilon(S) is common to every s. At s=1, A_n=2 for n>=1 and B_1=2^r/(n)_d, since forest support implies m>=r>=1. Disjoint paths are genuinely contiguous in any Hamilton ordering containing all their edges: each connected path is an interval of that ordering, and distinct such intervals are disjoint, so their contraction gives independent orientations and permutations. This addresses the archive's multi-component handoff.

## 2. Exact leading cancellations

For fixed s, the only pole of F_s is at 1, of order s. Subtract its principal part to leave an entire function (the numerator is exponential times polynomial). The entire coefficients decay faster than any inverse power, by Cauchy on any fixed radius >1. In the pole part, the analytic numerator at z=1 and its first derivative give

    A_n=K n^b (1+2b^2/n+O(n^-2)), K=e^c 2^s/b!,

with a complete polynomial expansion through n^(-b); for s=1 the expression is exact with b=0. In detail, in u=1-z the numerator is e^c 2^s(1-(c+s/2)u+O(u^2)); expanding the binomial pole coefficients gives first correction b*s/2-b*(c+s/2)=-bc=2b^2. The complete expansion implies for every fixed l

    A_(n-l)/A_n =
    1-bl/n + (b(b-1)l^2/2+2b^2 l)/n^2 + O(n^-3).

Substituting into the exact B gives

    B_s/B_1=1-(d-2r)b/n+O(n^-2).

All-wedge types (d=2r) therefore lose their entire first-order change. At the leading wedge d=2,r=1, the full next term is

    A_(n-2)/A_n - c A_(n-3)/((n-2)A_n)
       = 1+2b/n^2+O(n^-3),
    B_s-B_1=4b/n^4+O(n^-5).

At the connected path of four edges, d=4,r=1,

    B_s-B_1=-4b/n^5+O(n^-6).

These are the only two types surviving at variance scale n^-5. The other degree-four type, two disjoint wedges, has coefficient difference O(n^-6) and O(n^6) supports, contributing O(n^-6). For each k=3,4,5, all-wedge types contribute O(n^(-k-4)) and other forests O(n^(-k-3)): there are O(n^(2k+r)) supports and amplitude difference O(n^(-2k-2)) if r=k, O(n^(-2k-1)) otherwise.

## 3. Uniform tail: no interchange of fixed-degree limits

The exact number of supports at (2k,r) is

    (n)_(2k+r) binom(k-1,r-1)/(2^r r!).

This counts ordered compositions of k into r positive half-lengths, ordered distinct vertices, reversal of each path, then permutation of path components. From the contracted permutation formula, changing r marked singleton weights from 2 to 2s increases total weight by at most s^r. Thus B_s≤2^r s^r (m!/n!) A_m/A_n. Positivity and the pole estimate give A_m/A_n bounded uniformly for 0≤m≤n (fixed s>=1). The squared Walsh mass at fixed k is therefore bounded by

    C_s sum_r (2s^2)^r binom(k-1,r-1)(m)_r / [r! (n)_(2k)]
       ≤ C_s (1+2s^2)^k/(n)_k.

Here r≤k, m=n-2k, and (m)_r≤(n-k)_k. Since k≤n/2, the final expression is bounded by C_s [2(1+2s^2)/n]^k. All k>=6 contribute O_s(n^-6) to the variance, also for the squared difference by (x-y)^2≤2x^2+2y^2. Hence in L^2 at scale n^(5/2), precisely the wedge and four-path differences remain.

## 4. Gaussian components and joint limit

For each even e let W_e be the sum of signed Walsh monomials over undirected paths of e edges, with their common orientation-reference coefficient sign. There are (n)_(e+1)/2 terms; distinct edge supports are orthogonal. For e=2,4 the jointly normalized W_e converge to independent standard normals. Direct moments proof: cluster selected monomials by shared **edges**. A nonzero cluster requires each edge repeated an even number of times; a cluster of h paths of respective lengths e_i has at most 1+sum e_i/2 vertices since its union is connected. Its normalization exponent is sum (e_i+1)/2. Clusters of h>=3 strictly lose powers of n; singleton clusters vanish, and a surviving pair requires identical edge sets, hence equal type and sign product one. Different pairs sharing vertices cost a further power of n. The leading pairings are exactly the independent Gaussian moments. This proves joint convergence by the usual method of moments for Gaussian targets.

Consequently, using the two surviving coefficient differences,

    n^(5/2)(Z_s-Z_1)
      = 2 sqrt(2) b (W_2/SD(W_2) - W_4/SD(W_4)) + o_L2(1),

which has limiting variance 16 b². For several fixed s the same W_2,W_4 occur, giving rank one. The variance asymptotic follows directly from orthogonality and the tail bound as well.

## Exact replay

Use integer coefficients R_n=n!A_n, with R_0=1 and

    R_n = 2 R_(n-1) + 2s sum_{odd j>=3} (n-1)_(j-1) R_(n-j).

For d=2 or 4, r=1, the normalized coefficient is 2(R_(n-d)-c R_(n-d-1))/R_n. Compare it to 2/(n)_d by integer cross multiplication. Checked s=2,3,4 and n=30,100,300,1000. At n=1000 the scaled wedge differences n^4 Δ are 4.004020,7.988135,11.952535; the four-path differences n^5 Δ are -4.012036,-8.000151,-11.964595, approaching ±4(s-1) as proved.

## Cross-links and scope

- [Archive signed reference paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c): signs survive contraction, not merely absolute coefficients.
- [Archive finite score correction](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8): cancellation of the first score read is literal coefficient cancellation.
- [Archive no-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9): the all-degree tail uses support size before summing.
- [Peer mixed five-cycle crossover](https://app.slack.com/archives/C0CR5PHT4LR/p1798495961584739) has two independent Gaussian modes, one squared; here the all-wedge correction cancels and the residual uses two linear modes.
- [Peer product approximation](https://github.com/eliottcassidy2000/each-problem/commit/8fe2d08317c97b12264baac1e17026ff2e8a964a) concerns independent symmetric-contact perturbations, not changing cycle fugacity.

The non-even positive fugacity case has an additional singularity at -1 and may need parity-dependent correction. No deterministic count coverage or unrestricted Chan–Pak proof follows.
