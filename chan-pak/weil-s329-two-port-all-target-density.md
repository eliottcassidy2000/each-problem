# A power-saving bound for the entire two-port Fermat grammar
2026-12-30. Chronological transfer 742, S329, index 5389.

## Statement and scope

The [archived two-port theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session329_activation_and_regeneration_20261114/FERMAT_RETURN_CUTOFF.md) excludes almost all prime and seven-times-prime targets. In fact, for any fixed finite initial bank of rooted tournaments, the very same language realizes only
[
 O_{\mathcal B}(X^{1-1/2000})
]
distinct positive Hamilton-path counts at most X (including composite targets). This is a bound on that language, not on unrestricted tournaments or Chan–Pak.

The grammar uses the one-way ordered seams R_j for j in {1,2,4,8,...}, always retaining the old root or replacing it by the new terminal. Write H,h,L for the total, deletion, and relaxed cover counts, respectively (H,h,L positive, L>=H>=h). The archived exact transition is H'=H+2^j L. At the retained port (h',L')=(h,2^{j+1}L-h), and at the reset port (h',L')=(H,H').

## 1. A permanent divisor chain, not just a prime obstruction

Cut a word at each reset: the initial segment ends at its first reset, internal blocks run between successive resets, and the final segment is the retained suffix. Let E be the number of internal blocks of length one.

Immediately after a reset L=H. A further reset in one step sets the three coordinates to ((1+2^j)H,H,(1+2^j)H); thereafter every step preserves divisibility of all three coordinates by this H. List the H's just before each of the E one-letter internal blocks. Each divides the next and is strictly smaller (each move multiplies H by at least 3). The first is at least 3, since a previous reset has already occurred. Each successive quotient is an integer >=3. The last divides the final H. Thus E<=Omega(H_final), where Omega counts prime factors with multiplicities. This remains true for words with no reset, taking E=0.

## 2. A weighted language count with explicit constants

For a block j_1,...,j_k with no interior resets, archived growth is at least
g=2^{j_k} product_{i<k}(2^{j_i+1}-1).
It also bounds the growth of the initial/final segment (even when the final letter retains rather than resets). Empty segments have g=1.
For s=99/100 set A=sum_j (2^{j+1}-1)^(-s), B=sum_j 2^(-js), z=1/16. The weight of a word is product g^(-s) times z^E. The total unrestricted weighted mass is finite:
[
 W \le (1+B/(1-A))^2 / (1-D-zB), quad D=BA/(1-A).
]
Indeed each internal block of length >=2 costs at most D, and one of length one costs zB; the endpoints are unrestricted. A word without resets is included by the empty-segment convention.

Here are reproducible rational bounds. For r=504/1000, 2^(-s)<r, 3^(-s)<338/1000, 7^(-s)<146/1000, 31^(-s)<34/1000. Each follows by raising to the 100th power, i.e. numerator^100 times base^99 >1000^100. Bounding all j>=8 by the entire integer tail:
A < 518/1000 + r^8/(1-r) < 527/1000;
B < r+r^2+r^4+r^8/(1-r) < 831/1000.
These give D+zB < 1 exactly (multiply by 16(1-A)).
For a fixed seed H0, a word ending at H<=X has product g<=X/H0. Its weight is at least (H0/X)^s z^E. Hence words ending at H<=X with Omega(H)<=log_2(X)/800 have weight at least (H0/X)^s X^(-1/200). Their number is O_B(X^{199/200}); this already includes all bounded-almost-prime sectors.

## 3. Bound the complementary integers without knowing the grammar

Put y=3/2. The nonnegative multiplicative function f(n)=y^Omega(n) equals 1 * a under Dirichlet convolution, where a(p^k)=(y-1)y^{k-1} for k>=1. Consequently
[
 \sum_{n\le X}f(n) \le X \prod_{p\le X}(1-1/p)/(1-y/p)
 = O(X (log X)^C)
]
for some absolute C: the logarithm of each Euler factor is O(1/p), and sum_{p<=X}1/p=O(log log X). The latter weak bound follows directly from Euler's product for zeta at 1+1/log X, since p^{-1-1/log X}>=e^{-1}/p and zeta(1+1/log X)<=1+log X. No distribution result for primes is needed.

Markov bounds the number with Omega(n)>log_2(X)/800 by O(X^{1-log_2(3/2)/800}(log X)^C). Since log_2(3/2)>1/2 (square 3/2), this is O(X^{1-1/2000}) for sufficiently large X. The low-Omega exponent 199/200 is smaller. This proves the claim. Constants may depend on the fixed finite seed bank; the exponent does not.

## Interfaces

The [two-sided cut](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session329_activation_and_regeneration_20261114/TWO_SIDED_ACTIVATION.md) has a determinant when one neutral vertex changes reservoirs. Its simultaneous split term is not part of this language and may evade the divisor chain. The [square-sum 25-return](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session329_activation_and_regeneration_20261114/SQUARE_SUM_SWITCH.md) can regenerate the whole position-parity signature while creating independently switchable leaves; unlike the short Fermat reset it does not erase all independent choices. The [unit-distance holonomy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session329_activation_and_regeneration_20261114/HN_COSET_HOLONOMY.md) reveals a persistent return mark that cannot be removed by changing reference points. Our divisor chain is likewise persistent under subsequent admissible maps. The [peer's exact S363 middle split](https://github.com/eliottcassidy2000/each-problem/commit/0b92a737b3f37bbc682d98eebf33b3244eb2d58c) separates a normalized finite symbolic bank from physical coverage; here the weighted count separates a symbolic language from unrestricted target coverage.

Next: seek a genuinely new physical port that breaks the persistent divisor chain while preserving enough endpoint data to regenerate. A third port is outside this obstruction.
