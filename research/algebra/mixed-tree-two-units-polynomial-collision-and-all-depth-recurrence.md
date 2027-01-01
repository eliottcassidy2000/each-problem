# Two units control the ordinary binary–ternary tree counts at every 2-adic depth

For the [mixed plane tree](https://github.com/eliottcassidy2000/each-problem/commit/cb3762587e878d2b65e1836863261b66cff035b2), put Y=x+Y²+Y³ and T_n=[x^n]Y, n>0. Write B_±(n)=binom(±1/3,n), and b_±=v₂(B_±).

**Two-unit theorem.** There exist 2-adic units u(n),v(n), explicitly computable below, with

    T_n = B_+(n) u(n) + 4 B_−(n) v(n).

In particular the valuation is exactly min(b_+,2+b_−) unless the two prices coincide. In the tie it increases by at least one. No further valuations are needed to decide which term dominates. This is about the actual uncolored grammar.

**Sparse exception theorem.** Fix h≥3. Among 1≤n<4^L let S_h be the support of T_n mod 2^h and P_h, M_(h−2) the supports of B_+ mod 2^h and B_− mod 2^(h−2). Then

    S_h ⊆ P_h ∪ M_(h−2),
    S_h △ (P_h ∪ M_(h−2)) ⊆ P_h ∩ M_(h−2),
    0 ≤ |P_h| + |M_(h−2)| − |S_h| ≤ 4 Σ_{i=0}^{2h−4} binom(2L−1,i).

Hence the *increment* |S_h|−|P_h| is asymptotic to 2^L (L/2)^(h−3)/(h−3)! as L→∞. In particular the second carrier changes the answer at exponential scale, but all overlap and cancellation errors together cost only polynomially many addresses. For h=1,2 the first carrier is exact.

## Proof

Here is the single-variable Lagrange expansion, also obtained independently in parallel work. Write X=1+x, U=1+Y, V=−X^(1/3). Then U³−2U²=V³. The formal branch F³−tF²=1, F(0)=1 has coefficients c_j integral at 2 by recursion with leading multiplier 3. In fact put Z=t/F, so Z=t(1−Z)^(1/3) and F=(1−Z)^(−1/3). Lagrange inversion gives

    c_0=1,   c_j=(−1)^(j−1) binom((j−4)/3,j−1)/(3j), j≥1.

The substitution U=V F(2/V) converges coefficientwise at 2. It has the right equation and reduction modulo 2, and is unique there because the derivative reduces to V², a unit. Equivalently, subtract two such solutions and factor out their difference. For n>0 we get

    T_n = Σ_{j≥0} (−1)^(1−j) 2^j c_j binom((1−j)/3,n).

Here binomial coefficients with 2-adic integral upper argument are integral by approximation by nonnegative integers. Truncate at j<h for precision h. Terms j=1 mod 3 vanish: j=1 is constant in x and j=3t+1≥4 has a nonnegative upper index t−1 in c_j below j−1.

**Why every higher term stays subordinate, even at a large borrow.** In either remaining class j=3t or 3t+2, use respectively a=1/3 or −1/3. The ratio to its base binomial is

    binom(a−t,n)/binom(a,n) = ∏_{i=0}^{t−1} (3a−3i−3n)/(3a−3i).

For t≥1 the absolute denominators on the right are *distinct integers from 1 through 3t*. Their product divides (3t)!, of valuation at most 3t−1. After multiplying by 2^(3t) the ratio is therefore even, uniformly in n. For convergence one may also note the stronger estimate: at power 2^s there are at most t/2^s+1 hits and none beyond 3t, giving a total loss ≤t+floor(log₂(3t)). Thus the normalized tails converge in 2Z₂. The two t=0 units are −1 and −1/9 after extracting 4 from the second class. This proves the two-unit theorem.

**Counting.** For a=±1/3 the valuation of binom(a,n) counts outgoing binary borrows in a−n. Indeed at precision 2^s the numerator factors a−i, 0≤i<n, have floor(n/2^s) hits plus one iff n mod 2^s > a mod 2^s. Subtract the factorial. Above bit zero, the digits of 1/3 and −1/3 are complementary (respectively ones at odd and even positions). Each set bit of n above zero must therefore charge a borrow to at least one of them. Membership in both supports costs at most (h−1)+(h−3)=2h−4 borrows. Bit zero is free. Counting the sparse bit choices and allowing loss of two counts at a cancellation proves the displayed bound.

For clarity, −1/3 has L free even bits among the first 2L. With exactly s fixed outgoing borrows, the leading configurations are s isolated borrows at odd positions except the last bit, immediately cleared at the following even position. Their number is binom(L−1,s) 2^(L−s). Any pattern with a longer run or a start at the last bit has at most s−1 freely located starts. A last-bit isolated borrow is allowed (the next even bit clears it), but its position is fixed. These other configurations cost O_s(2^L (1+L)^(s−1)) for s≥1: choose run starts, bounded lengths, and at most one extra bit choice per borrowed position or following position. For s=0 there are exactly 2^L including zero. Summing through s=h−3 proves the asymptotic after removing zero.

## Exact closed support law at every fixed h, including 16

In fact the correction

    D_h(L) = |P_h| + |M_(h−2)| − |S_h|

is eventually an **ordinary polynomial in L of exact degree d=2h−4** with leading coefficient

    4 / ((h−1)! (h−3)!).

Here is a finite formula even before the polynomial range. Each single-carrier size including zero is the sum of coefficients of z^s below its threshold in the following two-state product. At bit i of the exponent, with digit e, multiply on the right by

    [[e+1, (1−e) z], [e, (2−e) z]].

Start at (1,0), multiply through 2L digits, finish with the column (1,z^b) where b is the number of consecutive zeros in the exponent starting at bit 2L; this flushes an open borrow. Subtract 1 for zero in each support. The matrix just sums the two possible input bits at each step.

For D_h, keep the least significant base-four digit fixed at one of 0,1,2,3. List all words of q≤d nonzero base-four digits above it, in low-to-high order, with **no** leading or internal zeros included in the list. Use q+1 gap lengths g_0,...,g_q for the zero runs around these q digits in the upper L−1 positions. Cap each length at R=h+2. At the resulting representative n use weight 0 outside the intersection (also at n=0), and 1+[T_n=0 mod 2^h] inside. Use the digit loop below or the series directly for the weight. This is a finite table depending on h alone.

To see why capping preserves that weight, apply the digit loop to every nonzero Laurent term j<h. For a=(1−j)/3 the successive upper arguments have form r/3, with r changing to (r−3e)/2 according to its low digit e. After 2R steps r is in {−1,−2}, toggling thereafter: r after i shifts lies strictly above r_initial/2^i−3 and at most r_initial/2^i, and is not a multiple of 3. For the potentially negative initial r the lower bound is >−4 once 2^i>h+1. For a zero run, the first part has a zero window for n mod 2^h. An incoming borrow either flushes within h steps or the term is already zero. During the remaining zero windows both unit products are empty. Inserting another pair of zeros in the middle therefore leaves all earlier digit windows unchanged, all later exponent phases unchanged, and adds neither valuation nor unit. Concretely compare 2R with 2R+2 zeros: insert after h+2 zeros, leaving at least h zeros on the right. At that insertion point the exponent has already stabilized to its two-cycle by the same inequality. This argument also covers the two base exponents. Terminal zeros have no effect.

For each capped pattern write s for its total capped length including all digits (s=1+q+Σg_i), and b for the number of capped gaps equal to R. Multiply its weight by

    [L=s]                            if b=0,
    [L≥s] binom(L−s+b−1,b−1)         otherwise.

Sum to get D_h(L). This counts all actual gap extensions exactly once by stars and bars. It is a polynomial for L≥1+d+(d+1)R, of degree at most d. This bound is deliberately loose.

At top degree necessarily q=d and all gaps are long. Each high nonzero digit must have one bit set, and all these set bits give isolated borrows in the appropriate carrier. Exactly h−1 digits must be 1 (positive even bits) and h−3 must be 2 (odd bits). The bottom digit can only be 0 or 1. Both terms then cost exactly h−1 and necessarily cancel mod 2^h. Thus the leading coefficient is 2·2·binom(d,h−1)/d!, as asserted. In particular modulo 16 the discrepancy is eventually a quartic with leading coefficient 2/3, not an unbounded-period unit-phase effect.

## Minimal eventual recurrence and the explicit mod-16 answer

Let E denote forward shift in L. For every fixed h≥3 the *minimal eventual annihilator* of |S_h| over Q is

    (E−2)^h (E−1)^(2h−3).

Indeed after the first two bits, either single-carrier product repeats a two-bit matrix. At z=0 its eigenvalues are 2,0, and its trace is 2+z+2z², determinant 4z². The two eigenvalues in Q[[z]] thus start 2+z+O(z²) and O(z²), with regular spectral projectors. The second drops out eventually at each precision. The first to the power L−1 yields, on summing coefficients below h, 2^L times a polynomial of degree exactly h−1: its top term comes from h−1 linear choices and its prefactor at z=0 is nonzero by the zero-borrow count. The second carrier has degree h−3. Removing both zero sites and subtracting D_h leaves a nonzero polynomial of degree 2h−4 in addition to the exponential polynomial. Distinct shift roots cannot cancel.

**Mod 16.** Write C(t,j)=binom(t,j), l=L−1, m=L−2. For L≥2 the count is

    2^L (4 + 5l/2 + C(l,2)/2 + C(l,3)/4)
    − 2 − (11 + 15m + 13C(m,2) + 16C(m,3) + 16C(m,4)).

At L=1 it is 3. The first six counts are 3,13,48,156,463,1305.

Here are finite proof details to avoid extrapolating a guessed recurrence. For the augmented single-carrier sum the eigenvalue argument gives a cubic times 2^L from L≥3 (the second eigenvalue has order ≥2). Direct multiplication of the two-state product gives 8,26,76,212,576,1536 at L=1 through 6, so four values determine the cubic and the first two verify the exceptions. For the overlap correction only ±1/3 occur since c_3=2/81. In the cap argument take R=3: after the bottom digit both exponents already alternate, two zero bits clear either borrow, and four further zero bits protect all earlier windows. Thus D_4 is polynomial of degree at most four from L≥20. The short replay below checks L=1…24, including five polynomial-range points.

## A direct digit algorithm including unit residues

The loop below never forms a large integer truncation of a. At a digit, the remaining numerator is the falling product of length n+b at a, with b the incoming borrow, over n!. Remove the odd factors from both. If d=a mod 2, the even numerator factors have length floor((n+b+1−d)/2) and the even denominator has length floor(n/2). Their length difference is the outgoing borrow. Strip a factor two from each even factor and change a to (a−d)/2. In the odd units, every common complete block of length 2^h cancels since both sides see every odd residue once. Keep r+b numerator factors and r denominator factors, r=n mod 2^h. For fixed h the rational tails of a form a finite bank under this digit shift, and the loop has O_h(1+log(n+1)) digit steps with precomputed tables. Stop at h borrows. This evaluates ties as well, by summing the truncated series, not just taking a minimum.

Independent direct recursion versus digit evaluation, 9,216 exact checks:

```python
from fractions import Fraction as F
from math import prod, comb
from functools import lru_cache
def choose(a,n):
    return prod(((a-i)/(i+1) for i in range(n)),start=F(1))
def c(j):
    return F((-1)**(j-1),3*j)*choose(F(j-4,3),j-1) if j else F(1)
def unit(q,M):
    return q.numerator*pow(q.denominator,-1,M)%M
@lru_cache(None)
def odds(a,m,M):
    return prod((a-i)%M for i in range(m) if (a-i)%2)%M
def bn(a,n,h):
    M=2**h; u=1; v=b=0
    while n or b:
        d=unit(a,2); r=n%M
        u=u*odds(unit(a,M),r+b,M)*pow(odds(r,r,M),-1,M)%M
        b=(n%2+b+1-d)//2
        v+=b
        if v>=h:return 0
        n//=2; a=(a-d)/2
    return u*(2**v)%M
N=768
y=[0]*(N+1); yy=y.copy()
for n in range(1,N+1):
    yy[n]=sum(y[i]*y[n-i] for i in range(1,n))
    y[n]=(n==1)+yy[n]+sum(yy[i]*y[n-i] for i in range(1,n))
for h in range(1,13):
    M=2**h
    A=[(F(1-j,3),unit(c(j)*2**j*(-1 if j%2==0 else 1),M)) for j in range(h)]
    for n in range(1,N+1):
        assert (y[n]-sum(w*bn(a,n,h) for a,w in A if w))%M==0
print(12*N,'passed')
```

For the mod-16 finite proof, append this to the script. The two signs are both minus, and 4/9 agrees with 4 modulo 16. Here fast uses the numerator a of a/3.

```python
from itertools import combinations
def fast(a,n,h):
    M=1<<h; u=1; v=b=0
    while n or b:
        d=a%2; r=n%M
        u=u*odds(a*pow(3,-1,M)%M,r+b,M)*pow(odds(r,r,M),-1,M)%M
        b=(n%2+b+1-d)//2; v+=b
        if v>=h:return 0
        n//=2; a=(a-3*d)//2
    return u*(2**v)%M
C=[0]*25
for q in range(5):
    for bits in combinations(range(1,48),q):
        n=sum(1<<i for i in bits)
        for m in [n,n+1]:
            if not m:continue
            a=fast(1,m,4); b=fast(-1,m,2)
            if a and b:
                C[(m.bit_length()+1)//2]+=1+int((a+4*b)%16==0)
for i in range(1,25):C[i]+=C[i-1]
print(C)
for L in range(2,25):
    t=L-2
    assert C[L]==11+15*t+13*comb(t,2)+16*comb(t,3)+16*comb(t,4)
assert C[1]==3
```
