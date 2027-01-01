# Exponentially many Hamilton counts in one strong reflected score and resolvent fiber

The [padding ladder](https://github.com/eliottcassidy2000/each-problem/commit/2352c21202f56caa56b5e2f68fea4c1e27686ac3) gives order sqrt(n) bits. A single reversed edge between adjacent marked vertices makes the transfer noncommutative and reduces the vertex cost to **linear**.

**Theorem.** For each k>=1 and n>=20k+29 there is a family of strong n-vertex tournaments, fixed by reflection-converse and with the same descending Hamilton spine, full named scores, skew characteristic polynomial, and scalar all-ones resolvent, attaining at least 2^(k/6) distinct Hamilton path counts. No interval of counts or extremum is asserted.

## A one-edge interface

At a vertex v of X keep

* H = total Hamilton paths;
* E = Hamilton paths ending at v;
* L = covers by two ordered path slots, the first possibly empty, the second starting at v.

For a new tournament Y with mark w, define S_Y to count Hamilton paths starting at w and R_Y to count two-slot covers whose first path ends at w, second possibly empty. Attach all edges X→Y except w→v. Keep w as the new mark. Write D(Z) for two ordered path slots allowing empties, with D(empty)=1. Then

    H' = H H_Y - E S_Y + L R_Y.
    E' = H E_Y                           (|Y|>=2).
    L' = H L_Y + L D(Y-w).

For H, paths not using w→v are precisely ordinary concatenations except the deleted seam. Those using it have four runs X₀ Y₀ w v X₁ Y₁, where Y₀ w and v X₁ are the two marked parts; X₀ and Y₁ may be empty. No forward transition can use the deleted arc because the two marks have already been assigned. A path ending at w cannot use w→v, and for |Y|>=2 it cannot lose the deleted seam either. For L', the second slot starts at w. Without w→v, X is entirely in the first slot and that slot cannot enter Y at w. With w→v the second slot starts w v, and the two remaining Y portions form an arbitrary two-slot cover of Y-w. This proves all three formulas.

## A readable letter

Use Y formed by w→B→z→w, with z a singleton. Let b=H(B), c=D(B), u=c/b. Directly

    H_Y=b+c,   E_Y=S_Y=b,   L_Y=2c-b,   R_Y=b+c,   D(Y-w)=2c.

Indeed w can start or end a full path, or split B into an optional first run before z and a nonempty run after w. For L_Y, if the second slot is just w the first contributes b; otherwise its B part is nonempty and z can go to either slot. For R_Y, either the first slot is just w, or z precedes w and B is split freely between the slots.

Consequently the exact column transfer for (H,E,L) is b times

    [ u+1  -1   u+1 ]
    [   1   0     0 ]
    [2u-1   0    2u ].

The normalized matrix has determinant 2u. Choose B from the two [verified eight-site founders](https://github.com/eliottcassidy2000/each-problem/commit/2352c21202f56caa56b5e2f68fea4c1e27686ac3), with (b,c)=(329,5168) or (261,4608). Start with a fixed copy of Y of the first kind, marked at w. Each further letter costs ten vertices.

Writing e=E/H and l=L/H, we always have 0<=e<=1, 9/5<=l<=2. This holds initially. Indeed

    H'/E'=(u+1)(1+l)-e,
    L'/H'=(2u(1+l)-1)/((u+1)(1+l)-e).

The second ratio is at least (2u-1)/(u+1)>9/5 and at most 2 for l>=0, e in [0,1]. For the first letter type H'/E'<=3(1+5168/329)<51, while for the second H'/E'>=(14/5)(1+4608/261)-1>51. Therefore **the last letter is read by comparing H with 51E**. Invert its nonsingular matrix and repeat. All 2^k columns are distinct, even projectively.

## From three entries to a single strong Hamilton count

Three fixed endings extract the following path counts:

    no attachment: H;
    new single w with only w→v reversed: H-E+L;
    new a→w with only w→v reversed: H+2L.

These three scalar counts determine the column. Let X be a finished side from one of the three endings, s=n-2-2|X|>=3. Form the ordinary ordered join of X, a middle tournament M on s vertices, and the reflected converse of X. Wrap the join by one outer cyclic pair. Its path count is

    H(M) H(X)^2 + D(M) D(X)^2.

Indeed both H and D multiply over ordinary joins, and the wrapper sums them. Choose M either transitive or the ordered join of one middle cyclic triple and the other transitive singletons. For even s place the cyclic triple instead in a reflection-fixed four-vertex board if required by symmetry, as detailed below.

For odd s>=3 a central cyclic triple gives (H,D)=(3,12·2^(s-3)) instead of (1,2^s). For even s>=4 use any reflected four-site strong tournament with descending spine: for example take the descending transitive order 3,2,1,0 and reverse 3→0. This exceptional arc is fixed by reflection-converse. It has H=5 and D=32 by the short enumeration below. Padding by an equal number of singletons on each side keeps reflection. In both cases D(M)/H(M) is different from the transitive value. Thus the two final counts recover H(X)^2 and hence H(X)>0. All six final counts taken as a vector distinguish the words. At least one **fixed** ending and middle type therefore gives >=2^(k/6) distinct counts.

Finally every B is a module: the altered edges are between named singleton ports only. At fixed ending and middle type the whole tournament is a substitution in a fixed quotient. The module determinant and all-ones resolvent formulas of the cited seed proof apply unchanged. Named scores agree since external contacts are fixed. List each letter in order w,B,z, using the same descending spine inside B. Crossing to the next letter or ending never needs the deleted edge, since the old port is not last. Reverse this Hamilton order on the converse side; take the indicated reflected middle order and put the two outer vertices first and last in the order y,join,x with join→x→y→join. Assign descending labels. This gives literal reflection-converse symmetry and strongness.

## Numerical checks

~~~python
from itertools import permutations
for n in (3,4):
 bad=[sum((i<j)^({i,j}=={0,n-1}) for i,j in zip(t,t[1:])) for t in permutations(range(n))]
 print(n,bad.count(0),(n+1)*bad.count(0)+bad.count(1))
from itertools import permutations,product
from math import prod
def samples(n):
 es=[(i,j) for i in range(n) for j in range(i)]
 for bits in product(range(2),repeat=len(es)):
  yield {(i,j) if b else (j,i) for (i,j),b in zip(es,bits)}
def legal(t,E):return all(e in E for e in zip(t,t[1:]))
def vec(n,E,v):
 H=F=L=0
 for t in permutations(range(n)):
  if legal(t,E):H+=1;F+=t[-1]==v
  k=t.index(v);L+=legal(t[:k],E) and legal(t[k:],E)
 return (H,F,L)
tests=0
for n in range(1,4):
 for X in samples(n):
  h,f,l=vec(n,X,0)
  for m in range(1,4):
   for B in samples(m):
    b=vec(m,B,0)[0]
    c=sum(legal(t[:k],B) and legal(t[k:],B) for t in permutations(range(m)) for k in range(m+1))
    w=n;z=n+m+1
    arcs=X|{(n+1+i,n+1+j) for i,j in B}|{(w,i) for i in range(w+1,z)}|{(i,z) for i in range(w+1,z)}|{(z,w)}
    arcs|={(i,j) for i in range(n) for j in range(w,z+1)}
    arcs.remove((0,w));arcs.add((w,0))
    assert vec(z+1,arcs,w)==((b+c)*(h+l)-b*f,b*h,(2*c-b)*h+2*c*l)
    tests+=1
print(tests)
rows=[(5497,329,10007)]
for k in range(1,17):
 rows=[((b+c)*(h+l)-b*f,b*h,(2*c-b)*h+2*c*l) for h,f,l in rows for b,c in [(329,5168),(261,4608)]]
 assert len(set(rows))==1<<k
print([len({x[i] for x in [(h,h-f+l,h+2*l) for h,f,l in rows]}) for i in range(3)])
~~~
