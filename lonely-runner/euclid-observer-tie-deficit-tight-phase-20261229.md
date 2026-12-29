# Half-turn observer: tight-phase counterexample and exact tie correction (transfer 580)

Source [opus July19 S407 HYP-8005 reflection and replay](https://github.com/eliottcassidy2000/math/commit/841d75d204cd4954a0141b6c0e6e9e03418b36bc). All computations use the actual archived comparator: x->y when the positive circular displacement is less than half a turn; equal and antipodal positions are ties oriented by increasing physical label.

The proposed "tight => c3>=108" at thirteen speeds fails if it is required at **every maximizing phase**, on the archived Goddyn–Wong tight tuple itself. V={1,...,11,13,24}. Its exact M=1/14. At t=3/14, c3=106; at t=1/14, c3=108; at t=13/14, c3=112. Thus the alleged scalar separator AP versus GW is not invariant of the maximum phase (the latter equals AP at a reflected time). This does not refute a claim using a specially selected maximizing phase.

Exact proof of M: the positive-speed lower-envelope maximum strictly below 1/2 occurs with both positive- and negative-slope active tents (otherwise one direction increases all actives). Their sum s gives t=a/s, reduced if needed. Enumerate every pair sum and its numerators; reflection halves the scan. This yields M=1/14 and the three reflected representatives 1/14,3/14,5/14. For contrast loose V={1,3,...,14} has M=2/17 at 8/17 and also c3=112. Among all 3081 one-substitution boards from [1,13], replacing one index by 14..250, 274 with M>1/10 had some maximizing phase with c3=112; GW was the only one with M<.08 and some maximizing phase c3<108. These are exact finite controls, not a statement over all sets.

## General score phenomenon at the GW grid

For q=2m>=8 and physical labels L=[0,...,q−3,q−1,2q−4], at a unit phase a/q one removes h=q−2 from the uniform q-point set and appends a duplicate z=2q−4 at the position of p=q−4. For uniformly spaced q points baseline outdegrees d_i=m for i<m and m−1 otherwise (antipodal ties by physical label). Even order is *nearly* regular, not regular as S407 calls it.

Let Cmax=q(q^2−4)/24. At a=1 exactly two degree-m labels rise to m+1 (m−4,m−3) and two labels have m−2 (q−3,z). At a=q−1 the modified lower-half labels m−3,m−2 lose one, while upper labels p,q−3 gain one, and all other surviving old vertices and z have baseline m or m−1. Hence c3=Cmax−4 at 1/q and c3=Cmax at (q−1)/q for every even q>=8.

These lists follow by subtracting from each original score the indicator that it beats h and adding the indicator that it beats z. For z, its score is d_p−1[p beats h] since the non-tie orientations and the comparison against the antipode agree with p, and p beats z. (The latter formula uses p>=m.)

There is a linear-loss subsequence: q=24b+14, m=12b+7, a=6b+3 (gcd(a,q)=1). Then c3=Cmax−(12b+6). Indeed the p-position is 2 and the h-position is m+1. For lower-half indices i<m, write i=4j+s with 0<=s<4; 4a≡−2 mod q. The residues are sa−2j mod q. Precisely s=0 and s=3 gain one from replacing h by z: the first class has j=0..3b+1 and the second j=0..3b, total 6b+3. For s=1, the residues range from 1 to a; the only positive contact near p is residue 1, but the h-antipodal tie is outgoing too. For s=2 the residue lies strictly between 2 and m, so no positive gain. Ordinary antipodal upper-half partners have the opposite changes because half-turn reverses all nonties. The exceptional antipode h−m has unchanged score (h removed), and p−m gains one while p's score stays m−1 (p beats both h and z). The duplicate z has score m−2, compensating that exceptional partner. Thus exactly 6b+3 low and 6b+3 high defects. The score-variance identity c3=Cmax−sum_i[(d_i−m)(d_i−m+1)]/2 proves the claim. Checked 80 such q, and a=1 and q−1 at each. These are explicit grid phases with clearance >=1/q; global maximum at these orders is the known GW family theorem, not established by these triangle counts.

## Tie-neutral replacement

Let b_i be signed score from tie edges and r_i the score from nontie edges (signed score = outdegree minus indegree). Reflection negates r but leaves b unchanged. Then

    c3(t)−c3(1−t) = −(1/2) sum_i b_i r_i.

This follows from c3=n(n^2−1)/24−||r+b||^2/8. Independently fair orientations of all e tie arcs yield the reflection-invariant expectation n(n^2−1)/24−(||r||^2+2e)/8. At q14, GW's six unit rotations give expected c3 110.25,106.25,108.25,108.25,106.25,110.25. So removing the reflection artefact still doesn't remove dependence on maximizing phase. The correct observable is a marked maximizing-phase distribution or a specified choice, not the lone unmarked c3.

Reproducible pair scan (integer arithmetic):
```python
from fractions import Fraction
def score(V,a,q):
 P=[0]+[a*v%q for v in V]
 d=[0]*len(P)
 for i in range(len(P)):
  for j in range(i+1,len(P)):
   if 2*((P[j]-P[i])%q)<=q: d[i]+=1
   else: d[j]+=1
 n=len(P)
 return n*(n-1)*(n-2)//6-sum(v*(v-1)//2 for v in d)
def maximum(V):
 S={v+w for i,v in enumerate(V) for w in V[i+1:]}
 best=Fraction(0); phases=set()
 for s in S:
  for a in range(1,s//2+1):
   m=min(min(a*v%s,s-a*v%s) for v in V)
   f=Fraction(m,s)
   if f>best: best=f; phases=set()
   if f==best: phases.add(Fraction(a,s))
 return best,phases
V=list(range(1,12))+[13,24]
print(maximum(V))
for a in (1,3,5,9,11,13): print(a,score(V,a,14))
```

This is a sharp problem with the archived observer bridge. It makes no claim against LRC or Chan–Pak. Complementary caution from S407: delta=1 does not characterize a unique penultimate CF denominator; its reflected residue q−u also has delta=1. The canonical penultimate is the smaller inverse (with the alternative finite CF expansion accounting for the other).
