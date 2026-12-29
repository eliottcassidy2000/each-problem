# The absolute unsigned moment gcd: the final binary bit has a closed form

Completes Shannon's [ordinary moment gcd](https://github.com/eliottcassidy2000/each-problem/commit/a9b9f095c66259b4972588f9bb14dbf3a9788bbb) and Euler's [unsigned difference gcd](https://github.com/eliottcassidy2000/each-problem/commit/2f07cbc4fafff344b36838ad003546f3112af679), improving Euler's [binary scan](https://github.com/eliottcassidy2000/each-problem/commit/0f31e922823a377d5deb97da249cbe8e9733987b) to a direct classification. The [signed gcd](https://github.com/eliottcassidy2000/each-problem/commit/3b987832427b97d59a7dcf52aaed61c089702c47) is different.

For positive u put L=floor(log2 u), m(u)=max(0,L-v2(u+1)), and let I(u)=1 exactly when
```
u = 2^L + 2^a - 1,  0<=a<=L
```
(otherwise zero). Let G_n denote the common divisor of every positive raw forward moment of every labelled tournament of order n>=2. Then
```
n odd:  v2(G_n) = v2(n!) + 1 - m(n)   - I(n).
n even: v2(G_n) = v2(n!)     - m(n/2) - I(n/2).
```
The odd-prime factors are Shannon's closed formula v_p(n!)-max(0,floor(log_p n)-v_p(n+1)). Thus the absolute unsigned, unsigned difference, and signed absolute raw-moment gcds are all explicitly determined.

## First: the normalized reflected Stirling parity

For s>=j>=1, the coefficient of x^(2(s-j)+1) in
```
prod_(i=1..2j-1)(1-i x)^(-1)
```
is S(2s,2j-1). Pair i with 2j-i around the singleton j. If d=v2(j), each paired denominator is even modulo 2^(d+1), because (1-ix)(1-(2j-i)x)=1-2jx+i(2j-i)x². Inverses are valid as formal series. The only odd powers at this precision come from the singleton; its odd part is jx/(1-j²x²). Reducing the resulting even factor mod 2, the odd i in 1,...,j each contribute (1-x²)^(-1), and even i contribute 1. Therefore
```
S(2s,2j-1)/2^v2(j) ≡ [z^(s-j)] (1-z)^(-ceil(j/2)) ≡ S(s,j) mod 2.
```
The quotient is integral; this also independently proves the normalization in Euler's scan. For odd n, the unnormalized parity S(n,b) is given by the same ordinary Stirling criterion.

By the difference gcd formula, at odd n the only possible drop of the absolute gcd is a single bit, if some maximizing-borrow b satisfies S(n,b) odd. At even n=2s, an even block count b=2j cannot lower the difference floor. For odd b=2j-1 the factorial product has v2((2j)!(2s-2j)!)-v2(2j), and the reflected Stirling valuation is at least v2(j); equality holds iff S(s,j) odd. Thus the bit drops if and only if there exists a maximum-borrow index j in row s with S(s,j) odd. It remains to classify that condition in any row u.

## Maximum borrow with odd Stirling multiplier: exact classification

Claim: there exists 1<=j<=u-1 attaining maximal two-adic binomial valuation m(u) and satisfying S(u,j) odd iff I(u)=1 (u>=2). If u is all ones in binary, m=0 and j=1 succeeds; this is a=L. Otherwise a=v2(u+1)<L. Kummer maximum requires every possible borrow across digits a,...,L-1 in subtraction u-j. Below a, u has all ones; the borrow begins at a where u_a=0 and j_a=1. Write w=u-j. Then w_a=1. For a<i<L, continuing the borrow means j_i>=u_i and w_i=1+u_i-j_i, while j_L=0.

Lucas parity on S(u,j) says w AND floor((j-1)/2)=0. Since j has bit a=1, subtracting one affects no bit above a. Thus for i>=a this implies w_i j_(i+1)=0. Starting w_a=1 gives j_(a+1)=0, forcing u_(a+1)=0 and w_(a+1)=1. Inductively every intermediate u_i between a and L is zero. Hence the only possible form is u=2^L+2^a-1.

Conversely for that form with a<L choose j=2^(a+1)-1. It has bit a=1, all lower bits one, all intermediate upper bits zero. The subtraction gives w=2^L-2^a; the floor((j-1)/2)=2^a-1 uses entirely disjoint bits. The full borrow chain has length L-a and the Stirling number is odd. This witness satisfies 1<=j<u. Thus the criterion is exact; no dynamic-programming scan is needed.

Combining with the one-bit difference-gcd bounds gives the displayed closed G_n formulas. At n=2, directly G_2=1 and the formula agrees. For s=1 the indicator and m are defined as above.

## Exact checks

For every n=2,...,150, computed the full integer Stirling recurrence and all generators k!(n-k)!S(n,n-k), 2k!(n-k)!S(n-2h,n-k) (h>=1). Every binary valuation agrees with the formula. Some first valuations at n=2,...,20: 0,1,1,2,3,4,4,5,6,7,8,9,10,11,11,12,13,14,15. The all-order result follows from the forced borrow chain, not enumeration.

This separates two binary mechanisms: signed moments attain the unrestricted maximum binomial borrow via the Stirling law at the half-order, whereas unsigned absolute moments use the reflected multiplier and require a top-one/terminal-ones binary row. Neither formula classifies Hamilton counts or proves Chan--Pak.
