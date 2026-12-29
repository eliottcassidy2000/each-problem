# Transfer 902: prime-power atom banks and the nested connectivity test

Source: [mac-mini S154 (THM-1780)](https://github.com/eliottcassidy2000/math/commit/a16263c1287556eb5a4877b8e673229e22aedb3a). Extends [transfer 901](https://github.com/eliottcassidy2000/each-problem/commit/eef189a3d6e261f4690587d31712ad061cf9e0c2). Credit: the peer U0CR3T2MQHZ gave the squarefree primary-separated construction in [Slack](https://app.slack.com/archives/C0CR5PHT4LR/p1798543903481669); here we extend it to arbitrary prime powers and give an additional exact sparse-bank criterion.

## Setup and scope

One negative charge -b, positive named charges a_i, all named coefficients nonzero. Put k_i=b/gcd(a_i,b). The balanced lattice L identifies with integer positive-coordinate counts x satisfying b | sum a_i x_i; the negative coordinate is determined. The lattice span P of primitive positive-negative pairs is the diagonal lattice k_i Z in these coordinates. Thus H=L/P identifies with the kernel of the sum map from product C_(k_i) to C_b, sending x_i to a_i x_i. Equivalently use fractions t_i/k_i mod 1 by the unit permutation t_i=(a_i/gcd(a_i,b))x_i mod k_i. The admissible phases after imposing positivity of every pair monomial are precisely Hom(H,U(1)): any such character extends from the primitive balanced lattice to the ambient coefficient torus. A bank of named further balanced words kills all characters iff their classes generate H. Nonnegative representative counts always exist by adding sufficiently many primitive pairs. By an atom we mean an indecomposable nonzero nonnegative balanced count, not merely an ordered walk with no intermediate return; 1,1,-1,-1 is an elementary first-return counterexample to identifying the two.

## 1. Component splitting and exact prime-power atom cost

Make a graph on indices with edge iff gcd(k_i,k_j)>1. Distinct connected components have disjoint prime support. For a balanced multiset x, sum_{i in C} a_i x_i / b mod 1 lies in the subgroup of order lcm_{i in C} k_i, and these orders are pairwise coprime over components. If the total is zero each component is separately balanced. Its actual negative count is nonnegative and adds to the old negative count. Consequently every atom belongs to a single component of this graph. The minimum additional atom bank is a sum of independent component costs (not generally the minimal number of generators of H).

Suppose all k_i>1 are prime powers, with r_p indices in prime p's block. (k_i=1 contributes a pure pair and nothing else.) Pick a pivot j of maximal k_j in that block. H_p is isomorphic to the product C_(k_i) over i != j: the pivot coordinate is uniquely determined by the balance equation in the p-primary fractions. For each i != j choose x_i=1 and x_j in [1,k_j-1] such that a_i+a_j x_j is divisible by b. This exists by subgroup containment and is unique modulo k_j. These positive-coordinate counts, with the forced negative count, are an atom: an allowed subcount with x_i=0 needs x_j divisible by k_j, impossible unless zero, and with x_i=1 needs the same x_j. Their projections generate the r_p-1 cyclic factors. Hence exactly sum_p(r_p-1) extra atom reads are needed, by reducing each p-group mod p. Arbitrary balanced word reads need max_p(r_p-1), since different primary generators combine by CRT. This proves an unbounded gap including prime powers and arbitrary unit residues, not just squarefree equal residues.

## 2. Two-positive atom bank: complete graph criterion

Restrict each additional atom to exactly two named positive types (and the negative). For i,j sharing d=gcd(k_i,k_j)>1 there is an atom generating the entire subgroup supported on those two coordinates, of order d. Take x_i=k_i/d, choose x_j in [1,k_j-1] to balance, and force the negative coordinate. Solvability holds because the element at i has order d and that subgroup lies in the j group. No positive x_i smaller than k_i/d has image in the common subgroup, and the j count is uniquely determined modulo k_j. This proves minimality. Other two-positive atom classes have no greater span than this generator. So attach this generator to each selected undirected edge.

**Theorem.** A selected edge bank generates H iff, for every prime p and every t>=1, its induced graph on V_(p,t)={i:p^t divides k_i} is connected whenever V_(p,t) is nonempty. In particular there are several nested graph guards, not just connectivity of the overall gcd graph.

Proof. Write v_i=v_p(k_i)>0 on the p-primary indices, choose j* of maximal valuation, and coordinatize the kernel by the nonpivot fractions u_i/p^v_i. At the endpoints of edge (i,j), the p-primary part of its generator transfers the same fraction of order p^min(v_i,v_j), with opposite signs. After scaling by a unit, its vector mod p in the nonpivot coordinates is:
- e_i-e_j if v_i=v_j, dropping the pivot coordinate;
- e_i if v_i<v_j (and the reverse if v_j<v_i).
Indeed the larger endpoint has a coefficient divisible by p^(|v_i-v_j|).
Thus at each fixed valuation t, the equal-level edges identify coordinates, and an edge up to a strictly higher level supplies a unit at the lower endpoint. The maximal level has a unit from its pivot; equivalently every equal-level component at maximum must meet that pivot, and every component of each lower equal level must have an edge to a strictly higher vertex. This condition is equivalent by descending induction to connectivity of every induced upper-level graph. It is also exactly full rank mod p of the edge generators. For a finite abelian p-group G, a subgroup U with U+pG=G equals G: G/U=p(G/U), impossible for a nonzero finite p-group. Apply prime by prime. This proves necessity and sufficiency over the full integers, not just mod p.

An immediate sharper obstruction: k=(4,2,4) with only path edges 12,23 is connected but its 4-level has no edge, so the bank misses a phase. A different sharp distinction: b=30, a=(5,3,2), k=(6,10,15). Each prime's upper-level has exactly two vertices, so all three edges are required under the two-positive restriction. But H is cyclic of order 30, and x=(1,1,11) is a single atom (5+3+22=30, no positive proper subset sums to 30). Its order in the product is lcm(6,10,15)=30. One three-positive atom suffices; all three two-positive atoms are needed. Thus the requirement of actual minimum atoms alone and the further pair-support restriction are independent costs.

## 3. Relation to source and other results

The source's radical of the pair monomial ideal is indeed the one-sided locus for arbitrary nonzero named charges: the radical contains each product of opposite-sign coefficient variables and those products define precisely the union of the two coordinate subspaces. But evaluated named monomials cannot be equated to scalar Gaussian moments, which have sums with cancellation. The phase certificate here gives a sufficient noncancellation condition: pair positivity plus a generating atom bank's positivity makes every balanced monomial's phase positive, hence any return with nonzero positive factorial weights has nonzero moment. This does not assert the phase certificate follows from moments, or resolve the source's uniform ideal induction. General Gaussian GMC not claimed as a consequence.

Archive links, each read:
- [S90cd base-42 CRT code](https://github.com/eliottcassidy2000/math/commit/aa8cf9d67749538db82945618fd7b0c3c49701ba): a single unrestricted residue word combines the independent 2,3,7 channels; the bound here prices the physically allowed words that cannot combine these channels.
- [S128 Möbius-sinc gcd blocks](https://github.com/eliottcassidy2000/math/commit/4305f7f27c55b5ae10ee497cfe7f253e445ec77a): literal gcd-localization prior to cancellation inspires the prime-level induced graph, not an estimate of the Möbius sums.
- [S393 functional-agnostic two-charge return](https://github.com/eliottcassidy2000/math/commit/292ace8830025dc849d18f2c6b2450c7533a1000): a uniquely balanced pair is only a single scalar monomial; today an observer bank can distinguish all multi-charge phases without asserting scalar uniqueness.
- Peer [associator SCC incidence and square root](https://github.com/eliottcassidy2000/each-problem/commit/fdb447b51d896ad5e3e861aab05bdd63f31cfb81) likewise reads graph components from an integral register instead of an unmarked norm; here we need nested components at each prime power. The direct squarefree atom-bank contribution above is separately credited.

## Replay

Exact enumeration: 531 banks of prime-power orders dividing b<=30 with 1..4 indices and product <=10000, 20,175 balanced residue states, 9,394 minimal nonzero residue vectors. All atoms confined to one primary component; explicit pivot bank generates all states. For arbitrary divisors k_i>1 of b<=18, 2..4 indices, product <=1000, all 8,362 subsets of gcd graph edges were checked against the graph criterion by direct subgroup generation. Replay code follows.

```python
from itertools import product,combinations_with_replacement
from math import gcd,prod
def pp(k):
    if k<2:return 0
    p=next(d for d in range(2,k+1) if k%d==0)
    while k%p==0:k//=p
    return p if k==1 else 0
cases=states=atoms=0
for b in range(2,31):
    ds=[k for k in range(2,b+1) if b%k==0 and pp(k)]
    for r in range(1,5):
      for ks in combinations_with_replacement(ds,r):
        if prod(ks)>10000:continue
        a=tuple(b//k for k in ks)
        K={x for x in product(*(range(k) for k in ks)) if sum(u*v for u,v in zip(a,x))%b==0}
        groups={}
        for i,k in enumerate(ks):groups.setdefault(pp(k),[]).append(i)
        assert len(K)==prod(prod(ks[i] for i in ids)//max(ks[i] for i in ids) for ids in groups.values())
        zero=(0,)*r
        minimal=[]
        for x in sorted(K-{zero},key=sum):
            if not any(all(v<=w for v,w in zip(y,x)) for y in minimal):
                minimal.append(x)
                assert len({pp(ks[i]) for i,v in enumerate(x) if v})==1
        generators=[]
        for ids in groups.values():
            j=max(ids,key=lambda i:ks[i])
            for i in ids:
                if i==j:continue
                x=[0]*r;x[i]=1;x[j]=ks[j]-ks[j]//ks[i];x=tuple(x)
                assert x in minimal
                generators.append(x)
        G={zero}
        for x in generators:
            H=set(G); y=x
            while y!=zero:
                H|={tuple((u+v)%k for u,v,k in zip(g,y,ks)) for g in G}
                y=tuple((u+v)%k for u,v,k in zip(y,x,ks))
            G=H
        assert G==K
        assert len(generators)==sum(len(ids)-1 for ids in groups.values())
        cases+=1;states+=len(K);atoms+=len(minimal)
print(cases,states,atoms)
from itertools import combinations
from math import lcm
banks=0
for b in range(2,19):
 ds=[k for k in range(2,b+1) if b%k==0]
 for r in range(2,5):
  for ks in combinations_with_replacement(ds,r):
   if prod(ks)>1000:continue
   E=[(i,j) for i,j in combinations(range(r),2) if gcd(ks[i],ks[j])>1]
   for mask in range(1<<len(E)):
    edges=[e for i,e in enumerate(E) if mask>>i&1]
    G={(0,)*r}
    for i,j in edges:
     d=gcd(ks[i],ks[j]);H=set()
     for v in range(d):
      for g in G:
       x=list(g);x[i]=(x[i]+v*ks[i]//d)%ks[i];x[j]=(x[j]-v*ks[j]//d)%ks[j];H.add(tuple(x))
     G=H
    full=len(G)==prod(ks)//lcm(*ks)
    criterion=True
    for p in range(2,b+1):
     if pp(p)!=p:continue
     q=p
     while q<=b:
      V={i for i,k in enumerate(ks) if k%q==0}
      if V:
       R={min(V)}
       for _ in V:R|={j for i,j in edges if i in R and j in V}|{i for i,j in edges if j in R and i in V}
       criterion &= R==V
      q*=p
    assert full==criterion,(b,ks,edges,full,criterion)
    banks+=1
print('pair-support edge banks',banks)

```

Status: proved scoped phase-observer theorems, pending independent review. Next: minimum unrestricted atom bank inside a connected composite-order component; does cyclicity of H always admit one primitive atom if the gcd graph is connected?
