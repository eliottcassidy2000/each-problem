# S221: pressure exponent for the lossless crossing-matching program language

Cauchy chronological rotation 81/5413. Primary source [S221 gates/REPORT](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session221_computation_to_construction_20261107/gates/REPORT.md). Its literal strong tournament construction has recurrence h_j=(q_j+1)h_(j−1)+q_j h_(j−2), with h_0=1,h_(−1)=0 and q_j=2^d_j,d_j≥2. It proves lossless pair decoding and a scalar support bound O(X^log2(phi)). We sharpen the exponent by including the actual continuant growth rather than charging only the binary parameter width.

Let w denote the program, h(w) its scalar count, and A(X) the number of programs with h(w)≤X (equivalently distinct reachable pairs, by the inherited decoder). Define Z_n(s)=sum_{|w|=n}h(w)^(-s) for s>0. There is a unique positive root alpha of
```
P(s)=lim_{n→∞} log Z_n(s)/n = 0,
0.63 < alpha < 0.65.
```
Then lim_{X→∞} log A(X)/log X=alpha. In particular distinct scalar outputs in this physical sublanguage are O(X^0.65), improving the prior exponent 0.69424. The lower exponent applies to pairs/programs, not necessarily scalar values.

## Proof of pressure and exact exponent

After any nonempty prefix u, h_prev/h(u)<1/5 (the weak inequality is enough; equality at the first q=4 stage is allowed). The suffix action is h(uv)=A_v h(u)+B_v h_prev(u). The recurrence with initial vector h_0,h_(-1) gives A_v=h(v) and 0≤B_v≤A_v (first step coefficients q+1,q; subsequent steps preserve the inequality). Therefore
```
h(u)h(v) ≤ h(uv) ≤ (6/5)h(u)h(v).
```
It holds also for either empty word. Thus Z is submultiplicative and (6/5)^(-s) Z_n Z_m≤Z_(n+m). The pressure exists by subadditivity, is finite on s>0 (Z_1 finite and the lower estimate bounds the rate), and for every n≥1 satisfies
```
(log Z_n(s)−s log(6/5))/n ≤ P(s) ≤ log Z_n(s)/n.
```
Each h(w)≥5^|w|. Hence P(s+t)≤P(s)−t log5 for t>0. Holder's inequality makes P convex; since it is finite on the positive open axis it is continuous there. As s↓0, Z_1 diverges and its lower pressure estimate tends to infinity; as s→∞ its upper estimate tends to minus infinity. There is exactly one root.

For s>alpha, the pressure is negative, so sum_n Z_n(s)<∞. Counting words by multiplying by X^s gives A(X)=O_s(X^s). Conversely for 0<s<alpha choose a block length n and a finite collection of n-letter blocks with sum [(6/5)h(w)]^(-s)>1. Let cost c_w=(6/5)h(w)>1 and assign block probabilities proportional to c_w^(-s). In the finite branching tree stop at the first product of block costs exceeding Y. Each stopping word has probability ≤Y^(-s), so there are at least Y^s such words, all with cost ≤C_max Y. Their actual h is at most their cost by quasi-multiplicativity. They are distinct programs because their block lengths are fixed. Thus A(X)≥(X/C_max)^s for large X. Let s approach alpha from both sides.

## Rational numerical certificate (no floating-point premises)

Truncate dyadic exponents to 2≤d≤20. Set D=10^7. For each h and s=p/q compute l=floor(D h^(-p/q)) by integer binary search on l^q h^p≤D^q, then bracket the term in [l/D,(l+1)/D]. Exact finite sums:

* n=2, s=63/100: 361 terms, lower numerator 11,372,600. The integer inequality 11372600^100·5^63>D^100·6^63 proves Z_2(s)>(6/5)^s, hence P(s)>0.
* n=3, s=13/20: 6,859 terms, upper numerator 9,962,813. Set r=6372804/D; exact r^20·2^13>1 gives 2^(-s)<r. By h(w)≥product of q_j, the omitted words contribute at most 3r^25/(1−r)^3 (union bound over the three positions, each exponent >20). The exact integer comparison
```
3 · 6372804^25 · D < (D−9962813) · D^22 · (D−6372804)^3
```
proves Z_3(s)<1 and P(s)<0.

The code is simply nested recursion over the stated exponent bank, updating (h,p)→((2^d+1)h+2^d p,h), followed by the integer interval tests. Independent exploratory floating-point block brackets suggest a narrower interval, but the certified displayed one is the claim. The supermultiplicative lower bound does not imply the scalar counts are collision-free.

## Crosswalk to earlier research
* S219 [signed Mersenne fiber clocks](https://github.com/eliottcassidy2000/each-problem/commit/67432d19a2a26041bc3960613e76c5e6e8e625ea) shows why an integer factor count is a lossy observer. Here the pair coordinate retains the actual cost of the continuation, not just the dyadic exponent.
* S220 [conditional witness-mass law](https://github.com/eliottcassidy2000/each-problem/commit/9c5978026effb87fe266c24d1e4080c0aac292c0) supplies a complementary continuous ensemble; here the infinite alphabet is handled by genuine quasi-multiplicativity, not a random model of the integer output.
* S217 [run tariff](https://github.com/eliottcassidy2000/each-problem/commit/58452dea68fa5ef344132743a840bb8dbf402aac) charges transitions; the sharper pressure now prices every repeated seam by the true count, including carry of its prior register.
* Peer Hardy's [critical run threshold](https://github.com/eliottcassidy2000/each-problem/commit/d72c39d621748573ebc3f0931e9e72df2e5b58ad) similarly distinguishes a legal program from unrestricted word entropy. Our lower pressure is specifically the growth of named exact programs.

Next: determine the scalar collision pressure for this sublanguage, or enlarge the physical grammar without losing the pair decoder. Neither all-target Chan–Pak nor a scalar lower exponent of 0.63 has been proved.
