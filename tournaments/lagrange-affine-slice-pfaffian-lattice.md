# Integer lattice of a squared-Pfaffian deck on ANY affine selection of cards

Use the [marked Pfaffian convention](https://github.com/eliottcassidy2000/proven-conjectures/commit/e4c45b41ca8e8972297f27ec6fdbface0756b95c), including the source border for odd cards. Subtract 1, the transitive value on each card. We classify the integer **span** of the resulting vectors, not the set of single-board realizations. This extends the full-deck cover transform to arbitrary simultaneous parity checks on card membership.

## Theorem

Identify cards with binary membership vectors in F₂ⁿ. Retain a nonempty affine subspace of dimension d. Use d physical membership bits as free coordinates u, so the retained card x(u) has these bits u and all other bits affine over F₂. This information set exists by row reduction. For the output function f(u) use the following integral coordinates:

* the literal values f(u) at |u|≤2;
* for |S|≥3, the Boolean Möbius coefficient Σ_{u⊆S}(−1)^(|S|−|u|) f(u).

The transform is unitriangular. In the generated lattice, independently:

* Each low value is zero if the **physical** weight |x(u)|≤2 and ranges over 8ℤ otherwise.
* Each higher coefficient ranges over 2^|S| ℤ.

Equivalently, let D be the number of selected physical cards of size ≤2. The nonconstant directions have Smith entries 8 with multiplicity Σ_{j=0}^3 binom(d,j)−D, and 2^j with multiplicity binom(d,j) for j≥4. The D remaining directions vanish.

## Full deck, direct determinant proof

For sign-skew S and adjacency A, the squared entry on a card X is det(S_X+J_X)=det(I+2A_X), with J the all-ones matrix. For even X the rank-one term vanishes by skew adjugacy; for odd X this is the bordered determinant. Principal expansion therefore gives

    f(X)= Σ_{T⊆X, |T|≥3} 2^|T| det(A_T).

This is the signed cycle-cover argument in principal-minor form. For any T, put it first in a linear order and reverse only the arc between its extremes. All cycles stay in T and use that edge. Its unique full cycle gives determinant ±1 there. Inductively subtract smaller supports; this proves that the full lattice is generated independently by g_T(X)=2^|T| 1_{T⊆X}, |T|≥3.

## Restriction and physical pivots

Work with ordinary integer multilinear polynomials on the free bit cube, reducing u_i²=u_i. Each factor

    2 x_i(u) = 1 − (−1)^b ∏_{j in its linear support} (1−2u_j)

has coefficients divisible by 2 to the degree of the monomial. This property survives multiplication, since idempotence can only lower degree. Thus every projected g_T passes the higher tests. The low tests follow from its physical definition.

Conversely every |S|≥3 has the clean pivot 2^|S|∏_{i∈S}u_i directly, by choosing only the corresponding physical free bits. These generate every higher direction without touching any low value.

For each live low u, choose a physical **triple** T inside x(u) containing all the free positions where u has a one. Its generator is 8 at u and zero on every other low v of weight at most |u|: nonzero forces u⊆v. This gives a triangular matrix with diagonal 8 and all entries divisible by 8 on the live low points. Clear the higher coordinates by the preceding pivots. The claimed integer lattice follows, without division by any nonunit.

## Parity, switching and strong boards

On the even-card slice d=n−1 one may use a fixed vertex to complete parity. No low value survives, giving the full-deck lattice on n−1 bits. This agrees with [switching the anchor to a source](https://github.com/eliottcassidy2000/each-problem/commit/8285e7f505f4b5588028e13f809feedad7fbc262). On the odd slice, all binom(n−1,2) pairs of free bits are additional 8-directions, because each becomes a triple with the anchor. These are not two independent lattices when both slices are retained together.

If **all retained cards are even**, restricting input tournaments to strongly connected ones does not change even the set of individual decks for n≥5. Indeed each switching class has a Hamiltonian representative. Fix b,c and pick two distinct other sites a,d with equal signs S_ab S_ac=S_db S_dc, possible by pigeonhole. Consider a cyclic listing with consecutive a,b,c,d. Swapping b,c multiplies its cyclic sign product by −(S_ab S_ac)(S_db S_dc)=−1. Choose the listing with positive product. Assign vertex switching signs successively so each edge is forward along the cycle; the product closes the last edge. Even principal determinants are unchanged by diagonal sign conjugation. At order four the source over a directed triangle has square 9, unlike every strong four-board (square 1).

## Finite check

The proof requires no sample. This replay checks projected generators and low pivots for 1,295 affine charts through n=5 with the free sites first, including point charts.

```python
from itertools import product,combinations
from math import comb
def proj(n,d,fs):
 return [u|sum(((u&a).bit_count()%2^b)<<(d+j) for j,(a,b) in enumerate(fs)) for u in range(1<<d)]
charts=0
for n in range(1,6):
 for d in range(n+1):
  for fs in product(list(product(range(1<<d),range(2))),repeat=n-d):
   X=proj(n,d,fs)
   if n<3:
    charts+=1
    continue
   for T in range(1<<n):
    r=T.bit_count()
    if r<3:continue
    z=[(1<<r)*int(x&T==T) for x in X]
    for i in range(d):
     for j in range(1<<d):
      if j>>i&1:z[j]-=z[j^(1<<i)]
    assert all(v%(1<<max(3,j.bit_count()))==0 for j,v in enumerate(z))
   for u,x in enumerate(X):
    if u.bit_count()>2 or x.bit_count()<3:continue
    T=u
    for j in range(d,n):
     if T.bit_count()<3:T|=x&(1<<j)
    assert T.bit_count()==3 and [v for v,y in enumerate(X) if v.bit_count()<=u.bit_count() and y&T==T]==[u]
   charts+=1
print(charts)
```
