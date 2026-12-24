# S330: dyadic transitive-triangle inflation has a hidden three-bit scalar cancellation

Extends the general uniform inflation obstruction in https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session330_hidden_composition_20261114/ARITHMETIC_MEETS_COMPOSITION.md . Let T=C3[m,m,m] be the directed triangle with each vertex replaced by the transitive m-tournament, m=2^t.

For every t>=1 the coefficientwise sharp leading residue is
Q_T(z) = z^(3m) + 2^(t+1) sum_(j=1)^(m/2) z^(2j) (mod 2^(t+2)).
In particular the full polynomial's first nonzero dyadic defect has valuation exactly t+1. But H_T=Q_T(1) has the much stronger exact valuation
v2(H_T-1) = t+4 for t>=3, with values 1,2,4 at t=0,1,2.

## Full polynomial
Any nontrivial directed cycle visits all three modules. On selected occupancies (a,b,c)>0, the number of cycles is odd: partition each selected module into k nonempty ordered runs, each in its unique increasing order, for k>=1; runs cycle U,W,V in fixed cyclic direction. The count is sum_k F_a(k)F_b(k)F_c(k)/k, F_a(k)=k! S(a,k). The k=1 term is 1, all k>=2 terms even since (k!)^3/k is even.

For an odd single cycle, one of the occupancies is odd, so its binomial choice coefficient has valuation t by v2(binomial(2^t,a))=t-v2(a) for 0<a<2^t. To survive division by 2^(t+1) modulo 2, both other occupancies must be full: any other partial positive occupancy adds valuation at least one. Hence only (a,m,m) and permutations for a odd in 1..m−1 survive. Each has odd cycle count and three equivalent choices of the partial module; their coefficient is 2^(t+1) mod 2^(t+2) at exponent 3m-(a+2m)+1=m-a+1. This ranges over 2,4,...,m. If a packing has at least two cycles, every module must supply at least two nonempty disjoint subsets, so each row multinomial contributes at least a factor 2. At least one row has odd occupancy, yielding t there and at least 1 in each other row. The ordered count therefore has valuation >=t+2, and multiplication by 2^k/k! costs no divisibility (indeed adds at least one). Empty packing gives z^(3m). This proves the polynomial congruence and sharpness.

## Hamilton scalar: exact three extra bits for t>=3
For m selected elements of one module let F_k=k!S(m,k), with F_k=0 for k>m. A directed Hamilton path follows successive nonempty runs in the three modules in cyclic order. Its run counts are (k,k,k), (k+1,k,k), (k+1,k+1,k) when starting in the appropriate module, and there are three starting modules. Therefore
H=3 sum_(k>=1) [F_k^3+F_(k+1) F_k^2 + F_(k+1)^2 F_k].
For m=2^t, odd integer powers i^m=1 mod 2^(t+2) by LTE (or repeated squaring), and when t>=3 all positive even integer powers vanish modulo 2^(t+5) since m>=t+5. Inclusion-exclusion F_k=sum_i (-1)^(k-i) binomial(k,i)i^m therefore gives F_k=f_k+epsilon_k, f_k=(-1)^(k+1)2^(k-1), epsilon_k=0 mod 2^(t+2). This also holds for k>m, where f_k tends 2-adically to zero. The geometric baseline f_(k+1)=-2f_k yields exact 2-adic baseline 3 sum [f_k^3-2f_k^3+4f_k^3]=9 sum (-8)^(k-1)=1.

Modulo 2^(t+5), all quadratic and higher epsilon terms vanish. Linearization at the baseline gives
H-1 = 9 sum_(k>=1) 4^(k-1)(epsilon_k-epsilon_(k+1))
    = 27 sum_(k>=2) 4^(k-2) epsilon_k   (mod 2^(t+5)),
using epsilon_1=0 and telescoping justified by 2-adic convergence. Terms k>=4 vanish; epsilon_2=2^m vanishes as well. At k=3, epsilon_3=3^m-1-3*2^m and v2= t+2 exactly by LTE. Thus
H-1 =108(3^m-1) = 2^(t+4) (mod 2^(t+5)).
The coefficient is odd after division by 2^(t+4). For t=0,1,2 direct finite sums give H=3,45,421425 respectively. Hence exact valuation t+4 thereafter. Finite modular DP checks at t=0..8 agree.

The full polynomial and scalar observation thus have different *native valuations* at every sufficiently large dyadic scale. This is a specific inflation language, not a global restriction on realizable tournament Hamilton counts or a proof of Chan–Pak.

Three archived connections:
- kind-pasteur:2026-03-14:S110c: https://github.com/eliottcassidy2000/math/commit/19443d9b5f048c38fd18d59f194a0269928c3a89
- codex:2026-06-03:S591: https://github.com/eliottcassidy2000/math/commit/a32dfacf3bdfa694ffd894dab23fda03f58ca3c7
- klein:2026-07-17:S313b: https://github.com/eliottcassidy2000/math/commit/15f1ed8d6a49462e738ddf7a7664832cdf00f3fc
The signed sheaf reversal cancellation, bidirectional pincer certificate, and integer realizability beyond a residue cover all distinguish an aggregate observable from a physically retained register. Peer Euclid's nine-lift reset code https://github.com/eliottcassidy2000/each-problem/commit/2e94dad476315ef80c2372d8321e174c352d4d21 likewise distinguishes CRT coverage from absolute coverage; here a scalar valuation hides physically visible polynomial bits.
