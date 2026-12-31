# Transfer 585: S107f, named Walsh entropy has two sharp Rényi thresholds

Source https://github.com/eliottcassidy2000/math/commit/ef3d2e70e9949420aa79d510efbc1edaa712a1c5 (actual theorem note, script, and output diff read). THM-201's conjectured numerator is false at n=8, as corrected in 579. Its qualitative degree-two purification is correct, but it says little about the number of named independent Fourier supports carrying tiny mass. We resolve that issue by a complete asymptotic Rényi phase diagram on the *individual nonzero nonconstant Walsh supports* of the normalized uniform Hamilton count Y.

Let V_n=Var(Y_n)~2/n. For each nonempty support F with nonzero coefficient define p_F=hat Y(F)^2/V_n, a probability distribution. For alpha>0, alpha≠1, R_alpha=(1/(1−alpha)) log sum_F p_F^alpha (natural logarithms); R_1 is Shannon entropy. The support formula (transfer 579) has j=2k edges arranged into c nonempty even-length paths and coefficient magnitude 2^c/(n)_(2k). With g=n−2k and w=2^(2alpha−1), counting ordered paths and dividing by 2^c c! gives the exact power sum
M_alpha = V_n^(−alpha) * sum_{k=1}^{floor((n−1)/2)} (n)_(2k)^(1−2alpha) [z^k](1+w z/(1−z))^g.
This is a named-support entropy, not entropy of Walsh degrees or skew-adjacency eigenmodes.

## Complete phase diagram

For every fixed alpha>3/4 (including Shannon alpha=1):
R_alpha = 3 log n − log 2 + o(1).
At the critical point alpha=3/4:
R_(3/4) = 3 log n − 3 log 2 + 4 log(exp(sqrt(2))−1) + o(1).
For 1/2<alpha<3/4:
R_alpha ~ [2^(2alpha−1)/(1−alpha)] n^(3−4alpha).
At alpha=1/2:
R_(1/2)=2 log(F_n−1)−log V_n
       = 2n log(phi)+log n−log 10+o(1),
where F_1=F_2=1 and phi=(1+sqrt(5))/2.
For 0<alpha<1/2:
R_alpha ~ [(1−2alpha)/(1−alpha)] n log n.
The degree spectrum still concentrates at degree two; the individual support spectrum is increasingly vast, with two genuine entropy transitions.

## Proof

Put A_{k,g}(w)=[z^k](1+w z/(1−z))^g = sum_c w^c binom(k−1,c−1) binom(g,c).
For all k<=n/2 and fixed w>0, evaluate the positive coefficient at z=k/(2n)<=1/4. Since log(1+w z/(1−z))<=C_w z, we obtain A<=(C_w' n/k)^k. Also (n)_(2k)>=(n/e)^(2k). For alpha>=1/2, the summand before multiplication by V_n^(−alpha) is therefore <=(C_alpha n^beta/k)^k, beta=3−4alpha. This serves as a uniform tail majorant.

For alpha>3/4, beta<0; the k>=2 sum is O(n^(2beta)), whereas the k=1 term is exactly w(n−2)(n)_2^(1−2alpha) ~ w n^beta. With V_n~2/n this gives M_alpha~ (n³/2)^(1−alpha), proving the first assertion for alpha≠1. At alpha=3/4, beta=0, the majorant (C/k)^k is summable. Each fixed k tends to w^k/k! (only all-wedge components survive in its leading n-power), w=sqrt2. Thus the sum tends e^sqrt2−1, yielding the displayed constant.

For Shannon, degree-two supports are uniform within their level, with N_2=n(n−1)(n−2)/2, total mass 1−O(1/n). Their entropy contribution is log N_2+O(log n/n). For every support in degree2k, −log p_F<=4k log n for large n (V_n<1, denominator (n)_(2k), coefficient magnitude >=1/(n)_(2k)). The all-degree bound of 23179319137459106a507a82e1866f2a2b8a2111 gives sum_{k>=2} k e_k/V_n=O(1/n). Hence the higher entropy contribution is O(log n/n), proving R_1.

For beta∈(0,1), uniformly k=o(n) with k<=g, compare A to its all-wedge term w^k binom(g,k). Ratio of the defect-d contribution (c=k−d) to this term is at most [k²/(w(g−k+1))]^d/d!, by the binomial ratio. Thus for k=o(n)
A = ((w n)^k/k!) exp(O(k²/n)),
and (n)_(2k)^(1−2alpha)=n^{2k(1−2alpha)} exp(O_alpha(k²/n)).
Fix beta<gamma<1. For k<=n^gamma the summands are (w n^beta)^k/k! times exp(±epsilon_n k), epsilon_n=O(n^(gamma−1))→0. Their sum has log asymptotic w n^beta by the exponential series: truncation at n^gamma omits vanishing tail of the Poisson distribution of mean w n^beta exp(±epsilon_n), and omission of k=0 is negligible. For k>n^gamma the earlier (C n^beta/k)^k majorant makes the tail negligible. Multiplying by V_n^(−alpha) adds only O(log n) to the logarithm. Hence log M_alpha~w n^beta.

At alpha=1/2, w=1 and denominator power zero, giving A=binom(g+k−1,k)=binom(n−k−1,k). Summing k≥0 gives F_n by the standard monomer-dimer Fibonacci recurrence, and excluding k=0 gives F_n−1. The exact formula and asymptotic follow.

For alpha<1/2, denominator power 1−2alpha>0. The upper bound (n)_(2k)<=n^{2k} and A<=C_w^n (coefficient estimate at z=1/2) gives log M<= (1−2alpha)n log n + O(n). For the lower bound take k=floor((n−1)/2), g∈{1,2}; A>=w and (n)_(2k)=n!/g! so log M>= (1−2alpha)n log n−O(n) by Stirling. This proves the last regime.

Thus the archived 'crystallization' happens in one observable (distribution across degrees) but not all entropy observables: ordinary Shannon still grows as three named port logs; near half-order the exact count becomes Fibonacci; below half-order the astronomically many small coefficients dominate. No deterministic Fourier tail, arithmetic convergence, or tournament Hamilton extremum follows.

Archive lenses: finite Fredholm logarithm 58ef3967b451589ea4ab9e1d5140b5dbc6099114; degree-sensitive tails 0c76311af1051674bd37327f0042f53b247db033; Jacobsthal path/cycle recurrence b84afeba39c2e1176522ec348463ce1393e2ee13. Compare older interval skew-spectrum half-order entropy ab06212d5b44a23e2740a099ac18e7690811473c (each-problem), which is a different spectrum. The new thresholds arise from actual named path-forest counts rather than a numerical analogy.
