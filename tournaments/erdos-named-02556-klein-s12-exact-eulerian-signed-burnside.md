# Klein S12: an exact signed Eulerian Burnside law

Source: [Klein S12](https://github.com/eliottcassidy2000/math/commit/4d3ad2a191d85424c66cc0519e9b649f86a9a397), HYP-3591. The source distinguishes three notions of evenness but only checks the sandwich through seven vertices; its claims of three-way equality at n=3 contradict its own table. Here is a closed fixed-space formula, a fourth enumerator, and an all-order sandwich proof. Original Royle et al. equinumerosity: https://doi.org/10.1007/s10801-022-01197-0 (also https://arxiv.org/abs/2204.01947). We are not claiming a natural bijection between tournaments and Royle-even graphs.

## Marked edge orbits

Given a permutation with cycle lengths l_1,...,l_c, put
E=sum floor(l_i/2)+sum_{i<j} gcd(l_i,l_j),
r=c-1[at least one l_i odd].
The binary graph fixed by the permutation has E independent edge-orbit bits. Its degree-parity image consists exactly of constant-on-cycle vectors with the sum of the odd-cycle coordinates zero, hence has rank r.

Proof: Within a cycle of odd length, every distance orbit has degree two, and within an even cycle only the antipodal orbit has degree one, furnishing its own unit vector. Across cycles of lengths a,b there are gcd(a,b) orbits, each with local degrees b/gcd(a,b),a/gcd(a,b). If their 2-adic valuations agree, this gives the sum of the two units. Otherwise it gives just the unit belonging to the higher valuation. Odd cycles thus supply the hyperplane spanned by all pairs; even cycles supply unit pivots. This proves the image and rank without a matrix elimination. For any admissible parity vector there are exactly 2^(E-r) fixed graphs, including the zero boundary.

## Orientation reversal: a fourth count

Royle-even means that all graph automorphisms reverse an even number of edge orientations. The sign character of a fixed edge set under this permutation is the XOR of its selected antipodal orbits in even vertex cycles. Indeed any edge orbit can be oriented consistently unless its return interchanges the endpoints, which is precisely the antipodal case; changing the initial orientation cannot alter the parity.

On the Eulerian fixed subspace, eliminate all antipodal bits using the unit pivots above. The resulting sign character is the XOR of exactly the cross-cycle edge-orbit bits with unequal 2-adic valuations. An equal-valuation cross orbit contributes either zero or two to the total even-cycle parity; an unequal-valuation orbit contributes one. Every remaining cross-cycle bit with unequal valuations is free: odds impose only the equal-valuation cross-odd constraints, and even pivots absorb the rest. Therefore the sign is trivial exactly when ALL cycle lengths have the same 2-adic valuation. Otherwise it is balanced.

Let z_lambda=prod_a a^(m_a)m_a!, where m_a is the multiplicity of part a in lambda. Write G,T,U,V for #unlabelled all graphs, tournaments, Eulerian graphs, and graphs both Eulerian and Royle-even, respectively. Then over partitions lambda of n,

- G=sum 2^E/z_lambda;
- T=sum_{all parts odd} 2^E/z_lambda;
- U=sum 2^(E-r)/z_lambda;
- V=sum_{all parts have same v2} 2^(E-r)/z_lambda.

For the last identity take the signed permutation representation on oriented-edge exterior monomials indexed by Eulerian graphs. On each graph orbit its invariant subspace has dimension one if the stabilizer sign is trivial, zero otherwise; averaging its character gives the stated sum. Thus V is a true intersection count rather than U or T. At n=3, G=4, T=U=2, V=1: the triangle is Eulerian but not Royle-even and the empty graph is both. A genus or cusp-space identification does not follow from a graph count. The named boundary space has dimension n-1 on labeled complete-graph edge bits, regardless of modular genus.

## All-order sandwich

T<=G termwise, strictly at n>=2 (e.g. the transposition term). To prove U<T for n>=4, use partition formula through 23; for n>=24 let M=n(n-1)/2. The identity contribution to n!U/2^M is 2^(1-n). A permutation with k moved vertices fixes as individual edges at most binom(n-k,2)+k/2, so at least k(n-(k+2)/2) edges are in nontrivial orbits; their count loses at least half that many independent bits. Thus its fixed-graph count divided by 2^M is <=2^(-k(2n-k-2)/4). There are at most n^k permutations with k moved vertices and k>=2. Hence
n! U / 2^M <= 2^(1-n) + sum_{k=2}^n (n 2^(-(n-2)/4))^k.
For n>=24 the ratio decreases with n and is <9/16 at 24. This gives <=2^(1-n)+81/112<1; the identity alone gives n! T/2^M>=1. Together with the exact finite replay this proves equality U=T only at n=1,2,3 (positive orders). Three-way equality holds only at n=1, not n=3.

## Exact partition replay (G,T,U,V)

1 1 1 1 1
2 2 1 1 1
3 4 2 2 1
4 11 4 3 2
5 34 12 7 2
6 156 56 16 6
7 1044 456 54 12
8 12346 6880 243 79
9 274668 191536 2038 792
10 12005168 9733056 33120 19576
11 1018997864 903753248 1182004 886288
12 165091172592 154108311168 87723296 75369960
13 50502031367952 48542114686912 12886193064 11856006240
14 29054155657235488 28401423719122304 3633057074584 3467430423264
15 31426485969804308768 31021002160355166848 1944000150734320 1893448825054528
16 64001015704527557894928 63530415842308265100288 1967881448329407496 1938818712501985736
17 245935864153532932683719776 244912778438520759443245824 3768516017219786199856 3737086626658278741376
18 1787577725145611700547878190848 1783398846284777975419600287232 13670271807937483065795200 13606268915761294708760704
19 24637809253125004524383007491432768 24605641171260376770598003978281472 94109042015724412679233018144 93863103860384959101157737728
20 645490122795799841856164638490742749440 645022068557873570931850526424042500096 1232069666043220685614640133362240 1230282083054396291607544617566336
21 32220272899808983433502244253755283616097664 32207364031661175384456332260036660040346624 30739974599837035594494908346443726272 30715336767841694461469668286314707456
22 3070846483094144300637568517187105410586657814272 3070169883150468336193188889176239554269865953280 1464616584892951614637834432454928487321792 1463971094585112516418153008833022677677568
23 559946939699792080597976380819462179812276348458981632 559879382429394075397997876821117309031348506639435776 133517867425328719965824261177376949378463724928 133485647149587504732504638397835125258304035840
24 195704906302078447922174862416726256004122075267063365754368 195692027657521876084316842660833482785173437775365039898624 23331378450474334173960358458324497256118170821672192 23328307603908700226240548140162527057954678283216640

Independent explicit orbit-vector binary elimination agreed on 914 cycle types through n=16, testing both rank and whether appending the orientation-sign row increases rank. The following standalone Python calculates the counts and checks the finite portion of the sandwich.

```python
from math import gcd,factorial,prod
from collections import Counter
def partitions(n,lo=1):
    if not n:
        yield ()
    else:
        for a in range(lo,n+1):
            for tail in partitions(n-a,a):
                yield (a,)+tail
def count(n):
    f=factorial(n); out=[0]*4
    for l in partitions(n):
        z=prod(a**m*factorial(m) for a,m in Counter(l).items())
        W=f//z
        E=sum(a//2 for a in l)+sum(gcd(a,b) for i,a in enumerate(l) for b in l[:i])
        r=len(l)-int(any(a%2 for a in l))
        u=2**(E-r)
        a=(2**E,int(all(a%2 for a in l))*2**E,u,int(len({a&-a for a in l})==1)*u)
        out=[x+W*y for x,y in zip(out,a)]
    assert all(x%f==0 for x in out)
    return [x//f for x in out]
for n in range(1,25):
    g,t,u,v=count(n)
    assert v<=min(t,u) and u<=t<=g
    assert (u==t)==(n<=3)
    print(n,g,t,u,v)
```

## Transfer boundary and further tests
- [Binary two-tiling integral separation](https://github.com/eliottcassidy2000/math/commit/80020bcc600c79db3303695133eefe03e1542849): distinguish the full marked parity image from its scalar dimension; the antipodal pivots are a literal named section.
- [Perpendicular boundary matching](https://github.com/eliottcassidy2000/math/commit/4ee030eb6cb0c4242770bc7bd41e41b7153c11f1): the reflected orbit's fixed port produces the unit pivot, not the same information as the winding carrier.
- [Strict binary matrix halves](https://github.com/eliottcassidy2000/math/commit/6d65d97821f7ddb5db7af8a7a290b295cbd0e5bd): orientation complement is different from arbitrary degree parity. Here the triangle gives the minimal intersection obstruction.
- [Peer cyclic norm-defect law](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09): both require remembering named group orbits before quotienting; our mixed-valuation character is not a homology norm claim.

Next: can one identify the orbit intersection by a direct bijective or recursive named lift, or give a sharp count of its complement inside Eulerian graphs? This is separate from the conjectural modular-genus floor and does not solve unrestricted Lonely Runner.
