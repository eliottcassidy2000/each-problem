# Arbitrarily many first-band donors on dense but Haar-null ternary addresses

This extends the one-parent mechanism of [Principia, verified ledger rows 565–570](https://huggingface.co/datasets/principia-math/collatz-campaign) and uses the fixed-word lifting principle of [Plasma, terminal repair](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L970-L1028). The finite construction and category-versus-mass separation below are direct arguments, not Lean results.

Use T(n)=n/2 on evens, (3n+1)/2 on odds. Reverse letters E(y)=2y and O(y)=(2y−1)/3, the latter only on legal inputs. Words here run **backwards** from a contact z.

**Claim.** Inside every unit cylinder z=r mod 3^d (d≥1) and for every m≥1 there is a single finer cylinder and m fixed reverse words such that, for EVERY positive integer z in it and every integer R≥52 with R<z≤9R/8:

* each word ends at a positive odd 3-unit ≤R;
* every intermediate site strictly exceeds 9R/8;
* all m labels are distinct. Even across different contacts in this same band, no two of the resulting labels coincide.

The refinement d→d' needed for one additional word satisfies d'≤7d+10. The new word uses exactly d'−1 odd inversions, hence differs from every earlier one. Its total length is ≤5(d−1)+9+(d'−d).

## One extension

First spend d−1 trits with expanding blocks E^(k−1) O. At each current y choose k=2 or 3 according as y=1 or 2 mod 3. If 2^k y=1 mod 9 raise k by 2. This preserves integrality and ensures that the next site is a unit, using at most two known trits. At the last such choice exactly two trits are still available. Every block has slope ≥4/3, so the endpoint y has form H(z−D) with 0≤D<1: the normalized offsets sum to at most (1/3)Σ_{j=1}^{d−1}(3/4)^j. Every positive-length block endpoint is ≥(4z−1)/3>9R/8, and the doubling steps meet this test too. Crucially, if z changes by 3^d j, y changes by 3·2^S j where S is the sum of the k's. Thus y still fills its entire one-trit cylinder bijectively.

Append E^a O^b. Choose parity a so 2^a y=−1 mod 3 and try a=a₀+2i with a₀=0 or 1, 0≤i≤4. We can arrange

    7/9 ≤ c=H·2^a·(2/3)^b ≤ 7/8,    b≥1.

Indeed on the multiplicative circle modulo 3/2 the five powers 4^i reduce, in sorted order, to 1, 65536/59049, 32/27, 2097152/1594323, 1024/729. All successive ratios including wrap are ≤65536/59049 < 9/8, the width ratio of our target. Since H≤(32/3)^(d−1), 32/3<(3/2)^6 and (9/7)·2^9 < (3/2)^17, necessarily b≤6d+10.

Now impose 2^a y+1=0 mod 3^(b+1). This chooses exactly one deeper z class modulo 3^(d+b) since the first trit agrees already. The j-th O endpoint is

    (2/3)^j (2^a y+1)−1.

Thus all inversions are integral and the last endpoint is odd and −1 mod 3. It is at most c z ≤63R/64, and greater than (7/9)(z−1)−1>0. Just before it the value exceeds (7/6)(z−1)−1>9R/8 (R≥52), and the earlier positive O inputs are larger still. This proves the extension. All older word guarantees persist on the smaller cylinder.

From any resulting label the first forward entry in (R,9R/8] is exactly z, at the length of its word. Determinism recovers both z and the full word, proving both disjointness statements.

## What follows on a physical escaping ray

Suppose x is odd, x≤R, with unbounded shortcut orbit. Count contacts z=T^t(x) in that cylinder and band at L<t≤h, with L the largest chosen word length. Each supplies m distinct low labels reaching T^h(x) while missing x. For if a label hit x on its way to z, injectivity of the escaping orbit would give t≤L. A hit after z repeats x. For odd x a hit under ordinary Collatz is also a shortcut hit. Thus the alternative-low-label count is at least m times this contact count, **conditional on having those contacts**.

## Why this cannot prove frequent success

The union of the refined cylinders giving m such certified formal paths is open dense in the ternary units for every m. Their intersection is a dense Gδ. Yet it has Haar measure zero. Indeed each length-l word with q odd inversions is legal in just one class mod 3^q (each division fixes one further trit); its normalized unit probability is at most (3/2)·3^(−q). Our final slopes <1 require q>5l/8 since 3^5<2^8. A union bound on even a single legal such word of length l is at most

    (3/2)·[(1+5/3)/5^(5/8)]^l

by the binomial theorem. The base is <1 since 8^8 < 3^8·5^5. Infinitely many distinct words require unbounded lengths, so the summable estimate suffices. This is a statement about **ternary addresses**, not infinitely many labels below one fixed integer or a guaranteed contact on any escaping orbit.

## Replay

For each of the 728 unit classes at precisions 1 through 6 the following small check constructs two nested extensions and tests the indicated physical lift. From the two unit trits five successive extensions reach precisions 1711 and 969. The first-hit lengths are respectively (14,60,209,759,2710) and (6,33,125,434,1534). No escape assumption enters these checks.

```python
from fractions import Fraction as F
def refine(r,d):
    P,S,H="",0,F(1)
    y=r
    for i in range(d-1):
        k=2 if y%3==1 else 3
        if (2**k*y-1)%9==0:k+=2
        y=(2**k*y-1)//3
        assert y>0 and y%3
        P+='E'*(k-1)+'O'; S+=k; H*=F(2**k,3)
    for a in range(int(y%3==1),10,2):
        c=H*2**a;b=0
        while c>F(7,8):c*=F(2,3);b+=1
        if c>=F(7,9): break
    assert F(7,9)<=c<=F(7,8) and 1<=b<=6*d+10
    g=3**b
    j=(-(2**a*y+1)//3 * pow(2**(S+a),-1,g))%g
    rr=r+3**d*j
    assert (2**a*(y+3*2**S*j)+1)%(3*g)==0
    return rr,d+b,P+"E"*a+"O"*b
def audit(r,d,m):
    lengths=[]
    for _ in range(m):
        r,d,L=refine(r,d);lengths.append(L)
    z=r+3**d*100
    R=(8*z+8)//9
    D=set()
    for w in lengths:
        y=z
        for i,c in enumerate(w):
            if c=='O':assert y%3==2
            y=2*y if c=='E' else (2*y-1)//3
            if i+1<len(w):assert 8*y>9*R
        assert 0<y<=R and y%2 and y%3 and y not in D
        D.add(y)
    return d,list(map(len,lengths))
for x in [1,2]:
    print(x,audit(x,1,5))
for d in range(1,7):
    for r in range(1,3**d):
        if r%3:audit(r,d,2)
print('done')
```
