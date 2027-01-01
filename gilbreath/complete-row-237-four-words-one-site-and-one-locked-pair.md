# Row 237 has exactly four possible words: a single site and a locked pair

**Finite computer-assisted result.** Use the [full 2²⁴ tape](https://github.com/eliottcassidy2000/each-problem/commit/808fe2a16b3b4e26c73ed1298f57ef51e452c68a): positive half-gaps from 3, preserving each parity and least power-of-two ceiling, avoiding multiples of 3,5,7,17,53 at the running endpoints except equality. Use right indices i with the first source gap at 0. H_d(i) is the d-th iterated adjacent absolute difference in half-gap units.

Let B be the row-237 binary parity word obtained by 237 XOR steps on the observed parities. Put

    a=10655497,    b=11911924.

The complete image of the admissible input family at row 237 is

    B + 2u e_a + 2v (e_b+e_(b+1)),      (u,v) in {0,1}².

The actual consecutive primes give (1,0). Both choices are independent in the sense of realizability, **not** stochastic independence. All four are still possible if the last endpoint is pinned to 310248343. Row 238 is already unique, so no later-row measurements can distinguish the four inputs in this display.

Hence exactly two binary reads suffice and are necessary for the row. Alternatively just the **row sum modulo five** determines it: subtract the known parity-word sum and decode 0,2,4,6 modulo five. Five is the smallest modulus for the unweighted sum, since modulo four the pair disappears and smaller alphabets cannot distinguish four cases.

## Upper bound: only two previous blocks could contribute

The deep-row certificate records the maximum depth at which any nonbinary value was emitted, not just an assertion that depth 238 passed. Its [left half](https://github.com/eliottcassidy2000/each-problem/commit/808fe2a16b3b4e26c73ed1298f57ef51e452c68a), [next 2²¹ indices](https://github.com/eliottcassidy2000/each-problem/commit/8d168c7ed15abea4691470d32b0724bc06dd5ebb), [central flanks](https://github.com/eliottcassidy2000/each-problem/commit/71c5dde189efee4d9aeb9658d580caf5227cc6e9), [central core](https://github.com/eliottcassidy2000/each-problem/commit/fb9165ea5735ebff4ba00ec7b8532b25fa14f5c5) and [remaining right interval](https://github.com/eliottcassidy2000/each-problem/commit/3cd91457bcb2a28a87a2c65f1bb1096ad917dc0e) had only two test blocks attaining 237. The initial site i=237 was checked by the early diagonal test. All other blocks had smaller maxima including the recorded partial prefixes and their overlapping restarts.

Rerun each of these two blocks separately using the [same suffix code](https://github.com/eliottcassidy2000/each-problem/commit/dff216540f9d9473ed107869e63025f5cba735f2) with G=94605, assertions on and original table sizes. Before the d==D test inside emit, just after updating high, insert the following, replacing R0 by that run's literal lower endpoint.

~~~cpp
if (d==237 && z>1 && date59>238) {
    static int last=-1;
    if (last!=date59) {
        cerr<<"DEEP "<<R0-238+date59-1<<" "<<z<<endl;
        last=date59;
    }
}
~~~

The date counts from one starting at the first warmup gap. An all-binary sentinel shortcut cannot skip a nonbinary descendant, and a cached result for the same date and full key has already had its first evaluation. Thus this reports every affected position once; it does **not** need to collect all values there. The complete DEEP reports and PASS totals were

~~~
DEEP 10655497 2
PASS 10485760 10747904 237 10655497 2639364 396779923 298857000
DEEP 11911924 2
DEEP 11911925 2
PASS 11796480 12058624 237 11911924 930455 326001593 259978712
~~~

At all other positions the binary value must be the known parity since absolute differences reduce to XOR. The three named positions are even by direct evaluation below. Depth 238 is binary, so adjacent values in row 237 differ by at most one. Each exception has a binary outer neighbor, so its value is 0 or 2. The two adjacent exceptions must agree. This proves the upper bound without assuming every free-entry history extends globally.

## Lower bound: two disjoint pinned splices

At the first interval, replace (20,27) by (24,23) starting at local gap 210. This moves just one endpoint, from 191913149 to 191913157. At the second interval change seven gaps in the nine-gap window 18…26 according to the code. Each splice preserves total span, all observations and every guard. Outside the chosen windows keep the actual consecutive primes. Their supports and test cones are disjoint. This gives four literal completions. The actual order-237 anomaly was [previously known](https://github.com/eliottcassidy2000/each-problem/commit/5bb4f6ae5e38324a38eeab085a62c4b3f8ca83ca); the new point is the **entire** feasible row and the second, coupled switch.

The replay uses trial division only in the two short intervals. Their endpoints correspond to p_(a−237),p_(a+1) and p_(b−237),p_(b+1) respectively in the odd sieve of the full certificate; here p₀=3. Including one gap before the cone and two after it gives the following row-237 windows (actual, switched):

    [1,2,1,0] → [1,0,1,0]
    [1,0,0,1] → [1,2,2,1].

~~~python
from math import isqrt,gcd
def trial(n):return all(n%p for p in range(3,isqrt(n)+1,2))
def obs(z):return (z%2,(z-1).bit_length())
def row(g,d):
 for _ in range(d):g=[abs(x-y) for x,y in zip(g,g[1:])]
 return g
def check(a,b,edits):
 P=[x for x in range(a,b+1,2) if trial(x)]
 assert P[0]==a and len(P)==239 and P[-1]==b
 l=a-2
 while not trial(l):l-=2
 n=b+2
 while not trial(n):n+=2
 r=n+2
 while not trial(r):r+=2
 P=[l]+P+[n,r]
 g=[(y-x)//2 for x,y in zip(P,P[1:])]
 h=g.copy()
 for j,d in edits.items():h[j+1]=d
 x=l
 for v in h:
  x+=2*v
  assert v>0 and gcd(x,94605)==1
 assert list(map(obs,h))==list(map(obs,g)) and x==r
 return row(g,237),row(h,237)
print(check(191909149,191913703,{210:24,211:23}))
print(check(215949031,215953607,{18:24,19:6,20:15,21:114,24:12,25:6,26:9}))
~~~

This is a statement about the stated finite masked inputs, not about other prime lists or the infinite Gilbreath conjecture.
