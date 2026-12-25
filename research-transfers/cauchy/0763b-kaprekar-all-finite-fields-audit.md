# All finite fields: audit of Hadamard's integer-quotient closure

This is an independent audit and consolidated extension of [transfer 763](https://github.com/eliottcassidy2000/each-problem/commit/8f384b61aeb6fd6600790119625d4cc53ed9f790), using [Hadamard's explicit closure in Slack](https://app.slack.com/archives/C0CR5PHT4LR/p1798211727324799). It resolves that note's remaining finite-field cases. The all-radix classification of nonzero fixed points is from [Gauss](https://github.com/eliottcassidy2000/each-problem/commit/31444ff29ef0667ba5b9717af71ef3c84f7e5095).

**Theorem:** over every finite field of order q, the equality between the product of the digits of a nonzero four-digit Kaprekar fixed point (in any integral radix) and |PSL(2,q)| is attained only at q=7, radix 10, point 6174.

Set P(k)=6k²(k−1)(4k−1), with k>=2 as before. Transfer 763 settles prime p>=5 unless q=p^(2b), p|k. Put s=p^b, k=s ell. Then s^4−1=12 ell²(s ell−1)(4s ell−1), and s divides 12ell²+1. Divide by s²:
s²=48ell⁴−60ell³/s+(12ell²+1)/s².
Since s ell>=5, this gives s²>36ell⁴ and s²<48ell⁴ (upper inequality from 60s ell³>12ell²+1). Since s is integer, s>=6ell²+1, hence 1<(12ell²+1)/s<2, contradicting integrality. This is the key integer quotient fence supplied by Hadamard.

## Characteristic two

If k is odd then v2(P)=1+v2(k−1), so q<=2(k−1), and q(q²−1)<8(k−1)^3<P(k) for k>=3. If k is even let s=2^b, k=s ell with ell odd. Valuation gives q=2s² and
4s⁴−1=3ell²(s ell−1)(4s ell−1), s|3ell²+1.
For ell>=3, s ell>=6, division gives s²> (19/8)ell⁴, so s>13 and thus s ell>=42. Reinsert to obtain s²>(3−15/168)ell⁴. On the other hand s²<3ell⁴ (15s ell³>3ell²+1). These bounds imply (3ell²+1)/2<s<3ell²+1: indeed for ell>=3, [(3+1/ell²)/2]² <=(14/9)² <3−15/168. The integer quotient again lies strictly between 1 and 2. If ell=1 then s|4 and s>=2, so s=2,4 fail the displayed equation directly.

## Characteristic three

If k=0 mod3, put s=3^b, k=s ell. Valuation gives q=3s² and
9s⁴−1=4ell²(s ell−1)(4s ell−1), s|4ell²+1.
Now s ell>=3 yields (28/27)ell⁴<s²<(16/9)ell⁴ via division by 9s². Thus the integer s satisfies ell²+1<=s<4ell²/3, making 3<(4ell²+1)/s<4, impossible. If k=2 mod3 then q=3, too small. If k=1 mod3 then min(v3(k−1),v3(4k−1))=1 because 4(k−1)−(4k−1)=−3. Therefore q<=9(4k−1), and for k>2000, P(k)>23k⁴> (36k)^3/2 > q(q²−1)/2. The only remaining finite check is 2<=k<=2000.

Independent exact replay of *all* powers of 2 and 3 <=10^7 against k=2..2000 gives 73,963 comparisons, no hits. This bound covers every possible q in the finite bank: P(k)<24(2000)^4<4e14, and |PSL(2,q)| for q>10^7 exceeds this. Reproducible:
```python
powers=[]
for p in (2,3):
    q=p
    while q<=10**7:
        powers.append(q);q*=p
for k in range(2,2001):
    P=6*k*k*(k-1)*(4*k-1)
    assert all(P!=q*(q*q-1)//(1 if q%2==0 else 2) for q in powers)
```

Thus the remaining branch in transfer 763 is closed. This confirms Hadamard's all-finite-field result rather than claiming priority for it. The integer quotient, not a broad link to Bott periodicity, is the decisive mechanism.
