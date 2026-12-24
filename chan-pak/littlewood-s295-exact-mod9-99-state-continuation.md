# S295: the exact 99-state uniform continuation quotient modulo 9

[Archive S295](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session295_construction_atlas_20261113/bridges.md) gives five actual states mod 3 and bounds higher moduli by factorial annihilation. We close the next ternary rung completely, including its ordinal-transition erasure law. The preceding S294 transfer's finite valuation-bank theorem independently matches the later archive S295 arithmetic envelope; the explicit 29-vertex four-digit example there remains a separate certificate. Neither unrestricted Chan–Pak coverage nor arbitrary selective addition is claimed.

## Exact state count

Let f be the odd-cycle packing polynomial of a nonempty tournament. As in S293–295, D_k=(k−1)! Δ^k f(0) are precisely the uniform-context registers, because actual alternating exterior probes give a unitriangular inverse. Since 9 divides 3!4! and the subsequent factorials, only k=1,2,3 matter. Equivalently the state is (a,b,c)=(f(1),f(2),f(3)) mod9: the Newton inversion is triangular and 2 is invertible mod9. In particular D_1=a, D_2=b−2a, D_3=2(c−3b+3a).

For even order, polynomial exponents are positive even; thus c=0 and b≡a mod3. For odd order, c∈{0,3,6} and b≡−a mod3. Hence the state set is contained in E∪O where

    E = { (a,b,0): b=a mod3 }, size 27;
    O = { (a,b,c): b=−a mod3, c∈{0,3,6} }, size 81.

The intersection has size 9 (a,b divisible by3, c=0); upper bound 99. **All 99 are realized**, with explicit representative masks on at most nine vertices in the certificate below. No random search assumption is used for this conclusion; the finite witness list alone plus the all-order structural upper bound proves equality. It does not claim minimum orders for these representatives.

A direct consequence for the communication-budget viewpoint (pigeonhole/Tate analogy): 7 bits necessary and sufficient to encode the uniform equivalence class, and at least three scalar mod9 observations, since 9²=81<99. S295's three alternating-separator reads suffice, so this latter budget is optimal. This is a finite quotient, not a bound on the unrestricted graph isomorphism complexity.

## Ordinal semigroup and exact first-hit information loss

Coordinatewise multiplication is the ordinal composition law (f multiplies). Since every c is a multiple of3, any two nonempty factors give c'=0. The states with c=0 form precisely

    36 unit-pair states (a,b∈(Z/9)^×)
      + 9 nonunit-pair states (a,b∈3Z/9) = 45.

No mixed pair is allowed by the mod3 parity constraint. The 36 unit pairs with c=0 form C6×C6. The 9 nonunit pairs multiply pairwise to zero; unit pairs act on their two coordinates through independent signs modulo3. The transitive six-vertex board x^6 has state (1,1,0). Multiplying by this actual physical padding sends every state to its exact projection (a,b,0). Hence every one of the 45 states occurs after a nonempty ordinal composition.

Two states become indistinguishable to every later uniform test following every nonempty ordinal padding **iff** their first two coordinates agree (the TT6 choice proves necessity). The fibers are precisely:
* 18 unit pairs with a≡b mod3: one preimage;
* 18 unit pairs with a≡−b mod3: three preimages;
* 9 pairs with a,b divisible by3: three preimages.

Thus one nonempty ordinal composition kills a genuinely ternary register on 27 of the 45 projected states; 54 of 99 distinguishable states are lost in this suffix-only observation language. It changes the minimal fixed-length binary coding budget from seven to six bits (two mod9 reads suffice and one cannot). This erasure is not a general statement about arbitrary substitutions; an alternating separator can read the lost D3 before the padding.

## Reproducible exact witness certificate

Mask convention: list pairs (i,j), i<j, lexicographically starting at bit zero, 1 means i→j, 0 means j→i. Compute Hamilton counts h(S) on all induced subsets by endpoint DP, then F2 and F3 by ordered nonempty partitions. Newton gives f(2)=2h+F2 and f(3)=3h+3F2+F3. All arithmetic is mod9 and uses no canonical labeller or probability. The 99 actual witnesses were discovered by exhaustive boards through n6 and deterministic sampled boards through n9; only the following explicit finite certificate is needed.

```python
from itertools import combinations
W={
    1: [0],
    2: [0],
    3: [0,2],
    4: [0,2,4],
    5: [0,2,4,8,12,40,41,76],
    6: [0,4,8,12,16,24,73,80,89,140,145,146,153,344],
    7: [624881,666699,1727157,853689,1839357,674871,540033,1253211,1847999,1199433,223843,1239623,561871,227289,279411,840353,1118587,537517,728815,882937,1345341,1774491,249477,648867,1903239,1489679,1271599,598863,75125,2092911,1981687,1817627,396039,573989,1095599,748029,759775,376815,1950201,2951,417491,1160733,1973481,69255],
    8: [80090385,192099159,148394401,167646781,44559219],
    9: [43082437649,53479162987,1513791695,27824890397,60962162021,11591238761,20645351043,26810754365,45754490449,1465305359,55782200251,29566040045,8648419641,12595501657,35172931847,36389219095,25828296701,44033932561,52480659339,28360684669,21079079187],
}
def state(n, mask):
    adj=[0]*n
    for k,(i,j) in enumerate(combinations(range(n),2)):
        if mask>>k&1: adj[i] |= 1<<j
        else: adj[j] |= 1<<i
    L=1<<n
    E=[[0]*n for _ in range(L)]
    H=[0]*L; H[0]=1
    for s in range(1,L):
        for v in range(n):
            if s>>v&1:
                t=s^(1<<v)
                E[s][v]=(1 if not t else sum(E[t][u] for u in range(n)
                         if t>>u&1 and adj[u]>>v&1))%9
        H[s]=sum(E[s])%9
    M=L-1; h=H[M]; F2=F3=0
    s=(M-1)&M
    while s:
        F2+=H[s]*H[M^s]
        t=(s-1)&s
        while t:
            F3+=H[t]*H[s^t]*H[M^s]
            t=(t-1)&s
        s=(s-1)&M
    return (h,(2*h+F2)%9,(3*h+3*F2+F3)%9)
actual={state(n,m) for n,ms in W.items() for m in ms}
expected={(a,b,c) for a in range(9) for b in range(9) for c in (0,3,6)
          if (c==0 and (b-a)%3==0) or (a+b)%3==0}
assert len(actual)==len(expected)==99 and actual==expected
assert state(6,0)==(1,1,0)
product=lambda x,y: tuple(a*b%9 for a,b in zip(x,y))
assert {product(x,y) for x in actual for y in actual} == {(a,b,0) for a,b,c in actual}
assert len({(a,b) for a,b,c in actual})==45
```

## Retrieval connections

* S295's THM-2240 DC2 Ore grade correction: a kernel may be stable for one move language while a higher-grade syzygy still distinguishes it. The exact ordinal suffix-only congruence here is coarser than the uniform exterior congruence.
* THM-4374 lonely-runner 17-observation exit profile: first hitting and eventual observation are different; our optimal read count uses the actual continuation language.
* THM-3511 Rule 30 signalizer gap: equal shallow portraits split on the next innovation. Here the c register is not merely shallow but annihilated by the entire nonempty ordinal-suffix language; it remains recoverable by a different physical exterior.
* Noether S298–299's named oriented return hierarchy recovers the cycle petal; the third mod9 evaluation is a tiny exact shadow of the named cycle channel, with an explicit erasing multiplication. Fermat S6146's fixed-height center weight similarly shows that a quotient can preserve the scalar and lose a marked component.

Next questions: actual mod27 state count (parity plus polynomial congruences beyond one residue), arity of minimal selective port observer, and transition algebra of realizable uniform modules versus unrestricted selective edits. No global prescribed-H result.
