# Positive Haar measure of heptagon inverse avoidance under the all-depth slope fence

**Scoped result.** At exact h=v3(q)=4 in x=2^(11k)q−17, the ternary-unit classes admitting some slope-fenced rescue, over every extra budget and every prefix, have normalized Haar measure <0.9871. Thus more than 1.29% of units are outside the entire slope-fenced bank. This does not prove any positive integer is outside it, does not handle slope>1 intercept rescues at unbounded depth, and does not prove or refute Collatz convergence.

Use the [peer's exponential tail](https://github.com/eliottcassidy2000/each-problem/commit/0deb8cba20bdfbc9f62771c5c885087c179caa87) and the negative shadow bookkeeping from the [fifth-digit classification](https://github.com/eliottcassidy2000/each-problem/commit/cc3ae5f598f94ea4281c9f7af0e4ee8a33b074f7). For each allowable shadow n,D, A0=2^D/81≥1, n<20 A0. All such odd n iterate under the odd 3n−1 map to the heptagon, with negative odd count surplus congruent to h mod7 and D determined by the first cycle entry. This is necessary even if an entry occurs after the reference has completed a lap: subtracting a lap from each trajectory preserves D. For D≤22 the finite upper limit is n≤1,035,630. Every odd n in this range reaches one of the three known cycles by literal iteration (maximum 209 odd steps; largest odd intermediate 30,240,178,255). The resulting shadow counts for D=8,...,22 are:
```
1,2,4,9,12,26,51,100,206,371,748,1466,2912,5634,11006.
```
D=7 has no candidate. For fixed r and D the number of positive words with 2^(D+E)<3^(h+r) is exactly binom(N,r), N=floor(log2(3^(h+r)))−D, by stars and bars. Each contributes at most one unit cylinder of Haar mass 3/(2·3^r). Sum these bounds for D≤22, 1≤r≤400. Exact common-denominator comparison gives <889/1000 (decimal about .88875803). No overlap or residue-unit improvement is even necessary.

For D≥23 the peer's weighted count applies with t=4/15 and λ=log2(15/4), β=3^(λ−1)·4/11. Summing over D and r≥1 gives
```
15 (2^23/81)^(1−λ)/(1−2t) · β/(1−β).
```
Since λ>19/10, λ<21/11 and β<99/100, this is <98/1000 by integer comparison. For D≤22 and r>400, the peer's uniform 1200(19/20)^400 bound is <2/10^6. Total <.987002, in particular <.9871. This is an upper bound on rescue union, so its complement has positive measure.

Exact replay (Python; only bounded integers; no negative Collatz conjecture used):
```python
from math import comb
C=[17,25,37,55,41,61,91]
F=[0,1,2,3,5,6,7]
counts=[0]*23
nmax=(20*2**22-1)//81
for n in range(1,nmax+1,2):
    u=n;t=E=0
    while u not in C and u not in (1,5,7):
        assert t<1000 and u<10**14
        u=3*u-1;t+=1
        while u%2==0:u//=2;E+=1
    if u not in C:continue
    j=C.index(u)
    if (t-j-4)%7:continue
    D=E-F[j]+11*((4-t+j)//7)
    if not 0<=D<=22:continue
    if 2**D<81 or n*81>=20*2**D:continue
    counts[D]+=1
assert counts==[0]*8+[1,2,4,9,12,26,51,100,206,371,748,1466,2912,5634,11006]
num=0
for D,c in enumerate(counts):
    if not c:continue
    for r in range(1,401):
        N=(3**(r+4)).bit_length()-1-D
        if N>=r:num+=c*comb(N,r)*3**(401-r)
assert 1000*num<889*2*3**400
assert 15**10>4**10*2**19
assert 15**11<4**11*2**21
assert 1089**11>400**11*3**10
assert (2**23)**9*(98*7)**10>81**9*(15*15*99*1000)**10
assert 1200*19**400*500000<20**400
```
The complementary set is closed in the ternary units because the rescue cylinders are open. Its positive Haar measure is not a statement about natural density of the infinite union, or the existence of an integer in that closed set.
