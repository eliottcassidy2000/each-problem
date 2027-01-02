# Transfer 1085 — S110f: exact five-spare-edge transition and a separate balance phase

Read [S110f actual commit message](https://github.com/eliottcassidy2000/math/commit/40255026a46306b575a5eb78c2f4e14f23ec5ec6). Its only changed file is session-state; source math is in the message. Its claim that the free-vertex placement changes the forest count is false: for f=n-2k, the count of all even linear forests with r positive-length components on K_n is exactly (n)_(2k+r) binom(k-1,r-1)/(2^r r!), by assigning an ordered positive composition of k, then the distinct vertices, dividing by each path reversal and component permutation. Hence the weighted score is (n)_(2k) sum_r 2^r binom(f,r)binom(k-1,r-1). The whole Hamilton-path factor is already (n-2k)!; free vertices must not be charged again. Continue the actual observed-graph score rather than the archive's scalar extrapolation.

In the [four-spare-edge](https://github.com/eliottcassidy2000/each-problem/commit/d63940dea1f2bd8eb33a3d2bdfa1a44a227aad7f) setting, now take odd n and Walsh degree n-5 on 2-regular masks. Independently confirmed the exact 211->213 transition reported by Nemenyi. **There is also an internal balance transition at 81:** the three-odd-cycle maximizing partition is skew (two small equal cycles, one larger) for n=61,63,...,79, then nearest-equal odd cycles for every odd n>=81 (among three-odd banks), with the entire mask optimum switching to one cycle at 213.

## Uniform high-tail proof
Let f_h(l) be the score on C_l with h omitted edges, by marking a run:
  f_h(l) = sum_c (l/c) binom((l-h)/2-1,c-1) binom(h-1,c-1)4^c.
It is zero for negative or odd selected edge count, one if all omitted. Otherwise c=1..min(h,(l-h)/2). For h=1..4 the explicit polynomials imply f_h(l)<= 2^(h+1)l^h/h!, including the tiny all-omitted cases. For example the gap after shifting l=h+2+z, z>=0, is zero for h1; 12z+48 for h2; 24z²+548z/3+940/3 for h3; and 24z³+844z²/3+1108z+1704 for h4. A split into at least two components never uses h>4.

Write normalized lengths as x_i with sum one. A two-cycle split (one odd, one even) scores at most n^5 F(x), where F(x)=(16/3)x(1-x)^2[(1-x)^2+2x²]. Its derivative is (16/3)(1-x)(1-3x)(5x²-4x+1), so unique maximum F(1/3)=128/243. Three odd cycles have upper (128/3)xyz(x²+y²+z²). At fixed x, maximize u=yz since u(x²+(1-x)^2-2u) is increasing on the feasible interval; y=z makes this equal to F(x). All other parity shapes (one odd and two even, three odd and one even, five odds) are <=1024/3125 by weighted AM-GM. One cycle gives the exact polynomial
  V(n)=8n^5/15-16n^4+560n³/3-992n²+10044n/5.
For n>2430, V> (128/243)n^5 since 8/15-128/243=8/1215 and the lower cubic/quadratic/linear terms together are positive. Already for n>=101, V>(1024/3125)n^5. These strict bounds reduce the remaining finite bank.

## Balance theorem without searching large partitions
For three odd lengths a,b,c>=5 with a+b+c=n, the score is
  (128/3)abc(a²+b²+c²-9n+129/2).
It overestimates the true score when any size is 3 (the f3 polynomial at 3 gives 28 instead of 1). Consider the polynomial and sort so a is largest, b smallest, c middle. If a-b>=4, transferring two sites from a to b increases u=ab by Delta=2(a-b)-4>0. The score gain has the sign of
  (a-b-2)²+c²+4-9n+129/2.
Since a-b-2>=0, and if c<=(n-2)/3 then a-b-2>=n-2-3c, the sum of squares is >=(n-2)^2/10 (minimize c²+((n-2)-3c)²). If c>(n-2)/3 its square alone is larger. The entire bracket is therefore >=(n²-94n+689)/10>0 for n>=87. Repeated balancing strictly improves the polynomial until the three lengths differ by at most two. That resulting balanced bank contains no 3, so its actual score equals the polynomial: the result also excludes tiny exceptional lengths. At n=81,83,85 the independent finite test supplies the same optimum. Hence the internal balance transition is precisely 79->81; it persists within the three-odd family well beyond the global 211->213 switch.

## Exact finite replay
All partitions through n=61 checked literally. The remaining n=63..2429 are checked with a bounded quadratic compiler: for fixed odd a and b<=c both >=5, u=bc rises monotonically with b; the score is a concave quadratic with its vertex at (2a²+2(n-a)²-18n+129)/8. Binary search finds the two closest admissible lattice values, retaining endpoints; a=3 separately enumerated. All two-cycle splits directly checked. The other parity shapes lose by the product upper bound and the explicit checks below. Output agrees with an independent integer-square-root optimizer and Nemenyi's independent integer replay. At 211 the winner (69,71,71) scores 193055297984; at 213 C213 scores 202653878580. From 213 onward there is no tie. Earlier winners: tie C7 vs (3,4), 9 and 11 three odds, 13 (3,3,3,4), 15..59 five nearest-equal odds, 61..79 respectively (15,15,31),(15,15,33),(17,17,31),(17,17,33),(17,17,35),(19,19,33),(19,19,35),(21,21,33),(21,21,35),(23,23,33). The 81..211 balanced triple phase is a separate structural transition not detected by component count alone.

```python
from math import comb,isqrt
def f(l,h):
 m=l-h
 if h<1 or m<0 or m%2:return 0
 if not m:return 1
 return sum(l*comb(m//2-1,c-1)*comb(h-1,c-1)*4**c//c for c in range(1,min(m//2,h)+1))
def parts(n,m=3,r=5):
 if not n: yield ()
 elif r:
  for a in range(m,n+1):
   for b in parts(n-a,a,r-1):yield (a,)+b
def score(p):
 v=[1,0,0,0,0,0]
 for l in p:
  v=[sum(v[i]*f(l,j-i) for i in range(j)) for j in range(6)]
 return v[5]
F={(l,h):f(l,h) for l in range(3,2432) for h in range(1,6)}
def val(l,h):return F.get((l,h),0)
def tri(a,b,c):
 return val(a,3)*val(b,1)*val(c,1)+val(a,1)*val(b,3)*val(c,1)+val(a,1)*val(b,1)*val(c,3)
def big(n):
 mx=val(n,5); best={(n,)}
 def offer(p,s):
  nonlocal mx,best
  p=tuple(sorted(p))
  if s>mx:mx=s;best={p}
  elif s==mx:best.add(p)
 for a in range(3,n-3,2):
  b=n-a
  offer((a,b),val(a,1)*val(b,4)+val(a,3)*val(b,2))
 # special triangles with size 3
 for b in range(3,(n-3)//2+1,2):
  c=n-3-b
  offer((3,b,c),tri(3,b,c))
 # all >=5; fix a, choose b<=c. Max product u=b*c
 # tri = (128/3)*a*u*(a*a+(n-a)^2-2u-9n+129/2).
 # target u*= (2a²+2s²-18n+129)/8.
 for a in range(5,n-9,2):
  s=n-a
  last=(s//2-5)//2
  if last<0:continue
  t=2*a*a+2*s*s-18*n+129
  lo,hi=0,last+1
  while lo<hi:
   mid=(lo+hi)//2;b=5+2*mid
   if 8*b*(s-b)<t:lo=mid+1
   else:hi=mid
  for i in set((0,last,lo-1,lo)):
   if 0<=i<=last:
    b=5+2*i;c=s-b
    offer((a,b,c),tri(a,b,c))
 return mx,best
last=None; tie=[]; allhist={}; splitlast=0
for n in range(7,2431,2):
 if n<63:
  ps=list(parts(n)); mx=max(map(score,ps)); bs={p for p in ps if score(p)==mx}
 else:
  mx,bs=big(n)
  if n<101:assert 3125*mx>1024*n**5

 pattern=tuple(sorted(len(x) for x in bs))
 if pattern!=last:print(n,mx,bs,flush=True);last=pattern
 if n in (211,213):print("crossover",n,mx,bs,flush=True)
 if len(bs)>1:tie.append((n,bs))
 if bs!={(n,)}:splitlast=n
 if n<=101:allhist[n]=bs
print('last split',splitlast,'ties',tie,'small',allhist,flush=True)

```

Three related archive lenses: [single-component/multiple-component weight](https://github.com/eliottcassidy2000/each-problem/commit/ff39b55ba34f5985cff95f12d86dbc69292d96db), [Ferrers rounding](https://github.com/eliottcassidy2000/math/commit/199d77ee4787f5623c742e00e3ebea7180bef8ef), [integer finite-height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The three-odd peak has an exact eventual balance proof despite the intermediate phase. No adaptive/full Hamilton-count or Chan–Pak claim.
