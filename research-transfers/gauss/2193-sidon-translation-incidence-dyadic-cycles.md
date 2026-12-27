# Transfer 2193 — stronger Sidon constraints force a dyadic cycle in translation incidence graphs

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55027 (S653). Ordinary abelian Cayley graphs with independent signed generators contain parallelogram squares; the archived correction rightly separates them from summand/incidence graphs. We study the following precise bipartite translation model: L_x—R_(x+s) for x∈G, s∈S, G finite abelian.

**Result A.** If |S|≥4 then this graph has a 4-cycle or an 8-cycle. No assumption of random shifts. Indeed C4 absence is equivalent to uniqueness of nonzero ordered differences (equivalently ordinary Sidon including repeated sums). Take four distinct a,b,c,d∈S. The alternating labels a,b,c,a,d,c,b,d yield L positions 0,a−b,c−b,d−b and R positions a,a−b+c,c−b+d,d. L distinct. The only nontrivial R collisions would equate a+b with c+d or a+c with b+d, ruled out by Sidon. Thus a genuine C8.

**Result B.** If |S|=3 and S is B4 (all unordered four-term sums, repetition allowed, distinct), then the graph has no C4 or C8 but HAS C16. This is a negative result for the archive's proposed stacked-B_h counterexample route. Write the shifts a,b,c as 0,1,2 labels. The cyclic word
0,1,0,1,0,1,2,0,1,0,2,0,1,2,1,2
closes formally under alternating signs. Its eight even coefficient vectors and eight odd coefficient vectors are each distinct:
(0,0,0),(1,-1,0),(2,-2,0),(3,-3,0),(2,-3,1),(1,-2,1),(0,-2,2),(0,-1,1);
(1,0,0),(2,-1,0),(3,-2,0),(3,-3,1),(2,-2,1),(1,-2,2),(0,-1,2),(0,0,1).
Any same-shore collision is an equality of two sums with ≤4 terms, reading the shorter cyclic segment (≤8 steps). B4 forbids it unless the coefficient vectors coincide, which they do not. Thus C16 is simple. C4 is ruled out by B2; for C8 B4 forces the odd/even label multisets to match. A literal finite check proves no formal simple cyclic word on three labels: fix the first label 0 by symmetry, enumerate the next seven with consecutive labels distinct, exclude last=first, form alternating prefix coefficient vectors, require distinct vectors within each shore and terminal zero. None survives. The pseudocode is:
for w in product(range(3),repeat=8):
  if w[0]!=0 or any(w[i]==w[(i+1)%8] for i in range(8)): continue
  p=[0,0,0]; seen=[set(),set()]; ok=True
  for i,a in enumerate(w):
    if tuple(p) in seen[i%2]: ok=False
    seen[i%2].add(tuple(p)); p[a]+=(-1)**i
  assert not(ok and p==[0,0,0])
For example S={0,1,5} in Z/21 is B4 by base-5 expansion of sums in [0,20]; exact DFS confirms no 4/8 and yes 6/16. Three arbitrary shifts without B4 remain unclassified by this argument; general Erdős–Gyárfás remains open. Increasing additive uniqueness does not remove cycles whose plus/minus multisets coincide identically.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/d93b59394975eb7f1be38de421674bfa3430c59e — kind-pasteur-2026-03-25-S3: devil's advocate + honest corrections
- https://github.com/eliottcassidy2000/math/commit/6ce3c4ce9fd13fcabea6bfebf1b582c296ee1efc — opus-2026-07-11-S243: verified mac-mini 13-runner decorrelation-atom (THM-720 loose+growing CONFIRMED) + sharpened -- <=6 effective count is COPRIME-TO-30030 not odd (66% only); tw
- https://github.com/eliottcassidy2000/math/commit/fe5975daa9ff67d765f8249d640211144597dec6 — kind-pasteur-2026-03-22-S20w: Creative metrics — arb uncorrelated with H, kings determine top H, L independent
