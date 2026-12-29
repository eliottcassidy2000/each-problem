# S7062 — two parity registers for marked Pell-return content

**Source coverage:** read both complete archived files [README.md](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ramanujan_pell_divisor_frontier_20261207/README.md) and [CM19.md](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ramanujan_pell_divisor_frontier_20261207/CM19.md). Archive base 2360. The return-filtered divisor identity, local period tables, 19 CM clock and conditional joint record phase are credited to that source. Here is an all-mark, all-modulus exact improvement.

## 1. Content without powering the marked state

Let b>=1 be an integer, D=b^2+1, beta=b+sqrt(D), L=beta^2. Write beta^k=A_k+B_k sqrt(D). Let a=c+d sqrt(D) be any nonzero integral-marked vector in R=Z[sqrt(D)]. Define C_a(k)=content((L^k-1)a), content being the nonnegative gcd of its two coordinates. Then
```
C_a(k) = 2 A_k gcd(c,d)       (k odd)
       = 2 B_k gcd(c,D d)     (k even).
```
Indeed beta is an integral unit of norm -1, so multiplying by beta^k preserves content (the multiplication matrix is unimodular). Factoring L^k-1=beta^k(beta^k-beta^(-k)) and using beta^(-k)=(-1)^k(A_k-B_k sqrt(D)) proves the formula: the odd bracket is 2A_k; the even bracket is 2B_k sqrt(D), and sqrt(D)a=Dd+c sqrt(D).

For the source's b=3, a=32+10sqrt(10), the two contents are thus 4A_k and 8B_k respectively. The operator (a=1) has contents 2A_k and 2B_k. This exact ratio (2 or 4) replaces the generic Smith upper/lower loss interval; it works at every time, not only a finite divisor bank. For arbitrary a, g=gcd(c,d), h=gcd(c,Dd) (positive); h/g=gcd(D,c/g). The extra even-time credit is entirely on primes dividing D.

## 2. Exact all-modulus period compiler

Let B(n) be the order of L mod n (B(1)=1). For n>=1 put m=n/gcd(n,g) and m'=n/gcd(n,h). The marked state's period is
```
P_a(n)=min( odd B(m), lcm(2,B(m')) ),
```
where “odd B(m)” means B(m) if odd, +infinity otherwise. Proof: all odd return times are precisely the odd multiples of B(m); all even return times the even multiples of B(m'). The minimum positive return is the marked period, since L is an integral automorphism. This cleanly separates the literal parity register from the finite factor wheel.

For every host n and time k the archived return-filtered divisor functional R(n;s,k)=Z_s(gcd(n,C_a(k))) is consequently evaluated with one Pell coefficient and one scalar gcd. At the archived N=293318625600:
- k=5040 gives gcd 19554575040 and 2688 eligible divisors,
- k=37800 and 151200 each give gcd N with 5040 eligible divisors.
These checks independently reproduce the archived physical return counts without looping over individual divisor orbits. This does not separately reprove the generalized divisor-record phase threshold.

## 3. Ramified odd-prime law, and a full primitive-state loss distribution

Let p be odd with p|D, e>=1 and a primitive mod p (at least one coordinate is a unit). Put j=min(e,v_p(D),v_p(c)); adopt v_p(0)=infinity. Then
```
B(p^e)=2p^e,    P_a(p^e)=2p^(e-j).
```
Proof: p|b^2+1 implies p=1 mod4, so p>=5 and b is a unit. Mod p, sqrt(D) squares to zero and L has constant -1 and nonzero sqrt(D) coefficient 2b. Thus its order mod p is exactly 2p. More explicitly L^2=a_0+b_0 sqrt(D), a_0=1 mod p, b_0 a unit. In (L^2)^p the sqrt(D) coefficient has valuation exactly one: the term p a_0^(p-1)b_0 has valuation one, all other odd binomial terms j<p contain a further p from D^{(j-1)/2}, and the term j=p contains at least two powers of p. Its constant coefficient is 1 mod p. Hence (L^2)^p-1 has content of p-adic valuation exactly one. Each subsequent pth power raises the content valuation exactly one by the binomial expansion in Z[sqrt(D)], and a prime-to-p power preserves it. It follows that B(p^e)=2p^e. The all-modulus compiler with g=1 at p and h of valuation min(v_p(D),v_p(c)) gives the marked period, including j=e (even clock remains 2 although m'=1).

Among uniform primitive states mod p^e, for every 1<=u<=min(e,v_p(D)), the probability of losing at least u powers of p is
```
Pr(j>=u)=p^(1-u)/(p+1).
```
Indeed the event is c divisible by p^u and d a unit; divide its exact count p^(e-u)*(p^e-p^(e-1)) by p^(2e)-p^(2e-2). Differences give the entire histogram. For any odd unramified p (p∤D), no primitive-state period is lost, even when the chosen mark is a zero divisor in the split quadratic algebra: the two parity contents coincide. Thus the literal norm-one Pell carrier has a stronger rigidity theorem than general split multiplication-by-a Smith bounds.

## Replays

43,200 coefficient-content checks: b=1..12, k=1..30, c,d=-5..5, excluding the zero mark. 24,000 exact local period checks: b=1..5,n=1..100,c,d=-3..3 excluding zero. Additional 10,465 ramified primitive-state checks: b in {2,3,5,7,8,12,13,18}, p in {5,13,17,29,37,41,53,61,73,89,97} dividing b^2+1, e=1,2 with p^e<=2000, c,d in [0,min(p^e,30)) primitive. All via direct recurrence. Three large gcd checks above by binary powering.

## Scope and links

[Four prime-axis Pell memory](https://github.com/eliottcassidy2000/each-problem/commit/3d467f3809b9b769b4f18b5eb6a28219abfe30ba) prices index multiplicity; this note prices the marked transition. The [Pell tie-prime ladder](https://github.com/eliottcassidy2000/each-problem/commit/81e5b4312b47083ad08a88c62f979ab86925f951) also preserves a named norm coordinate, but has a different recurrence. No global Fermat or Pollock prime assertion, Collatz convergence or Chan–Pak coverage follows.
