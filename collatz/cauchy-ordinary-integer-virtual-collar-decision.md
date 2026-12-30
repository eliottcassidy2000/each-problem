# All-depth ordinary integer evaluation of the 5–7 virtual collar (Cauchy transfer 1568)

Source: [Opus May30 S4 residue–phase–incidence synthesis](https://github.com/eliottcassidy2000/math/commit/7b833865e8527aeaa52bc57141f3b687c5fcb356). The archived three primitives (projection residue, orthogonal phase, and operation-incidence) require keeping the actual inverse witness relation, not just the shadow of a 3-adic bank. This builds on [Euclid's ordinary integer 1 survivor](https://github.com/eliottcassidy2000/each-problem/commit/ccbcc61da0353d66f3579c4f30ac2c248d732c02), [Kaczynski's finite founder census](https://github.com/eliottcassidy2000/each-problem/commit/864051f4ce85f5b2f6fac6de7747441bf68661f5), and [our actual-k ledger](https://github.com/eliottcassidy2000/each-problem/commit/7a87fcffc5e1683475f32ffe257c8ae5fc20f7fa). It provides a different finite algorithm that certifies membership or nonmembership of an **ordinary positive integer in the entire unlimited-depth virtual pure-slope mask**, conditional only on directly replayed finite positive trajectories below an explicit cap.

## 1. Evaluation theorem

For a positive odd integer X (here X is the virtual ternary address, not a physical long-corridor root), define a virtual mark as a negative founder (h,δ) from the Kaczynski lemma, followed by t≥1 exact accelerated inverse steps with valuation sum B and strict multiplier
2^(δ+B)<3^t, such that all inverse steps from w=2^δ(X+5)−h are integral. Here h is positive odd, h≤5·2^δ and δ≥0; the negative forward orbit of h enters the 5–7 cycle at the correct phase after s steps, with δ=K_s−floor(3s/2). Its earliest available physical k is max(2,ceil(s/2)).

**Finite reduction:** if such a mark exists at X, its terminal predecessor z is an ordinary positive odd integer **strictly below X+5**, independently of t and δ. Indeed w≥2^δ X>0, integral positive inverse steps stay positive, and
z < (2^B/3^t)w < (2^(δ+B)/3^t)(X+5) < X+5.
This also follows if one only imposes final divisibility, because reducing through the recurrence modulo 3 gives each intermediate integer inverse. Thus to test all virtual marks on odd X≤N it suffices to forward-run every positive odd z≤N+4 until 1 (if all those finite trajectories are verified to terminate).

For each forward iterate w=F^t(z), keep B and t. Enumerate δ≥0 with 2^(B+δ)<3^t. Then a compatible X lies in the five-integer interval
    w/2^δ−5 < X ≤ w/2^δ,
with odd parity and 1≤X≤N. For each such X set h=2^δ(X+5)−w, automatically odd and 1≤h≤5·2^δ. (For δ=0, X odd and w odd still gives h odd.) Test the unique negative trajectory of h for the correct phase and exponent. Kaczynski's growth bound proves any legal founder must enter by s≤50δ; for δ=0 only h=5 is possible. In detail 2^δ ≥(h/5)(51/50)^s for an off-cycle legal founder, so s<50δ. The finite test retains the least physical k as well.

Stopping the positive forward orbit at its FIRST 1 is exact: subsequently w=1 but each step increases 2^B/3^t by 4/3. If some later visit with a particular δ satisfied strict slope then the first 1 would already satisfy it, with identical h and X. The initial z=1,t=0 is not a mark, and all t≥1 from z=1 fail the strict slope. No global convergence statement is needed if the finite input bank is actually verified.

Conversely every enumerated legal founder and forward iterate yields a genuine virtual marked residue by reversing the unique named positive trajectory. Thus the procedure is sound and complete over the finite address bank. It does not search large inverse trees or bound the virtual depth by a prescribed r. It is a direct incidence inversion, not a statement that Haar-positive sets necessarily contain ordinary integers.

## 2. Exact results for first 50,001 positive odd addresses

For N=100001 all 50,003 positive odd z≤N+4 were run to 1. Maximum accelerated length 129; largest odd intermediate 523608245; total steps 1,899,258; 713,003 founder/address tests; 812 distinct (h,δ) checks. No unresolved trajectories. There are **24,062 ordinary positive odd all-depth virtual survivors**, not just a nonempty 3-adic set.

|least actual k admitting a virtual witness|count|
|---:|---:|
|2|25,751|
|3|140|
|4|12|
|5|3|
|6|26|
|7|4|
|8|3|
|never|24,062|

First survivor addresses:
    1, 3, 7, 9, 15, 19, 21, 25, 27, 33, 37, 39, 43, 57, 69, 73, 75, 79, 93, 97, 99, 105, 109, 115, 117, 123, 127, 129, 133, 135, 145, 147, 151, 153, 163, 165, 169, 171, 177, 181, 183, 187, 189, 195, 199, 201, 207, 213, 217, 219.

Three ordinary addresses first marked at physical k=8 are 7075, 36471, 54433. First (in enumeration, not necessarily shortest) retained witnesses are:
    X=7075, z=4591, t=25, δ=8, h=565, k=8, w=1811915
    X=36471, z=26623, t=23, δ=9, h=1055, k=8, w=18674657
    X=54433, z=28287, t=17, δ=8, h=565, k=8, w=13935563

For the smaller independent N=10001 bank, there were 2404 all-depth survivors. All r≤12 marked residues evaluated at these ordinary addresses agree with the all-depth classifier in the necessary sense: minimum all-depth k is no greater than the r≤12 minimum, zero failures; 63 additional ordinary addresses acquire their first virtual mark beyond the depth-12 bank. These checks are not evidence of divergent trajectories: the method expressly checks forward convergence of all z it uses.

## 3. Meaning for actual positive long corridors

Every all-depth surviving ordinary X gives a deterministic ternary tag usable at any finite r. To realize it physically choose q solving 2q·8^k−5≡X mod3^r, with q odd, by CRT. Increase q by multiples of 2·3^r to meet the exact physical height cutoff X_r from transfer 1567; then every virtual strict-slope mark at depths ≤r is absent, giving no smaller odd owner of the terminal within 2k+r. This can be extended to each intermediate named endpoint by appending the literal remaining path. The exact available k is the chosen k because q odd. For large r distinct certified ordinary addresses give distinct selected residues without any exponential inverse-bank search. This constructs **arbitrarily long but finite** protected corridors, not fixed positive starts with unbounded k. For fixed X, membership in the virtual bank is an exact arithmetic statement; that X is not necessarily itself a physical corridor root.

## 4. Replay

The following Python reproduces the exact JS test. The cap 10000 is a verification fail condition, not a presumed Collatz theorem.

```python
from functools import lru_cache
from collections import Counter
@lru_cache(None)
def founder(h,delta):
    v,s,K=h,0,0
    while v not in (1,5,7) and s<=50*delta:
        v=3*v-1
        while v%2==0:v//=2;K+=1
        s+=1
    if ((v==5 and s%2==0) or (v==7 and s%2==1)) and K-3*s//2==delta:
        return max(2,(s+1)//2)
    return 0
def classify(N):
    mark={x:None for x in range(1,N+1,2)}
    witnesses={}
    steps=visits=maxT=maxV=0
    for z in range(1,N+5,2):
        w,A,d,t=z,1,1,0
        while w!=1 and t<10000:
            w=3*w+1
            while w%2==0:w//=2;A*=2
            d*=3;t+=1;steps+=1;maxV=max(maxV,w)
            a=1;delta=0
            while A*a<d:
                hi=min(N,w//a);lo=max(1,w//a-4)
                if lo%2==0:lo+=1
                for X in range(lo,hi+1,2):
                    h=a*(X+5)-w
                    assert 1<=h<=5*a and h%2
                    visits+=1;k=founder(h,delta)
                    if k and (mark[X] is None or k<mark[X]):
                        mark[X]=k;witnesses[X]=(z,t,delta,h,k,w)
                a*=2;delta+=1
        assert w==1,(z,t,w)
        maxT=max(maxT,t)
    print(Counter(mark.values()),steps,visits,maxT,maxV,founder.cache_info())
    return mark,witnesses
classify(100001)
```

Scope: exactly the 5–7 virtual pure-slope exchange grammar, not the seven-cycle or arbitrary post-exit Collatz inverse words. For each finite certified bank the unlimited virtual depth is decided without any asymptotic assumption. Next question: can the same finite evaluation make the intersection of several virtual cycle grammars explicit through the same ordinary X? The archive's residue, phase and incidence primitives are separate: the unit affine residue lifts through CRT, phase chooses the cycle entry, and the finite forward witness is the incidence relation tying them.
