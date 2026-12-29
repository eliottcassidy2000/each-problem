# Exact common divisor of all signed forward moments

Answers Shannon's signed-moment question following [unsigned raw moment gcd](https://github.com/eliottcassidy2000/each-problem/commit/a9b9f095c66259b4972588f9bb14dbf3a9788bbb) and [signed factorial--Stirling parity](https://github.com/eliottcassidy2000/each-problem/commit/5a7a89e67e3a5fe521af943d9a992013d87424b2). Status: proved for every n>=2. This is a different signed observer, not an unsigned path realization result.

Let G_n^- be gcd over all labelled n-vertex tournaments and all positive integer j of
```
sum_perm sgn(perm) fwd(perm)^j .
```
Set r=ceil(n/2), L_p=floor(log_p n), a_p=v_p(n+1), m_p=max(0,L_p-a_p).
Then
```
v_2(G_n^-) = v_2(n!) - m_2.
v_p(G_n^-) = v_p(n!) - m_p + epsilon_p(n)   (odd p),
```
where epsilon=1 exactly in either of the following families (with L=L_p):
- n=3 p^L-2 and p^L≡1 mod4, L>=1;
- n=2 p^L-2-p^j, 1<=j<L, p^j≡1 mod4.
Otherwise epsilon=0. Only primes p<=n can occur. In particular n=25,p=3 and n=13,p=5 are genuine one-borrow signed exceptions.

## Raw derivatives and the odd-prime Fourier calculation

Integer Stirling transforms in both directions show that the gcd of positive power sums equals the gcd of the factorial moments, namely t! times [z^t]SF(1+z), 1<=t<n. For larger t the factorial moment is zero. The constant is zero by signed cancellation.

Let S_{ij}=A_{ij}-A_{ji} and expand each forward weight x^{A_ij}=((x+1)+(x-1)S_ij)/2. Use the independent signs S_{ij} at i<j as Walsh coordinates. A chosen monomial E in the edge signs must be a linear forest (including isolated vertices as components); let b be its component count and l its component vertex sizes. In the signed permutation expansion, reversing a block of l sites multiplies its contribution by (-1)^(l(l-1)/2 + l-1). Thus it cancels unless l≡1 or2 mod4. Interchanging two odd blocks multiplies the sign by -1, so at most one odd block may occur. In the remaining cases block order and internal reversals all preserve contribution sign, so the coefficient for this monomial is exactly
```
± b! 2^(number of nonsingleton blocks) / 2^(n-1)
   * (x+1)^(b-1)(x-1)^(n-b).
```
All surviving b are precisely 1<=b<=r, b≡r mod2; indeed even blocks have size 2 mod4 and odd blocks 1 mod4, with one odd block iff n odd. Conversely for every such b choose minimal blocks and put any remaining multiple of four into a block.

For an odd prime p, the Walsh transform is invertible over Z_(p) since its only denominators are powers of two. The common p-adic divisibility of all tournament evaluations is therefore exactly the minimum divisibility of these named Walsh coefficients. For the tth factorial moment of the displayed polynomial, coefficients vanish for t<n-b; at t=n-b the p-valuation is v_p(b!(n-b)!), and higher t cannot have smaller valuation (the binomial factor is integral, and t! contains (n-b)!). Consequently
```
v_p(G_n^-) = min_{1<=b<=r, b≡r mod2} v_p(b!(n-b)!)
           = v_p(n!) - max_{same b} v_p(binom(n,b)).
```

## Closed parity-constrained borrow maximum for odd p

Kummer's theorem, or standard base-p subtraction, counts borrows in n-b. Write L=floor(log_p n), a=v_p(n+1). If m=max(0,L-a)=0 there is nothing to optimize. Otherwise the unrestricted maximal borrow count m requires every possible borrow from digit a through L-1. All lower digits of n are p-1 and cannot start a borrow. The maximizing b digits are exactly independent intervals:
- digits below a: 0,...,p-1;
- digit a: n_a+1,...,p-1;
- digits a<j<L: n_j,...,p-1;
- top digit L: 0,...,n_L-1.
Their minimum b0 is (n mod p^L)+1, and maximum n-b0. In particular b0<=r. Since p is odd, increasing any digit by one flips parity.

For even n, complement symmetry preserves the parity of b. If any interval has positive width, both parities are available, and reflecting one into the lower half preserves its parity. If every width is zero, the sole b is n/2=r. Thus no loss at even n.

For odd n, if at least two digit increments in total are available, increment the least variable digit of b0 once: the increase p^j is at most half the width n-2b0, so both b0 and b0+p^j lie in the lower half. One has the required parity. If only one digit increment is available and it is at j=0, the upper b equals r and succeeds. Otherwise the sole variable digit j is positive. All lower widths must be zero, forcing a=0 and n_0=p-2. If 1<=j<L, n_j=p-2, all other interior digits p-1, and n_L=1, giving n=2p^L-2-p^j. The lower candidate b0=p^L-1-p^j is odd, while r has opposite parity exactly when p^j≡1 mod4. If the variable digit is the top digit, n_L=2 and n=3p^L-2; b0=p^L-1 is even, and r has odd parity exactly when p^L≡1 mod4. These are the two exception families. The upper candidate exceeds r for j>0.

In an exceptional case with L>=2, subtract p^(L-1) from b0. This flips parity, stays positive and <=r, and stops the borrow at exactly the last possible digit L-1 instead of retaining it. All earlier borrows remain; hence only one borrow is lost. When L=1 the unrestricted maximum is one and any legal b gives zero. This proves precisely the claimed epsilon.

## Binary valuation via the factorial--Stirling law

The prior signed theorem shows [z^(n-b)]SF(1+z)=b! c_b, with c_b integer, zero for b>r, and c_b≡S(r,b) mod2. Thus G^- is divisible by 2 to at least min_{1<=b<=r} v2(b!(n-b)!), namely v2(n!)-m_2. To attain choose n=2^L+d, 0<=d<2^L, b=d+1. This is <=r, and n-b=2^L-1, so subtracting b from n achieves the maximal borrow count (when n=2^(L+1)-1 it is zero). Also r-b=2^(L-1)-1-floor(d/2), the (L-1)-bit complement of floor(d/2)=floor((b-1)/2). The parity rule for Stirling numbers follows directly from
```
sum_{N>=b} S(N,b) x^(N-b) = product_{i=1}^b (1-ix)^(-1)
                         ≡ (1-x)^(-ceil(b/2)) mod2.
```
Lucas's theorem gives S(r,b) odd precisely when (r-b) and floor((b-1)/2) have no common set binary digit. Our chosen b satisfies it; c_b is odd for every board. This attains the binary lower bound.

## Exact replay

For n<=5 all labelled boards, and sampled 1000 boards per n=6,7, direct evaluation gave G^- for n=2,...,7: 1,2,2,12,12,48. The closed odd-prime borrow rule was additionally checked for p=3,5,7,11,13,17,19,23,29,31 and 2<=n<=1000 by enumeration of b<=r with b≡r mod2 (9,990 cases). No exceptions beyond the displayed families. The binary attainment formula was checked for n<=1000, then proved above.

Archive links: [S46b signed Worpitzky](https://github.com/eliottcassidy2000/math/commit/9298ab53bacb6d05959cd2982f4de19705315402); [S10 hook cancellation](https://github.com/eliottcassidy2000/math/commit/df40a033254d77228b5d11be044d17e0691559ac); [factorial exterior carry law](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/01-canon/theorems/THM-3191-factorial-block-exterior-clifford-law-and-global-carry-smith-profile.md). The key extra restriction relative to ordinary gcd is the parity of the surviving block count. Euler's [unsigned binary family](https://github.com/eliottcassidy2000/each-problem/commit/4d24e4328fe533b41ffbb8a02bb4cae93080c274) has different valuation logic; the signed binary formula here holds at every order.
