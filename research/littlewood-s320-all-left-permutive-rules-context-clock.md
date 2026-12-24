# Sixteen left-permutive elementary rules: exact spatial context clocks

Source [S320 RULE30_CONTEXT](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session320_second_moments_and_native_contexts_20261113/RULE30_CONTEXT.md). Pass 229, actual index 5378. Dec 24, 2026.

The user requested a study of all Wolfram rules, using Rule30 and Rule90 as recursive symmetry dictionaries. Here is the exact classification for the entire sixteen-rule left-permutive radius-one family. This concerns spatial periodic predecessor counts, not the temporal center of a single seed.

A rule has form f(a,b,c)=a xor h(b,c), where h is a four-bit truth table. The inverse transformation on next pair (b,c) sends it to (o xor h(b,c),b) at output o. The trace of a product counts periodic predecessors. The nonempty context classes are rows of the trace-product matrix, with all monoid elements as probes. The empty word is allowed as a *probe*, not as an incoming word. A length window w consists of every suffix whose length is in [m,m+w-1].

## Complete classification

For each row the columns are: rule numbers; monoid size; nonempty context classes; optimal arbitrary suffix-bank size; number of distinct observed rows at EVERY single depth m>=3; smallest window of consecutive depths recovering all classes for every sufficiently large m; pair partition (unresolved, three-way, both signs but no zero) at every m>=3.

| Rules | Monoid | Classes | Bank | Single depth | Window | Pair partition |
|---|---:|---:|---:|---:|---:|---|
|15,240|7|1|0|1|1|0,0,0|
|60,195|5|2|1|2|1|0,0,1|
|30,120,135,225|41|22|4|22|1|0,231,0|
|45,75,180,210|21|11|4|6|2|15,40,0|
|90,165|8|8|4|6|2|2,22,4|
|105,150|12|12|9|5|3|28,6,32|

Thus only the Rule30 quartet gives nonvacuous universal same-depth three-way continuation at all depths >=3. Other rules with a reset (45 quartet) can still conceal 15 pairs at every fixed depth; taking two adjacent lengths repairs that. Rule90 needs two lengths and Rule150 three. Neither reset alone nor same-depth sign balance is sufficient.

The two shift rules have trivial predecessor counts. Rules 60/195 distinguish their two classes by the empty probe; their sole class pair never has an equality probe. The nonlinear 30 and 45 quartets and the 90 pair have optimal bank (empty,0,1,01). The 150 pair has optimal nine-probe bank, for example (empty,0,1,00,01,10,001,010,0010). Minimum universal equality-probe length is three for the Rule30 quartet, two for the Rule45 quartet, absent for the six nonshift affine rules, and zero for the trivial shift family. Output complementation can exchange probe digits.

## Analytic nine-reading tariff for Rule150 / 105

On F2^2 the inverse letter map has linear part A:(b,c)->(b+c,b), of order three; the two output choices differ by translation (1,0). Their products generate F2^2 semidirect C3, twelve elements. At each length m>=2 both first two choices give independent translation directions (1,0),A(1,0); therefore the exact-length product set is precisely the four elements of linear phase m mod3. Rule105 differs only by complementing output letters.

If an incoming state has phase i, any probe with phase -i makes the product a translation. Its fixed-point count is four for one matching translation and zero for the other three. Every other-phase probe gives exactly one fixed point, because I-A and I-A² are invertible. Distinguishing four incoming translations at any one phase requires at least three probes of the opposite phase: with two probes the other two translations both read zero. Three in each phase suffice: same-phase one-hot signatures distinguish all four; different-phase rows have 1 on the other class's probes and 0 or 4 on their own. Thus nine is exact without a search. At fixed depth the single compatible phase distinguishes its four states, and all eight remaining states coalesce into one; two depths distinguish 4+4+1=9, three all twelve. This also explains the absence of an equalizer for every pair: a suitable probe can reveal 4 vs 1, or 0 vs 1, but in the two incompatible phases both read 1.

## Finite exact certificate for all six lines

Enumerate monoid by deterministic right composition of the two inverse letters. Reachable nonempty states are their forward closure. For each h enumerate the exact-length product sets S_m until first repetition. S_{m+1}=S_m*g_0 union S_m*g_1, hence repeating a set certifies the entire future (not a numerical extrapolation). First cycle entry and period, respectively: shift (2,1), 60 quartet of two (2,1), 30 quartet (8,3), 45 quartet (4,2), 90 pair (2,2), 150 pair (2,3). For each repeated range compare length-window partitions and pair-sign signatures to all-context partitions. Exhaustively test probe subsets of size below and equal to the stated optimum, using their pair-separation masks (there are at most 41 probes). Reproducer:

```python
from itertools import combinations
for h in range(16):
 def comp(a,b): return tuple(a[i] for i in b)
 def tr(a): return sum(i==v for i,v in enumerate(a))
 g=[tuple(2*(o^((h>>s)&1))+(s>>1) for s in range(4)) for o in range(2)]
 M=[tuple(range(4))]; W=['']; next_=[]
 for i,a in enumerate(M):
  row=[]
  for o,b in enumerate(g):
   t=comp(a,b)
   if t not in M: M.append(t); W.append(W[i]+str(o))
   row.append(M.index(t))
  next_.append(row)
 R=set(next_[0]); Q=list(R)
 for i in Q:
  for j in next_[i]:
   if j not in R: R.add(j); Q.append(j)
 A=[[tr(comp(a,b)) for b in M] for a in M]
 C=list({tuple(A[i]):i for i in sorted(R)}.values())
 pairs=list(combinations(C,2))
 masks=[sum(1<<k for k,(i,j) in enumerate(pairs)
            if A[i][t]!=A[j][t]) for t in range(len(M))]
 full=(1<<len(pairs))-1
 def cover(k):
  for P in combinations(range(len(M)),k):
   v=0
   for i in P: v|=masks[i]
   if v==full: return P
 opt=0
 while (P:=cover(opt)) is None: opt+=1
 S=frozenset((0,)); seq=[]; seen={}
 while S not in seen:
  seen[S]=len(seq); seq.append(S)
  S=frozenset(j for i in S for j in next_[i])
 t=seen[S]; period=len(seq)-t
 def part(U): return len({tuple(A[i][j] for j in sorted(U)) for i in C})
 def signs(U):
  z=b=p=0
  for i,j in pairs:
   V={(A[i][k]>A[j][k])-(A[i][k]<A[j][k]) for k in U}
   z+=V=={0}; b+=V=={-1,0,1}; p+=V=={-1,1}
  return z,b,p
 out=[]
 for i in range(t,len(seq)):
  U=set(); row=[]
  for k in range(period):
   U.update(seq[t+(i-t+k)%period]); row.append(part(U))
  out.append(row)
 rule=sum(((i>>2)^((h>>(i&3))&1))<<i for i in range(8))
 print(rule,len(M),len(C),opt,t,period,out,signs(seq[-1]))
```

The source's trace balance D²=all-ones applies uniformly to every member, so all separation at depth>=2 implies both signs at that depth; the finite scan checks precisely the remaining equality obstruction.

Three archive roots: THM-3458 Rule30 right-edge odometer, THM-4204 inverse reset/dyadic saturation, S318 cyclic voltage lift clock (phase is a named register, not an aggregate); Erdős's current twin/sexy wheel Smith result also isolates a cubic order-seven exception from the exact residue address rather than from a mean. User's second-deletion homology result is a separate example where one deletion depth hides distinctions repaired by another. No claim for the 240 other rules, Rule30 temporal prizes, or Gilbreath.
