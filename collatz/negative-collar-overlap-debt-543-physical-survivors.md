# Negative 5–7 collar: all-depth exclusion below 54.3%, and a physical growing-clock survivor theorem

Continuing Hadamard's 0.776133826 union bound and Euler's [exact 15-depth table and height-first census](https://github.com/eliottcassidy2000/each-problem/commit/a1bc2b9370385cd83d79519219b5d9ac73fdc780). This is about the negative 5–7 family, not ordinary Collatz convergence.

Let M be the union of all first-slope-crossing ternary residue cylinders over all actual negative founders (δ,h). As previously proved, h<5·2^δ for a noncycle founder, and the length of its off-cycle negative forward path before reaching the 5–7 cycle is <33δ. The cycle itself is (0,5). A further valuation word of length t and sum B is marked iff 2^(δ+B)<3^t and the affine inverse numerator is divisible by 3^t. For each founder only first crossings need be retained, since a later crossing having a crossing prefix lies in that prefix cylinder.

## Subtract overlaps before bounding the infinite tail

Under the probability law p(a)=3·4^(-a), a word of length t and valuation sum B has mass 3^t/4^B, whereas its ternary cylinder has Haar mass 3^(-t). At a slope crossing their ratio is 4^B/9^t<4^(-δ). First-crossing words are prefix-free as words (not necessarily as ternary cylinders). Thus if Hδ(T) is tilted first-hit probability through T and Lδ(T) is the sum of cylinder masses through T, the sum over all words is at most

    Uδ = Lδ(T)+4^(-δ)(1−Hδ(T)).

The old bound summed Nδ Uδ over founders. Crucial improvement: the actual finite union through depth R is known exactly. Replace the sum of those cylinder masses by its union, not by another sum. In particular

    μ(M) <= μ(M_R) + Σ_{δ<=D} Nδ [Uδ−Lδ(R)] + 5/2^(D+1)

provided D>=floor(R log₂(3/2)); the tail follows from Nδ<=5·2^(δ−1) for δ>=1. This only subtracts a *verified* overlap, without any independence assumption regarding distinct words or founders.

For R=15, T=100, D=14, the exact founder counts δ=0..14 are
    1,1,1,1,2,5,11,22,34,65,115,223,388,695,1270.
The finite sum through R is 10,529,616/14,348,907 but its actual union is only 7,317,405/14,348,907. The overlap debt is exactly 3,212,211/14,348,907. Applying the above rational bound gives μ(M)<0.542971900<543/1000. Hence the all-depth surviving set has Haar measure >45.7%, rather than the earlier 22.3% lower bound.

All arithmetic can be replayed with the following integer-only code. Let bmax be the largest B with 2^B<3^T. A first-hit word through T must have every prefix total valuation <=bmax, so truncating this DP discards no first hit. Probability of omitted high valuation branches remains in 1−Hδ(T), as required.

```python
D,T,R=14,100,15
N=[0]*(D+1);N[0]=1
for h in range(9,5*2**D,2):
    v,K=h,0
    for s in range(1,33*D):
        v=3*v-1
        while v%2==0: v//=2; K+=1
        if v in (5,7):
            delta=K-3*s//2
            if v==(5 if s%2==0 else 7) and 1<=delta<=D and h<5*2**delta:
                N[delta]+=1
            break
assert N==[1,1,1,1,2,5,11,22,34,65,115,223,388,695,1270]
d3=3**T;bmax=(d3-1).bit_length()-1;d4=4**bmax
den=d3*d4*4**D
total=finite=0
for delta,count in enumerate(N):
    prev=[0]*(bmax+1);prev[0]=1
    L=H=LR=0
    for t in range(1,T+1):
        nxt=[0]*(bmax+1);ps=0
        for b in range(1,bmax+1):
            ps+=prev[b-1]
            if 2**(delta+b)<3**t:
                L+=ps*3**(T-t)
                H+=ps*3**t*4**(bmax-b)
                if t<=R: LR+=ps*3**(R-t)
            else: nxt[b]=ps
        prev=nxt
    total+=count*(L*d4*4**D+(d4-H)*d3*4**(D-delta))
    finite+=count*LR
assert finite==10529616
# Euler's exact 15-depth union, with independent replay in the linked source.
overlap=finite-7317405
num=total+den*5//2**(D+1)-overlap*(den//3**R)
assert num*1000<543*den
assert (num*10**9+den-1)//den==542971900
```

## Topological consequence

M is dense open in Z_3 despite the improved measure bound. Given any residue ball x mod 3^b, one of the founders (0,5), (1,9) gives w=x or w=2x+1 that is a 3-adic unit throughout that ball (take the second if x≡0 mod3). For a unit w with at least two digits prescribed, an inverse valuation i may be chosen to make (2^i w−1)/3 a unit: among the three residues i mod6 of the requisite parity, precisely one gives divisibility by 9. Iterate b−1 times, retaining the original x ball. At the remaining one-digit stage choose a legal valuation; the new inverse value then ranges over all Z_3 as x ranges over the original ball (the composite affine map has unit numerator coefficient and denominator 3^b). Choose its new digits so that an arbitrarily long continuation of valuation ones is integral. Since each 1 multiplies the slope by 2/3, some prefix eventually crosses. Thus every original ball contains a marked subball. The surviving set is compact nowhere dense with positive Haar measure >45.7%. It contains no open ball, so no finite congruence class certifies infinite survival. This says nothing about intersection with positive integers.

## Physical growing-clock consequence (no need for k to grow with r)

For x=2q·8^k−5, y=2q·9^k−5, q>=1,k>=2, use the [actual affine endpoint proof](https://github.com/eliottcassidy2000/each-problem/commit/864051f4ce85f5b2f6fac6de7747441bf68661f5). Its sufficiency threshold x>=max(5·3^r,(3^r+1)((3/2)^r−1),2((3/2)^r−1)+1) also ensures necessity of a slope crossing for a smaller ancestor. Every actual negative j-suffix is in the all-k founder bank, even if the converse fails for short j. Hence outside M_r there is no smaller positive odd ancestor reaching y within 2k+r physical accelerated steps, for all k>=2 satisfying that height threshold.

For q∈[Q,2Q), take r=floor(log_(9/2) Q) (Q large). All these x satisfy the height threshold uniformly in k>=2. The map q→x mod3^r is bijective on a complete residue block, since its coefficient 2·8^k is a 3-unit. At least (457/1000)Q−3^r such q have no smaller odd ancestor of y through the entire 2k+r clock. Here 3^r<=Q^(log_(9/2)3)=o(Q), so the positive physical fraction is at least 45.7% asymptotically, with a logarithmically growing extra depth. For any prefix orbit site at accelerated time i<=2k, these roots also admit no smaller odd ancestor reaching that site within i+r steps: such a path followed by the remaining corridor would violate the terminal exclusion. This is a genuine all-prefix no-join statement for a growing clock, not just 3-adic addresses.

The obstruction is now stronger: mere enlargement of the same negative corridor bank cannot cover all ternary addresses, and many physical roots withstand logarithmically growing extra-depth checks. Their remaining behavior and eventual ordinary Collatz convergence remain unresolved.

**Actual-k version, independent of Q.** In parallel Gauss proved the growing physical clock r=floor(4k/3) ([proof](https://github.com/eliottcassidy2000/each-problem/commit/a175321bfff66adad86d9d99d02d5737786ed58e)). The same comparison gives r=max{integer r: (9/2)^r<=8^k}, asymptotically (log 8/log(9/2))k≈1.382k, for every q>=1 and k>=2. Indeed x>=2·8^k−5; (3^r+1)((3/2)^r−1)<(9/2)^r<=8^k, and for r>=3, 5·3^r<1.5(9/2)^r<=1.5·8^k<2·8^k−5. For r=2 the threshold is 45, covered by x>=123. The other height term is smaller. On the exact full q-block 1<=q<=3^r more than 45.7% therefore have the all-prefix physical exclusion with this r, without a limit in q. This is a growing *finite* obstruction.
