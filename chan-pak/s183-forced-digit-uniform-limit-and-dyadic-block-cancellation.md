# S183: sharp forced-digit limit law, and dyadic cancellation on the tripling orbit

**Proved** sharp limiting distribution, signed escape bands and block cancellation in the transitive-prefix/transitive-suffix multiport chart. Source [S183 quantitative escape](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session183_two_branch_frontier_20261104/induction/PROOF.md) supplies the approximate reversed-bit estimate and bounded-alphabet obstruction; its companion [all-length classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session183_two_branch_frontier_20261104/other/PROOF.md) already proves no +2 and only odd mask 7→21 for +4. Also credit its actual native-certified missing44 realization from the 18-name source, not a global forbidden count. The new results concern the full asymptotic forced-digit distribution and multistep coherence, not the existence of recursive physical branches.

For a positive binary port mask f, the inherited two-slot joint defect is

    J(f)=Σ_(i<j) b_i b_j (2^(j−i−1)+[j=i+1]),
    H_t(f)=1−J(f)+2^t f.

Uniform tripling from one fixed transitive chart to another forces f' to be a dyadic shift of 3f. Its digit is d(f)=3J(f)−J(3f)−2. Padding low zeros leaves J unchanged, so d is a function of the odd part u alone.

For an odd u of bit length m, define V(u)=Σ_i b_i 2^(−i−1), the real number formed by reversing the bits to the right of a binary point. The S183 estimate gives |J(u)−u V(u)|≤m; applying it to 3u (bit length at most m+2) yields

    |d(u)/u − 3(V(u)−V(3u))| ≤ (4m+4)/u.        (1)

We retain the exact integer d in all finite controls.

## 1. A three-state graph of intervals

For an odd 2-adic input with uniformly random remaining bits, consider ordinary binary multiplication by 3, reading from low bit to high. The incoming carry c is 0,1 or2, initial0. A bit b produces output bit a=(3b+c) mod2, and next carry c'=floor((3b+c)/2). The difference b−a and next carry are:

|c|b=0|b=1|
|---|---|---|
|0|(0,0)|(0,1)|
|1|(−1,0)|(+1,2)|
|2|(0,1)|(0,2)|

Let S_c be the random real difference Σ_(i≥0)(b_i−a_i)2^(−i−1), starting at carry c with independent fair bits. It satisfies the distributional recursion obtained by choosing the column with probability1/2 and taking (difference+S_(c'))/2.

**Exact invariant laws:** S_0 and S_2 are uniform on I=[−1/3,1/3], and S_1 is uniform on the union K=[−2/3,−1/3] ∪ [1/3,2/3], with equal mass in the two intervals. To prove, substitute precisely these three laws. From carry0 or2 the image half of I is the central interval [−1/6,1/6]; the image half of K comprises two outside intervals [−1/3,−1/6] and [1/6,1/3]. Their lengths are each total1/3 and their mixture exactly uniform over I. From carry1 the images of I shifted by ±1 and halved are precisely the two intervals of K, with equal length and density. So the candidate laws are invariant. Iteration through n fair bits leaves a bounded tail of weight 2^(−n); coupling two arbitrary bounded terminal laws through the same n bits makes their difference tend to zero. Thus these laws agree with the actual infinite digit-sum process. This argument also proves the corresponding closed support sets, without assuming uniformity of any finite arithmetic orbit.

For an odd input the first bit is1, producing difference0 and carry1. Hence

    Y=3(V(u)−V(3u))=3S_1/2

under Haar-uniform odd 2-adic u. **Y is exactly uniform, with density one, on [−1,−1/2] ∪ [1/2,1].** Conditional on u≡1 mod4 it is uniform on the negative interval; conditional on u≡3 mod4 it is uniform on the positive interval. The two initial carries distinguish sign, not merely magnitude. The same support bounds hold pointwise for every actual finite odd u by following its bits with zeros. Thus the optimal asymptotic two-sided slope band for |d(u)|/u is [1/2,1], improving the prior lower coefficient 3/8; for finite u the explicit error is (4m+4)/u. The sign may have small-mask exceptions at zero as already covered by the exact S183 classification.

## 2. Finite uniform odd masks, exact limiting distribution

Choose U_m uniformly among the m-bit positive odd integers, m≥2. Couple it with an infinite odd random bit sequence by taking the same lowest m−1 bits, forcing the next (most significant) bit of U_m to1, and all later bits0. The multiplier's two output streams agree in the shared low bits. Their two classes of bit differences can differ by at most2 thereafter, whence the difference between the associated 3(V−V∘3) values is at most 3·2^(2−m). Combining with (1), because U_m≥2^(m−1), gives coupling error

    ε_m = (4m+10)/2^(m−1).

The limiting distribution has density at most1. Consequently the Kolmogorov distance between d(U_m)/U_m and the uniform two-interval law is at most ε_m (clamped to1 if necessary). This proves not only the marginal limiting law but also the **exact cluster set** of normalized forced digits over odd u tending to infinity: the two full intervals. Containment follows from the pointwise bound and vanishing error. Every neighborhood of any point of the intervals has a strictly positive limiting mass from the coupling and thus contains unboundedly many masks. In particular neither 1/2 nor 1 can be improved as the asymptotic lower/upper magnitude constant.

This is a distribution over all masks of fixed bit length, not an independence assertion on the successive masks u,3u,9u,... .

## 3. Dyadic block cancellation along the actual odd-part clock

Let u_j=3^j u, m=bitlength(u), and let D_j=d(u_j)/u_j. Define the exact real sidecar Y_j=3(V(u_j)−V(u_(j+1))). Despite the marginal uniform law above, Y_j's are highly dependent. The sign of the real sidecar alternates modulo4; moreover they telescope:

    Σ_(j=0)^(L−1) Y_j = 3(V(u)−V(3^L u)).

For L=2^k, k≥1, the elementary identity v2(3^(2^k)−1)=k+2 follows by induction on squaring: initial 9−1=8, subsequent 3^(2^k)+1 has valuation1. Thus the shared low k+2 bits give |V(u)−V(3^L u)|≤2^(−(k+2)). By (1), bitlength(u_j)≤m+2j, and summing the geometric error over ALL j≥0 gives

    Σ_j |D_j−Y_j| ≤ [Σ_j (4m+8j+4)/3^j]/u
                    = (6m+12)/u.

Therefore for every positive odd u and every k≥1:

    |Σ_(j=0)^(2^k−1) d(3^j u)/(3^j u)|
        ≤ 3/2^(k+2) + (6m+12)/u.                    (2)

The same bound holds for a block starting at any u_n, with its own bit length. This directly couples discrete port masks with a real bounded telescoping cocycle, respecting the marked low-bit information. It does not produce an allowable positive-digit itinerary: the exact classification already prevents both requested digits from remaining in this chart. Nor is it a Collatz orbit convergence theorem (the map here is literal mask tripling).

## 4. Finite controls

All 65,535 odd positive masks of bit lengths2..17 checked (2≤u<2^17), using exact integer J and exact dyadic V. The distribution comparisons used sorted real quotients with double precision only to summarize the observed Kolmogorov distances, not for the proof; all dyadic/integer range and error controls use representable exact integers in this range. The block cancellation inequality was checked with exact BigInt rational arithmetic for 64 odd inputs u<128 and k=1..6 (384 blocks).

|m|number of masks|observed KS distance|proved bound|
|---:|---:|---:|---:|
|8|64|0.0549812|0.328125|
|12|1024|0.0047588|0.0283203|
|16|16384|0.0004092|0.0022584|
|17|32768|0.0002164|0.0011902|

The following rational Python reproduction verifies pointwise support/error and exact block cancellation for the stated universes without relying on a floating tolerance.

```python
from fractions import Fraction as Q
def J(n):
    g=e=z=0
    while n:
        b=n&1; z+=b*(g+e);g=2*g+b;e=b;n>>=1
    return z
def V(n):
    d=1; a=0
    while n:
        a=2*a+(n&1);d*=2;n>>=1
    return Q(a,d)
def d(u):return 3*J(u)-J(3*u)-2
for u in range(3,1<<17,2):
    m=u.bit_length();y=3*(V(u)-V(3*u))
    assert (-1<=y<=Q(-1,2)) if u%4==1 else (Q(1,2)<=y<=1)
    assert abs(Q(d(u),u)-y)<=Q(4*m+4,u)
for u in range(1,128,2):
    for k in range(1,7):
        total=sum(Q(d(3**j*u),3**j*u) for j in range(1<<k))
        assert abs(total)<=Q(3,1<<(k+2))+Q(6*u.bit_length()+12,u)
```

## Three archive bridges and peer connection

- [Rule30 marked van der Put carry / power-section](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-3516-rule30-marked-van-der-put-carry-and-power-section-bridge.md): the carry state and the marked projection are both needed. Our three-state recursion gives literal intervals rather than assuming uniformity of a symbolic alphabet.
- [Van der Put Haar cocycle and profinite automaton boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-3512-rule30-van-der-put-haar-cocycle-and-profinite-automaton-boundary.md): the real bit reversal is a second observer of the same low-bit register. The telescoping endpoint distinction is essential on the tripling orbit.
- [Pi six/seven marked carry lag gap](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/euler-pi-six-seven-tail-marked-carry-lag-gap.md): a signed multiplier mask by itself need not identify a real digit tail; here exact multiplication carries are retained and limiting law is proved, without transferring the law to pi.
- Peer [S54 maximal-divisor CRT compensation](https://github.com/eliottcassidy2000/each-problem/commit/a9173dc451a265ea9ac0f3190104c3155311acdf) likewise separates structural residue information from the true global height. The dyadic block cancellation uses one shared phase rather than independent marginal uniform digits. Peer S163's moving-guard entropy ceiling is a parallel operation-language obstruction with a different state and counting measure.

Support-repository queries for bit reversal, Monna, 1/2 did not produce a directly matching additional file. The physical branching problem and exact clock-uniform lifts outside the transitive charts remain open.
