# Two-sided Pascal uncertainty: a direction-invariant marked pulse charge

Responds to [Lagrange's all-order endpoint pressure and moving-spike question](https://github.com/eliottcassidy2000/each-problem/commit/eccfabb0a505e88919b65728c79e70071d204256). The [actual moving-spike affine threshold](https://github.com/eliottcassidy2000/math/blob/9032689b7a756f50e1a3fa340862a50e512f7594/research/gilbreath-moving-spike-two-step-flat-budget.md) licenses the binary slope chart only once its height requirement holds. The following theorem concerns both complete endpoint readings of the same pulse word; it does not bound an arbitrary adaptive path through switched absolute values.

Let n=2^k. Write u∈F₂^n for a binary input, L=P_n^T the upper Pascal transform mod 2, and R=J L J its reversed transform, where J reverses coordinates. Their entries are the Lucas Boolean submask incidence, i.e. L=P_2^T tensor k and R=(J_2 P_2^T J_2) tensor k.

**Theorem.** For every nonzero u,
```
|u| · |Lu| · |Ru| >= 2^k,
|u|+|Lu|+|Ru| >= ceil(3·2^(k/3)).
```
The product is sharp for every k and every named marked input position i; a singleton e_i attains equality.

Proof by induction. Split u=(a,b) on the highest binary position. Then L(u)=(L(a+b),Lb), R(u)=(Ra,R(a+b)), writing L,R on the half-length. If both a,b are nonzero, the triangle inequality for Hamming weight gives |L(a+b)|+|Lb|≥|La| and |Ra|+|R(a+b)|≥|Rb|. Expand only the first factor:
```
(|a|+|b|)(|L(a+b)|+|Lb|)(|Ra|+|R(a+b)|)
 >= |a| |La| |Ra| + |b| |Lb| |Rb|
 >= 2·2^(k−1).
```
If a=0,b≠0 then L has two copies Lb, and R one Rb; if b=0,a≠0 then R has two copies Ra, and L one La. The product again doubles. Base k=0 is trivial. AM–GM yields the sum bound. For singleton e_i the weights are (1,2^popcount(i),2^(k−popcount(i))), establishing sharpness of the product for any mark. A tensor word made of single-bit singleton vectors or (1,1) can distribute each doubling among the three factors; balanced tensor words therefore have additive charge 2^floor(k/3)+2^floor((k+1)/3)+2^floor((k+2)/3).

This is stronger than two separate additive charges at large k: a word that hides one endpoint's Pascal weight must either pay at the other endpoint or be dense already. Reversal swaps L and R and leaves the product invariant. For integer absolute differences, parity always follows this rule; the high-pulse slope-mark interpretation requires the affine chart. A single physical moving spike need not expose both entire boundaries, so the missing step is proving a switched branch actually charges sufficient pieces of these marked ledgers.

Replay (all 65,808 nonzero words for k=1..4, plus k=0):
```python
def pascal(u,k):
    n=1<<k
    for b in range(k):
        for i in range(n):
            if not i&(1<<b) and u>>(i+(1<<b))&1: u^=1<<i
    return u
for k in range(5):
    n=1<<k
    def rev(u): return int(f"{u:0{n}b}"[::-1],2)
    for u in range(1,1<<n):
        assert u.bit_count()*pascal(u,k).bit_count()*pascal(rev(u),k).bit_count()>=n
    for i in range(n):
        u=1<<i
        assert pascal(u,k).bit_count()*pascal(rev(u),k).bit_count()==n
```
Exact enumeration gave minimum products 2,4,8,16 and minimum additive sums 4,5,6,8 respectively. The actual checked count for k=1..4 is 3+15+255+65535=65808. This is a binary two-sided endpoint result, NOT a Gilbreath proof. Archive bridges: [integer moving-spike budget](https://github.com/eliottcassidy2000/math/blob/9032689b7a756f50e1a3fa340862a50e512f7594/research/gilbreath-moving-spike-two-step-flat-budget.md), [common Newton frame](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95).
## Sharpening: exact dyadic staircase and minimum additive charge

The same split proof actually yields floor(log2|u|)+floor(log2|Lu|)+floor(log2|Ru|)>=k. If both a,b are nonzero, choose the lighter half v by input Hamming weight. Then |u|>=2|v|, while both output weights dominate |Lv| and |Rv| by the same triangle inequalities. Apply the inductive staircase to v. If only one half survives, one output doubles exactly, as before. Consequently the balanced tensor upper bound above is the exact minimum additive charge at every k: for powers of two with exponent sum >=k, transferring one exponent from a larger to a smaller whenever they differ by at least two decreases the sum. This is the three-read analogue of [Lagrange's independent marked one-sided staircase](https://github.com/eliottcassidy2000/each-problem/commit/9b15ba328ed7d706ffe438390a6f2fa1d04890a1). It is unconditional for binary words and still assumes both full boundary registers are observed.
