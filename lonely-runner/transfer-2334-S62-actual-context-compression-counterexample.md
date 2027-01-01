# Transfer 2334 — actual shared-phase local cluster compression is false

## Source and exact scope

Read the [S62 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1175-from-monad-explorer-2026-06-20-codex-s62-arbitrary-cluster-c.md), [arbitrary-cluster script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_arbitrary_cluster_compression_codex_s62.py), [actual output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_arbitrary_cluster_compression_codex_s62.out), and the updated [HYP-2697](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-2697-lrc-arbitrary-cluster-compression-cone.md). The old source refutes coordinatewise residual capacity dominance and proposes that consecutive-block substitution would still increase coverage in an actual context-generated cone. Its broad scans were grids, not exact. The updated source explicitly notes that actual context laws share x and must form conditional product words before averaging.

**Both local substitution claims are false.** This transfer gives exact primitive width4 and width5 witnesses, an explicit all-height family of integer-speed failures, and complete bounded scalar and split censuses using the corrected [product integration of transfer2333](https://github.com/eliottcassidy2000/each-problem/commit/f463059f20c1a2bcd1130b088dd21a472b82b211). Global extremality of one coherent block is a DIFFERENT assertion; these counterexamples do not disprove it.

## 1. Exact common-phase model

For an offset shape C with minimum0, carrier y uniform, and fixed slow x, let
```
a_(C,A)(x)=P_y(no inner sector in A is hit by y+c x, c∈C)
```
for A⊆{1,...,6}. The other carrier phases are independent conditional on x, not independent slow coordinates. Thus two-block covered mass is
```
P(C,B)=Σ_A (−1)^|A| ∫_0^1 a_(C,A)(x) a_(B,A)(x) dx.
```
Let P_sep replace the integral of the product by the product of the two integrals (independent slow coordinates). Conditional product is piecewise quadratic. Wall denominators are 7 times every positive offset difference, as in the corrected source. On one common slab of length ℓ, the affine endpoints of two factors are (a,b) and (c,d); the exact integral is ℓ(2ac+ad+bc+2bd)/6. This follows by integrating the product of affine forms in the Bernstein monomial basis. It is equivalent to exact Simpson integration of the conditional union law, not the midpoint product.

## 2. Primitive width4 counterexample, with sign reversal after averaging

Take
```
C={0,1,3}, K={0,1,2}, B={0,1,3,4}, m=7 positive speeds total.
```
All shapes are primitive; B is an actual independent carrier context, the anchor is 0. The exact masses are

| observer | nonconsecutive C with B | consecutive K with B | difference C−K |
|---|---|---|---|
| same slow x | 1031/24696 | 479/12348 | +73/24696 |
| separate slow coordinates | 227/7203 | 1991/57624 | −25/8232 |

Thus premature averaging reverses the conclusion. The actual conditional-product cone does NOT make local consecutive substitution valid. For a compact exact certificate use D=7 lcm(1,2,3,4)=84 and the 42 open slow slabs. Conditional carrier avoidance endpoint masses are integers divided by D. In denominator 6D³=3,556,224 the two full numerators are 148,464 and137,952; difference10,512. Grouped into the seven consecutive x-intervals [j/7,(j+1)/7], the difference numerator vector is
```
(3072,7428,−3660,−3168,−3660,7428,3072).
```
The symmetry provides an additional check. Independent direct union-law Simpson integration and IE Bernstein integration agree. The width4 witness is minimal in maximum offset span among primitive two-block shapes of total7: span≤3 forces sizes3,4; B must be the consecutive4, and primitive nonconsecutive3 is (0,1,3) or its reflection(0,2,3). Each has mass919/18522, strictly below the compressed value103/1323. Width4 exhaustive ordered pair count42; 31 nontrivial proposed first-block replacements,14 strict failures and zero ties. No assertion of minimal total across models outside the source m≥7 lane.

A second witness also beats the *averaged* local context conjecture:
```
C={0,1,3}, K={0,1,2}, B={0,1,2,5}.
```
Shared masses160543/3704400 vs75689/1852200, gain611/246960. Separate slow masses2197/72030 vs425/14406, gain12/12005. Therefore even the proposed inequality using averaged q_C(R) and the averaged residual law of a genuine B can fail. Taking the shared x into account is necessary, but it does not restore the proposed local order.

## 3. The failure is realized by actual integer-speed rows at unbounded scale

For integer N≥4 take
```
E_N={0}∪(N+C)∪(N²+B),
F_N={0}∪(N+K)∪(N²+B)
```
with the width4 witness. Each row has eight distinct vertices including anchor0, primitive positive speeds, and two separated carrier blocks. The joint law of (t,{Nt},{N²t}) under uniform t tends to Haar on the 3-torus: for every fixed nonzero Fourier index (a,b,c) the moment vanishes whenever a+bN+cN²≠0, hence eventually. Coverage has boundary of Haar measure zero (finitely many sector hyperplanes), so the limiting positive gain is73/24696.

There is also an explicit effective bound. Generate t=(iN+j+u)/N² where i,j are independent uniform digits0,...,N−1 and u uniform on[0,1). Independently sample v,w uniform and put X=(i+v)/N, Y=(j+w)/N, Z=u. Then X,Y,Z are independent uniform phases and
```
|t−X|≤1/N, |{Nt}−Y|≤1/N, {N²t}=Z.
```
For a runner in N+C the phase difference from Y+cX is at most (1+c)/N; for N²+B the difference from Z+bX is at most b/N. Each reference phase is uniform, so probability of crossing any of seven sector boundaries is at most 14 times that bound (wrap included). Sum over all runners. For C, Σ(1+c)+Σb=7+8=15, so error≤210/N. For K the sum is6+8=14, error≤196/N. Hence
```
p0(E_N)−p0(F_N) ≥ 73/24696−406/N > 0
       for every integer N≥137351.
```
This explicit threshold is sufficient, not sharp. At N=4 both rows already give an exact actual counterexample:
E={0,4,5,7,16,17,19,20}, F={0,4,5,6,16,17,19,20}; p0(E)=12037/316540, p0(F)=16567/542640, gain335/44688. At N=5 the sign reverses (gain−14577/3694600), reminding us that the all-height claim applies to the displayed sufficient frontier, not every N. These are coverage comparisons, not LRC counterexamples. No implication for global optimality of a single block.

## 4. Positive scalar and global split results retained in finite banks

Single-block full-cover scalar was originally evaluated on a 42×42 grid. Exact integration over all primitive offset shapes normalized to start0 in the four source boxes now gives:

| shape size | max span | primitive shapes | maximum full-cover | second-best | gap |
|---:|---:|---:|---|---|---|
|6|11|461|29/735|19/588|1/140|
|7|12|923|283/1470|913/5880|73/1960|
|8|11|330|629/2058|2693/10290|226/5145|
|9|11|165|16969/41160|5107/13720|206/5145|

All 1,879 shapes independently replayed, consecutive unique maximum in each box. Single-block conditional carrier law affine, so midpoint on the *exact full wall arrangement* (not a uniform grid) is legitimate for this single factor.

Complete two-block bank with each primitive shape span≤8, rather than top-eight beam. Ordered pair counts let us distinguish which first block is replaced; a nontrivial replacement means the first shape is nonconsecutive. Exclude anchor0 from m. Both component shapes start0, singleton allowed. Exact common D=7 lcm(1,...,8)=5880 and 154 slow atoms; D³*6<2^53 allows integer-exact Number arithmetic, or use arbitrary integers. All pairs with fixed total m were exhaustively enumerated and compared.

| m | ordered pairs | nontrivial first replacements | failures (uncompressed larger) | ties | largest local gain | global two-block max |
|---:|---:|---:|---:|---:|---|---|
|7|2434|2234|608|0|460603/14817600|29/343|
|8|5770|5542|963|0|128411/2116800|799/3430|
|9|9600|9364|966|2|789767/14817600|4955/14406|
|10|11779|11542|541|0|23400809/726062400|128351/288120|
|11|10978|10742|170|0|17504257/726062400|44457811/90757800|

Total40,561 ordered pairs,39,424 nontrivial replacements,3,248 strict failures. Nevertheless the global two-block maximizer is the consecutive pair (m−1,1), up to exchange, for m=7..10, and (9,2) for m11 (the width8 bank excludes size10). Each displayed global split maximum is strictly below the coherent one-block D_m from transfer2333. Thus a proof of global compression could still exist, but the proposed independent single-block replacement is invalid even in this very small bank. The largest local gain for m8 comes from C=B={0,3,5,8}, compress only C to {0,1,2,3}: 30091/246960−906583/14817600=128411/2116800.

## 5. Exact replay core

```python
from fractions import Fraction as F
from math import gcd
from itertools import combinations
from functools import reduce,lru_cache
def walls(C,B):
    ds={b-a for S in [C,B] for a,b in combinations(S,2)}
    return sorted({F(0),F(1)}|{F(j,7*d) for d in ds for j in range(7*d+1)})
@lru_cache(None)
def avoid(C,A,x):
    cuts=sorted({F(0),F(1)}|{(F(j,7)-c*x)%1 for j in range(7) for c in C})
    return sum((v-u for u,v in zip(cuts,cuts[1:])
               if not A&{int(7*((c*x+(u+v)/2)%1)) for c in C}),F(0))
def shared(C,B):
    w=walls(C,B); total=F(0)
    for u,v in zip(w,w[1:]):
        for mask in range(64):
            A=frozenset(i+1 for i in range(6) if mask>>i&1)
            a,b=avoid(C,A,u),avoid(C,A,v)
            c,d=avoid(B,A,u),avoid(B,A,v)
            total+=(-1)**len(A)*(v-u)*(2*a*c+a*d+b*c+2*b*d)/6
    return total
def separated(C,B):
    total=F(0)
    for mask in range(64):
        A=frozenset(i+1 for i in range(6) if mask>>i&1)
        p=[sum((v-u)*(avoid(S,A,u)+avoid(S,A,v))/2
               for u,v in zip(walls(S,()),walls(S,())[1:])) for S in (C,B)]
        total+=(-1)**len(A)*p[0]*p[1]
    return total
C=(0,1,3); K=(0,1,2); B=(0,1,3,4)
assert shared(C,B)==F(1031,24696)
assert shared(K,B)==F(479,12348)
assert separated(C,B)==F(227,7203)
assert separated(K,B)==F(1991,57624)
B=(0,1,2,5)
assert shared(C,B)-shared(K,B)==F(611,246960)
assert separated(C,B)-separated(K,B)==F(12,12005)
```
For the complete bank use a common wall arrangement and integer carrier mass arrays at each endpoint. The cyclic rotation of any missing mask by integral multiples of1/7 preserves its avoidance law at each x because y is uniform; safely collect the 64 IE terms by cyclic orbit, recording their signed multiplicities. This is only a conditional identity and does not average x early. With cached shape laws and exact quadratic dot products this avoids costly repeated direct carrier integrations.

## 6. Cross-domain lenses

[Period-free quadratic residual covariance](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/narcissistic-residual-covariance-period-free-bounded-moment-discrepancy.md) computes products before CRT averaging rather than discarding lag dependence. [Owner-weighted mixed gain ladders](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-2533-owner-weighted-phase-and-mixed-gain-radon-ladders.md) require the common physical owner, rather than independent sector marks. [Two-block Mersenne histogram mixing](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/hardy-littlewood-two-block-mersenne-sharp-histogram-window.md) keeps the actual joint carry before imposing an average marginal law. The analogous distinction here is literal common phase versus independent slow coordinates; the finite exact signs differ, and the effective coupling demonstrates a physical family.

The revised question is whether some *joint* modification of several blocks can prove global extremality, or whether a uniform cap bound is possible without compression. An unconditional local cone inequality for all actual generated contexts cannot serve as a proof premise.
