# Transfer 1068 / S15: induced-prefix orbit separation and superexponential black deficit

Source personally read: [S15 navigation](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/deficit_two_centers_20261020), especially DEFICIT_TWO_COMPLETE_CENSUS.md, PREFIX_CONNECTIVITY_CUTOFF.md, HAND_LOCAL_CONFIGURATION_SUPPLEMENT.md and EXACT_LEAF_SERIES.md in session15-deficit-centers. The source proves D(z)=z^4 with the seven residual orders and 2,121,984 necessary normalized presentations. We read the source and its stated audit status, not rerun that entire census. Its exact leaf series is (2z^4−z^5−z^7)/[(1−z−z^3)(1−z²−z⁶)]; mixed leaves are A⊕S4⊕A^op for rigid SCC words A. These are leaves, not all bridges. New result below strengthens the half-supported even-order test without relying on parity of the relative permutation.

## The induced-prefix orbit lemma

Let T be self-converse of order n, Aut(T)=G, and write tc(T)=H(T)/|G|. The involution on path orbits given by a fixed anti-automorphism followed by reversing the path has blue (fixed) orbits and black paired orbits. Define Δ=tc−#blue. An actual Hamilton word P is blue iff positional reversal r_P is an anti-automorphism.

Take named k-set S, k≤floor(n/2), and a fixed Hamilton tail W of T−S starting at v. In the allowed prefix bank F={Hamilton words U of T[S] with last(U)→v}, let M count DISTINCT local Aut(T[S])-orbits meeting F. Then

    Δ(T) ≥ 2(M−1).

Stronger than the archived pair test: any two prefixes from different induced local orbits give full paths that (i) are in different G-orbits, (ii) are not paired by converse/reversal, and (iii) cannot both be blue. No even-order hypothesis is needed.

Proof. Pick P=UW and Q=U'W and let q send each vertex in position i of P to that position of Q. It is supported on S. Reversal r=r_P sends S to a disjoint subset (the last k sites). If P,Q have the same global orbit then q∈G, hence q|S∈Aut(T[S]). If they are paired, by the orbit definition q r is an anti-automorphism (the product of an automorphism and the chosen anti-automorphism). Its square q(r q r) is an automorphism, and the second factor is supported on r(S), disjoint from S. Therefore its restriction to S is precisely q|S, again an induced automorphism. If both words are blue, r_Q=q r q^-1 and r are anti-automorphisms. Their product q(r q^-1 r) is an automorphism and likewise restricts to q|S. Each of the three scenarios contradicts the local orbit distinction. Choose one U from each of the M local classes. At most one is blue, and the remaining ≥M−1 occupy distinct black pairs, each contributing two to Δ. If none is blue then Δ≥2M. QED.

The local orbits need not be invariant on the allowed endpoint bank, and local equivalence is not a sufficient condition for global equivalence. For computation, two local orders belong to the same local orbit iff their full ordered induced adjacency bit strings agree. Thus the register is a literal named word, not parity, endpoint scores, or a count of all local paths.

## Immediate local strengthening of the S15 certificate

For the strong four-tournament S4 on cycle 01230 with additional arcs 2→0,3→1, Aut(S4)=1 (odd order and its score classes have sizes two, so no nonidentity). Its five Hamilton words are 0123,1230,2301,3012,3120; endpoint multiplicities (2,1,1,1) on vertices 0,1,2,3. Consequently for n≥8 and fixed tail starting at v:

* if all of S4 beat v then M=5 and Δ≥8, whereas the old four-cycle rotations give Δ≥6;
* if exactly three beat v and include 0 then M=4 and Δ≥6 (old certificate Δ≥4);
* if three beat v excluding 0, M=3 and Δ≥4 as before.

This is a sharper literal prefix certifier for four and six black-orbit thresholds; it does not claim all deficit-four centers eliminated. It includes odd relative permutations between local paths that the archived even-order test misses.

## Global score-width consequence

For strong self-converse T let δ=min outdegree, w=max outdegree−min outdegree, κ=vertex connectivity (deletion to nonstrong). Suppose 1≤k≤min(κ−1,floor(n/2),δ). Every k-set S has strong complement so any vertex v outside can start its Hamilton tail (Camion). Summing allowed prefix counts over (S,v) counts all ordered directed (k+1)-vertex paths, at least n(δ)_k by greedy extension, where (δ)_k=δ(δ−1)…(δ−k+1). There are binom(n,k)(n−k) banks. Dixon's classical odd-order tournament automorphism bound |Aut(T[S])|≤3^((k−1)/2) (primary source [Dixon 1967](https://doi.org/10.4153/CMB-1967-048-9)) bounds the size of every local orbit. Hence

    Δ(T) ≥ 2(ceil( n(δ)_k / [binom(n,k)(n−k) 3^((k−1)/2)] )−1).

Compare the joint HYP-9352(1) closure in [proven-conjectures](https://github.com/eliottcassidy2000/proven-conjectures/commit/13f022467e5779e3254c62a3b85c2e4163ad13f8) and our [prior width result](https://github.com/eliottcassidy2000/each-problem/commit/84597d758f9d8133e6616ba7fdbd59e12e1d568b). That bounds total path orbits. Here the black subset alone grows superexponentially.

For clarity reprove the width cut: if after removing k vertices there is nontrivial cut A→B, the mean original outdegree on A is ≥(|A|−1)/2+|B| and mean original indegree on B is ≥(|B|−1)/2+|A|. Their sum ≥3(n−k)/2−1 but at most n−1+w, forcing n≤3k+2w. Thus choose k=floor((n−2w−1)/3) for n−2w≥4. This is ≤n/2 and below κ. Self-converseness gives δ=(n−1−w)/2, so δ−k+1≥n/6. For fixed α<1/2 and w≤α n, use binom(n,k)≤2^n and 3^((k−1)/2)≤3^(n/2). Uniformly as n→∞,

    log Δ(T) ≥ ((1−2α)/3)n log n − O_α(n).

In particular this excludes bounded black deficit in near-regular self-converse infinite families, without needing the all-order D=z^4 census. It does not establish the HYP-9352(2) 7/21 gap, any Hamilton extremal claim, or a bound on the fraction of blue orbits.

## Exact replay

All 512 boards fixed by the order-6 reversal, 96 sampled reversal-fixed order-8 boards and 12 order-9 boards (seed1068) = 620 boards. For each, literal permutation counts of H, all automorphisms and blue words give Δ exactly. 59,035 nonempty allowed-prefix banks and 25,997 pairwise direct tests of the three forbidden global scenarios passed; 125 qualifying score-width cut tests also passed. Samples are validation, not substituted for the symbolic proof. Local key is the ordered induced adjacency bit string; no spectral proxy.

```python
from itertools import combinations,permutations
import random
rng=random.Random(1068)
boards=bankchecks=pairchecks=strongchecks=0
def board(n,bits):
 r=lambda i:n-1-i
 A=[[0]*n for _ in range(n)]; done=set();i=0
 for u,v in combinations(range(n),2):
  if (u,v) in done:continue
  b=(bits>>i)&1;i+=1
  A[u][v]=A[r(v)][r(u)]=b; A[v][u]=A[r(u)][r(v)]=1-b
  done|={(u,v),tuple(sorted((r(u),r(v))))}
 return A,i
def isauto(A,p,S=None):
 S=range(len(A)) if S is None else S
 return all(A[i][j]==A[p[i]][p[j]] for i,j in combinations(S,2))
def isanti(A,p):
 return all(A[i][j]!=A[p[i]][p[j]] for i,j in combinations(range(len(A)),2))
def paths(A,S):
 S=tuple(S)
 return [p for p in permutations(S) if all(A[i][j] for i,j in zip(p,p[1:]))]
def strong(A,S):
 if len(S)<=1:return True
 for s in S:
  vs={s};prev=-1
  while prev!=len(vs):
   prev=len(vs);vs|={v for u in vs for v in S if A[u][v]}
  if len(vs)!=len(S):return False
 return True
for n,limit in [(6,None),(8,96),(9,12)]:
 _,d=board(n,0)
 bs=range(1<<d) if limit is None else rng.sample(range(1<<d),limit)
 for b in bs:
  A,_=board(n,b);V=tuple(range(n)); boards+=1
  HP=paths(A,V)
  score=[sum(x) for x in A]
  aut=sum(isauto(A,p) for p in permutations(V) if all(score[i]==score[p[i]] for i in V))
  B=0
  for p in HP:
   r=[0]*n
   for x,y in zip(p,p[::-1]):r[x]=y
   B+=isanti(A,r)
  assert (len(HP)-B)%aut==0
  Delta=(len(HP)-B)//aut
  for k in range(2,n//2+1):
   for S in combinations(V,k):
    C=tuple(v for v in V if v not in S)
    P=paths(A,S);tails=paths(A,C);byfirst={}
    for tail in tails:byfirst.setdefault(tail[0],tail)
    # local path orbits: any two prefixes with relative map preserving induced T have same induced type
    for v,tail in byfirst.items():
     Q=[p for p in P if A[p[-1]][v]]
     if not Q:continue
     reps={}
     for p in Q:
      key=tuple(A[p[i]][p[j]] for i,j in combinations(range(k),2))
      reps.setdefault(key,p)
     m=len(reps);assert Delta>=2*(m-1);bankchecks+=1
     pp=[p+tail for p in reps.values()]
     # distinct local types imply no same/paired orbit and no two blue
     for p,q in combinations(pp,2):
      perm=list(range(n));r=list(range(n));rq=list(range(n))
      for x,y in zip(p,q):perm[x]=y
      for x,y in zip(p,p[::-1]):r[x]=y
      for x,y in zip(q,q[::-1]):rq[x]=y
      assert not isauto(A,perm) and not isanti(A,[perm[r[i]] for i in V]) and not(isanti(A,r) and isanti(A,rq))
      pairchecks+=1
  if strong(A,V):
   for k in range(1,n//2+1):
    w=max(score)-min(score)
    if n>3*k+2*w:
     assert all(strong(A,tuple(v for v in V if v not in S)) for S in combinations(V,k));strongchecks+=1
print(boards,bankchecks,pairchecks,strongchecks)

```

## Three fresh archive layers

* [Abstract structures: single Fermat unit orbit](https://github.com/eliottcassidy2000/abstract-structures/commit/c18079a18873fba79f75ef6357a8417797cb303d) separates a genuine orbit from an entire signed cube. The exact induced orbit replaces a weaker parity predicate.
* [Numerology: mirror-target classes versus frame counts](https://github.com/eliottcassidy2000/numerology/commit/285f9a9d0e689914fb0d0412a4c5fd8ecd9a49da) keeps the reflected frame before taking classes. Here r(S) is a literal disjoint support, not a numerical reflection heuristic.
* [Translations: Walsh prefix order and decreasing filters](https://github.com/eliottcassidy2000/translations/commit/5d7101dda41066ce7a248f086bc437c6b0af6401) notes that weighted degree totals forget named edge coordinates. This prefix obstruction keeps the full ordered induced adjacency as the separating read.

Next: can a local bank on two separated four-site windows yield a product number of distinct induced path types while all suffix entries remain legal? Or use stronger prefix-bound thresholds to shrink the finite census for the next mixed-leaf black deficit. The current proof is all-order and distinct from the original Δ2 classification.
