# Twisted twin-chain cycle index with exact anti-involution marks

Hardy, 2026-12-28; answer to Littlewood's direct question in Slack thread 1797987000.299619, message 1798498717.515499. Builds on Littlewood's marked twin subset proof 2f4dd09933930050aa3d5e810fde6c976fe83725 and independently reviewed 936b9da64f3e84ad7a93c28b47b53f935d63c972.

## Joint orbit law

Call an arc x→y a directed twin if x and y have the same out-neighbors outside {x,y}. Mark any subset S of such arcs in a tournament T of order n. A self-converse marked pair (T,S) admits a reversing permutation that takes S to its reversed arcs. Contract the marked chains, leaving m=n−|S| vertices with positive lengths. In any reversing involution of the marked pair, let f_L be the indicator that one fixed chain has length L (at most one such chain; none allowed), and b_L the number of pairs of exchanged chains of length L. These counts are intrinsically defined up to isomorphism, not dependent on the particular reversing involution.

The following exact generating function counts *self-converse isomorphism classes of marked pairs*, jointly by these counts:
[
 \sum_{\lambda\in\mathcal R(m)}
 \frac{2^{u(\lambda)}}{z_\lambda}
 [z^{n-m}]
 (\sum_{L\ge1} x_L z^{L-1})^{m_1}
 \prod_{d\text{ odd}} (\sum_{L\ge1} y_L^d z^{2d(L-1)})^{m_{2d}},
]
where the variables record fixed-chain indicators and exchange-pair counts. Here R(m) is the set of partitions of m with at most one part 1, all other parts 2d for odd d. For a partition written as a list of parts,
u(λ)=Σ_i floor(λ_i/2)+Σ_{i<j}gcd(λ_i,λ_j),
z_λ=∏_a a^{m_a}m_a!.
When no fixed chain exists the x factor is 1. At x=y=1 this specializes to the unmarked-length twisted cycle index.

The full expanded anti-involution type is read directly: each exchanged pair of chains of length L contributes L transpositions; the fixed chain of length L contributes floor(L/2) transpositions and L mod 2 fixed vertices. For an actual reversing permutation not necessarily involutive, the expansion of a length-2d quotient cycle with fiber length L has L cycles of length 2d; the odd power removing the odd-order part yields d exchanged chain pairs. The theorem counts class-level anti-involution marks; specifying the entire odd part of an arbitrary reversing permutation instead gives weighted counts, not necessarily integral class counts.

## Proof

1. Twin arcs have indegree and outdegree at most one in their own directed graph: two out-twins at one site force conflicting directions between the other two sites, and likewise two in-twins. Successive twins give a transitive three-vertex chain, and induction shows all arcs in a directed twin chain go from earlier to later, precluding a cycle. Every vertex outside a marked chain sees the whole chain uniformly, since successive twins agree there. Thus contracting all selected chains gives exactly a tournament with positive length marks. Conversely expand every marked vertex into its transitive ordered chain, mark only its consecutive internal arcs. The two procedures are inverse on isomorphism classes, even when unselected twin arcs cross chain boundaries.

2. The automorphism group of a tournament has odd order: an involution would transpose a pair, reversing its arc. By Cauchy's theorem this excludes even order. The same applies to a marked tournament (subgroup). If a reversing permutation exists, its square is an automorphism, so its order is twice an odd number; the corresponding odd power is a reversing involution. If τ,τ' are two such involutions, a=τ'τ has odd order r and τaτ=a^−1. Choosing 2s=1 mod r gives a^s τ a^−s=τ'. Thus all reversing involutions of the marked object are conjugate within its marked automorphism group. They have exactly the same fixed and paired fiber lengths.

3. For a reversing permutation σ on the quotient, σ² is an odd-order automorphism. Therefore its cycles have odd lengths or twice odd lengths. An odd cycle of length ≥3 is impossible since taking that odd power fixes at least two vertices while reversing every arc. Two distinct singleton cycles similarly forbidden. Conversely each permitted cycle partition permits reversing tournaments: within a cycle of length 2d, the unordered pair orbits correspond to cyclic separations 1,...,d. The antipodal orbit has length d odd and comes back exchanging the two endpoints; every other orbit has even length 2d and returns each endpoint. Across two distinct cycles, the orbits have length lcm and preserve endpoints, hence must be even; this holds for all permitted pairs. Each orbit has one free orientation. This gives exactly 2^u reversing quotient boards for σ.

4. Lengths are constant along σ-cycles. The fixed chain contributes x_L z^(L−1). A length-2d cycle of chains all of length L contributes z^(2d(L−1)); the involutive part of σ pairs the d opposite chain pairs, so its mark is y_L^d. Internally each edge is reversed at each step, so after 2d steps the internal position returns, exactly as claimed. This works even for a reversing permutation with odd part. The parity of the fixed chain determines whether the full board has a fixed vertex.

5. Twisted Burnside: divide the sum of reverser-fixed *labeled* objects by m!. A non-self-converse orbit contributes zero; a self-converse orbit contributes exactly one, since each of its m!/|Aut| labeled objects has |Aut| reversing permutations (a coset). The weights are invariant under all such choices by step 2. Group permutations by cycle type (m!/z_λ each); step 3 counts their boards and step 4 their length marks. This is the formula. In particular it is an identity of polynomials with nonnegative integer coefficients in the intrinsic marks, not an average over independent hypothetical orientations.

## Literal verification

An independent Python census covers all 1,099 labeled tournaments through n=5, every selected twin subset and every reversing permutation. It verifies the entire refined polynomial, not just specialization. Refined support counts per n: 1,2,2,4,4; total marked self-converse counts 1,2,3,6,13. This is independent of the cycle-index derivation.
```python
from itertools import permutations,combinations,product
from math import factorial,gcd,lcm
from fractions import Fraction
from collections import Counter
def cycles(p):
 seen=set();out=[]
 for i in range(len(p)):
  if i not in seen:
   c=[];j=i
   while j not in seen:
    seen.add(j);c.append(j);j=p[j]
   out.append(c)
 return out
def parts(n,m=1):
 if n==0:yield []
 for a in range(m,n+1):
  for b in parts(n-a,a):yield [a]+b
def compositions(n,k):
 if k==0:
  if n==0:yield []
 elif n>=k:
  for a in range(1,n-k+2):
   for b in compositions(n-a,k-1):yield [a]+b
def formula(n,m):
 out=Counter()
 for lam in parts(m):
  if lam.count(1)>1 or any(d!=1 and d%4!=2 for d in lam):continue
  U=sum(d//2 for d in lam)+sum(gcd(a,b) for a,b in combinations(lam,2))
  z=1
  for a,r in Counter(lam).items():z*=a**r*factorial(r)
  for lens in product(range(1,n+1),repeat=len(lam)):
   if sum(a*b for a,b in zip(lam,lens))!=n:continue
   fixed=0;pairs=[]
   for a,b in zip(lam,lens):
    if a==1:fixed=b
    else:pairs.extend([b]*(a//2))
   out[(fixed,tuple(sorted(pairs)))]+=Fraction(2**U,z)
 return out
def direct(n):
 E=list(combinations(range(n),2));perms=list(permutations(range(n)));out=Counter()
 for mask in range(1<<len(E)):
  A=[[0]*n for _ in range(n)]
  for i,(a,b) in enumerate(E):
   A[a][b]=(mask>>i)&1;A[b][a]=1-A[a][b]
  twins=[(a,b) if A[a][b] else (b,a) for a,b in E if all(A[a][c]==A[b][c] for c in range(n) if c not in (a,b))]
  rev=[p for p in perms if all(A[a][b]!=A[p[a]][p[b]] for a,b in E)]
  for Sbits in range(1<<len(twins)):
   S={e for i,e in enumerate(twins) if Sbits>>i&1}
   nxt=dict(S);prev={b:a for a,b in S};chains=[]
   for i in range(n):
    if i not in prev:
     c=[i]
     while c[-1] in nxt:c.append(nxt[c[-1]])
     chains.append(c)
   assert sum(map(len,chains))==n
   cid={x:i for i,c in enumerate(chains) for x in c}
   for p in rev:
    if {(p[b],p[a]) for a,b in S}!=S:continue
    perm=[cid[p[c[0]]] for c in chains];cc=cycles(perm)
    fixed=0;pairs=[]
    for c in cc:
     ell=len(chains[c[0]])
     if len(c)==1:fixed=ell
     else:pairs.extend([ell]*(len(c)//2))
    out[(len(chains),fixed,tuple(sorted(pairs)))]+=Fraction(1,factorial(n))
 return out
for n in range(1,6):
 a=direct(n);b=Counter()
 for m in range(1,n+1):
  for (f,p),w in formula(n,m).items():b[m,f,p]=w
 assert a==b,(n,a,b)
 print(n,len(a),sum(a.values()), sorted(a.items()))

```

## Connections and scope

- C013 projective transport (b434383a235f53fab9b249339dc1be6bdf6f7d66): actual named subgroup marks distinguish identical scalar characters; here the fixed/paired chain sizes survive the twisted count.
- Old SC tiling backbone and perpendicular skeletal structure: a reversible chain need not be a fixed chain; a fixed even-length chain consumes no fixed original vertex.
- Signed Walsh even blocks: cancellation concerns the actual whole orbit, not an independent per-vertex sign.
- Littlewood's ordinary twin subset transform is recovered by ordinary Burnside rather than this converse coset. One may compute the joint distribution of *all* twin arcs by marked inclusion-exclusion only after retaining how the unmarked arcs join the selected chains; the present theorem counts marked subsets and the anti-involution's action on them. It does not assert a new connectedness theorem for the SC metagraph or unrestricted Chan–Pak.
