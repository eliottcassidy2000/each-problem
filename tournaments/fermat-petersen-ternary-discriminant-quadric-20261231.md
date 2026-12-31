# The Petersen 162-glue has a nonsplit ternary quadric

**Scope.** Exact integral lattice and named five-vertex tournament result, extending [Erdos's Petersen magic-square transport](https://github.com/eliottcassidy2000/each-problem/commit/c7991d2c3c1f002fda619dd7553a04f351e4579c). Neither a proof of Chan–Pak nor a Collatz convergence claim.

Index coordinates by the ten edges of K5. Let B be unsigned incidence, T(x)=sum x_e, b(x)=Bx, and let L+=row_Q(B)∩Z^10, L-=ker_Z B. As in the linked proof, the orthogonal projection is P=(S+3I)/6=(2 B^t B-J)/6 and [Z^10:L+⊕L-]=162.

## Exact discriminant coordinate and pairing

For integral x,y, the glue class represented by P x is
```
(T(x) mod 2, b(x) mod 3 modulo the constant vector).
```
Indeed P x has edge coordinate (2(b_i+b_j)-T)/6. Its integrality is equivalent to T even and b constant mod 3: differences of two overlapping edge numerators give b_i=b_j mod 3, and sum b=2T then supplies sufficiency. Conversely the quotient embeds into L+*/L+ and its target has size 2*3^4=162, so this is an exact isomorphism. The discriminant pairing is
```
(Px,Py) = (2 b(x)·b(y)-T(x)T(y))/6 mod Z.
```
The 2-primary line is nonisotropic: x=3 e_{01} has b=0 mod3 and norm 9/2. On the 3-primary subgroup T is even, and writing T=2u gives u=sum b mod3; hence the ternary form, with values divided by 3, is
```
g(b,c)=b·c+(sum b)(sum c) mod 3.
```
The constant direction is its radical on F3^5. Taking b0=0, the form on F3^4 is I4+J4, determinant 5=2 mod3. There is an isotropic line (0,0,0,1,1) but no isotropic plane. Indeed in a basis of a presumed totally isotropic plane followed by a complement, the Gram block would be [[0,C],[C^t,D]] with C invertible, determinant det(C)^2, contradicting the nonsquare determinant. The form is nonsplit, with Witt index 1.

Every integral overlattice of L+ inside its dual corresponds to a subgroup self-orthogonal for the discriminant bilinear form. Its 2-primary projection must vanish, and its 3-primary part has dimension at most one. There are exactly ten projective isotropic lines: representatives b modulo constant have multiset multiplicities (3,2,0) and there are 20 such nonzero quotient vectors. Hence the largest integral overlattice index is 3; each of ten maximal choices has determinant 18. They are even: L+ is even by the basis of four incidence rows plus 1, and multiplying a 3-primary glue representative by 3 gives an even lattice vector, so an integral squared norm of that representative is even.

## Exact sign-word occupancy

For x_e in {+1,-1}, write d_i for the degree of the ordinary graph of negative edges. T is always even and b=4*1-2d, so all sign words lie on the 3-primary quotient and the glue is precisely d mod3 modulo constants. All 81 possible classes occur. The complete distribution:
| multiplicities of the three residues (sorted) | number of classes | words per class | g(b,b) |
|---|---:|---:|---:|
| 5,0,0 | 1 | 24 | 0 |
| 4,1,0 | 10 | 12 | 2 |
| 3,2,0 | 20 | 14 | 0 |
| 3,1,1 | 20 | 12 | 2 |
| 2,2,1 | 30 | 12 | 1 |

The word counts are exact coefficients of the product in the group ring of F3^4:
```
F= product_{0<=i<j<5} (1+X^[e_i+e_j]),
[e_i] = e_i-e_0 coordinate gauge: [v]=(v_1-v_0,...,v_4-v_0).
```
Here the notation [e_i] means its image under the indicated quotient map (so [e_0]=(-1,-1,-1,-1) and [e_i]=the ith unit for i>0). The recurrence below evaluates its ten factors using just 81 states. Equivalently Fourier coefficients on the dual sum-zero hyperplane are (-1)^(10-z)2^z, z=#edges with a_i+a_j=0, by 1+omega^s=-omega^(-s) for s≠0 and sum over edges of s=4 sum a=0. Thus this is a degree-residue character ledger, not an appeal to approximate independence.

Zero glue: if every degree is 0 mod3, the graph is empty or K4 with isolated fifth vertex; if 1 mod3, it is a star or K5; if 2 mod3, it is a spanning 5-cycle. This gives 1+5+5+1+12=24 precisely, independently recovering Erdos's twelve plus and twelve minus sign words. Every one of the ten maximal integral overlattices captures exactly 24+2*14=52 sign words; their pairwise common sign bank is exactly the original 24. The other 720 sign words have nonisotropic glue. This describes the first integral extension of those two eigenspaces.

## A sharp separation of named glue from H

Use fixed i<j orientation, reversing exactly the negative edges. Two words with masks 429 and 1012 in lexicographic edge order have degree lists (3,2,2,3,2) and (1,3,3,4,3). Both give normalized ternary glue (2,2,0,2), an isotropic class. Their Hamilton-path counts are 1 and 3, respectively. Thus the new marked integral extension restores a way to realize H=3, but the full glue itself cannot read H. Unlike vertex score, the unsigned negative degree is relative to the chosen reference order. The geometric isometry is not an arithmetic identification of all tournament or Collatz labels.

## Exact replay (standard Python)
```python
from itertools import combinations, permutations, product
from collections import Counter, defaultdict
E=list(combinations(range(5),2))
def gauge(v): return tuple((v[i]-v[0])%3 for i in range(1,5))
bank=Counter({(0,)*4:1})
for a,b in E:
    w=gauge([int(i in (a,b)) for i in range(5)])
    nxt=bank.copy()
    for u,h in bank.items(): nxt[tuple((x+y)%3 for x,y in zip(u,w))]+=h
    bank=nxt
types=defaultdict(Counter)
for u,h in bank.items():
    b=(0,)+u
    t=tuple(sorted(Counter(b).values(),reverse=True))
    q=(sum(x*x for x in b)+sum(b)**2)%3
    types[t][(h,q)]+=1
assert dict(types)=={(5,):Counter({(24,0):1}),
    (4,1):Counter({(12,2):10}), (3,2):Counter({(14,0):20}),
    (3,1,1):Counter({(12,2):20}), (2,2,1):Counter({(12,1):30})}
assert sum(bank.values())==1024
def values(mask):
    d=[0]*5; A={}
    for k,(a,b) in enumerate(E):
        s=(mask>>k)&1;d[a]+=s;d[b]+=s
        A[a,b]=1-s;A[b,a]=s
    H=sum(all(A[a,b] for a,b in zip(p,p[1:])) for p in permutations(range(5)))
    return gauge(d),H
assert values(429)==((2,2,0,2),1)
assert values(1012)==((2,2,0,2),3)
assert Counter(values(m)[0] for m in range(1024))==bank
```

## Three archive connections

* [Score-energy / cyclic-triangle identity, S97b](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d): the signed tournament score tracks directed cycles; the present degree gauge is a different unsigned register fixed by the reference chart.
* [Transpose collision audit S92h](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138): cycle spectra and overlap data can lose marked orientation. Here both orientations' relative degree classes can collide even on H.
* [Two/three Vandermonde extraction S71c](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): small evaluations can recover individual packing coefficients when support degree is bounded; the full finite Fourier transform of the 81-class degree ledger recovers every class, not just a norm histogram.

Next test: can a rooted incidence or cycle-space mark augment the isotropic class to read every H on these 52-word extensions?
