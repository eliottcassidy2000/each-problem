# S6043 — complete odd/odd π record interval through one million

Source [Machin / native blue Farey bracket](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_machin_blue_farey_20261118/README.md). Keep two independent literal tournament counts, not a single slot ratio.

Starting at 311/99 < π < 355/113, there are exactly 296 strict improved lower records and four upper records among positive odd numerator and odd denominator q≤1,000,001. The entire lower list compresses to

977/311;
(311+710k)/(99+226k), k=1,…,293;
833719/265381;
3126535/995207.

The upper list is

209051/66543;
417037/132747;
1042415/331811;
1459097/464445.

The 293-term burst is the actual determinant-two odd/odd lattice: endpoint vectors (311,99),(355,113) generate the index-two lattice p≡q mod2, and the burst uses coordinates (1,2k). This is not a claim all these fractions are physically realizable. It is a complete arithmetic record census, including unreduced fractions (which cannot create a new strict record after their reduction).

## Exact finite proof

Use Machin π=16 atan(1/5)−4 atan(1/239), with each nonzero scaled alternating term truncated towards zero. Let D=10^70. The number of terms is 49 and14 respectively. Each rounding loses less than one unit and the alternating remainder is smaller than the first omitted exact term, also less than one unit. Therefore |Dπ−P|<860. In the loop below the floor comparison is certified with this whole error interval, not a floating approximation. At a given odd q, the odd floor p and next odd p+2 are the only candidates for a strict lower/upper record. There are 499,951 denominators in the scan.

```python
D=10**70
def atan(a):
    powa=a; j=0; s=0
    while True:
        z=D//(powa*(2*j+1))
        if not z: return s,j
        s+=z*(-1)**j; j+=1; powa*=a*a
a,ja=atan(5); b,jb=atan(239)
P=16*a-4*b; E=16*(ja+1)+4*(jb+1)
assert (ja,jb,E)==(49,14,860)
l=(311,99); r=(355,113); L=[]; U=[]
for q in range(101,1000002,2):
    p=P*q//D
    if p%2==0: p-=1
    assert (P-E)*q>p*D and (P+E)*q<(p+2)*D
    if p*l[1]>l[0]*q:
        l=(p,q); L.append(l)
    if (p+2)*r[1]<r[0]*q:
        r=(p+2,q); U.append(r)
assert L==[(977,311)]+[(311+710*k,99+226*k) for k in range(1,294)]+[(833719,265381),(3126535,995207)]
assert U==[(209051,66543),(417037,132747),(1042415,331811),(1459097,464445)]
```

The initial interval and no lower-denominator improvements are inherited. This finite proof improves the final upper endpoint to an *absolute* optimum for all odd/odd ratios within the stated denominator cutoff.

## Physical factors: independent archive evidence

Read the actual [order9 census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/genesis_20261109/audit/S_9.txt), [order10](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/genesis_20261109/audit/S_10.txt) and [order11](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/genesis_20261109/audit/S_11.txt). Their exact membership tables supply factors below. We do not rerun these huge underlying censuses or claim new least-order masks.

* 1021/325=1021/(5²·13), first new lower record after 977/311; 1021 in S9.
* 208341/66317=(63·3307)/(17·47·83) — note 7 by itself is forbidden but 63 is realized; 3307 in S10, all small factors in existing spectra. This is the last lower burst record, physical and better than 977/311.
* 1042415/331811=(5·11²·1723)/(449·739); all large factors occur in S9.
* 1459097/464445=(23·63439)/(3²·5·10321); 63439 in S11, 10321 in S10. Thus the optimal upper record through 1,000,001 is itself a physical ratio by ordinal multiplication, relying on the pinned archive's complete membership lists, not on Chan–Pak. The subsequent lower records are not asserted physical here.

Native blue marked path involution, parity-two Farey cone, and Pell 239/169 versus Gaussian 119/120 are three distinct archive roots. The real transfer to Hadamard's [S5953 signed primitive rails](https://github.com/eliottcassidy2000/each-problem/commit/46cfd190fecdefac7dcce3f5d53c0405e48ab081) is that removing a forbidden or nonprimitive factor before asking about an aggregate sign can change realizability (63 cannot be built as 9·7). No π digit-distribution or absolute spectrum result follows.
