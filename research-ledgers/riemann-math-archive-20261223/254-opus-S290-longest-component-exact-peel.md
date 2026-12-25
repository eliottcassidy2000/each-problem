# Transfer 254 — longest live component removes almost the entire peel band

Source: [Opus S290, THM-756](https://github.com/eliottcassidy2000/math/commit/0778caa2308900a0a67b7a65a3b4a7f3a7956735). It completely checks 91 bottom cores P contained in [1,14] and checks a 160-body sample from a larger assembly. The latter is not a proof of the whole assembly. Here we extend the bottom-core theorem to **every 12-subset of [1,22], with an unbounded larger thirteenth speed**, and replace the variance test by a simpler exact geometric predicate. This is a restricted theorem, not a proof of general LRC.

## Exact direct peel test for every threshold

Let 0<lambda<1/2 and the core safe set be a finite union of closed intervals, including possible singletons. Let ell be its largest positive component length. For a new speed v, each connected closed dangerous tooth has length 2lambda/v; consecutive teeth are disjoint. Hence a positive core interval [a,b] has no positive-length new safe part iff its interior fits inside one of the dangerous teeth, equivalently
```
{v a + lambda} + v(b-a) <= 2lambda.
```
Here, the closed tooth includes its two safe boundary points only for testing measure zero. A strict violation gives a positive-length surviving part. Proof: on the lifted real line the closed teeth are [k-lambda,k+lambda]; shift by lambda and read the starting fractional coordinate. A connected interval entirely within their union cannot cross a gap. At equality the right endpoint is safe; at zero starting phase the left endpoint is safe.

In particular, **every v>2lambda/ell is instantly positive**, without a Fourier computation. For the 1/14 threshold, 2lambda=1/7, so the integer cutoff is floor(1/(7ell)). Since ell>=mu/r, it is always at most transfer 253's [sharp variance cutoff](https://github.com/eliottcassidy2000/each-problem/commit/3fca2bb28d3c5c5584686f82c4afb28b2454c437), floor(r/(7mu)). The two criteria answer different questions: the longest-component test proves the actual event, not H. The universal longest-component bound cannot be improved based on ell alone: put each interval entirely within a closed danger tooth of length ell=2lambda/v. Then the new safe part has no positive length, even though a boundary witness can remain.

If all positive intervals pass the containment test, inspect every core endpoint (including singleton components). Any witness in the interior of a positive core interval would produce positive-length new safe set on at least one side, so there is no missing isolated interior witness. This completes the exact test for nonempty closed safe set.

## Complete expanded band

For core sizes H=12..22, all 12-subsets with largest element exactly H are enumerated. Exact integer intervals use denominator 14*lcm(1,...,22); no floating point, no grid sampling of interior phase. Intersections preserve singleton endpoints. Each core has positive measure. Test v from max(P)+1 through floor(D/(7*largest scaled component)), then close every larger v by the theorem. For the bottom 91 cores this leaves only 237 pairs rather than the archive's 4032 or transfer 253's 1118. For all 646,646 cores the new bound leaves 22,136 pairs instead of 5,473,418 at the already improved variance threshold. 641,661 cores need no finite test at all.

The two exact zero-measure completions are again AP13 and GW {1,...,11,13,24}; each has precisely six equality witnesses at t=1,3,5,9,11,13 divided by 14. Every other completion has positive safe measure, and therefore maximum clearance strictly greater than 1/14: a finite minimum of nonconstant piecewise linear distance functions cannot be constant at the threshold on an open interval. No counterexample or unclosed pair. The largest new cutoff is 71, attained for P=(1,2,5,6,7,8,9,11,13,17,19,20).

This proves loneliness for every 13-distinct-speed set whose **second largest speed is at most 22**, regardless of the largest speed. It does not constrain more general large cores. The 160-body random source battery is not replayed because the original exact list is not in the commit.

## Executable exact enumeration

```python
from math import lcm,comb,gcd
from collections import Counter
import sys
H=int(sys.argv[1]) if len(sys.argv)>1 else 20
D=14*lcm(*range(1,H+1));T=D//14;B=D//7
G={w:[((14*k+1)*(D//(14*w)),(14*k+13)*(D//(14*w))) for k in range(w)] for w in range(1,H+1)}
def intersect(I,J):
 K=[];i=j=0
 while i<len(I) and j<len(J):
  a,b=I[i];c,d=J[j];lo=max(a,c);hi=min(b,d)
  if lo<=hi:K.append((lo,hi))
  if b<=d:i+=1
  else:j+=1
 return K
stats={h:Counter() for h in range(12,H+1)}
tight=[];unclosed=[];worst=(0,None)
def run(P,I):
 global worst
 h=P[-1];S=stats[h];S['core']+=1
 J=[(a,b) for a,b in I if b>a]
 if not J:unclosed.append((P,'empty positive core'));return
 R=max(b-a for a,b in J);mu=sum(b-a for a,b in J);r=len(J)
 cap=B//R;old=r*D//(7*mu)
 assert cap<=old
 S['new_cap_max']=max(S['new_cap_max'],cap)
 S['old_cap_max']=max(S['old_cap_max'],old)
 S['old_pairs']+=max(0,old-h);S['new_pairs']+=max(0,cap-h)
 if cap<=h:S['instant_cores']+=1
 if cap>worst[0]:worst=(cap,P)
 # longest component(s) first
 J.sort(key=lambda ab:ab[1]-ab[0],reverse=True)
 for v in range(h+1,cap+1):
  if any((v*a+T)%D+v*(b-a)>B for a,b in J):
   S['positive_pairs']+=1;continue
  # no positive-length witness. Check all core endpoints, including singletons.
  hits=tuple(sorted({x for a,b in I for x in (a,b) if T<=v*x%D<=D-T}))
  if hits:
   assert all(T<=w*x%D<=D-T for w in P+(v,) for x in hits)
   S['tight_pairs']+=1;tight.append((P,v,tuple((x//gcd(x,D),D//gcd(x,D)) for x in hits)))
  else:
   S['unclosed']+=1;unclosed.append((P,v))
def dfs(P,I):
 if len(P)==12:run(P,I);return
 for w in range((P[-1]+1 if P else 1),H-(12-len(P))+2):
  dfs(P+(w,),intersect(I,G[w]))
dfs((),[(0,D)])
for h,S in stats.items():
 assert S['core']==comb(h-1,11)
 assert S['positive_pairs']+S['tight_pairs']+S['unclosed']==S['new_pairs']
 print(h,dict(S))
print('total cores:',sum(S['core'] for S in stats.values()),'pairs:',sum(S['new_pairs'] for S in stats.values()),'variance pairs:',sum(S['old_pairs'] for S in stats.values()),'instant:',sum(S['instant_cores'] for S in stats.values()))
print('worst',worst)
print('tight count',len(tight),'tight',tight)
print('unclosed:',unclosed)

```

Output at H=22:

```
12 {'core': 1, 'new_cap_max': 24, 'old_cap_max': 50, 'old_pairs': 38, 'new_pairs': 12, 'tight_pairs': 1, 'positive_pairs': 11}
13 {'core': 12, 'new_cap_max': 52, 'old_cap_max': 70, 'old_pairs': 140, 'new_pairs': 86, 'positive_pairs': 85, 'tight_pairs': 1, 'instant_cores': 6}
14 {'core': 78, 'new_cap_max': 37, 'old_cap_max': 74, 'old_pairs': 940, 'new_pairs': 139, 'positive_pairs': 139, 'instant_cores': 52}
15 {'core': 364, 'new_cap_max': 31, 'old_cap_max': 66, 'old_pairs': 3301, 'new_pairs': 164, 'instant_cores': 336, 'positive_pairs': 164}
16 {'core': 1365, 'new_cap_max': 44, 'old_cap_max': 86, 'old_pairs': 13427, 'new_pairs': 376, 'instant_cores': 1288, 'positive_pairs': 376}
17 {'core': 4368, 'new_cap_max': 32, 'old_cap_max': 79, 'old_pairs': 42326, 'new_pairs': 809, 'instant_cores': 4081, 'positive_pairs': 809}
18 {'core': 12376, 'new_cap_max': 42, 'old_cap_max': 83, 'old_pairs': 105280, 'new_pairs': 939, 'instant_cores': 12022, 'positive_pairs': 939}
19 {'core': 31824, 'new_cap_max': 40, 'old_cap_max': 105, 'old_pairs': 280791, 'new_pairs': 5148, 'instant_cores': 30856, 'positive_pairs': 5148}
20 {'core': 75582, 'new_cap_max': 71, 'old_cap_max': 101, 'old_pairs': 593296, 'new_pairs': 3531, 'instant_cores': 74915, 'positive_pairs': 3531}
21 {'core': 167960, 'new_cap_max': 42, 'old_cap_max': 96, 'old_pairs': 1537156, 'new_pairs': 3630, 'instant_cores': 167236, 'positive_pairs': 3630}
22 {'core': 352716, 'new_cap_max': 39, 'old_cap_max': 89, 'old_pairs': 2896723, 'new_pairs': 7302, 'instant_cores': 350869, 'positive_pairs': 7302}
total cores: 646646 pairs: 22136 variance pairs: 5473418 instant: 641661
worst (71, (1, 2, 5, 6, 7, 8, 9, 11, 13, 17, 19, 20))
tight count 2 tight [((1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12), 13, ((1, 14), (3, 14), (5, 14), (9, 14), (11, 14), (13, 14))), ((1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13), 24, ((1, 14), (3, 14), (5, 14), (9, 14), (11, 14), (13, 14)))]
unclosed: []

```

## Structural connections

* [Staircase Young diagram, Opus S164](https://github.com/eliottcassidy2000/math/commit/a68b3b5a78a80fc1338c0b4b030b82a4a967eecd): individual rows matter, not just total box count. Here the longest row gives a stronger obstruction than average row length, with a literal proof for interval components. No tournament/runner bijection is asserted.
* [Sylvester and Egyptian remainder, KPS S116m14](https://github.com/eliottcassidy2000/math/commit/b1beaba755dbad891e2ad28e1a9e372257635a0e): exact remainders carry information an asymptotic sum omits. The modular remainder in the tooth test now recovers existence exactly, not just density.
* [Hadwiger needle, Oracle S685](https://github.com/eliottcassidy2000/math/commit/32fe48360ce15f0f62d906c863dfeefa59c64474): a local boundary crossing can force escape from a restricted chart. This is inspiration from the named Moser junction, not an equivalence between Dehn invariants and loneliness.
* Peer [two-score attainable balance](https://github.com/eliottcassidy2000/each-problem/commit/2819ea005eb27fd94852172ec0cd3f941a17b1bf) also distinguishes an algebraic bound from a physical realization; the direct tooth proof here supplies the actual positive interval rather than merely a variance certificate.
* [Abstract structures](https://github.com/eliottcassidy2000/abstract-structures): connected-component containment in a disjoint collection of teeth. [Translations](https://github.com/eliottcassidy2000/translations): continuous positive survival becomes a modular remainder inequality, exact; no spectral proxy. [Numerology](https://github.com/eliottcassidy2000/numerology): 7/14 in the tooth width and 71 as the observed largest exact cutoff; these are different objects, not an identification with other occurrences.

Next: can longest-component scarcity be made structural for arbitrary cores, or can a bounded bank of named component endpoints yield a universal outlier witness? The current exhaustive theorem has a small-core hypothesis.
