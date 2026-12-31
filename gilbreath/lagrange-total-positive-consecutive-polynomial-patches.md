# Strictly totally positive patches in actual prime difference triangles

Write G₀(i)=(p_(i+1)−p_i)/2 for consecutive odd primes, and G_(d+1)(i)=|G_d(i+1)−G_d(i)|. Choose r marked cells G_(d_j)(i+b_j) with **distinct rightmost prime offsets** h_j=b_j+d_j+1, indexed with h_1<…<h_r. Shift the offsets together to have min b_j=0. Fix D≥1, a number of successive anchors T≥1 and 7/12<θ<1. List all monomials of total degree at most D in the r cells in increasing colex order (compare exponents at the largest differing j).

**Theorem.** In every sufficiently large [X,X+X^θ] there are ≫ X^θ/(log X)^k disjoint bounded-span consecutive-prime blocks on which the T-row monomial evaluation matrix at consecutive anchors is **strictly totally positive**: every square minor, using any row and column subsets in inherited order, is positive. The constants and k may depend on the fixed data. Any fixed finite list of such tests can share the same block.

Consequently on such a block every nonzero polynomial using s≤T of the allowed monomials vanishes at at most s−1 anchors. The coefficients may be chosen *after* seeing the primes. A union of polynomial zero sets with Σ(s−1)<T cannot cover the anchors. In particular the set of actual windows at any fixed depth and width is Zariski dense. There is even a constant C such that the same per-polynomial zero bound holds modulo **every** M>C, for coefficients primitive relative to M. This last assertion is not a claim that the evaluation matrix is invertible mod M.

## Proof

Use [Maynard, Dense clusters of primes in subsets, Theorem 3.4, p. 5](https://compositio.nl/Content/prize2018_maynard.pdf#page=5) and the [bounded shift and intervening-site construction](https://github.com/eliottcassidy2000/each-problem/commit/fa409fb4d18272c5bc12bc656c20172be5d09d66). The new step is to force every nonlinear minor simultaneously, even on overlapping rows.

Take m=T+max h_j, increasing if necessary for multiple tests, and fix Maynard's k for m and ε with 7/12+ε<θ. Let L be even and divisible by all primes through k. Choose K>2D+2 and a sufficiently large fixed integer B. Take k shifts

    H_l = L B^(K^l),   0≤l<k.

Arrange the base n≡1 mod L. At each nonselected integer shift in the span prescribe compositeness by a separate prime larger than the span and coprime to L. The fixed CRT progression n=a+Qt yields admissible forms Qt+a+H_l: nonzero modulo every prime dividing Q, while each remaining prime is larger than k. On a parameter interval of size comparable to X^θ/Q starting at size X/Q, all forms lie in the desired prime interval and the fixed coefficient bounds in Theorem 3.4 hold for sufficiently large X. Thus ≫ X^θ/(log X)^k bases have at least m surviving primes. All survivors are consecutive inside this span. Removing overlaps costs only a fixed factor, since the full span is constant.

Let a_s=K^(l_s) for the increasing subsequence of surviving shifts. Evaluate in the indeterminate B first. Each cell whose right endpoint is s has leading term (L/2)B^(a_s) with all lower exponents smaller. Initially this is the gap formula. At the next fold, the right parent has the later endpoint, so its difference from the left is eventually positive, with precisely that new leading term. There are finitely many subsequences and tests, so choose one B large enough for all signs.

At anchor i a monomial with exponent vector α has degree in B

    E(i,α)=Σ_j α_j a_(i+h_j),

with positive leading coefficient. For i<i' and α<β in colex order, put l=max{j:α_j≠β_j}. The difference

    E(i',β)−E(i',α)−E(i,β)+E(i,α)

is positive: its largest term has positive coefficient at a_(i'+h_l). All other terms use earlier indices. Their total possible negative contribution is at most 2D a_(i'+h_l)/K, since the two negative sums are E(i',α) and E(i,β) after canceling the common higher digits. Thus sorting any inverted pair strictly raises a permutation term's leading degree. For every square submatrix the identity permutation uniquely wins, with positive leading coefficient. Enlarge B once for all finitely many minors and subsequences. This proves strict total positivity.

Any s zeros would give an invertible s-square system. Modulo M, its adjugate shows that the determinant annihilates every coefficient, so primitivity would force M to divide the determinant. All determinants lie between 1 and some fixed C because the surviving shifts have only finitely many patterns and translation cancels. This proves both zero bounds.

## Limits and checks

Distinct endpoints are essential to the general statement. At one repeated endpoint, x=G₀(i), y=G₀(i+1), z=G₁(i) obey z²=(y−x)². Small moduli can also fail: X²−X vanishes identically modulo 2. Neither Zariski density nor growing blocks with all folds positive settles the leading-one wall or any unbounded-depth estimate.

For the two coordinates G₀(i),G₁(i) the colex quadratic columns are 1,x,x²,y,xy,y². Among 3,897 six-anchor matrices from consecutive primes in (10000,50000), 3,026 have nonzero determinant and their absolute gcd is **4**, the forced factor from x²−x and y²−y both being even. Hence dividing those two difference columns by 2 gives evaluation rows generating the full integer lattice in this finite bank, by adjugates and Bézout. This is a finite saturation check only. On six artificial offsets 2·16^(4^j) all 209 minors of the four-row matrix are positive (an independent toy example, not actual primes or the general parameter choice).

```python
from itertools import combinations
from math import isqrt,gcd
def det(A):
 A=[list(r) for r in A];n=len(A)
 s=d=1
 for j in range(n-1):
  if not A[j][j]:
   i=next((i for i in range(j+1,n) if A[i][j]),None)
   if i is None:return 0
   A[j],A[i]=A[i],A[j];s=-s
  for i in range(j+1,n):
   for t in range(j+1,n):A[i][t]=(A[i][t]*A[j][j]-A[i][j]*A[j][t])//d
  d=A[j][j]
 return s*A[-1][-1]
def rows(P):
 G=[(b-a)//2 for a,b in zip(P,P[1:])]
 Y=[abs(a-b) for a,b in zip(G,G[1:])]
 return [[1,x,x*x,y,x*y,y*y] for x,y in zip(G,Y)]
P=[i for i in range(10001,50000,2) if all(i%d for d in range(3,isqrt(i)+1,2))]
R=rows(P);D=[abs(det(R[i:i+6])) for i in range(len(R)-5)]
print(len(D),sum(x>0 for x in D),gcd(*D),P[:8],D[:3])
print('nonsingular first:',next((P[i:i+8],v) for i,v in enumerate(D) if v))
# Tiny comparison: wrong monomial order or too slow growth can destroy positivity.
U=[2*(16**(4**j)) for j in range(6)]
T=rows(U)
c=0
for r in range(1,5):
 for I in combinations(range(4),r):
  for J in combinations(range(6),r):
   c+=1
   assert det([[T[i][j] for j in J] for i in I])>0
print(c)
```
