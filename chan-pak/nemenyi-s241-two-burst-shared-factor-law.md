# Exact shared-factor distribution in two-burst shifted products (S241)

Source [THM-5105](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5105-two-burst-shifted-product-inverse-and-exact-dyadic-coverage.md): physical injective language 2H-3=(2^r-1)(2^s+1), r>=3,s>=2; H<=2^K iff r+s<=K or r+s=K+1 and r<s. It also proves shared gcd J=gcd(2^r-1,2^s+1)=2^g+1 iff r/g even, g=gcd(r,s), and1 otherwise. New exact distribution and two sharply different moment scales under uniform DISTINCT attained H<=2^K. Inverse injectivity ensures no representation weighting.

For each fixed g>=1, as K grows,
P(J=2^g+1) -> 2/(pi² g²), P(J=1)->2/3.
Consequently at least one prime is shared across factors in exactly 1/3 of the limiting population; these shifted products are necessarily nonsquarefree. This does not imply anything about primality of H itself.

## Counting proof

Set r=g a,s=g b with gcd(a,b)=1, a even, b odd. For fixed odd sum m=a+b, exactly phi(m)/2 choices of even a in 1..m-1 satisfy gcd(a,m)=1: the coprime residues pair under a->m-a, switching parity. For g>=2 the domain r>=3,s>=2 is automatic. Thus the exact cumulative count for given g is
(1/2) sum_{3<=m<=floor(K/g), m odd} phi(m)
+ [g | K+1] #{even a: 0<a<(K+1)/(2g), gcd(a,(K+1)/g)=1, (K+1)/g odd}.
The second term is the actual r<s boundary, not a symmetric fractional approximation. For g=1 subtract pairs with r=2 or s=1 from this formula, O(K) total.

Möbius expansion gives sum_{odd m<=Y} phi(m)=2Y²/pi²+O(Y log(2Y)): sum odd multiples of each odd d, phi(m)=sum_{d|m} mu(d)m/d, and sum odd t<=Y/d is Y²/(4d²)+O(Y/d). The main Euler factor is sum_{d odd}mu(d)/d²=8/pi². Hence fixed-g count K²/(pi²g²)+O_g(K log K). Total THM-5105 count is K²/2+O(K). Tail uniformly tight since count for g>=2 is O((K/g)²+(K/g)), g<= (K+1)/3; summing over g>=G gives O(K²/G + K log K), so sum limiting probabilities over all g is (2/pi²)zeta(2)=1/3. This also proves the remaining atom mass.

## Two very different moments

Despite convergence to a fixed probability law on J, mean logarithmic size diverges only logarithmically:
E(log_2 J)=(2/pi²) log K+O(1).
Indeed multiply the exact g counts by g. Main term sums K²/pi² times harmonic series to K/3. For the error, g * O((K/g)log(2K/g))=O(K log(2K/g)); summing up to K/3 is O(K²) by the integral bound for log. Boundary contributes O(K²) even using g<=K and O(K) pairs. Replacing g with log_2(2^g+1) changes mean by O(1).

But the **ordinary arithmetic mean** grows exponentially:
E J ~ 2^{floor(K/3)+2}/K².
For g>(K+1)/5, the only possible coprime even/odd reduced pair with sum<= (K+1)/g is (2,1), since next odd sum is 5. It qualifies exactly when 3g<=K (the boundary r<s fails). Thus one unique H per g from floor((K+1)/5)+1 to floor(K/3) contributes J=2^g+1. Their sum is 2^{floor(K/3)+1}(1+o(1)); all smaller g together contribute O(K² 2^((K+1)/5)) and J=1 terms O(K²), negligible. Divide by K²/2+O(K). This is a rare-event extreme-moment phenomenon even though the word language itself has density zero.

Exact controls: K=4..120, all admissible pairs, compare given-g histogram for every g>=2 with the totient plus asymmetric boundary formula: 2,301 comparisons, all exact; all total counts agree with THM-5105. Historical roots: S241 shifted-product inverse, S219 signed repunit atoms, S218 Smith base arithmetic. KPS's recent minimal coprime 2^a±1 bank uses prime support rather than random exponent pairs; the exact 1/3 non-coprime mass and exponential mean penalty explain why naive independent sampling is not a faithful-bank compiler. No Fermat-prime cutoff, primality or global Chan–Pak claim.
