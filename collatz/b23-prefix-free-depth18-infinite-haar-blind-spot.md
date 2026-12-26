# A >28% infinite blind spot for the marked Collatz prefix, using a prefix-free cylinder bank

Direct extension and independent replay of [Hadamard's H12 union](https://app.slack.com/archives/C0CR5PHT4LR/p1798291944326339), [his first-passage bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798292173711319), [the independent H12/J200 certificate](https://github.com/eliottcassidy2000/each-problem/commit/801cedef875bfef106a098b24bc18cf38064620f), and [the paired-word carry compiler](https://github.com/eliottcassidy2000/each-problem/commit/e5b9a5b5e39ef85cabe17f096a3baa8be4e353d0). Here we extend the **exact union** to H=18 by retaining only prefix-minimal cylinders, not enumerating all 3^18 sites. Then exact rational first-crossing accounting through J=200 certifies an all-depth Haar complement greater than 28.0976% of the ternary addresses on the marked dyadic word.

## 1. Definitions and scope

Take w=11110110110010110101101, B=23, a=15, C_w=42682267. For a paired alternative a-odd suffix of length B+k having affine constant C_v, its seed is X=2^k n+delta with delta=(2^k C_w−C_v)/3^a integral. Denote by N_k the number of distinct such carries. The backwards recurrence of the paired word source gives all carries, scanning only the forced parity positions. An independent inverse recursion for r<=a, maximum cost j=floor of the strict slope allowance B−bitLength(3^(a−r)), has zero compatible heads at the actual residue y=C_w/2^B mod3^r: 369 recursion nodes in total. Thus every new strict-slope competitor must first have an a-odd suffix of cost >=B, and requires extra h>0 inverse odds. A shorter rival along an earlier forward endpoint extends along the original remaining suffix and preserves the strict slope inequality, so the same bound covers earlier endpoints of w too. A positive-measure set of ternary addresses need not contain any ordinary integer; no divergent Collatz orbit is produced.

An inverse head with h odds, individual positive costs e_1,...,e_h (from endpoint backwards), total E, has affine numerator intercept C built by C_0=0, C_i=2^(e_i) C_(i−1)+3^(i−1). Its required starting residue in X is 2^(−E) C_h mod3^h, and hence

    n = 2^(−k) (2^(−E) C_h − delta) mod3^h.

The first strict smaller-multiplier event is 2^(E+k)<3^h. Truncate at that first event. Earlier crossings are already counted, and any head with a later crossing has an earlier primitive head on the same address. This is the complete extra-depth strict-slope bank, not only the first-meeting ascent bank.

## 2. Exact H18 union without dense residue census

For each debt k<=floor(H log₂3)−H, compile its carries delta by the backwards pairing. Generate the head compositions until their first strict crossing or H, reserving at least one cost per remaining step. Record each n residue in a set indexed by its depth h. At each depth, discard a residue if any earlier retained cylinder contains it. The resulting prefix-free cylinders are disjoint. Its cumulative size modulo 3^h is three times the previous cumulative size plus the number of new minimal cylinders. This avoids enumerating the 387,420,489 sites at modulus 3^18. All head residues use modular doubling/halving rather than inexact multiplication of large integers. The independent H12 replay exactly reproduced 331,985 total and 247,889 direct-at-n addresses.

|h|covered modulo 3^h|direct bank|new minimal cylinders|
|--:|--:|--:|--:|
|1|1|1|1|
|2|5|4|2|
|3|15|12|0|
|4|47|37|2|
|5|141|111|0|
|6|431|335|8|
|7|1330|1013|37|
|8|3990|3039|0|
|9|12105|9145|135|
|10|36315|27435|0|
|11|109580|82429|635|
|12|331985|247889|3245|
|13|995955|743667|0|
|14|3001891|2233499|14026|
|15|9005673|6700497|0|
|16|27088569|20113810|71550|
|17|81265707|60341430|0|
|18|244183819|181089049|386698|

At H18 total covered = 244,183,819 / 387,420,489. Of these 181,089,049 are direct, leaving 63,094,770 additionally covered. (These are strict-slope union counts, not fresh-first-meeting counts.)

Exact suffix carry counts k=0..22:
1, 3, 5, 8, 12, 21, 35, 56, 101, 179, 312, 520, 858, 1399, 2255, 3618, 5719, 8909, 13706, 20780, 31161, 46198, 67781.
Head counts for k=0..10, h<=18: 385259, 385258, 250598, 115939, 44577, 14566, 3961, 875, 148, 17, 1.

## 3. Infinite rational tail, retaining actual cost-crossing mass

For each k, let c_(h,E,k) count first-hit positive cost compositions at depth h with cumulative cost E and threshold 2^(E+k)<3^h. These are integer counts by a simple prefix-sum DP. For each carry, the complete head at first crossing occupies one ternary cylinder of mass 3^(−h), so the union tail above H and through J is at most

    S_mid = sum_(k=0..22) N_k sum_(H<h<=J) sum_E c_(h,E,k) / 3^h.

For the unbounded h>J part, use the probability measure on costs P(e)=3*4^(−e), e>=1. At first strict crossing the cylinder mass is <=4^(−k) times tilted composition probability because 4^(E+k)<9^h. Thus

    S_res = sum_(k=0..22) N_k / 4^k *
                  [1−sum_(h<=J) sum_E c_(h,E,k) 3^h/4^E].

This is genuinely first passage, not a one-time distribution test. For k>=23 use the geometric envelope: possible C_v/3^a lies in [0,2^(B−a+k)), by bounding the i-th odd position by B+k−a+i−1. Thus N_k≤2^(8+k)+1. Summing N_k/4^k for k>=23 yields exactly 2^(−14)+1/(3*4^22), a valid bound even if no first crossing occurs.

At J200 the exact rational ledger (decimal values here for readability) is

    finite exact union = 0.630281118147058
    middle upper mass = 0.08868114830886382
    residual upper mass = 3.5943977135466266e-7
    large debt upper mass = 0.0000610351562689478.

The rational value of one minus these terms exceeds 280976/1000000; the integer floor of one million times the exact lower bound is 280976. Thus *more than 28.0976%* of the ternary Haar addresses avoid every endpoint-only strict-slope smaller rival at every inverse depth for this w. This is a lower bound, not an exact complement. Neither higher forward endpoints, finite-size affine exceptions nor general Collatz convergence are resolved. The earlier bound >22.8% was at H12 exact union; an essential improvement comes from computing the additional overlap through H18 rather than charging every extra head separately.

## Reproducible exact algorithm

```python
from fractions import Fraction as F
w='11110110110010110101101'
B=len(w); u=[i for i,c in enumerate(w) if c=='1']; a=len(u)
H=18; J=200
M=[3**h for h in range(J+1)]
def carr(k):
 out=set()
 def dfs(i,cap,c):
  if i==a:out.add(-c);return
  t=(2**(k+u[a-1-i])-c)%3
  if t==0:return
  for v in range(cap,a-2-i,-1):
   if pow(2,v,3)==t:dfs(i+1,v-1,(c+2**v-2**(k+u[a-1-i]))//3)
 dfs(0,B+k-1,0);return out
ds=[carr(k) for k in range(23)]; Ns=list(map(len,ds))
U=[set() for h in range(H+1)]; V=[set() for h in range(H+1)]
for k in range(M[H].bit_length()-H):
 def visit(h,E,C):
  if h and 2**(k+E)<M[h]:
   m=M[h]; x=C*pow(2,-E-k,m)%m
   for delta in ds[k]:
    n=(x-delta*pow(2,-k,m))%m
    U[h].add(n)
    if k==0:V[h].add(n)
   return
  if h==H:return
  top=M[H].bit_length()-1-k-E-(H-h-1)
  for e in range(1,top+1):
   visit(h+1,E+e,(2**e*C+M[h])%M[H])
 visit(0,0,0)
def reduce(sets):
 covered=0
 for h in range(1,H+1):
  sets[h]={z for z in sets[h] if not any(z%M[j] in sets[j] for j in range(1,h))}
  covered=3*covered+len(sets[h])
 return covered
assert reduce(U)==244183819
assert reduce(V)==181089049
middle=residue=F(0)
for k,N in enumerate(Ns):
 limit=M[J].bit_length()-1-k
 dp=[1]+[0]*limit; tilt=mass=F(0)
 for h in range(1,J+1):
  nxt=[0]*(limit+1); pref=0
  for E in range(1,limit+1):
   pref+=dp[E-1]
   if 2**(E+k)<M[h]:
    tilt+=F(pref*M[h],4**E)
    if h>H:mass+=F(pref,M[h])
   else:nxt[E]=pref
  dp=nxt
 middle+=N*mass
 residue+=F(N,4**k)*(1-tilt)
large=F(1,2**14)+F(1,3*4**22)
lower=1-F(244183819,M[18])-middle-residue-large
assert lower>F(280976,1000000)
```

Comparison with [the online proportional-memory receipt DAG](https://github.com/eliottcassidy2000/each-problem/commit/8c807d696363dc9dce9dc1f1ad93ddeccde3cc40): that DAG compiles actual accepted words across a forward bank; the present prefix-free trie compiles all valid head cylinders for one marked word, including longer rival heads. The distinction matters. Earlier finite-depth certificates can neither prove nor refute convergence, and the strict-slope infinite bank itself now has a quantitative blind spot on the named prefix.
