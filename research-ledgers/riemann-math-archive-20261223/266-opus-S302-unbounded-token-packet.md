# Rotation 266 — opus S302: an unbounded eight-owner blocking run

Source: [THM-779, archived S302](https://github.com/eliottcassidy2000/math/commit/769a4a33728def6509696f25cc85f8ca06bea4e7). Its integer token criterion is correct. Its observed ceiling 5 was a finite census, and the proposed unconditional exit bound is **false**, even counting switches rather than repeated-owner walls.

## 1. Exact synchronized packet

Use the source coordinate x: the physical times are (x+k)/7, k in Z/7, for core speeds 7P. At width 1/14 a unit exception w blocks the unique sheet
k_w(x)=-w^{-1} round(wx) mod 7, except at a half-integer wx, when it blocks none.

For an arbitrary positive A=1 mod 7 set
`w_i=A+42i, i=0,...,7,quad x_0=1/7.`
Here every w_i is 1 mod 7 and the initial token is
`k_i(x_0)=-floor(A/7)-6i = k_0+i mod 7.`
Thus tokens 0 and 7 coincide, and all other buckets occur once. Every wall decrements the token of its owner by one. In round j>=0 the eight wall locations are precisely

`x_{j,i}=x_0+(j+5/14)/(A+42i).`

They occur in descending i, 7,6,...,0. Consecutive complete rounds are strictly separated iff 294(j+5/14)<A. The first owner 7 carries the duplicate; after decrementing it becomes coincident with owner 6. This repeats through owner 0; after the round every token has decremented once and the same pattern recurs. At every wall its seven stationary tokens form a rainbow, hence all seven sheets really are strictly blocked at the wall as well as on either side. The boundary wall itself does not contribute a token.

For A>=301 all rounds whose FIRST wall lies in [x_0,x_0+1/600] meet the strict separation test, since j+5/14 <= (A+294)/600 and 294(A+294)/600 < A. Hence that entire fixed interval is blocked. Its wall count grows linearly with A, every consecutive owner differs, and there are no simultaneous walls. This is not a large finite random coincidence: it is an exact indefinitely scalable packet.

More generally for odd prime p replace 42 by p(p-1), take p+1 owners, A=1 mod p, x_0=1/p and wall offset j+1/2-1/p. The order condition is p²(p-1)(j+1/2-1/p)<A. The decreasing owner order again moves the duplicate one bucket at a time.

## 2. The same obstruction on an entire longest core-safe component

Let L=lcm(1,...,14)=360360 and P={1,2,3,4,L}. Then the closed interval
J=[1/7+1/(14L), 1/7+13/(14L)]
is a complete component of G_P={x: ||px||>=1/14 for all p in P} (here p denotes a core speed). The L-runner restricts any connected component to length <=6/(7L); the four small speeds stay safe throughout J, so J attains that bound. It is wholly contained in the blocked interval above. The 13-speed family V=7P union W is primitive, consists of distinct positive integers, and is divisor-covering for every modulus 2,...,14 because 7L is a member. J contains sum_i (w_i |J|+O(1)) walls, all individually covered. A grows without bound while J and the core are fixed.

Thus neither a uniform absolute wall cap, a uniform owner-switch cap, nor a rule that any longest component with many walls must be pierced can be valid. This does NOT assert all longest components fail, nor that all of G_P is blocked, nor a counterexample to Lonely Runner. One must exploit **which** core-safe components fall in the synchronized packet, or find a distinct arithmetic witness elsewhere.

Direct rational replay (below) checks strict coverage of every physical sheet at each endpoint, wall, and intervening midpoint; owner ordering is checked as well.

|A|walls in J|sheet checks|
|---:|---:|---:|
|700001|16|245|
|7000001|128|1813|
|70000001|1336|18725|

## 3. Exact word-only consistency compiler

For a prescribed owner word i_j with nonzero steps delta_i on F_7, let S_j=sum_{h<j} delta_{i_h} and N_i(j)=#{h<j:i_h=i}. Fix initial double position d. At every wall the active owner has to occupy d+S_j immediately before moving. Hence its initial token must be d+S_j-N_i(j)delta_i. This is necessary and sufficient if (a) every occurrence of each active owner gives the same prescribed initial token, and (b) initial prescribed occupancies never exceed one per bucket, two at d. Fill the residual capacities with inactive owners, in (number inactive)!/product(residual capacity!) ways. Induction proves sufficiency. In particular the sum of steps by OTHER owners between consecutive appearances of one owner must vanish mod 7. For the repeated eight-owner permutation with all steps -1, seven other increments sum to zero, exactly explaining the synchronized packet. This compiler certifies word feasibility only; physically realized wall times require separate arithmetic, supplied in sections 1–2.

## 4. Cross-archive lenses and next questions

* [Fibonacci interleaving](https://github.com/eliottcassidy2000/math/commit/3612d9a5f86e055287509f89760611480fceb34e): the point to transfer is keeping ordered strands separate before mixing; the archive's prose reverses the actual even/odd reflection signs (F_{-n}=(-1)^{n+1}F_n). Our eight strands are synchronized clocks, not independent draws.
* [Interleaved staircase binary grid](https://github.com/eliottcassidy2000/math/commit/1038f495ca33ed0db1723e4d891c3cbdbbc130fd): its paired score sum does not depend on the within-pair bit. Here the total number of tokens is invariant while the named duplicate moves; preserve the order of contacts.
* [Near-equal band audit](https://github.com/eliottcassidy2000/math/commit/04aecb17f19675d4dcad7762941213d520d3d949): arithmetic denominator bands and analytic drift are different tools. Ask whether a component escaping a packet admits a bounded-denominator witness; the archived finite test is not a universal theorem.
* Peer [adaptive ballot continuation](https://github.com/eliottcassidy2000/each-problem/commit/3455bd8d90f721e5c85503f11caf45ed47906056) weights transcript errors by reference leaf mass. A rare synchronized path cannot be ruled out by typical leaf mass; our exact one is a boundary test for that distinction, not a contradiction of their conditional Collatz theorem.
* Consulted abstract-structures (reversible maps/marked information), numerology (7 and 8 are sheet/owner counts, not proof by numerical coincidence), translations (keep actual equivalence distinct from heuristic). The token walk translates full sheet blocking exactly, but the finite census does not transfer to global existence. The new question is whether all large packets force many unblocked components elsewhere, or whether one can quantify their maximal covered **phase length** rather than wall count.

## Exact replay
```python
from fractions import Fraction as F
from math import lcm,gcd
def floor(x):return x.numerator//x.denominator
def dist(x):return abs(x-floor(x+F(1,2)))
def replay(p,A,L):
    assert A%p==1
    W=[A+p*(p-1)*i for i in range(p+1)]
    P=[1,2,3,4,L]
    x0=F(1,p); lo=x0+F(1,2*p*L); hi=x0+F(2*p-1,2*p*L)
    assert L%p==0 and all(dist(v*lo)>=F(1,2*p) and dist(v*hi)>=F(1,2*p) for v in P)
    # Small core phases do not cross even one integer inside J.
    assert all(floor(v*lo)==floor(v*hi) for v in P[:-1])
    assert gcd(*[p*v for v in P],*W)==1
    assert all(any(v%d==0 for v in [p*v for v in P]+W) for d in range(2,2*p+1))
    walls=sorted((F(2*k+1,2*w),i) for i,w in enumerate(W) for k in range(floor(w*lo-F(1,2))-1,floor(w*hi-F(1,2))+2) if lo<=F(2*k+1,2*w)<=hi)
    assert all(x<y and i!=j for (x,i),(y,j) in zip(walls,walls[1:]))
    knots=sorted({lo,hi,*[x for x,i in walls]})
    tests=knots+[(a+b)/2 for a,b in zip(knots,knots[1:])]
    for x in tests:
        for k in range(p):
            assert any(dist(w*(x+k)/p)<F(1,2*p) for w in W),(p,A,x,k)
    return len(walls),len(tests)*p
for A in [700001,7000001,70000001]:
    print(7,A,replay(7,A,lcm(*range(1,15))))
```
