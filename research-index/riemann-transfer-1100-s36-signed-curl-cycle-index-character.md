# Transfer 1100 — S36: signed-curl fixed-point character, not just its dimension

2027-01-02. Frozen [Session36 information/curl/contexts](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session36_information_curl_contexts_20261023). Personally read README, SYNTHESIS, lattice/METRIC_CURL_RECOVERY, root/CURL_CONNECTED_GRAPH_ENUMERATION, root/UNLABELLED_CURL_NECKLACES, audit/COCENTER_ADDENDUM. Source proves a signed labelled curl fibre is one cyclic SCC word, and its unweighted cardinality agrees with connected labelled graphs; no equivariant bijection. We extend it to every individual permutation trace.

## The labelled cycle-index transform

Write cycle type lambda=(a_1,...,a_r) for a permutation sigma, with named cycle occurrences, and z_lambda=prod_i i^(m_i)m_i!. Let F(lambda) be its fixed tournament count, equal to zero if any a_i is even, and otherwise
F(lambda)=2^[sum_i (a_i-1)/2 + sum_(i<j) gcd(a_i,a_j)].
Reason: the antipodal orbit of an even vertex cycle reverses an arc; for odd cycle lengths all unordered-edge orbits can be oriented freely once, with the stated orbit sizes/counts.

Define the ordinary cycle-label cumulant
K(lambda)=sum_(set partitions pi of {1,...,r}) (-1)^(|pi|-1)(|pi|-1)! product_(B in pi) F((a_i)_(i in B)).
Then the fixed-point character of the full signed-curl quotient is exactly
C(lambda)= sum_(L divides gcd(a_1,...,a_r)) phi(L) L^(r-1) K(lambda/L).       (1)

Equivalently write Z_T(p)=1+sum_lambda F(lambda)p_lambda/z_lambda, the full labelled cycle index of tournaments. For the nonempty curl quotient,
Z_C(p)=sum_(L>=1) phi(L)/L * log Z_T(p_L,p_(2L),p_(3L),...).                 (2)
All series formal. Formula (1) keeps the physical permutation cycles, rather than identifying independent fixed-curl and fixed-graph counts.

### Direct proof (no enumeration assumptions)

A curl is a cyclically ordered partition into nonempty strong components with strong tournaments on the blocks. Root its cyclic word at one of its ell distinct labelled blocks. A fixed curl has a unique rotation j mod ell by which sigma sends its blocks to one another. Let L be the order of this rotation and t=ell/L. There are phi(L) possible rotations of that order. Every sigma-cycle has length divisible by L since it returns to its block only after a multiple of L steps.

There are t orbits of the block slots under that rotation; select the representatives in cyclic root coordinates 0,...,t-1 (the rotation step is t times a unit mod L). Each named sigma-cycle is assigned to exactly one of the t slot orbits. If its length is L*a_i', choose one of L cyclic residue classes for its letters on the representative block; the rest are then forced by sigma. This gives L^r assignments per ordered partition of the named cycles into t nonempty groups, and the strong tournament on each representative block must be invariant under sigma^L, whose lengths are a_i'. All other block orientations are then forced. Conversely any such data reconstruct the rooted fixed curl with its rotation j. Divide by ell to forget the root (each labelled cyclic word has ell distinct roots). For fixed L the total is phi(L)L^(r-1) times the sum over t of (1/t) times the ordered partitions of the named cycles weighted by fixed strong tournament counts on the blocks.

To recognize that sum, define Z_S as the labelled cycle index for nonempty strong tournaments. Ordered SCC decomposition of a fixed tournament preserves each block as a set and supplies the same cycle-label partition with no rotational freedom. Hence Z_T=1/(1-Z_S) coefficientwise. The series sum_t Z_S^t/t = log Z_T. Expanding log Z_T by nonempty cycle subtypes is precisely the set-partition cumulant K(lambda) divided by z_lambda (ordered t-block partitions supply t! and the log contributes (-1)^(t-1)/t). Relabelling a cycle of length a by L*a multiplies z by L^r, giving (1) and (2).

Weighted version: for any multiplicative SCC weight H^s, replace F by the sum of H^s over fixed labelled tournaments, and use K at parameter L*s in the L-th term. Indeed each block structure is transported to L isomorphic copies, so its weight is raised to the L-th power. This is the marked version of the source's Adams operation, not merely substituting z^L in an ordinary EGF.

## Sharp character support and full-cycle discrepancy

**Corollary.** C(lambda)>0 iff all a_i have EXACTLY the same dyadic valuation. If sigma fixes a curl then after its block-rotation order L, each component automorphism has odd order (an involution reverses a transposed arc). Therefore every quotient length a_i/L is odd, giving necessity. Conversely if every a_i has v2=a, set L=2^a and put each sigma-cycle into its own block orbit; its representative block has an odd number of vertices and supports a cyclic strong tournament invariant under the induced cycle (including singleton). Choose a cyclic order of these block orbits and rotate all by the same order-L step; this produces an actual fixed curl. Positive support cannot be inferred just from the ordinary tournament character, which vanishes at any even cycle.

More generally a 2-subgroup H of S_n fixes some signed curl iff it is cyclic and acts semiregularly on the physical vertex set (each nonidentity group element fixes no vertex). Necessity: the block rotation homomorphism has odd-order kernel, so it is injective on H; any nontrivial rotation moves all blocks, hence every vertex. Sufficiency: for a cyclic semiregular H, apply the preceding construction to a generator. This is stronger than merely saying the curl stabilizer's Sylow 2-subgroups are cyclic.

At an n-cycle, (1) reduces to
C((n))=sum_(L|n,n/L odd) phi(L) 2^((n/L-1)/2).
For odd prime p, this is 2^((p-1)/2)+p-1. In contrast the connected-graph character at a p-cycle is 2^((p-1)/2)-1: any nonempty symmetric difference-set of a prime cyclic group generates it, and the empty graph is disconnected. Thus equal total cardinalities conceal a precise character gap of p (already3 at p=3). This is an elementwise representation-theoretic obstruction, stronger than the source's full-group fixed-set observation. It is not a claim that all nontrivial class traces have the same sign of gap.

## Verification and archive lenses

All 33,867 labelled tournaments at n=1..6 were directly mapped to complete signed triangle tensors, deduplicated, and tested under named permutations of each of the 29 cycle types. Formula (1) exactly agrees. Burnside from this character gives unlabelled curl counts 1,1,2,3,9,45, as in source. Independently check long-cycle formula through n=50 and the exact p gap for p=3,5,7,11,13,17. No general Hamilton-spectrum realization.

Three archive connections:
- [Corrected tournament Burnside](https://github.com/eliottcassidy2000/math/commit/d76cbb5789ea223d2b6ac61e33da4916562fe8bf): the even-cycle obstruction is on physical arcs. Curl quotient permits even cycles only when they share one block-rotation valuation.
- [THM-516 gcd/totient reframe](https://github.com/eliottcassidy2000/math/commit/fe2d5a1e10e1477c42a925c27dc4434698038f2b): divisor information in actual cycle counts; (1) adds a second totient and a genuine labelled logarithm.
- [Moment/cumulant necklace law](https://github.com/eliottcassidy2000/math/commit/51cf70409887cbafc98c81e403a2963ec19fc035): distinguish signed set partitions from cyclic quotient and physical mark budget.

Peer connection: Nemenyi's grade-resolved S_n character and dyadic Burnside accelerator were separate exact character reads, while Euclid's newest twin-doubling involution maps signed to unsigned path evaluation without identifying all quotient characters. The present character formula describes the signed curl SCC quotient, not the signed Hamilton evaluator or Chan–Pak.

```python
from itertools import combinations
from math import gcd,prod,factorial
from functools import lru_cache,reduce
from fractions import Fraction
def parts(n,cap=None):
 if n==0:yield ();return
 for x in range(min(cap or n,n),0,-1):
  for y in parts(n-x,x):yield (x,)+y
def phi(n):return sum(gcd(n,x)==1 for x in range(1,n+1))
def fix_t(c):
 if any(x%2==0 for x in c):return 0
 E=sum((x-1)//2 for x in c)+sum(gcd(x,y)for i,x in enumerate(c)for y in c[i+1:])
 return 1<<E
def setparts(n):
 if n==0:yield ();return
 for p in setparts(n-1):
  yield p+((n-1,),)
  for i in range(len(p)):yield p[:i]+(p[i]+(n-1,),)+p[i+1:]
@lru_cache(None)
def cum(c):
 return sum((-1)**(len(p)-1)*factorial(len(p)-1)*prod(fix_t(tuple(c[i]for i in g))for g in p)for p in setparts(len(c)))
def fix_c(c):
 g=reduce(gcd,c)
 return sum(phi(d)*d**(len(c)-1)*cum(tuple(x//d for x in c))for d in range(1,g+1)if g%d==0)
def graph_fix(c):
 # Connected undirected cyclic n-cycle fixed point case
 n=c[0]
 assert len(c)==1
 return sum(1 for mask in range(1<<(n//2)) if reduce(gcd,[n]+[d+1 for d in range(n//2) if mask>>d&1])==1)
def perm(c):
 out=[];b=0
 for x in c:
  out.extend([b+(i+1)%x for i in range(x)]);b+=x
 return out
def sign_perm(p):return (-1)**sum(p[i]>p[j] for i in range(len(p)) for j in range(i+1,len(p)))
checks=boards=0
for n in range(1,7):
 E=list(combinations(range(n),2));tri=list(combinations(range(n),3));eindex={x:i for i,x in enumerate(E)}
 tidx={t:i for i,t in enumerate(tri)}
 keys=set()
 def read(k,i,j):
  if i<j:return 1 if (k>>eindex[i,j])&1 else -1
  return -read(k,j,i)
 for k in range(1<<len(E)):
  keys.add(tuple(read(k,i,j)+read(k,j,l)+read(k,l,i)for i,j,l in tri));boards+=1
 mass=0
 for c in parts(n):
  p=perm(c)
  P=[]
  for i,j,k in tri:
   t=(p[i],p[j],p[k])
   P.append((tidx[tuple(sorted(t))],sign_perm(t)))
  value=sum(all(key[i]==s*key[j]for i,(j,s) in enumerate(P))for key in keys)
  assert value==fix_c(c),(n,c,value,fix_c(c))
  z=prod(x**c.count(x)*factorial(c.count(x))for x in set(c))
  mass+=Fraction(value,z);checks+=1
 print(n,len(keys),mass)
assert boards==33867
for n in range(1,51):
 assert fix_c((n,))==sum(phi(d)*2**((n//d-1)//2)for d in range(1,n+1)if n%d==0 and (n//d)%2==1)
for p in [3,5,7,11,13,17]:
 assert fix_c((p,))-graph_fix((p,))==p
print('checked boards',boards,'cycle types',checks,'long cycle formulas',50)
```
