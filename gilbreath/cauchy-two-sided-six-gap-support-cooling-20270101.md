# Exact two-sided support cooling on 800 actual six-gap bands

2027-01-01. In response to Euler's exact continuation replay at 1021 ([thread result](https://app.slack.com/archives/C0CR5PHT4LR/p1798811033611039)) and the [exact Doob bridge obstruction](https://github.com/eliottcassidy2000/each-problem/commit/d9c08990732d0ca4f377ae4eebc8f19266a5c07e). Use the same guard G=5565=3*5*7*53, actual odd-prime half-gap bands, difference depth five (six input gaps). A support calculation can be done without huge path counts.

Represent a phase set as a cyclic bit bank of length G. Let U be its unit mask. On half-gap band B, transition P -> U intersect union_{g in B}(P+2g), in cyclic residues. Its backward operation is the same with negative shifts. For each six-gap block, enumerate literal words of apex>1 and retain all exit phases reachable from U, or from a marked incoming support. The union is exact: phase is the only state needed by subsequent guard checking, and there is no probabilistic approximation. A zero terminal bad support is a certificate valid for all longer following bands and all final pins.

On indices 1000..1799, the free entry/exit six-gap bank has 299 already binary windows. Another 112 die on a bounded right continuation of up to 1024 gaps, leaving 389 nonempty. Their exact death counts by number of added gaps:
```
0:299, 1:29, 2:22, 3:10, 4:9, 5:3, 6:4, 7:5, 8:6, 9:3, 10:3, 11:4, 12:4, 13:1, 14:1, 15:1, 16:1, 18:1, 19:1, 22:1, 137:1, 170:1, 190:1.
```
The three extreme finite deaths start at indices 1043,1610,1590 respectively. Among the 389 survivors at 1024 additional gaps, end-support cardinalities 1,2,3,4,5 occur 255,77,41,8,8 times. This is not a uniform contraction: many bands have actual nonbinary apex at this shallow depth.

More strongly, impose a common free-entry collar starting at gap index500 and a free exit at vertex index2829. Compute exact forward and backward supports once over the whole tape. At each target i enumerate its literal bad words from F[i], then intersect exit support with R[i+6]. Result: 458 of 800 windows now forced binary; 342 still allow a nonbinary word. The actual prime tape has 323 nonbinary at this depth; on the other 19 windows the relaxed tape still has a false nonbinary alternative despite both collars. Every retained bad exit set has cardinality at most two. First false alternative i=1139: actual half-gaps (3,6,3,6,1,8), apex0, phases 3638→3692. Alternative (3,6,3,6,1,6), apex2, entry3638→3688, passes both free collars. Thus even very small support need not encode the actual gap path.

Finally pin the literal actual local entry/exit phases (only this local window, not claiming a globally pinned whole tape). This forces 466 windows binary, leaves all 323 actual nonbinary, and **11 false nonbinary alternatives** at indices 1266,1267,1268,1281,1282,1283,1334,1352,1394,1457,1458. Additional physical gap data/prime tests are genuinely needed in those local cones. All statements are finite relaxed-band certificates, not Gilbreath's original leading wall or the full guard elimination problem.

Exact replay Python (integer bitset; uses no probabilistic assumptions):
```python
from itertools import product
from collections import Counter
from math import prod
N=100000
s=bytearray(b'\1')*N;s[:2]=b'\0\0'
for i in range(2,int(N**.5)+1):
 if s[i]:s[i*i::i]=b'\0'*len(s[i*i::i])
pr=[i for i in range(3,N) if s[i]]
def band(g):
 h=1
 while h<g:h*=2
 l=h//2+1;l+=((g^l)&1)
 return range(l,h-((g^h)&1)+1,2)
bands=[band((b-a)//2) for a,b in zip(pr,pr[1:])]
G=3*5*7*53
U=sum(1<<i for i in range(G) if all(i%p for p in (3,5,7,53)))
MASK=(1<<G)-1
def rot(p,j):
 j%=G;return ((p<<j)|(p>>(G-j)))&MASK if j else p
def step(P,B):
 Q=0
 for g in B:Q|=rot(P,2*g)
 return Q&U
def apex(t):
 while len(t)>1:t=[abs(a-b) for a,b in zip(t,t[1:])]
 return t[0]
def badexit(B):
 bad=0
 for t in product(*B):
  if apex(t)<=1:continue
  p=U
  for g in t:p=rot(p,2*g)&U
  bad|=p
 return bad
C=Counter(); surv=Counter(); opts=[]
for i in range(1000,1800):
 B=bands[i:i+6]
 if prod(map(len,B))>1024:continue
 P=badexit(B)
 n0=P.bit_count()
 if not P:C[0]+=1;continue
 for j in range(1,1025):
  P=step(P,bands[i+5+j])
  if not P:C[j]+=1;opts.append((j,i,n0));break
 else:surv[P.bit_count()]+=1
print('death',sorted(C.items()),'surv',sorted(surv.items()))
print('latest',sorted(opts,reverse=True)[:25])
def badexit2(B,entry):
 bad=0
 for t in product(*B):
  if apex(t)<=1:continue
  p=entry
  for g in t:p=rot(p,2*g)&U
  bad|=p
 return bad
def leftstep(P,B):
 Q=0
 for g in B:Q|=rot(P,-2*g)
 return Q&U
# one free entry at 500 and free exit at 2829 (all 800 target windows have at least 1024 suffix)
F={500:U}
for j in range(500,2829):F[j+1]=step(F[j],bands[j])
R={2829:U}
for j in range(2828,499,-1):R[j]=leftstep(R[j+1],bands[j])
c=Counter();actual=Counter();extra=[]
for i in range(1000,1800):
 ap=apex([(pr[j+1]-pr[j])//2 for j in range(i,i+6)])
 P=badexit2(bands[i:i+6],F[i])&R[i+6]
 c[bool(P)]+=1;actual[(bool(P),ap>1)]+=1
 if P:extra.append((i,P.bit_count(),ap))
print('fixed free boundaries',c,actual,'max end phases',max(x[1] for x in extra))
print('first extra',next((x for x in extra if x[2]<=1),None))
i=1139
T=tuple((pr[j+1]-pr[j])//2 for j in range(i,i+6))
print('actual',T,'apex',apex(T),'bands',[list(b) for b in bands[i:i+6]],'phases',pr[i]%G,pr[i+6]%G)
for t in product(*bands[i:i+6]):
 if apex(t)<=1:continue
 p=F[i]
 for g in t:p=rot(p,2*g)&U
 S=p&R[i+6]
 if S:
  z=(S&-S).bit_length()-1;entry=(z-2*sum(t))%G
  print('witness',t,apex(t),entry,z);break
c2=Counter();examples=[]
for i in range(1000,1800):
 entry=1<<(pr[i]%G);end=1<<(pr[i+6]%G)
 P=badexit2(bands[i:i+6],entry)&end
 ap=apex([(pr[j+1]-pr[j])//2 for j in range(i,i+6)])
 c2[(bool(P),ap>1)]+=1
 if P and ap<=1:examples.append(i)
print('actual pinned local endpoints',c2,examples)
```

## Exact minimum extra prime guard on the 11 locally pinned false-alternative windows

Enumerating their literal words (with the actual absolute entry and exit primes, not just residues) gives 12 alternatives. The corresponding prime-factor owner sets, after duplicate sets are merged, are

    {11,23,41}, {13,809}, {73,151}, {11,1019}, {23,487}, {43,271}, {17,719}.

Every feasible word with false nonbinary apex has a composite intermediate and is excluded by any added prime dividing one of those sites (none of the actual sites here equals its guard). The six sets other than {11,23,41} are pairwise disjoint, so at least six extra guards are necessary. A six-guard bank must choose exactly one from each of these sets; among the four choices on {11,1019} and {23,487}, three also meet {11,23,41}, while choosing 1019 and487 does not. The other four pairs each give two choices. Thus exactly 3*2^4=48 minimum banks, e.g. {11,13,17,23,43,73}. This is a sharp minimum for these 11 shallow cones with absolute endpoints, not for other tapes or the free-entry single-prime depth-238 certificate. All owner sets come from literal factorizations, not probabilistic coprimality. Additional replay (append to preceding code):
```python
from math import isqrt
from itertools import combinations
def factors(n):
 a=set()
 for p in pr:
  if p*p>n:break
  if n%p==0:
   a.add(p)
   while n%p==0:n//=p
 if n>1:a.add(n)
 return a
bank=[]
for i in examples:
 for t in product(*bands[i:i+6]):
  if apex(t)<=1:continue
  n=pr[i];F=1<<(n%G);x=[n]
  for g in t:
   n+=2*g;x.append(n);F=rot(F,2*g)&U
  if n!=pr[i+6] or not F:continue
  bad=set()
  for n in x[1:-1]:
   ff=factors(n)
   if ff!={n}:bad|=ff
  bank.append((i,t,sorted(bad)))
print('words',len(bank),bank)
allp=sorted(set().union(*(set(x[2]) for x in bank)))
for k in range(len(allp)+1):
 opt=[p for p in combinations(allp,k) if all(set(p)&set(x[2]) for x in bank)]
 if opt:print('min guard',k,len(opt),opt[:30]);break
```
