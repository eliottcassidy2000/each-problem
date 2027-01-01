# The Burnside prime-tail ladder cannot close with finitely many fixed divisor counts

Source [codex June 15 S12, THM-514/OPEN-Q-103](https://github.com/eliottcassidy2000/math/commit/51c8eda68870437eb7ece2076ba282be9decc40f) asks if the exact odd-part Burnside peel can stabilize in finitely many statistics. The answer is negative for fixed divisibility-count registers, even at one residual length and mass. There is a quantitative state lower bound for any finite menu of distinct peel sizes.

For an odd residual partition μ with parts l, write t=ℓ(μ), c_d(μ)=# {l:d|l}. Peeling r copies of an odd size s not already present in μ adds the cross exponent
  r G_s(μ),   G_s(μ)=Σ_(l∈μ) gcd(s,l)=Σ_(d|s) φ(d)c_d(μ).
Internal s-block interactions and the centralizer factors are independent of the remainder. Thus a common state that reconstructs each single-size peel exactly must determine its entire G_s vector. For prime s=p this is t+(p−1)c_p.

## Fixed-statistic obstruction

Take any finite list of positive divisor indices d, and L their least common multiple (L=1 for empty). Choose a fresh odd prime p not dividing 2L. Pick large odd A divisible by p and large odd B with B mod p neither 0 nor 2L mod p, such that B−2L stays positive. Compare
  μ=(A,B),  ν=(A+2L,B−2L).
They have the same mass, length, and every listed c_d, since each part changes by a multiple of its divisor. Choose the values large enough to avoid any fixed finite set of already peeled sizes, including p itself. But c_p(μ)=1 and c_p(ν)=0, so the next single-p peel differs by a factor 2^(p−1) in its relative weight. Even knowing the entire internal Burnside exponent is not needed for the state question: the relative multiplier for inserting one p differs. This rules out any fixed finite divisor-count list for all subsequent prime peels; it does not rule out arbitrary nonlinear compressed encodings or an algorithm specialized to the aggregate sum.

## Quantitative independent state supply for general peel sizes

Let S={s₁,…,s_k} be any finite set of distinct odd integers >1, let L=lcm(S), and choose one even total H divisible by 2L and large enough. For every r in {1}∪S choose a pair of odd positive parts (A_r,H−A_r), with A_r≡r mod 2L, both greater than every peeled size. This is possible for a sufficiently large common H. Since H is divisible by each s_i, the pair's cross-read vector is 2(gcd(s_i,r))_i. Replacing a baseline r=1 pair by r=s_j changes it by column 2K_ij, where
  K_ij=gcd(s_i,s_j)−1
      =Σ_(d>1 divisible into both s_i and s_j) φ(d).
This matrix is positive definite: it is the Gram of the divisor incidence rows (1_(d|s_i)) with positive weights φ(d), restricted to d>1. These rows are independent because the submatrix with columns d=s_j, ordered increasingly, is triangular with diagonal one.

For arbitrary integer h≥1 make k labeled groups of h pairs, group j containing a_j copies of the r=s_j pair and h−a_j copies of the baseline pair, with 0≤a_j≤h. Forget labels to obtain odd partitions. All have identical mass Hkh and length 2kh, avoid all peeled sizes, and distinct parameter vectors have distinct cross vectors because K invertible. Hence at least (h+1)^k genuinely distinguishable states occur at this one (mass,length). No encoding with fewer states can respond exactly to every one-size peel query. This proves unbounded polynomial state dimension as the menu grows; it does not show that the total Burnside computation must enumerate individual partitions.

For S a set of distinct odd primes, K is diagonal with entries p−1, recovering exactly one independent divisor statistic per prime; for composite peels the interaction is the positive gcd Gram. The obstruction follows from the *literal relative insertion multiplier*, not from the apparent complexity of the original odd-part sum. This addresses the source's finite-statistic closure question in its explicit divisor-count formulation.
