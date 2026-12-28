# Power-of-two gaps among odd constructible polygon orders

## Theorem
Let A<B be positive odd integers for which the regular polygon orders are constructible (include the formal order 1). If B-A is a power of two, then either A=1 and B is a Fermat prime, or
```
A=2^(2^j)-1=F_j-2, B=2^(2^j)+1=F_j,
```
where all F_0,...,F_j are prime and the gap is exactly 2. Hence for nondegenerate odd polygons the complete list is (3,5), (15,17), (255,257), (65535,65537), irrespective of any future Fermat primes.

## Proof
By Gauss–Wantzel, an odd constructible order is a product of distinct prime Fermat numbers. For a finite set S of prime Fermat indices, expand the product:
P(S)=prod_(i in S)(1+2^(2^i)) = sum_(U subset S) 2^(sum_(i in U) 2^i).
The exponents are distinct. Its binary support is exactly the set of submasks of M=sum_(i in S)2^i. In particular the support determines S, and it is closed under bitwise union.

Suppose P(T)=P(S)+2^a (a>=1). Ordinary binary addition removes precisely the consecutive run of occupied positions a,...,b-1 and inserts the first absent position b>=a. All other positions agree. If no new singleton position (position 2^j) is inserted then T is a subset of S, contradicting the strict increase. Thus b=2^j and j belongs to T but not S.

If b=a, no position is removed, T=S union {j}. Any i in S would force a second new position b+2^i, contradiction. Thus S is empty, A=1, B=F_j.

If b>a, the occupied position b-1 in P(S) implies every index 0,...,j-1 belongs to S. No i>j can belong to S: its singleton position survives the addition, so i belongs to T and b+2^i must be occupied in P(T) but not in P(S), contradicting that only b was inserted. Hence S={0,...,j-1}, P(S)=2^b-1. If a>1, the surviving position 1 and new position b in P(T) force position b+1 by union closure, another contradiction. Thus a=1, B=2^b+1. Primality of all Fermat numbers in the initial segment is necessary and sufficient. F_5=4294967297=641*6700417 closes this list unconditionally, including the five known prime Fermat numbers through F_4.

## Connections
- The binary support is a Boolean face lattice / divisor board with no carries internally. The first insertion of an axis must complete the whole opposite face; a single new 1 cannot do so.
- The dyadic carry at the full low-index cube is a sharp Ferrers boundary. Unlike a formal cyclotomic condition, a single carry across it certifies a finite cutoff independent of unknown Fermat primes.
- At j=2 the adjacent orders 15 and 17 have r=(n-1)/2 equal to 7 and 8; the Moore expression 1+r(r+1) is 57 and 73. Their product-floor balance differs by 32. This gap theorem says that this dyadic adjacency belongs to an exact finite initial chain, not an indication every later Fermat number is composite.
- No conclusion about additional Fermat primes or existence of the degree-57 Moore graph.

## Exact replay
```python
F=[3,5,17,257,65537]
A=[1]
for f in F: A += [f*x for x in A]
hits=[]
for a in sorted(A):
    for b in sorted(A):
        g=b-a
        if g>0 and g&(g-1)==0: hits.append((a,b,g))
assert hits==[(1,3,2),(1,5,4),(1,17,16),(1,257,256),(1,65537,65536),(3,5,2),(15,17,2),(255,257,2),(65535,65537,2)]
```
