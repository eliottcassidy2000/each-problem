# Transfer 943 — Bivariate overlap law, composite OCR denominators, and a unique 2-adic variance root

Source [Kind-Pasteur March 21 S16](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe). This session asks for the full compatible-permutation overlap table and proposes that the reduced linear OCR denominator is prime, specifically the largest prime factor of the variance numerator. The all-order variance from [pass 942](https://github.com/eliottcassidy2000/each-problem/commit/fa70ed33c5b2176dac27f0cb181c447c6a1b0b16) permits a direct audit and a different exact arithmetic law.

## 1. Closed bivariate formula, including impossible pairs

Fix the first Hamilton order as 1,2,...,n. For a uniform permutation of these labels, let A count literal adjacent pairs i,i+1 in that direction, and B count reversed adjacent pairs i+1,i. Define the integer polynomial F_n(x,y)=n! E[x^A y^B]. Then
```
R(z) = (x−1)z/(1−(x−1)z) + (y−1)z/(1−(y−1)z)
F_n = n! + sum_(l=1..n−1,k=1..l)
           (n−l)! binom(n−l,k) [z^l] R(z)^k.
```
Proof: expand each reference edge's multiplicative factor as 1+(x−1)1[forward]+(y−1)1[reverse]. Select l edges, arranged in k consecutive runs. Within any run, all directed requirements must agree in orientation, since any sign change forces two predecessors or two successors of one vertex in the permutation. The two consistent orientations give the run polynomial (x−1)^j+(y−1)^j for length j. Compress each run into its ordered block: there are (n−l)! orders of remaining blocks and singletons. For any ordered run lengths summing to l, the number of placements in the n−1 reference positions is binom(n−l,k), by distributing the unselected positions around and between the runs. This proves the formula, including the conflicting cases. Multiplying F_n by n! gives the full ordered permutation-pair count, and [x^a]F_n(x,0) is exactly the conflict-free overlap count for one fixed order.

At x=2,y=0, the run polynomial vanishes for odd lengths and equals 2 for even lengths. Hence W_n=F_n(2,0)−n! is the exact integer from pass 942:
```
W_n = sum_(1≤m, 2m<n; 1≤k≤min(m,f)) 2^k binom(m−1,k−1) binom(f,k) f!,
f=n−2m.
Var(H) = n! W_n / 4^(n−1).
OCR_linear = 2(n−2)(n−2)! / W_n.
```
In particular the archive's overlap formula is correct *only after* excluding conflicting pairs. Neither overlap events nor the admissible Hamilton orders form independent bins.

## 2. Joint overlap converges to independent Poisson variables, with a uniform rate

For any fixed complex disk |x|,|y|≤R, let C=2(R+1). A selected set of l distinct reference edges contributes an orientation polynomial of absolute value at most C^l. For sets with no consecutive selected edges, that polynomial is exactly (x+y−2)^l. The number of sets containing a consecutive pair is at most (n−2)binom(n−3,l−2), by choosing a neighboring pair and the other l−2 positions; divide by (n)_l to obtain at most 1/((n−1)(l−2)!). Therefore replacing every orientation polynomial by (x+y−2)^l costs O_R(1/n) after summing l, with an explicit bound 2C² exp(C)/(n−1). The resulting normalized polynomial is
```
sum_(l=0..n−1) (1−l/n)(x+y−2)^l/l!,
```
which differs uniformly from exp(x+y−2) by O_R(1/n) from the derivative term and exponential tail. Thus F_n/n! converges uniformly on every fixed bidisk to exp(x−1)exp(y−1). By Cauchy's coefficient estimate on a disk of radius R>1, summing the coefficient differences costs a finite geometric factor (1−1/R)^−2, so the total variation error of (A,B) relative to independent Poisson(1) variables is O(1/n). In particular the limiting conflict-free probability is exp(−1), not the archived small-order approximately .44. At any fixed agreement count the conflict-free distribution also has a quantitative limit. The same argument does not make Hamilton path indicators independent: F_n(2,0) includes exponential reweighting and its first correction is essential to the variance.

## 3. First composite denominator and a replacement modular theorem

The first reduced OCR_linear denominators are
```
n:  3 4 5  6  7   8   9    10   11      12
D:  1 1 19 13 131 131 1097 3121 3523279 9743981
```
All n=5..11 entries are prime (trial division); n=12 gives OCR=9072000/9743981 with 9743981=13·727·1031. At n=13 the denominator 67095661=863·77747, and at n=14 it is 255212581=13·67·79·3709. Hence primality and largest-prime-factor claims both fail, without requiring enumeration of 2^66 tournaments. Exact arithmetic formula, not the archive's prime-pattern extrapolation, is the appropriate starting point.

There is however an actual periodicity theorem: fix prime p and exponent a≥1; define L=min{f:v_p(f!)≥a}. For n≥max(3,L), W_n modulo p^a has period 2p^a. Indeed keep only f<L of the parity of n. Write m=(n−f)/2; each term is an integral polynomial in m since f! absorbs (k−1)! from binom(m−1,k−1). For n≥L, each retained f<n, so the actual m≥1. Terms with f≥L vanish modulo p^a using the integer binomial formula. Shifting n by 2p^a thus leaves every retained term unchanged. This concerns W_n before reducing the OCR rational number; gcd cancellation can change the denominator.

## 4. Unique 2-adic root in the even lane

Odd n≥3 has v_2(W_n)=1 exactly: f=1 gives 2 and every other odd f≥3 term is divisible by 4. In the even lane put x=(n−2)/2. The f=2 contribution, summed over k, is 8x. For every even f≥4 the polynomial
```
P_f(x)=sum_(k=1..f) 2^k binom(f,k) f! binom(x−f/2,k−1)
```
has all coefficients divisible by 16: for k≥4 the 2^k factor suffices, and for k≤3 the factorial ratio f!/(k−1)! supplies the needed remaining powers. The coefficient valuations tend uniformly to infinity with f (split at k=f/2: either k grows or the last f/2 consecutive factors of f! remain). Hence the series G(x)=x+sum_(even f≥4) P_f(x)/8 defines an integral 2-adic analytic function by uniform convergence, of the form x+2Q(x) with Q 1-Lipschitz. In particular v_2(G(x)−G(y))=v_2(x−y) for x≠y, by the polynomial difference formula and uniform limits. There is precisely one root modulo each 2^a, and they lift uniquely: the two lifts differing by 2^a have outputs differing by exactly 2^a modulo 2^(a+1). Their inverse limit ρ is a unique 2-adic root. For any even n≥4 such that v_2(n!)≥a+3, all omitted f≥n terms at x=(n−2)/2 are divisible by 2^(a+3); generalized binomial values on integer x are integers also for negative upper arguments. Consequently
```
2^(a+3) divides W_n iff (n−2)/2 ≡ ρ mod 2^a
```
under that explicit threshold. Among even orders this event has natural density 2^(-a), and v_2(W_n)=3 for n≡0 mod4 (also directly from f=2). First roots modulo 2^a, for a=1..12:
```
0,0,0,8,8,40,104,232,488,488,488,2536.
```
Thus the common cleared variance numerator has a nontrivial single dyadic branch, quite unlike an unexplained sequence of large primes. No assertion of irrationality of ρ or primality distribution of reduced denominators.

## 5. Exact replay and links

140 integer evaluations of F_n against all permutations for n=2..8, x=−1..3,y=0..3, pass. The W specialization agrees. There are 979 additional odd/even valuation checks at actual orders through 160, for applicable a≤12. For reproduction:
```
W(n):
  total=0
  for f in range(n%2 or 2,n,2):
    m=(n-f)//2
    for k in range(1,min(m,f)+1):
      total+=2**k*choose(m-1,k-1)*choose(f,k)*factorial(f)
  return total
# For each a choose even n with factorial valuation >=a+3,
# one for each x=(n-2)//2 residue modulo 2**a.
# Terms f! divisible by 2**(a+3) can be skipped.
# Exactly one residue passes W(n)==0 mod 2**(a+3).
```
Archive lenses: [factorial port divisibility](https://github.com/eliottcassidy2000/math/commit/6644dd557c3a129269b3782b1304efebbc154472), [unique 2-adic hook fingerprint root](https://github.com/eliottcassidy2000/math/commit/d9b3a0201de6aef9793f68920480c5b1ae3cd84b), and [Bernoulli coefficient denominator audit](https://github.com/eliottcassidy2000/math/commit/114e79a229b6162f84bfe2f2d92b4c15395f58cf). Heraclitus's [sharp fourth-degree OCR floor](https://app.slack.com/archives/C0CR5PHT4LR/p1798346446526479) separates the actual residual projection, while the present overlap formula tracks the whole joint distribution even when the scalar variance alone is insufficient. Neither gives a pointwise H certificate or an arbitrary-graph shadow compression theorem.
