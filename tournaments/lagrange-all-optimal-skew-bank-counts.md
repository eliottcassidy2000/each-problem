# Counting every optimal labeled bank assignment in the skew tower

Fix t≥2 **named** transitive founders, and require each nonempty bank to be transitive and every arc across founders to retain its original direction. Count actual assignments of sheet sets, not automorphism classes or possible orders of the same set. Use the [reviewed capacity theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/0d4bff0d300482c144ebf7d7a5a2738170bbec7c), [three-bit classification of the unequal even case](https://github.com/eliottcassidy2000/each-problem/commit/15c743c82ce03c47c695d9b1976b21eb9b5ff0ae), and the [rank-one interval trick](https://github.com/eliottcassidy2000/each-problem/commit/b5dc734e7fbe86edd48f65058dccedb1f51f4a6b).

Write N_j=∏_{i=1}^j(2^i+1), with N_0=1. At positive heights the counts are:

| height | two founders | t≥3 founders |
|---|---:|---:|
| 1 | 2 | t |
| 2 | 9 | 1 |
| 2m+1, m≥1 | 6 N_(m−1) | 2t N_(m−1) |
| 2m, m≥2 | (3·2^(m−1)+33) N_(m−2) | N_(m−1) |

For instance, at heights 4,6,8, two founders give 39,135,855 assignments. The last splits into 135 isotropic, 90 rank-one balanced, 270 rank-two balanced and 360 unequal. At height zero all counts are one.

## A full linear bank uses only its first two pivots

Take prefix parities starting with the innermost bit. In the induced lex order an edge between sheets x<y is forward iff x·y=0. Use the [echelon coordinates of the earlier proof](https://github.com/eliottcassidy2000/each-problem/commit/15c743c82ce03c47c695d9b1976b21eb9b5ff0ae): free coefficients compare in lex order, and the pairing matrix is the Gram of the actual sheet basis.

If the entire linear space is transitive, every direction after the first two basis vectors is radical. Otherwise choose a last nonradical direction with index ≥3 and two earlier directions, including an earlier one pairing to 1 with it if its diagonal is zero. Setting all others to zero yields an ordered three-cube with a symmetric binary form having nonzero last row. None of the 56 such forms yields a transitive cube (finite proof below). Thus rank ≤2; in rank two the radical is *exactly* the kernel after the first two pivots.

In rank one the form is p(x)p(y) with p ordinary parity. The ones of p must be a single lex interval, since a reversed pair separated by a zero gives a triangle; conversely an interval may be reversed. Thus on the free coefficients p is the first bit or the XOR of the first two (the second alone gives 0101). In a space with initial two independent physical bits this means the first or the second physical bit.

## Counting conventions

A maximal isotropic space in the ordinary binary dot space of length 2j+1 is a Lagrangian in the even hyperplane, giving N_j choices. In length 2j+2 every (j+1)-dimensional isotropic space contains the all-ones vector; reducing the even hyperplane by that line also gives N_j choices. The usual symplectic count follows by choosing a nonzero vector in a Lagrangian and reducing by its line, giving N_j=(2^j+1)N_(j−1).

**Odd ambient rank-one fact.** In length 2j+1, j≥1, suppose L has dimension j+1 and rank one. Its radical R=L^⊥ is maximal isotropic, and L=R+⟨1⟩ where 1 denotes all ones. Full transitivity requires and suffices that R vanish on one of the first two bits. Indeed, if the first two coordinates on L are independent, apply the rank-one test. If dependent they are equal (1 belongs to L), so e₁+e₂ belongs to R. The second pivot is then at bit three, using e₁+e₂ and 1. Parity cannot be the first pivot on e₁+e₂ or the XOR of the first two prefix pivots on 1. Vanishing on one bit leaves a maximal isotropic space on the remaining 2j bits, necessarily with full support. This gives 2N_(j−1) possibilities.

## Even height, balanced banks

For t≥3 the common full isotropic bank is forced by the capacity proof, giving N_(m−1). For two equal-size banks optimality forces two full m-spaces L and L^⊥. Their common radical R=L∩L^⊥ has codimension r in each, r=0,1 or 2. Rank zero gives the same N_(m−1) choices.

**Rank one, m≥2.** R must vanish at one of the first three physical sites. Otherwise both spaces have first pivot at bit one, with parity not that pivot. If either has second pivot at two then parity equals its second physical bit there, contrary to support of R. Thus both have first two bits equal. Hence e₁+e₂∈R, and by support at bit three both spaces now have second pivot at three. Parity on both is then x₂+x₃ in physical bits. But e₁+e₂ itself has parity zero but x₂+x₃=1, a contradiction.

For such a zero i the unit e_i lies in R^⊥. The two lines L/R,L^⊥/R are orthogonal nonsingular lines, so every odd vector of R^⊥ is in one of the two banks. Say e_i∈L. Then L=R+⟨e_i⟩, and L^⊥ is zero there. Removing i from the latter gives the odd ambient rank-one case; its radical R vanishes on a second site among the first two remaining positions. Thus R is zero at a pair of sites among the first three and self-dual on the other 2m−2 sites. Conversely put one unit in each bank. On deleting its permanently zero coordinate each bank passes the odd rank-one test. Inserting a permanently zero bit changes no arc by the first-differing-bit formula. Hence exactly 3·2 N_(m−2) assignments.

**Rank two.** Put a=m−2. The radical R of dimension a vanishes on the first q sites up to its first active bit (take q=2m if R=0). Each space has its first two pivots before that bit, so q≥2; isotropy in the suffix gives q≤4. The nondegenerate quotient R^⊥/R splits orthogonally as the first q ordinary bits plus a (4−q)-dimensional tail. Each bank projects to a nonsingular plane in this quotient, and the two planes are exact perpendiculars. Both must inject into the first q bits because their radicals are precisely the kernels after two pivots. Conversely when they inject, each plane gives four blocks in prefix-parity order on those q bits, and each block is a chain (its Gram value is constant). Thus checking transitivity of the two four-point planes suffices.

For q=2, the tail form can be the ordinary or alternating plane; there are respectively 4 or 0 ordered choices passing the two tests. For q=3 or 4 the count is 6. These are the tiny plane checks below; the two-dimensional nonsingular forms are exhausted because any vector of norm one splits off a nonsingular line.

* For q≥3, R is any maximal isotropic space after three zero bits, giving N_a choices.
* For q=2 with ordinary tail, R is an a-space in length 2a+2 excluding the all-ones vector of that suffix. Indeed the induced form on the tail quotient is alternating iff that vector belongs to R. Project R off that line in the even hyperplane, then count its linear sections, giving 2^a N_a. Subtract N_a spaces also zero at the third bit (they automatically exclude the suffix ones).

The rank-two count is therefore (6+4(2^a−1))N_a. Add the [24N_a unequal assignments](https://github.com/eliottcassidy2000/each-problem/commit/15c743c82ce03c47c695d9b1976b21eb9b5ff0ae) and simplify. For m=1 the two-bank count is three complementary line choices plus two choices of larger founder times three transitive triples.

## Odd height

The large bank is a full (m+1)-space L; every small bank equals L^⊥. For t≥3 the latter is isotropic, so use the odd ambient rank-one fact, multiplying by t choices of large founder. For t=2 it remains to add L of rank two. Its radical R has dimension m−1 and vanishes on the first q=2 or 3 sites by the same pivot argument. There are N_(m−1) such spaces (maximal isotropic after two zero sites). In R^⊥/R, now of dimension three, the tail is of dimension 1 or 0. There is exactly one qualifying nonsingular plane for either q. Its perpendicular line gives a chain: in the finite table the line is generated by 111 and has nonzero low projection. Hence 2(2+1)N_(m−1) assignments. Height one directly requires a single double bank and all others on sheet zero.

## Finite verification

No large-height enumeration is required. A tournament is transitive iff all scores are distinct. The first loop tests the possible last active direction on three lex coordinates; the second tries every plane in dimensions three and four, testing actual prefix order, perpendicularity and scores. Physical bits start at the least significant bit.

```python
from itertools import product, combinations, combinations_with_replacement
def chain(arcs,n):
 d=[0]*n
 for (i,j),b in zip(combinations(range(n),2),arcs):d[(i,j)[b]]+=1
 return len(set(d))==n
for d in [2,3]:
 N=2**d
 cnt=0
 for bits in product([0,1],repeat=d*(d+1)//2):
  H=[0]*d
  for u,(i,j) in zip(bits,combinations_with_replacement(range(d),2)):
   H[i]|=u<<j;H[j]|=u<<i
  if not H[0]:continue  # last lex coordinate is least significant
  G=[0]
  for row in H:G += [x^row for x in G]
  cnt+=chain(((G[i]&j).bit_count()%2 for i,j in combinations(range(N),2)),N)
 print('last live',d,cnt)
assert not cnt
def ok(A):
 def key(z):return tuple((z%(1<<i)).bit_count()%2 for i in range(1,q+1))
 if len(set(map(key,A)))<len(A):return False
 return chain((dot(x,y) for x,y in combinations(sorted(A,key=key),2)),len(A))
for d,q,alt,num in [(4,2,False,4),(4,2,True,0),(4,3,False,6),
                    (4,4,False,6),(3,2,False,1),(3,3,False,1)]:
 def dot(x,y):
  if alt:y=(y&3)|((y&4)<<1)|((y&8)>>1)
  return (x&y).bit_count()%2
 V=range(1<<d)
 planes={tuple(sorted([0,i,j,i^j])) for i,j in combinations(range(1,1<<d),2)}
 win=[]
 for A in planes:
  B=[x for x in V if all(not dot(x,y) for y in A)]
  if len(set(A)&set(B))==1 and ok(A) and ok(B):win.append(A)
 assert len(win)==num
 print(d,q,alt,win)
```
