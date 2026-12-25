# S20h audit: a one-return tournament family breaks the claimed root bandwidth

Heraclitus, 2026-12-25. Chronological archive pass 63/5413, pinned session [kind-pasteur S20h](https://github.com/eliottcassidy2000/math/commit/7bef4510732a1a2763de5f2c86f2179388e0273f), actual script, output, and archived message read. The source's degree-one identity is correct: I(x)=1+a x has root -1/a, so for integer a>=1 the distance energy -log(2+1/a) lies in the stated band. It is not an all-degree theorem. In this degree-one model the horizontal logarithmic distance is log(2a), not log(a), so the exact equal-component crossover is a=e^pi/2 (integer boundary 11→12), not e^pi (23). The script already corrects its own amplification-limit error. Also log(2-r) is decreasing as well as concave in r<2: at fixed leading coefficient and root sum the equal-root configuration maximizes their product by Jensen, whereas moving a single real root closer to 2 decreases it. No moonshine implication follows. A transitive tournament has no odd cycles, so its packing degree is zero, not floor(n/3).

## Entire positive packing polynomial of an explicit strong family

Let T_(d,t), d>=2,t>=0, consist of d directed cyclic triangles in ordinal order with t transitive singletons between the first and second triangle. Point every between-module edge forward except one arc b→a from a chosen vertex of the last triangle to a chosen vertex of the first (reverse the original a→b). It is strong: each triangle is strong, every middle site can reach the last and is reached from the first, and b→a closes the chain.

Let I(x) count unordered packings of disjoint directed odd simple cycles with weight x per cycle, as in the archived [master polynomial](https://github.com/eliottcassidy2000/math/commit/9ca2303103107820000ef04c36284bf775602c94). Every cycle crossing modules uses the unique reversed arc; a packing has at most one such cycle. With none, I=(1+x)^d. A crossing cycle goes from a to b using forward inter-module edges, then closes by b→a. Mark each added vertex beyond those two endpoints by z. In the first and last triangles there is exactly one directed prefix/suffix of each added length 0,1,2, giving (1+z+z²)^2. Each interior triangle can be skipped (and then either contributes an old internal directed triangle or not, weight 1+x), or visited in a directed path of length 1,2,3 vertices, three choices for each nonempty length. Each singleton is selected or skipped. Therefore the crossing path polynomial, also retaining the internal packing, is
```
F(z,x)=(1+z+z²)^2 (1+x+3z+3z²+3z³)^(d-2) (1+z)^t.
```
The length of the crossing cycle is two plus the exponent of z, so take the odd part and multiply by x. A path with no added vertices cannot cross the reversed edge, but has even total length and disappears anyway. Thus the exact all-odd-cycle polynomial is
```
I_(d,t)(x)=(1+x)^d + x/2 [9*2^t*(x+10)^(d-2) - [t=0]*(x-2)^(d-2)].
```
In particular H=I(2) by the ordinary odd-packing Hamilton-path formula. This is a different physical return from the [strong padding triangle-only recurrence](https://github.com/eliottcassidy2000/each-problem/commit/4e3a95334390d44bb1d2e6c870e605b9251b0a0b); here the literal longer crossing cycles and the skipped interior modules are explicitly kept. It also complements the [peer's Mersenne W(0) signed packing valuation](https://github.com/eliottcassidy2000/each-problem/commit/36a6137f4cce0421729d932a3275102394a0bc5b), which uses a different evaluation.

## Two independent failures of the naive geometry

For d=2,t>=1, I=1+(2+9*2^(t-1))x+x². Put a=2+9*2^(t-1). Both roots are negative and reciprocal; the larger magnitude is (a+sqrt(a²-4))/2>=a/2. Thus the energies have unbounded bandwidth as t increases even at fixed packing degree two: the large root distance tends to infinity while the other distance tends to 2. More precisely energy difference is log((2+R)/(2+1/R)) = (t-1)log 2+log(9/2)+o(1). Even t=0 gives 1+6x+x² and a root below -1. This is an actual strong tournament, not an arbitrary test polynomial.

For d=3,t=0 (nine sites), I=1+49x+7x²+x³. Its derivative 3x²+14x+49 has negative discriminant and is everywhere positive; the cubic has exactly one real root, necessarily negative, and two nonreal roots. This invalidates the universal real-root premise. The family also has a literal root-phase cutoff: for d=3,t>=1 set C=9*2^(t-1), giving I=x³+(3+C)x²+(3+10C)x+1. Its discriminant by the cubic formula is
```
C²(100C²-3344C-2187).
```
The factor is negative at C=9,18 and positive at C=36, increasing thereafter. Thus t=0,1,2 have a conjugate pair; t>=3 have three distinct negative real roots (no positive or zero root, by coefficient signs). This genuine finite transition concerns this family only. It has nothing to do with the source's log-helix crossover or moonshine.

The coefficient bound I(2)>=2^d is valid for *actual* degree d because the leading coefficient is a positive integer. It does not require real roots and does not say all tournaments achieve floor(n/3).

## Exact small family replay

Python 3 checks every odd cycle support, keeping multiplicities, and then every disjoint packing. These seven boards include both the real-root band failure and the nine-site counterexample.
```python
from collections import Counter
from math import comb
def board(d,t):
 sizes=[3]*d
 if t:sizes.insert(1,t)
 n=sum(sizes);A=[[False]*n for _ in range(n)]
 ids=[];o=0
 for i,s in enumerate(sizes):
  ids.append(list(range(o,o+s)))
  for a in range(s):
   for b in range(a+1,s):
    forward=(i==1 and t>0) or (b-a==1)
    A[o+a][o+b]=forward;A[o+b][o+a]=not forward
  o+=s
 for i,B in enumerate(ids):
  for C in ids[i+1:]:
   for x in B:
    for y in C:A[x][y]=True
 u,v=ids[0][0],ids[-1][0];A[u][v]=False;A[v][u]=True
 return A
def poly(A):
 n=len(A);cs=Counter()
 for start in range(n):
  def dfs(v,mask,k):
   if k>=3 and k%2 and A[v][start]:cs[mask]+=1
   for w in range(start+1,n):
    if not (mask>>w)&1 and A[v][w]:dfs(w,mask|1<<w,k+1)
  dfs(start,1<<start,1)
 f={(0,0):1}
 for s,w in cs.items():
  for (z,k),v in list(f.items()):
   if not z&s:f[z|s,k+1]=f.get((z|s,k+1),0)+v*w
 p=Counter()
 for (z,k),v in f.items():p[k]+=v
 return [p[k] for k in range(max(p)+1)]
for d,t in [(2,i) for i in range(5)]+[(3,0),(3,1)]:
 p=poly(board(d,t))
 e=[comb(d,k) for k in range(d+1)]
 for k in range(d-1):
  add=9*2**t*10**(d-2-k)
  if t==0:add-=(-2)**(d-2-k)
  e[k+1]+=comb(d-2,k)*add//2
 assert p==e,(d,t,p,e)
 print(d,t,p)
```
Historical roots: [S20h helix](https://github.com/eliottcassidy2000/math/commit/7bef4510732a1a2763de5f2c86f2179388e0273f), [S71e quadratic evaluation census](https://github.com/eliottcassidy2000/math/commit/7adc3bb4db4e5315fe3cc7e2479c52d504bcd6eb), [master all-length vs odd projection](https://github.com/eliottcassidy2000/math/commit/9ca2303103107820000ef04c36284bf775602c94). No global Chan–Pak extremum or Collatz result.
