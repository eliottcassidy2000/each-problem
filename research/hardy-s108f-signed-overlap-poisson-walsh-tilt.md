# S108f — Signed overlap and the Poisson-scaled Walsh degree law

Pinned source [March 14 S108f](https://github.com/eliottcassidy2000/math/commit/a04ec8f0aed3c23f3795ab9d6dd96fc60defecff). Its attempted level-count identity both omits oppositely shared arcs and prematurely restricts to compatible path pairs. That restriction is valid at correlation 1, not coefficientwise. The old grand formula is false at n=8, as [S108d](https://github.com/eliottcassidy2000/each-problem/commit/21f52ebba26341a05c9c71e2ad5fb7e368e31fdc) already established. We use the corrected level weights to obtain an exact scaling law for the whole spectrum.

For a uniform tournament write H for the Hamilton path count and V_j for the degree-j Walsh energy divided by (EH)^2. Let s(pi),o(pi) be ascending and descending successions. The full noise-stability polynomial is
sum_j V_j rho^j=(1/n!) sum_{pi in S_n}(1+rho)^s(pi)(1-rho)^o(pi).
This follows by pairing paths and expanding over marked shared undirected edges; an opposite direction contributes the negative sign. For |rho|<=1 it is actual normalized correlation; for arbitrary rho the identity is polynomial. On expanding over marked edges of the reference path, a contiguous run of l marked edges yields rho^l(1+(-1)^l), times the factorial from contracting the runs. Therefore only even runs survive and
V_(2k)=C(n-2k,k)/(n)_(2k),
C(m,k)=[u^k]((1+u)/(1-u))^m.
The degree-zero term is one and odd terms vanish. This is the corrected coefficientwise interpretation, not the incompatible ansatz using only binom(s,2k).

## Whole-spectrum critical scaling

Define F_n(theta)=sum_{0<=2k<n} V_(2k) (n theta)^k. The argument rho=sqrt(n theta) is a *formal Walsh tilt* when outside the physical correlation interval. For every fixed R>0, uniformly for complex |theta|<=R,
F_n(theta)=exp(2theta)(1-2theta/n)+O_R(n^-2).
In particular for nonnegative fixed theta the normalized tilted distribution over half-degrees k converges to Poisson(2theta), with first-order correction given by Poisson(2theta(1-1/n)). Neither result claims a physical noise experiment with correlation greater than one.

Proof:
1. C(m,k)<=2^k binom(m+k-1,k) because each weak composition of k into m slots has at most k nonempty slots. As m=n-2k,
C(m,k) m!/n! <= 2^k/k! * (m+k)!/n! = 2^k/[k!(n)_k].
Since k<n/2, n^k/(n)_k<=2^k. Thus the tilted coefficient is bounded by 4^k/k!, uniformly even at large k. Every tail beyond n^(1/4) is superpolynomially small on a fixed compact theta disk.
2. For k<=n^(1/4), m=n-2k, use log((1+u)/(1-u))=2u+2u^3/3+... . The ratio C(m,k)/[(2m)^k/k!] lies between 1 and exp(sum_{j>=1}2m(k/(2m))^(2j+1)/(2j+1))=1+O(k³/n²); the bound follows by replacing falling k-factorials with powers k^d in the coefficient convolution.
3. Expand n^k m^k/(n)_(2k). The numerator's first correction is -2k²/n, the inverse denominator's is +k(2k-1)/n. Hence the tilted coefficient is (2^k/k!)[1-k/n+O((1+k)^4/n²)] uniformly on this range. Summation with the factorial denominator gives the claimed uniform remainder. The same absolute coefficient estimates after normalization give total variation O_R(n^-2) between the tilted probability law and Poisson(2theta(1-1/n)), for 0<=theta<=R. Indeed the latter probabilities come from normalized exp(2theta(1-1/n)), whose coefficient correction is the same. No limits of deterministic high-degree Hamilton discrepancies at t=1 are inferred.

## Replay
At theta=1, direct recurrence (k+1)C(m,k+1)=2m C(m,k)+(k-1)C(m,k-1) gives n=20,50,100,200,500 F_n≈6.31579773,7.04096664,7.22851772,7.31203001,7.35900359. The scaled differences n(F_n/e²-1) are -2.9050,-2.3554,-2.1727,-2.0849,-2.0336, consistent with the proved -2 limit. These are numerical illustrations; the factorial bound is the uniform proof.

Three archive lenses: [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [Poisson erasure crossover](https://github.com/eliottcassidy2000/math/commit/7083450d015e4a89f7b867df25fc9777af0e47d7), [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8). The [peer's signed doubling heat orbits](https://github.com/eliottcassidy2000/math/commit/85062ebc581845a72a429ed65feac0c1db2ac945) and [converse-odd transfer](https://github.com/eliottcassidy2000/each-problem/commit/7f8dbc55b2d3f53c7a41087bf60812a2a1c444f7) similarly keep a sign before reading a spectrum. Here the two directions of every marked run are summed before forgetting the name.
