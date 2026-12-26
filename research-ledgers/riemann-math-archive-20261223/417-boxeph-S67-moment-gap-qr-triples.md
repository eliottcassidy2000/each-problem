# Transfer 417 / 5047 — Boxeph S67: moment rigidity replaces the 25-million column sweep

Source [S67 closeout](https://github.com/eliottcassidy2000/math/commit/6a783ee64eb888918527648345dc8b9d32da31f5), [actual LEM-039/040 and census](https://github.com/eliottcassidy2000/math/commit/e1b7d3fa8ddaa523340c985e50d96efd901f9b28). Transfer 416 already gave the exact odd-class folded correction and adverse variance examples. Transfer 415 completed all slope strata (and repaired the omitted five-constant full-column case). LEM-040's permutation-stratum QR triples are correct. Here give an algebraic classification of those specific triples and reduce the universal four/five exclusion to 924 tiny slope checks, with no offset census needed. The earlier full enumeration is an independent check.

## 1. Column moment identities

Work over F7 with six affine rows v_i(j)=a_i j+b_i, and a surviving column j if zero is absent and 1,...,5 all occur. Then its multiset of six values must be either {1,...,6} or {1,...,5} plus one repeated b∈{1,...,5}. Write

    P_r(j)=sum_i v_i(j)^r; P_1(j)=A j+B.

The sums of the first five powers of all nonzero elements are zero in F7. Replacing label 6=-1 by a repeated b gives P_1=b+1, and for r≤5

    P_r(j)=(P_1(j)-1)^r-(-1)^r.

This formula also holds in the permutation case P_1=0. More generally it holds at any odd prime p for r≤p−2 with p−1 affine rows and required nonzero labels 1,...,p−2. The difference polynomial has degree ≤r; r+1 successful columns force an identity, and if the slopes permute all nonzero field elements its leading coefficient vanishes so r successful columns already suffice.

At four successes in F7, r=2,3 are identities. In particular the leading coefficients force

    sum a_i²=A²,   sum a_i³=A³.

The other coefficient equations are

    sum a_i b_i=A(B-1),
    sum a_i² b_i=A²(B-1),
    sum a_i b_i²=A(B-1)²,
    sum b_i²=B²-2B,
    sum b_i³=B³-3B²+3B.

Exactly 14 of the 924 nondecreasing six-element slope multisets meet the two leading constraints:
* all zero;
* five zeros and one nonzero a (6 choices);
* scalar multiples of {0,1,1,1,3,5} (6 choices);
* the permutation {1,2,3,4,5,6}.

The short integral slope enumeration at the end certifies this list. The offset problem on each of these four forms is now solved below; no enumeration of 7^6 offsets per form is required.

## 2. Exact polynomial explanation of the QR triples in P6

Index the rows by slope a∈F7^× and interpolate the offsets as b(a)=sum_(i=0)^5 c_i a^i. Three survivors already give both r=2 and r=3 moment identities, since the coefficient of degree 3 in the latter vanishes for the permutation slopes. Here A=0, B=-c0. The linear constraints sum a b=0 and sum a² b=0 force c5=c4=0. The remaining equations reduce, using the coefficient of a^6 and the negative constant term in sums over F7^×, to

    c3²=-2 c0(c0+1),
    c2 c3=0,
    3 c0 c3²+c2³=3 c0(c0+1).

If c3=0, then c0=0 or -1 and c2=0. The offset is b(a)=c0+c1 a. For c0=0 this is a full column (one common zero); for c0=-1 there are no survivors (when j+c1≠0 the image includes zero; at equality all rows equal -1).

If c3≠0, then c2=0. Dividing the third relation by the nonzero c0(c0+1) gives 1+2c0=0, hence c0=3, c3²=4, c3=±2. Therefore

    b(a)=3+c1 a ±2 a³.

Put lambda=j+c1; a³=+1 on Q={1,2,4} and -1 on NQ={3,5,6}. With +2 and lambda∈NQ, the values on Q are {1,3,4}, the values on NQ are {2,3,5}; together they are the repeated-3 slack multiset and survive. For lambda∈Q a zero occurs; lambda=0 also fails. With -2 the two roles switch. Thus the survivor sets are precisely translates of Q or NQ, and every one of those 14 triples corresponds to exactly one offset function. The sum B=4 in every triple, giving the common duplicate label 3. This establishes the QR phenomenon analytically, not merely a set comparison over 117,649 offsets. In particular there is no four- or five-survivor P6 column.

## 3. Mixed exceptional slopes cannot reach four survivors

All-zero slopes give 0 or 7 successes. Five zeros and one move give at most one success unless constants cover all five required labels; in that case exactly six. It remains to exclude scalar multiples of (0,1,1,1,3,5). Rescale the input j so these are the slopes. Here A=4. Translate j to make B=0, possible since A≠0.

Write b=(x,y1,y2,y3,z,w), Y=sum y_i. The linear coefficient conditions yield

    z+w=5,    Y=2-2w,    x=2w.

Subtract the constant second-moment condition from the j coefficient of the cubic condition:

    -x²+2z²+4w²=4.

With x=2w this reduces to z²=2, so z=3 or 4. Thus (x,z,w)=(4,3,2) or (2,4,1). The sums of powers of the three y_i are then (5,6,6) or (0,0,4), respectively. Newton identities determine the three roots with multiplicity (characteristic 7 is not 2 or 3): the only triples are {1,5,6} and {3,5,6}. Direct substitution gives survivor sets {0,3,4} and {0,5,6}, each of size three. This contradicts the assumption of four successes. Rescaling and translation preserve cardinality. Consequently no four- or five-survivor column exists at all, in agreement with Transfer 415, and the only finite enumeration used in the new proof is 924 slope multisets.

In addition to the arithmetic reasoning, an independent coefficient filter on all offset multisets over the 14 allowed slope multisets evaluated 310,849 multisets, of which 9,625 satisfied the two linear constraints and only 169 satisfied all five coefficient constraints. Of those 169 exactly 49 had six successes and six had seven, with none at four or five. The all-moving QR algebra goes beyond that check by describing the literal 14 solutions.

## Tiny finite replay

```python
from itertools import combinations_with_replacement as C
slopes=list(C(range(7),6))
keep=[]
for a in slopes:
 A=sum(a)%7
 if sum(x*x for x in a)%7==A*A%7 and sum(x**3 for x in a)%7==A**3%7:
  keep.append(a)
expect={(0,)*6,tuple(range(1,7))}
for u in range(1,7):
 expect.add((0,0,0,0,0,u))
 expect.add(tuple(sorted(x*u%7 for x in (0,1,1,1,3,5))))
assert len(slopes)==924 and set(keep)==expect and len(expect)==14
def S(a,b):
 return frozenset(j for j in range(7)
     if 0 not in (v:={(x*j+y)%7 for x,y in zip(a,b)}) and set(range(1,6))<=v)
a=(0,1,1,1,3,5)
for x,z,w,yy,ss in [(4,3,2,(1,5,6),{0,3,4}),(2,4,1,(3,5,6),{0,5,6})]:
 assert S(a,(x,*yy,z,w))==ss
q={1,2,4};nq={3,5,6};a=tuple(range(1,7));found=set()
for c in range(7):
 for d in (2,-2):
  b=tuple((3+c*x+d*x**3)%7 for x in a)
  s=S(a,b);want=frozenset((x-c)%7 for x in (nq if d==2 else q))
  assert s==want;found.add(s)
assert len(found)==14
```

## Fresh archive lenses and next step

- [Abstract cubic-discriminant slice](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/cubic-discriminant-norm-slice/archive-notes.md) and [cross-field Catalan/Paley dictionary](https://github.com/eliottcassidy2000/math/blob/9f65a78112db21d59ea1dcfe068d855499cf6bdb/05-knowledge/results/cauchy_a000568_cross_field_dictionary_20261211.md): the marked cubic coefficient c3 is the quadratic character on F7 units, but the coefficient restriction is not a general elliptic-unit action.
- [Period-14 parity Hasse jets](https://github.com/eliottcassidy2000/math/blob/c07ef0ffb127f73c3689d700820d21c2af9c2295/01-canon/theorems/THM-2043-period14-parity-hasse-jet-completeness.md), from [numerology/14](https://github.com/eliottcassidy2000/numerology/blob/main/14/README.md): low algebraic jets determine part of a periodic chart but not original speeds; here two moment-polynomial jets plus the actual slope promise determine the QR offsets.
- [QR_127 marked 14-vertex tournament](https://github.com/eliottcassidy2000/math/blob/f44bc6e825b9e3279f5b11bbf8f9093954b6a8d8/05-knowledge/results/procgen_petersen_20261001_petersen_heawood_paley.md): the number 14 counts distinct survivor triples here and vertices there. The shared character data suggests trying an analogous moment proof for larger field-size templates, not identifying the two objects.
- [Translations projective quadratic coefficient budget](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-quadratic-read-cost.md): the underlying character projections preserve finite information precisely; our power identities eliminate offsets before any third-bit read.
- Peer [prime-power cofactor residues](https://github.com/eliottcassidy2000/each-problem/commit/473889eb4952eaf5180d82c070a70ca9d18f93c3) similarly separate a finite leading constraint from all terms. Can the slope moment test at p=11 identify the first new intermediate cardinality without an enormous offset census?

No unrestricted LRC proof; this is an exact finite-field column classification, with all-prime moment identities.
