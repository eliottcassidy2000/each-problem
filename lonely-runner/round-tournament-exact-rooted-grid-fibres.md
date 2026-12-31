# Exact rooted grid realization and multiplicity for the round tournament

Source: [Opus S591](https://github.com/eliottcassidy2000/math/commit/a11b0e5802dd13a27304c7e1e3d004211bd9760d) proposed circular accessibility, regular dichromatic 2 and the interval/Paley distinction. The all-order regular dichromatic-two characterization already appears in [peer proof](https://github.com/eliottcassidy2000/each-problem/commit/282917f8599a19703b999e3effb97cda95935ba1). New result: exact count of all marked circular realizations at *every* grid modulus, not just a roundness test.

Let T be an n-vertex labeled tournament, fix root r. A strict realization on q-grid puts distinct vertices at residues mod q, r at 0, with no antipodal ties and arc u->v iff 0<(v-u mod q)<q/2. Every such T is locally transitive (each vertex's in- and outneighbors lie in open semicircles). Conversely let T be locally transitive. Its root outshore A and inshore B are transitive. Orient the folded order on A union B by keeping arcs within shores and reversing arcs between shores. This is a total transitive order: any directed cycle triangle with two A vertices a_i->a_j requires a_i->b and b->a_j in the original, making the in-neighborhood of a_j contain the cycle b->r->a_i->b. Likewise a cycle on two B vertices b_i->b_j requires b_i->a and a->b_j, making the out-neighborhood of b_i contain the cycle r->a->b_j->r. Thus no cyclic triple. The folded order O is unique and comes with sign word epsilon_i=A or B. Conversely any order and sign word yields a realization, by assigning consecutive folded coordinates and adding half a turn on B. This bijection gives exactly 2^(n-1)(n-1)! labeled locally transitive tournaments.

**The grid tariff.** If q=2m, choose n-1 increasing integer folded coordinates in [1,m-1], and add m for each B. Exactly binom(m-1,n-1) realizations (zero for m<n).

If q is odd, double each coordinate and reduce mod q, obtaining increasing integers 1<=j_1<...<j_(n-1)<=q-1. The sign A demands even j and B odd j, since A position is j/2 and B position is (j+q)/2 in the original q-grid. Set l_0=0 and greedily l_i the least integer >l_(i-1) of required parity. Every realization is uniquely j_i=l_i+2e_i with 0<=e_1<=...<=e_(n-1)<=h=floor((q-1-l_(n-1))/2). Conversely all such e work. Thus exactly binom(h+n-1,n-1) realizations, zero for h<0. In particular l_(n-1)=(n-1)+#adjacent equal signs+1[first is A]. The least odd admissible grid is the least odd q>l_(n-1), always at most 2n-1. The universal modulus 2n-1 is sharp because a transitive tournament with its source rooted has all A signs, giving l_(n-1)=2n-2. The even-grid lower bound 2n cannot improve this. A fixed q-grid therefore includes *every* locally transitive tournament iff q>=2n-1 odd or q>=2n even.

This is a literal explanation of the numerical 2n-1 in the archive's half-turn comparator. It is not the unrestricted optimum/pinch denominator (see [S590 exact correction](https://github.com/eliottcassidy2000/each-problem/commit/576b69f29368fa1679297015615cb2c83ef09035)): this construction varies the speeds or positions and fixes grid geometry, not the given physical speed tape and its loneliness maximum. Dichromatic number at most 2 follows from splitting into two open semicircles with a small rotation avoiding vertices, but the converse is not true for nonregular tournaments. Strict realizations never cover Paley q>=7.

**Exact independent replay:** all labeled charts n=2..5 and moduli 3..11; direct injections into q-grid compared with binomial formula, 3978 chart/grid checks.
```python
from itertools import permutations, product, combinations
from collections import Counter
from math import comb, factorial
def board(pos,q):
 if len(set(pos))!=len(pos):return None
 if any(2*((b-a)%q)==q for a,b in combinations(pos,2)):return None
 return tuple(int(2*((pos[j]-pos[i])%q)<q) for i,j in combinations(range(len(pos)),2))
def expected(order,sgn,q):
 n=len(order)+1
 if q%2==0:
    m=q//2
    return comb(m-1,n-1) if m>=n else 0
 l=0
 for a in sgn:
    l+=1
    if l%2!=(0 if a else 1):l+=1
 h=(q-1-l)//2
 return comb(h+n-1,n-1) if h>=0 else 0
checks=0
for n in range(2,6):
 charts={}
 for O in permutations(range(1,n)):
  for s in product((False,True),repeat=n-1):
   pos=[0]*n
   for i,(v,a) in enumerate(zip(O,s),1):pos[v]=i+(0 if a else n)
   b=board(pos,2*n);assert b not in charts;charts[b]=(O,s)
 assert len(charts)==2**(n-1)*factorial(n-1)
 for q in range(3,12):
  C=Counter(b for p in permutations(range(1,q),n-1) if (b:=board((0,)+p,q)) is not None)
  assert not set(C)-set(charts)
  for b,(O,s) in charts.items():
   assert C[b]==expected(O,s,q)
   checks+=1
print(checks)

```
Atlas [marked integral lattice](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md); peer [ordinary-to-converse projection obstruction](https://github.com/eliottcassidy2000/each-problem/commit/3a0deefd1584d9b6a7d595b2e3b76528bad4d728) reminds that the root and order marks cannot be discarded in counting. Novelty: constructive exact grid fibers, parity-lattice count and sharp universal strict-realization modulus.
