# Transfer 294 — opus S318: the Landau corona is an exact multi-wall language; A-type glue and the E7 slice

Source [S318](https://github.com/eliottcassidy2000/math/commit/48798772b327b30af893829947822d60b72b353c), THM-868. The later [THM-869](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/01-canon/theorems/THM-869-milgram-corona-sedenion.md) already conjectures the correct even-n double-zero onset and cubic corona, but explicitly says higher-k minimality is verified only through n=10. [S331](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/04-computation/parallel_class_corona_opus_S331.py) tabulates the first killer index. We prove exact all-order multi-wall compatibility and norm costs, the odd-order onset, and the entire mixed legal/illegal shell band. We also identify the precise rank-seven E8 score slice and general discriminant glue rather than equating all occurrences of eight.

## 1. Joint Landau wall minimum

Write scores sorted as s_1≤...≤s_n in [0,n−1] with sum N=binom(n,2). A violation at index k means δ_k=binom(k,2)−Σ_{i≤k}s_i≥1. Only k=2,...,n−2 can violate. Let X(s)=Σ(2s_i−(n−1))². For any chosen ordered wall bank K={k_1,...,k_r} subset [2,n−2] set k_0=0,k_(r+1)=n, and prescribed endpoint sums
T_0=0, T_(r+1)=N, T_i=binom(k_i,2)−1 for interior i.
Construct the vector s*(K) by balancing independently the blocks of lengths l_i=k_i−k_(i−1) and block sums S_i=T_i−T_(i−1). For length l and sum S, write S=l a+b, 0≤b<l; use l−b entries a and b entries a+1.

**Theorem.** s*(K) is a sorted box vector and the unique sorted minimizer of X among *all vectors with violations at least at K*. More strongly, it is majorization-minimal in that feasible set.

Proof: in an interior block between two named walls the mean is (k_(i−1)+k_i−1)/2, the mean of the corresponding transitive block. The first block is smaller by 1/l and the last bigger by 1/l. Adjacent ordinary means differ by half the sum of their lengths, at least 1, so the ceiling of each is no greater than the floor of the next. All values stay in [0,n−1], including a first or last block of size 2. Thus the proposed balanced blocks fit together.

For any sorted length-l block with total S, the largest possible prefix sum at prefix j is B_j(S)=j floor(S/l)+max(0,j−l+(S mod l)), from the balanced vector (move a unit from a largest to a smallest entry whenever they differ by ≥2; this increases weakly every sorted prefix). B_j is nondecreasing in S with increments 0 or 1. At a physical prefix between wall endpoints V,T the full prefix sum is bounded by V+B_j(T−V). This expression is nondecreasing separately in V and T, so replacing both by the endpoint upper bounds T_i gives the prefix of s*(K). Thus every feasible vector majorizes s*, and strict convexity of squared norm gives unique sorted minimizer.

Consequently an exact joint norm budget is
X_min(K)=Σ_i [(l_i−b_i)(2a_i−n+1)²+b_i(2a_i−n+3)²].
This prices joint violations without enumerating score sequences. More general exact endpoint deficits δ_i (not necessarily 1) admit the same balanced-block minimum for the equality-constrained collection iff every block average lies in [0,n−1] and ceil(mean_i)≤floor(mean_(i+1)): necessity follows because max and min of any sorted neighboring block obey precisely that bound, and sufficiency is the balanced construction. This is a simultaneous feasibility test, not adding separate wall costs.

## 2. Exact violation language and count

A missing index between two violations at distance two is automatically a violation. If k and k+2 fail, convexity of cumulative sums (sorted scores) gives S_(k+1)≤floor((S_k+S_(k+2))/2)≤binom(k+1,2)−1. Conversely the constructed minimizer s*(K) violates precisely
cl(K)=K ∪ {k+1 : k,k+2∈K}.
At a first or last block of length l≥2, the lower block with sum binom(l,2)−1 has all proper prefixes legal. Here are the details: if l=2h+1, the entries are one h−1 and 2h copies h, so the prefix deficit test is hj−1−binom(j,2)≥0 for 1≤j≤2h by concavity and the endpoint values h−1. If l=2h, the entries are h+1 copies of h−1 and h−1 of h; the prefix margin is piecewise concave and nonnegative at j=1,h+1,l−1 whenever these are proper prefixes (h=1 handled directly). Reflect for the last block. In a middle block of length l, subtract the starting index from every score: it is the balanced regular/near-regular list with total binom(l,2). Its proper prefix margins are at least one for l≥3 (the same two-block calculation without the −1, or directly the regular/near-regular scores); at l=2 the single proper prefix margin is zero. The starting marked wall has deficit one, so exactly that l=2 interior index is additionally violated. At l=1 there is no interior.

Thus the exact set of possible violation bitstrings of length L=n−3 is **the binary language avoiding 101** (1 = violated prefix). All such patterns have a certified unique least-norm sorted witness; impossible patterns close by inserting the isolated zero between two ones. This is a full realizability theorem rather than a list of possible first killers. Empty K is the balanced legal list. Use the three-state automaton with longest suffix matching ε,1,10 of the forbidden pattern: from ε transitions 0→ε,1→1; from 1, 1→1,0→10; from 10, 0→ε, 1 not allowed. If u marks number of violations its ordinary bivariate GF is
(1+u z²)/(1−(1+u)z+u z²−u z³).
At u=1 the counts start 1,2,4,7,12,21,37,65,114,200,351,616,… for L=0,1,...,11. The recurrence is a_L=2a_(L−1)−a_(L−2)+a_(L−3) for L≥3. The joint wall pattern has an actual finite-state cluster structure (unlike pretending Landau coordinates are independent). No assertion that an illegal vector is a tournament.

## 3. Sharp first onset and whole corona

For one wall k with l=n−k and δ≥1, feasible iff δ≤min(binom(k,2),binom(l,2)). Let T=binom(k,2)−δ, U=N−T, r=T mod k, r'=U mod l. Exact minimum by balancing is
X_min(k,δ)=nkl+4nδ+4δ²(1/k+1/l)+4r(k−r)/k+4r'(l−r')/l.
It strictly increases with δ because a larger deficit moves mass further from the middle between the two shores (or use the strict majorization proof). For δ=1 the formula simplifies:
- even n and even k: nkl+5n;
- even n and odd k: nkl+4n+8;
- odd n: nkl+4n+e+4 where e is the even one of k,l.
It follows for every n≥4 (min at k=2 or n−2; compare k=3 when both odd) that first illegal X is 2n²+n if n even, 2n²+6 if n odd. At n≥5 the only two minimizing sorted patterns are the balanced double-zero and its converse; at n=4 the two coincide. For even n=2m≥6 the double-zero representative is 0,0, m^(m−2), (m+1)^m; for odd n=2m+1≥5 it is 0,0,(m+1)^(n−3),m+2. This proves the even formula in THM-869 rather than assuming higher walls cost more; odd-order starts are new.

Every higher shell through the transitive ceiling X_max=(n³−n)/3 has an illegal box vector. Start from the minimum double-zero representative, keep its two zeros fixed, and split any tied interior score a,a→a−1,a+1 in the remaining list (1≤a≤n−2), a literal +8 energy move that preserves the box and sum but not tournament legality. Terminate only when interior scores are distinct. At termination the full sorted vector has possible repeated scores only at 0,n−1. Its differences from 0,1,...,n−1 are nonpositive then nonnegative: on the strictly increasing interior the differences are nondecreasing, preceded by the nonpositive zero entries and followed by the nonnegative top entries. Sum of differences is zero, so it majorizes the transitive list, hence X≥X_max. This walk necessarily crosses all intermediate step-eight levels, and those levels all also have legal scores by the earlier score-space tie-split theorem. This proves the exact mixed corona width max(0,(X_max−X_first)/8+1), e.g. n=7,8,9,10,11,12,13,14 gives 2,5,10,16,25,35,49,64. n=2,3 have no illegal box vectors; n=4,5,6 first illegals above X_max.

As another named joint example, imposing two zeros and two top scores simultaneously costs exactly 4(n−1)²+(n−4)1[n even] at n≥4, by balancing the n−4 remaining centered deviations. Separate wall thresholds do NOT imply simultaneous attainability at the same energy.

## 4. Intrinsic score discriminant geometry

Use L=A_(n−1)={integer n-vectors with sum zero}, standard Euclidean dot product. Its dual consists of zero-sum vectors whose pairwise differences are integers. Classes in L*/L are cyclic Z/n, represented by fundamental weight ω_k with k coordinates 1−k/n and n−k coordinates −k/n. Its norm k(n−k)/n mod2 is the actual discriminant quadratic form of the even A lattice. For odd n all score half-deviations v=d/2 lie in L; for even n they lie in the order-two class ω_(n/2), norm n/4 mod2. Thus X=4||v||² carries exactly the stated 0/n mod8 residue; no need to equate it to Bott periodicity or a Gauss sum over a non-finite coset.

The lattice generated by these score cosets for even n is L^+=L+Zω_(n/2), index two, determinant n/4. It is integral iff 4|n and even iff 8|n. More generally every overlattice within L* corresponds to a unique subgroup of index d over L, d|n, generated by ω_(n/d). Its determinant n/d², generator norm n(d−1)/d². It is integral iff d²|n and even iff additionally n(d−1)/d² is even. This follows because pairing with L is integral by duality and self-pairing of the generator is the only extra test. Even unimodularity occurs iff n=d² and d odd; scores at odd n only occupy the zero glue class.

At n=8 the intrinsic rank-seven lattice is **E7**, not E8: E8∩{sum=0}=A7+Zω4 is the perpendicular lattice to the E8 root (1/2,...,1/2). Explicit simple roots e_i−e_(i+1) for i=1,...,6 and β=(−1/2)^4⊕(+1/2)^4 give an E7 diagram with β attached at α4; its Gram determinant is 2, equal to det L^+, hence a full basis. Roots are 56 integral A7 roots plus 70 half-coset roots, total 126. Only 70 physically occur in the score coset. At n>8 all half-coset norms are ≥n/4>2, so no additional norm-two score roots arise even when the ambient D_n^+ is even unimodular (n multiple of eight). At n=9 E8 is the index-three extension of A8; the nontrivial glue is genuinely unobserved by scores. This sharpens the root-system taxonomy; a common lattice root diagram does not import the nonsolvable A5 as a tournament automorphism or assert a quintic connection beyond the marked geometry.

## Independent replay

538,961 exact sorted box vectors through n=14, 1,431 attainable exact patterns, every one of 4,096 forced-wall subsets checked against the unique least-norm witness and its closure. 80 individual arbitrary-deficit checks through n=10. All corona levels verified independently.
```python
from math import comb,factorial
from collections import defaultdict
def energy(s):
 n=len(s);return sum((2*x-(n-1))**2 for x in s)
def walls(s):
 p=0;K=[]
 for i,v in enumerate(s,1):
  p+=v
  if p<comb(i,2):K.append(i)
 return tuple(K)
def balanced(l,T):
 a,b=divmod(T,l);return [a]*(l-b)+[a+1]*b
def witness(n,K,delta=None):
 if not K:return balanced(n,comb(n,2))
 if delta is None:delta=[1]*len(K)
 k=[0]+list(K)+[n];T=[0]+[comb(i,2)-d for i,d in zip(K,delta)]+[comb(n,2)]
 return sum((balanced(b-a,y-x) for a,b,x,y in zip(k,k[1:],T,T[1:])),[])
def close(K):return tuple(sorted(set(K)|{k+1 for k in K if k+2 in K}))
def vectors(n):
 T=comb(n,2)
 def gen(pre,lo,rem):
  l=n-len(pre)
  if not l:
   if rem==0:yield pre
   return
  for a in range(lo,min(n-1,rem//l)+1):
   if rem-a<=(l-1)*(n-1):yield from gen(pre+[a],a,rem-a)
 return gen([],0,T)
total=patterns=joint=0
for n in range(2,15):
 best={};illegals=set()
 for s in vectors(n):
  K=walls(s);x=energy(s);total+=1
  if K:illegals.add(x)
  if K not in best or x<best[K][0]:best[K]=(x,s,1)
  elif x==best[K][0]:best[K]=(x,s,best[K][2]+1)
 allp=[]
 for mask in range(1<<max(0,n-3)):
  K=tuple(j+2 for j in range(n-3) if (mask>>j)&1)
  s=witness(n,K);assert s==sorted(s) and min(s)>=0 and max(s)<n and sum(s)==comb(n,2)
  assert walls(s)==close(K),(n,K,s,walls(s),close(K));joint+=1
  T=close(K)
  assert T in best and best[T][0]==energy(s) and best[T][2]==1,(n,K,s,best[T])
  if T==K:allp.append(K)
 assert set(allp)==set(best)
 patterns+=len(best)
 X=(n**3-n)//3
 if n>=4:
  a=2*n*n+(n if n%2==0 else 6)
  assert min(illegals)==a
  assert set(range(a,X+1,8))=={i for i in illegals if i<=X}
 print(n,'patterns',len(best),'first illegal',min(illegals,default=None),'corona levels',len({i for i in illegals if i<=X}))
print('sorted boxes',total,'exact patterns',patterns,'forced subsets',joint)
# arbitrary deficits single wall: compare min predicted to brute all vectors n<=10
de=0
for n in range(4,11):
 minval={}
 for s in vectors(n):
  x=energy(s);p=0
  for k,v in enumerate(s,1):
   p+=v;d=comb(k,2)-p
   if d>0:minval[k,d]=min(minval.get((k,d),x),x)
 for k in range(2,n-1):
  for d in range(1,min(comb(k,2),comb(n-k,2))+1):
   s=witness(n,[k],[d]);assert s==sorted(s)
   assert energy(s)==minval[k,d];de+=1
print('individual deficit checks',de)

```

## Active archive and translation lenses

- [Mod-49 Moore ports and Pell rail](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/moore_mod49_square_block_trefoil_pell_20261209.md): the visible residues can agree while two lifted coordinates collide. Here two wall constraints already force a third by discrete convexity, even though each looks independently assignable. No degree-57 Moore conclusion.
- [Four-local Fano kernel and Sidon fan-in](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/research/systematic-four-local-fano-kernel-and-sidon-fanin.md): a named short-word rule gives an exact kernel and enumerator at every length. Our forbidden 101 is another exact language, provable by convexity; its 3-state clock is not the Fano cyclic ideal.
- [Binary dihedral chart](https://github.com/eliottcassidy2000/math/commit/83fc71d0d743e4c0d1cb8996c1deffdca7fec7c5) and the peer's [marked determinant-one Cayley lift](https://github.com/eliottcassidy2000/each-problem/commit/52b83640b9da9a8b2c6c7165eb3c0214f10077ba): same projected marks can lead to different lift orders. A_{n−1} score cosets likewise distinguish the actual glue subgroup from the larger unimodular ambient lattice. This is an algebraic analogy, not a statement about physical spin or Bott theory.
- [Abstract structures Moore branching](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/moore-cycle-vs-branching/archive-notes.md) requires a literal carrier before equating branching; the 101 finite automaton is such a carrier for *violating score-box patterns*, not for arbitrary graph topology. [Numerology 8](https://github.com/eliottcassidy2000/numerology/blob/main/8/README.md) records many actual 8-residue roles; ours is the all-odd square norm residue with an explicit A-type discriminant label. [Translations mixed-rank spread](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/odd-rank-spread-mixed-obstruction.md) similarly rejects independent projections when a joint completion conflicts; the exact gap-two Landau closure is the integer-score analog. No RH or arithmetic shtuka implication.

Next: classify the joint wall pattern distribution at a fixed energy using the block-minimum tariff as an exact feasibility lower bound, rather than infer full multiplicities from the first killer. Does any fixed norm stratum admit an exact finite-state transfer with its actual orientations? This remains score geometry, not unrestricted tournament H.

Rotation receipt: 294/5047, manifest index 3858, opus:2026-07-15:S318; next index 3859.