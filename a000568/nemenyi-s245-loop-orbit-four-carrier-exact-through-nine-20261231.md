# Pure loop-orbit expansion: marked 8-site and 6+3-site carriers

Source: [S245 and literal multi-edge census](https://github.com/eliottcassidy2000/math/commit/486441557cac784042019cbc59f26e6240c5402b). Its three-way decomposition is correct when corrected edge-orbit factors are used, but the Case B summand is C_(n-2)/2, not (n-2)!, as proved in S241. This transfer gives a separate expansion for actual unoriented self-loop edge orbits L_n (ordinary isomorphism, not converse merging).

Write C_k(c) for tournament isomorphism classes on k vertices with c named vertex colors; abbreviate C_k=C_k(2). Set both to zero for negative k and C_0(c)=1. Exact cycle index:
C_k(c)=sum over all-odd partitions lambda of k of 2^b(lambda)c^(number of parts)/z_lambda.

## Main theorem
For all n,
```
L_n = C_(n-2) + C_(n-4) + C_(n-6)
    + 4 C_(n-8) + 4 C_(n-9)(4) + R_n,
R_n >= 0, exact R_n=0 for n<=9,
R_n = O(n^17 * 2^(binom(n,2)-9n)/n!).
```
Here R_n is a residual loop-orbit count, distinct from the earlier reversal-fixed dart number. The summands count disjoint marked carriers; the last term with four named colors is not a binary-colored single module. The two fourth-scale carriers are comparable on the exponential scale; as n grows the 6+3 carrier has greater polynomial multiplicity. In particular the exact third-order ordinary loop correction is C_(n-6), not 2 C_(n-6).

### Marked-core classification
Use [S244](https://github.com/eliottcassidy2000/each-problem/commit/463602cff32482effe76164fac8ac6f2433118b2) and [S241](https://github.com/eliottcassidy2000/each-problem/commit/dc7b676088b9fa6bd1c839875c1e5882cecdacb4). A loop dart (T,e) has witness gT=T^e; g has one even site cycle and e is an antipodal coordinate. If g has even cycle length 2,4,8, kill all other odd cycles with a power congruent to 1 modulo the even length; full cycles of discrepancies cancel. If even length 6, all extra odd cycles coprime to 3 can similarly be removed. If exactly one additional length-3 cycle occurs and all other cycles have lengths coprime to 3, kill the others, preserving the 6 and 3 cycle transports. Thus through order 9 only pure 2,4,6,8 and 6+3 are needed.

A module is a set of sites that every outside site sees uniformly. Its unique least enlargement from {endpoints e} is obtained by repeatedly adjoining every distinguisher (outside site seeing two current members differently). Any module containing the pair contains the resulting closure, which is itself a module. For the pure 2/4/6/8 carriers, all outsiders see the carrier uniformly, so closure stays within it. The local replay below proves:
- Twins: closure size 2, precisely the reversible dart orbits C_(n-2). Each is already fixed by edit reversal.
- Non-twin pure 4: 8 patterns on four labeled sites with fixed e, closure size 4; each has exactly one four-cycle witness. Under the marked-pair stabilizer S2×S2, no nontrivial automorphism (an automorphism of a tournament has odd order). Hence 2 dart types, one unoriented loop type.
- Non-twin pure 6: 96 patterns, closure size 6, each has exactly one six-cycle witness. A marked stabilizer must centralize this witness, so is a power of it preserving the antipodal pair, either identity or the order-two half-turn. The latter is forbidden. Hence 96/(2*4!)=2 dart types, or one unoriented loop type. The other 48 pure-six patterns have twin endpoints and are counted only in the first carrier; their marked pair lies in an actual three-element arc orbit.
- Pure 8: 11,520 patterns, each unique eight-cycle witness. Half have first closure jump 2→8, half 2→4→8. Crucial: the latter do NOT have a uniform-outside 4-core. Thus closure uniquely recovers all eight sites. The same centralizer argument gives trivial marked stabilizer and 11520/(2*6!)=8 dart types, four unoriented loop types.

In each case the outside board has one named binary color per vertex indicating orientation to the actual carrier. Marked equivalences restrict to the carrier and the outside colored tournament, and all such equivalences extend. Reversal fixes every twin dart orbit, and no non-twin dart orbit by S241's twin criterion. Its action on the two (or eight) local dart types is free, leaving one (or four) loop types, independently of the outside board.

### New 6+3 carrier
Fix six sites containing e and three exceptional sites, with the indicated 6 and 3 permutation cycles; every outsider has a uniform profile to each block SEPARATELY. On the six sites the non-twin bank has 96 patterns as above, each fixed with unique 6-cycle witness; e's four differing-neighbor sites recover this set of six even if its whole outside profile is nonuniform. Cross-arcs between the two blocks are determined by 3 orbit bits. If all these bits agree, the six sites are a module and we already counted the pure-six carrier. Otherwise all three columns are nonconstant and all three exceptional sites are exactly the outside distinguishers of that six-set. Therefore the additional three-set is also uniquely recovered from (T,e). Binary choices for its internal directed 3-cycle orientation (2) and actual cycle direction (2), and the six nonconstant assignments of the three cross bits, give 96*2*2*6=2304 new internal patterns. Unique witness: the six-cycle direction is already fixed, and the cross bits not constant force the three-cycle direction. A marked automorphism centralizes that witness and preserves each of the two named sets; on six sites it is identity or the order-two half-turn, excluded by odd order, and on three the nonconstant cross-contacts exclude a nontrivial rotation. Therefore the marked action of size 2*4!*3! is free; there are 8 dart types, four unoriented loop types. For each remaining site there are four named colors recording its two separate orientations to the blocks. These outer colors are independent, with no interchange of marks allowed because the blocks have different sizes and are intrinsically reconstructed.

This carrier cannot overlap the pure-six case (its six-set is not a module), the pure-four or pure-eight case (the endpoint differing-neighbor counts in those latter carriers are respectively two and two or six, never four), or twins. All five counts are therefore disjoint ordinary orbit counts, exact at any n. At n≤9 no residual witness type is possible.

### Error control
For a residual loop dart EVERY witness has either an even site cycle of length≥10, or length six with at least two additional odd cycles divisible by3 or one such cycle of length≥9. (Pure powers of two and the single 6+3 core were already handled.) Such witnesses move s≥10 sites with s-k≥9, where k counts nontrivial site cycles. For s≤15 there are O(n^15) permutations, each with O(m) possible discrepant sites; pair coordinates between moved and fixed vertices lose at least (s-k)(n-s)≥9n-O(1) bits. For 16≤s≤n/8, (s-k)(n-s)≥(2s/3)*7n/8=7sn/12≥(28/3)n, summable against n^s choices. For s>n/8 the signed pair-coordinate rank loses Ω(n²) bits. For each residual dart orbit the count of labeled triples (T,e,g) divided by n! is |Aut T|/|Aut(T,e)|≥1, because all witnesses are residual types. Hence the residual unoriented loop orbit count is at most that weighted total, giving the stated bound. This avoids naively dividing labeled counts by n! when nonfree symmetries exist.

## Exact local replay
Bit convention: lexicographic pairs LSB first; 1 for i→j with i<j. For each actual permutation cycle list trace pair orbits, set the one prescribed mismatch at e={0,1}, propagate starting signs around every orbit. This directly enumerates only consistent starts. The following Python reproduces the internal counts; the independent JS version produced exactly these histograms.
```python
from itertools import permutations,combinations
from collections import Counter
def patterns(n,cycles):
    P=list(combinations(range(n),2)); I={e:k for k,e in enumerate(P)}
    g=list(range(n))
    for c in cycles:
        for i,v in enumerate(c): g[v]=c[(i+1)%len(c)]
    O=[]; seen=set()
    for k in range(len(P)):
        if k in seen: continue
        o=[]; a=k
        while a not in seen:
            seen.add(a); u,v=P[a]; x,y=g[u],g[v]
            o.append((a,int(x>y))); a=I[tuple(sorted((x,y)))]
        O.append(o)
    vals=[0]
    for o in O:
        new=[]
        for b in vals:
            for t in (0,1):
                s=t; z=b
                for k,f in o:
                    z|=s<<k; s^=f^(k==0)
                if s==t: new.append(z)
        vals=new
    return vals
def contacts(n,b):
    P=list(combinations(range(n),2)); I={e:k for k,e in enumerate(P)}
    def edge(u,v):return ((b>>I[tuple(sorted((u,v)))])&1)^(u>v)
    S={0,1}; seq=[2]
    while True:
        add={v for v in range(n) if v not in S and any(edge(w,v)!=edge(0,v) for w in S)}
        if not add: break
        S|=add;seq.append(len(S))
    return tuple(seq)
for n in (4,6,8):
    H=Counter()
    for p in permutations(range(2,n)):
        s=n//2-1
        H.update(patterns(n,[(0,)+p[:s]+(1,)+p[s:]]))
    result=Counter((contacts(n,b),v) for b,v in H.items())
    print(n,len(H),result)
    if n==4: assert result=={((2,4),1):8}
    if n==6: assert result=={((2,6),1):96,((2,),2):48}
    if n==8: assert result=={((2,8),1):5760,((2,4,8),1):5760}
H=Counter()
for p in permutations(range(2,6)):
    for c in ((6,7,8),(6,8,7)):
        H.update(patterns(9,[(0,)+p[:2]+(1,)+p[2:],c]))
P=list(combinations(range(9),2)); I={e:k for k,e in enumerate(P)}
def edge(b,u,v):return ((b>>I[tuple(sorted((u,v)))])&1)^(u>v)
hist=Counter((sum(edge(b,0,x)!=edge(b,1,x) for x in range(2,6)),
              all(edge(b,j,x)==edge(b,0,x) for j in range(1,6) for x in range(6,9)),
              v) for b,v in H.items())
assert hist=={(4,True,2):384,(4,False,1):2304,(0,True,4):192,(0,False,2):1152}
print(len(H),hist)
```
Consequences:
- n5 L=12+2=14; n6 L=48+4+1=53; n7 L=296+12+2=310 agree with earlier independent full orbit census.
- n8 L=3040+48+4+4=3096; n9 L=54256+296+12+8+4=54576. These L values follow from the classification, not extrapolation or an n9 full-cube sweep.
- Combining the already computed total ordinary edge-orbit values U8=95664,U9=3450728 with the archive's simple E8=91161,E9=3380751 gives NONLOOP parallel excess 1407 and 15401 respectively, conditional only on those simple E counts. We do not independently verify those two E values here.

For the uniform-class physical-slot sum W, the earlier exact partition law yields W=C_(n-2)+2C_(n-4)+4C_(n-6)(1+o(1)), since the third even-cycle summand has leading all-singletons residual and later summands negligible. In contrast the self-loop dart count 2L-C_(n-2)=C_(n-2)+2C_(n-4)+2C_(n-6)(1+o(1)). The difference asymptotically 2C_(n-6) is a stabilizer multiplicity, not an extra loop orbit. The local 48 six-site twin patterns have Aut order three and the edited arc orbit of size three; the 96 non-twin patterns are rigid on the core. This is consistent with the distinct physical and orbit registers.

Archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [order-two and three accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [literal boundary subspaces](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). This is a scoped ordinary loop-orbit theorem, not simple edge counts at all n or a proof of Chan–Pak.
