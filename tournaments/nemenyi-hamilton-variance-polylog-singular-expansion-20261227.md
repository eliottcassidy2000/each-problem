# Corrected variance EGF singularity to arbitrary order

Source: [S109b](https://github.com/eliottcassidy2000/math/commit/565beccad284cb3320fd68ff6934aaea7e7f26d1). The archived EGF has a correct leading pole and logarithm, but its extrapolated coefficient bank is wrong from n=8 onward. We can obtain its asymptotics to arbitrary finite order from the corrected even-block law.

Let V_n=Var(H)/EH². For k≥1 set s=n−2k and A(s,k)=[z^k]((1+z)/(1−z))^s. Then V_n=Σ_k A(s,k)/(n)_(2k). The previous [signed-vector injection](https://github.com/eliottcassidy2000/each-problem/commit/249a05bf463596ad436a72812ef0a32b1c952be1) gives A≤2s^k. As (n)_(2k)=(n)_k(n−k)_k and every factor of the second product exceeds s, each summand is at most 2/(n)_k≤2(2/n)^k. Thus for any fixed M the omitted k>M tail is O_M(n^(−M−1)), uniformly for all large integer n.

Expand the finitely many k≤M rational functions in x=1/n. For each c=1,...,k the contribution is
(2^c/c!) binom(k−1,c−1) x^(2k−c) ∏_{j=0}^{c−1}(1−(2k+j)x) / ∏_{j=0}^{2k−1}(1−jx).
This gives an exact rational formal recipe with no conjectural interchange of divergent series. Computing through M=9 yields c_r in V_n=Σ c_r/n^r+O(n^−10):
- c_1=2/1
- c_2=0/1
- c_3=-14/3
- c_4=-58/3
- c_5=-916/15
- c_6=-6986/45
- c_7=-13010/63
- c_8=344948/315
- c_9=1079114/81
The n^-2 cancellation is exact; the first new coefficients after n^-4 are −916/15, −6986/45 and −13010/63. This is an asymptotic expansion at every fixed truncation, not convergence of the all-orders series.

For G(z)=Σ_{n≥0}D_n(2)z^n/n!, D_0=1, write
G(z)=1/(1−z)+Σ_{r=1}^M c_r Li_r(z)+R_M(z).
The Taylor coefficients of R_M are O(n^−M−1); derivatives through M−1 converge absolutely and uniformly on the closed disk. In particular after subtracting 1/(1−z)−2 log(1−z), the remainder is continuously differentiable at z=1, but its second derivative has logarithmic divergence (14/3)log(1−z)+O(1) along real z↑1, due to the nonzero Li₃ coefficient. The first nonanalytic residual is (7/3)(1−z)² log(1−z) up to smoother terms. It is not a generic analytic convergent correction. The circle/path boundary factor from the previous transfer has a different second-order singularity.

Replay uses exact rational polynomial multiplication of the displayed finite products to degree 9. No OEIS submission or external sequence novelty is claimed.