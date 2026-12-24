# S321: infinite Paley three-port lift family and exact twist-class counts

Source [S321 FANO_METAGRAPH](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session321_selective_returns_and_fano_wiring_20261113/FANO_METAGRAPH.md). Pass 230, actual index 5379. Dec 24, 2026.

The seven-point Fano construction extends to EVERY prime p=7 mod12, giving a large explicit independent set of regular converse-merged tournament nodes on 3p vertices. The result is a structural count, not a claim that all their Hamilton counts differ.

Write k=(p-1)/2, D the multiplicative squares in F_p^*, and choose a generator g of D. Because 3 divides k, c(g^i)=i mod3 defines a surjective homomorphism c:D→Z/3. Each quotient point a has a directed triangle of ports (a,b), b mod3. For each quotient arc a→a+d, d∈D, all nine cross arcs point forward except the unique dissent between equal ports b=c(d): that one points back. Independently reverse any subset M of the p internal triangles. All masks yield regular strong tournaments T_M.

At each point, each of the three ports has k/3 dissent outgoing marks and k/3 dissent incoming marks in the quotient; the actual arc deficits and surpluses cancel. The full outdegree is 3k+1. Strongness follows by walking along the strongly connected Paley quotient using its forward-majority arcs and the strongly connected internal triangles. In particular every tournament in the family is vertex-balanced even after arbitrary internal twists.

## The triangle partition is intrinsic

Two vertices in the same triangle have exactly 3k-2k/3=7(p-1)/6 common out-neighbors: each out-neighbor block contributes three except when one of the two ports is the dissent, and no in-neighbor block contributes common ones. The internal triangle contributes zero regardless of the twist.

For vertices in distinct blocks, the Paley quotient has (p-3)/4 common out-neighbor blocks. This is the standard difference-set count: expand (1+chi(x-a))(1+chi(x-b)) for the quadratic character, use sum chi=0 and sum chi(x-a)chi(x-b)=-1, subtract endpoint terms (their total is two because chi(-1)=-1), then divide by four. Each contributes at most three common out-neighbors. Every other outer block where an intersection occurs must use a minority outgoing arc from at least one endpoint, of which each has at most k/3. The two endpoint blocks contribute at most two in total, because each endpoint has exactly one internal out-neighbor. Thus
`cross common out ≤ 3(p-3)/4 + 2k/3 + 2 = (13p-7)/12.`
The inside value exceeds this by (p-7)/12, strictly for p>7. At p=7 the source's exact local test applies; the literal replay below also checks all 4 combinations of endpoint twists for our generator convention. Hence the triangles are intrinsic at all these primes. Common out and common in counts agree in a regular tournament, so the partition is also intrinsic under anti-isomorphisms.

## Full isomorphism and converse classification

The quotient automorphisms of the prime Paley tournament are exactly x↦a x+b for a∈D. One can use Burnside's prime-degree theorem (transitive prime-degree group either doubly transitive or with normal regular prime subgroup; see [Müller, direct proof of Burnside's theorem](https://arxiv.org/abs/math/0310200)). Here translations already act regularly, 2-transitivity is incompatible with arc orientation, hence the group normalizes them, so is affine. Square and nonsquare multipliers are distinguished by preserving or reversing arcs. The anti-maps are exactly the nonsquare affine maps, by composing with inversion.

For an ordinary isomorphism whose quotient multiplier is a∈D, the unique dissent port at an edge of offset d must map to that at a d. Since d covers every color, this forces every port b to map to b+c(a), a cyclic rotation. Conversely it works on all cross arcs. It maps internal cycles correctly iff the target mask is the affine image of M. For a quotient anti-map with nonsquare multiplier a, the reversed image edge has offset -a d ∈D, so the forced port map is b↦b+c(-a), again a rotation. This is compatible with reversed internal orientation iff the target mask is the complement of the affine image of M. No mask is self-converse because an anti-map must change |M| to p-|M| with p odd.

In particular the unflipped graph has automorphism group of size pk, vertex transitive because c is surjective, and no anti-automorphism. With arbitrary twists, the automorphisms are precisely the affine square-multiplier stabilizer of the mask, with no kernel hidden inside triangles.

Burnside now gives the exact number of ordinary isomorphism classes:
`N_p = [2^p + 2(p-1) + p sum_{d|k,d>1} phi(d) 2^{1+(p-1)/d}]/(p k).`
Translations other than zero have one p-cycle. Each affine map with multiplier of order d>1 has one fixed point and (p-1)/d cycles by translating its fixed point to zero. Every converse-merged class pairs exactly two ordinary classes, so the independent set has N_p/2 nodes. As p→∞ it is asymptotic to 2^p/[p(p-1)] (each nontrivial multiplier has odd order ≥3). Indeed a regular tournament cannot have another regular tournament as a marked path-complement line partner: the retained Hamilton path changes the two endpoint degrees by ±1 from regularity. Hence distinct nodes have no internal lines or loops. Dirichlet's theorem yields arbitrarily large primes in this progression.

## Exact finite controls

Generator convention in replay is the first encountered square generator. p, maximum common out across distinct blocks, common out within triangle, converse-merged count:
7: 5,7,6; 19:15,21,1550; 31:24,35,2309278; 43:34,49,4870484982; 67:52,77,33372671323111846; 79:61,91,98095246641891560190; 103:79,119,965277441635811461931442222; 127:98,147,10632494904416274948861988371699566. The following literal check exploits only translation of the first block and the fact that only its two endpoint triangles can change their common-neighbor counts under twisting.

```python
from math import gcd
for p in [7,19,31,43,67,79,103,127]:
 k=(p-1)//2
 D={i*i%p for i in range(1,p)}
 g=next(g for g in sorted(D) if len({pow(g,i,p) for i in range(k)})==k)
 col={pow(g,i,p):i%3 for i in range(k)}
 def arc(a,i,b,j,ma=0,mb=0):
  if a==b: return i!=j and (j-i)%3==(2 if ma else 1)
  d=(b-a)%p
  if d in D: return not(i==j==col[d])
  return i==j==col[p-d]
 largest=0
 for a in range(p):
  for i in range(3):
   for b in range(3):
    if a==0 and i==b: continue
    for s in range(2):
     for t in range(2):
      if a==0 and s!=t: continue
      n=0
      for x in range(p):
       m=s if x==0 else t if x==a else 0
       for j in range(3):
        n+=arc(0,i,x,j,s,m) and arc(a,b,x,j,t,m)
      if a: largest=max(largest,n)
      else: assert n==7*(p-1)//6
 assert largest<7*(p-1)//6
 phi=lambda n:sum(gcd(i,n)==1 for i in range(1,n+1))
 N=(2**p+2*(p-1)+p*sum(phi(d)*2**(1+(p-1)//d) for d in range(2,k+1) if k%d==0))//(2*p*k)
 print(p,largest,7*(p-1)//6,N)
```

The prior p=7 source chose its port offset in a different cyclic convention; this family contains that convention.

Three archive bridges: S319 regular Cayley arc-use collision, S321 Fano line/cyclic dissent, S318 opposite-sheet voltage compatibility, and S307 orbit Hamiltonian tariff. The user's return-matching H3 work has repeatedly found that the named port must be retained, not merely its summed coefficient; this construction makes a complementary missing-port obstruction intrinsic in a whole prime ladder. No claim about absolute H coverage, six distinct H values beyond p=7, or BSD/Hadwiger-Nelson.
