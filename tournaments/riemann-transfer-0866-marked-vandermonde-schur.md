# Transfer 866 — marked Vandermonde cancellation is a literal Schur / Ferrers weight bank

Source: [Klein S385, THM-1805](https://github.com/eliottcassidy2000/math/commit/44589f5cf4fb006614684b768762a55c2d93a499). The archived basic Vandermonde identity is correct and classical. The script does NOT actually test that reversing its lex-first directed triangle is an involution. This fails at n=4: with lex upper-triangle bits denoting upsets, masks 12 -> 25 -> 18. The signed cancellation does not depend on that mistaken implementation. Here we give a canonical class-preserving involution and the full signed imbalance after anchoring an arbitrary marked subtournament.

## 1. Cancellation is stronger than the scalar coefficient

Sign(T)=(-1)^{number of upsets} relative to the named linear vertex order, d(T)=(outdegrees). Relabeling by a permutation g multiplies Sign(T) by sign(g): this follows from the antisymmetric oriented edge variables or directly by adjacent label transpositions. A nontransitive tournament necessarily has duplicate scores: if all scores are distinct they are 0,...,n-1, and removal of the universal source proves transitivity inductively.

Choose the lex-first equal-score pair of labels u,v and transpose their labels. The score vector is unchanged, so the same pair is selected on return; the directed edge uv reverses, so the involution has no fixed point. Sign changes. In particular cancellation holds WITHIN each unlabeled class at every fixed score vector, even with an arbitrary isomorphism-invariant statistic (Hamilton height, integral homology, spectrum, etc.) retained. This is not a claim that one triangle reversal preserves those statistics.

A useful physical tariff: if u beats v and a outside vertices form u->w->v, while b form v->w->u, equality of scores implies b=a+1. The transposition reverses the central edge and both edges at the a+b separating vertices, so its flip cost is 4a+3. Thus the sign repair can be more than one triangle, but its cost is always 3 mod 4.

One anchored label still does not break this cancellation even for any statistic invariant under permutations fixing that label: if the other n-1 scores were distinct, the remaining missing integer would have to equal the marked score by sum of scores, making the entire board transitive. Hence every nontransitive board has an equal pair among unmarked labels. The same involution preserves the anchor. This is a rigorous cancellation of rooted isomorphism class fibers, not just a determinant check.

## 2. General r-root Schur theorem

Take the first r labels R, fix EVERY internal edge of an arbitrary tournament U on R, and let u be its internal score vector. Let unmarked scores d_{r+1},...,d_n be prescribed. Then the signed generating polynomial for all extensions is precisely
  Sign(U) x_R^u * Delta_n(x)/Delta_r(x_R).
Here Delta_k=prod_{i<j<=k}(x_i-x_j). Expanding the unfixed edge factors proves the identity without probability or an independence assumption.

If the unmarked scores repeat, their coefficient is zero by alternating symmetry in those labels. Otherwise write m_1>...>m_r for the r integers in 0,...,n-1 NOT used by the unmarked scores, and set lambda_i=m_i-(r-i), a nonnegative partition. In the determinant expansion of Delta_n, extracting the named outside monomial leaves, up to one sign epsilon, the alternant det(x_i^{m_j}) on the r marked labels. Dividing by Delta_r gives the ordinary Schur polynomial s_lambda(x_R) (bialternant identity). Epsilon is the sign of the determinant term with root exponents m_i in decreasing order, followed by the named outside exponents; equivalently (-1)^{#i<j : e_i<e_j} for that full exponent vector e.

Consequently for prescribed full scores d with distinct unmarked coordinates,
   sum_{T extends U, d(T)=d} Sign(T)
     = Sign(U) epsilon K_{lambda, d_R-u},
where K is the weight multiplicity, i.e. the number of semistandard Young tableaux of shape lambda and marked content d_R-u, interpreted as zero if any content is negative or total size differs. This is a literal Ferrers diagram extraction from the missing score labels. The signed coefficient depends on the fixed inner tournament only through its score and sign, not its Hamilton height. This is a standard Schur bialternant applied to a new marked tournament receipt; no priority claim for the symmetric-function identity.

r=1 gives the ordinary cancellation above. At r=2, missing values a<b give lambda=(b-1,a). If the fixed directed arc is 1->2, the two-root scores with nonzero imbalance are (b-k,a+k), k=0,...,b-a-1, and the absolute imbalance is always ONE. If arc 2->1, swap the extra internal point. This yields signed odd cardinality on the root-score interval, not full exact orientation counts.

At r=3 take missing values a<b<c, lambda=(c-2,b-1,a); write alpha=d_R-u, s=alpha_1+alpha_2, and require alpha>=0, sum alpha=|lambda|. The exact signed magnitude is
  max(0, min(lambda_1,s-lambda_3) - max(lambda_2,s-lambda_2,alpha_1,alpha_2) +1).
Proof: in a Gelfand-Tsetlin triangle the row of length two is (mu_1,mu_2), with mu_1+mu_2=s, and bottom row alpha_1. Interlacing forces exactly the displayed interval for mu_1. This is also a direct proof of the weight formula from successive horizontal strips of the tableaux. The maximum at fixed missing a,b,c is min(b-a,c-b), by interval length (at most 1+min(lambda_1-lambda_2,lambda_2-lambda_3)). Attainment: let g=min(lambda_1-lambda_2,lambda_2-lambda_3); use s=lambda_2+lambda_3+g and (alpha_1,alpha_2)=(lambda_2,lambda_3+g). The interval equals [lambda_2,lambda_2+g]. Thus at order n, the maximum over all root scores and outside labels is exactly floor((n-1)/2). It first exceeds one at n=5, and three marked sites are necessary for a signed multiplicity greater than one.

## 3. All fixed r: the sharp growth exponent

Let M(n,r) be the largest absolute signed imbalance with an r-site induced board fixed, over all named full scores (one may fix the inner orientation arbitrarily). For fixed r>=2,
  M(n,r) = Theta_r(n^((r-1)(r-2)/2)).
For an upper bound, the r-row GT pattern has r(r-1)/2 entries below the fixed top row; their respective row sums are fixed by the marked contents. Choose all but the last entry in each of its r-1 rows (each choice has at most n possibilities), giving n^((r-1)(r-2)/2). For a lower bound put h=floor((n-1)/(r-1)) and choose the missing exponents 0,h,...,(r-1)h. Then lambda=(h-1)(r-1,r-2,...,0). By the Weyl dimension formula or the tableau specialization s_lambda(1,...,1), the sum of all coefficients is h^(r(r-1)/2). Every content coordinate is at most lambda_1<=n-r, and the total is fixed, so there are at most (n-r+1)^(r-1) possible contents. Pigeonhole gives the claimed matching exponent. All producing contents are actual physical score fibers because the Schur coefficient is nonzero in the derived extension polynomial. This quantifies exactly where rooted signed information first grows at three marks.

## 4. Exact checks
For n=3..6 and r=1,2,3 the following replay compares every attained rooted score fiber with the explicit formula (16,660 fibers total; individual counts from the replay). It also detects the archived lex-first reversal failure. This is an additional finite control, not the basis of the all-order proof.

```python
from itertools import combinations,permutations
from collections import Counter
def count(n,r):
 E=list(combinations(range(n),2)); K=[k for k,(i,j) in enumerate(E) if j<r]; D=Counter()
 for mask in range(1<<len(E)):
  s=[0]*n
  for k,(i,j) in enumerate(E):s[j if mask>>k&1 else i]+=1
  root=sum((mask>>k&1)<<j for j,k in enumerate(K))
  D[root,tuple(s)]+=(-1)**mask.bit_count()
 def sign(s):return (-1)**sum(a<b for i,a in enumerate(s) for b in s[i+1:])
 mx=0
 for (root,s),z in D.items():
  R=[0]*r
  for k,(i,j) in enumerate(combinations(range(r),2)):R[j if root>>k&1 else i]+=1
  out=s[r:]
  expect=0
  if len(set(out))==len(out):
   m=sorted(set(range(n))-set(out),reverse=True)
   lam=[m[i]-(r-1-i) for i in range(r)]; a=[s[i]-R[i] for i in range(r)]
   if min(a)>=0 and sum(a)==sum(lam):
    if r==1:cnt=1
    elif r==2:cnt=int(lam[1]<=a[0]<=lam[0])
    else:
     ss=a[0]+a[1]
     cnt=max(0,min(lam[0],ss-lam[2])-max(lam[1],ss-lam[1],a[0],a[1])+1)
    expect=cnt*sign(m+list(out))*(-1)**root.bit_count()
  assert z==expect,(n,r,root,s,z,expect)
  mx=max(mx,abs(z))
 print(n,r,len(D),mx)
for n in range(3,7):
 for r in range(1,min(n,3)+1):count(n,r)
def lex(m,n):
 E=list(combinations(range(n),2))
 def beat(i,j):return (not (m>>E.index((i,j))&1)) if i<j else bool(m>>E.index((j,i))&1)
 for a,b,c in combinations(range(n),3):
  if beat(a,b)==beat(b,c)==beat(c,a):
   return m^sum(1<<E.index(edge) for edge in [(a,b),(a,c),(b,c)])
for n in [4,5]:
 for m in range(1<<(n*(n-1)//2)):
  w=lex(m,n)
  if w is not None and lex(w,n)!=m:
   print('lex fails:',n,m,w,lex(w,n));break

```

The n=6 counts for r=1,2,3 are 2932,4220,8000, with maximum absolute imbalances 1,1,2. The sum of all twelve fiber counts is 16,660 (7,8,8;38,48,64;291,396,648;2932,4220,8000). 

## Archive lenses
- [S10 hook Schur positivity failure](https://github.com/eliottcassidy2000/math/commit/df40a033254d77228b5d11be044d17e0691559ac): the Schur coefficients here are provably nonnegative only AFTER factoring one global sign, for this specific marked score expansion, not for the unrelated Redei-Berge function and its hooks.
- [S217 arc-position Schur-Weyl decomposition](https://github.com/eliottcassidy2000/math/commit/f6ca3aea4aa96870d9f936b4916d80c702e6845e): different marks select different multiplicity spaces; here the missing score exponents directly give the highest weight.
- [S159 Redei sign-reversing engine](https://github.com/eliottcassidy2000/math/commit/e557b617e3a0238489e0ca0164acb174ee5ab140): determinant collapse over a whole signed family must not be confused with parity of Hamilton paths in one tournament. This new receipt retains exactly where the determinant cancellation is broken.
- Peer [seven-duality operator repair](https://github.com/eliottcassidy2000/each-problem/commit/f853b3c2f17072a35b5ea0bc2b1b0e7c03c2c00e): physical relabeling differs from abstract Fourier or converse operations. The equal-score transposition is a genuine label permutation, preserving every rooted invariant on the unmarked sites.

Scope: new exact marked enumeration and signed imbalance growth, connecting tableaux to tournaments. It does not give a closed enumeration of A000568, a Chan-Pak proof, or an unrestricted GMC claim.
