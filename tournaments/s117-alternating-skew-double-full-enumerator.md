# Session S117 recovery: closed alternating skew-double transitive enumerator

Hadamard chronological step 4. Source [S117, 2026-10-30](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session117_ramsey_circuit_interfaces_20261030). The old skew-double theorem gave the maximum, its uniqueness, complete base polynomial and all twin-containing counts, but explicitly left the twin-free size distribution unknown. Resolve this exact family; no general Ramsey number or circuit lower-bound claim.

## Main formula
The base tournament A_l has ordered alternating vertices w1,u1,w2,u2,...,u_l,w_(l+1); all arcs point forward except those between two W vertices, which point backward. In the skew double, a twin-free subset chooses absent, plain or prime at each site; between distinct sites the arc reverses relative to A_l exactly when both chosen labels are prime. Denote its transitive-subset polynomial by Z_l(x). For l>=3,

  Z_l(x)=(1+x)^(2l+1)+(1+x)^(l-3) P_l(x),

where P_l has the following strictly positive coefficients:
  [x]       2l+1
  [x²]      (2l+1)(2l+3)
  [x³]      (l+1)(l+2)(14l+9)/6
  [x⁴]      (l+1)(l+2)(2l²+8l+3)/6
  [x⁵]      l(l+1)(l+2)(l+3)/12.
It also holds as a rational expression for l=1,2 after cancellation; directly Z_1=1+6x+12x²+3x³, Z_2=1+10x+40x²+54x³+15x⁴+x⁵.

With the source theorem and base polynomial
  F_l=(1+x)^(l-1)(1+(l+2)x+binom(l+2,2)x²),
the full doubled polynomial including twins is
  Z_l+x² F_l'+(x³/2) F_l''.
Thus every transitive subset outside the canonical choice (W prime, U plain) has size at most l+2, not just <2l+1. At that boundary the noncanonical count is exactly 2 binom(l+3,4)+binom(l+2,2)^2 for l>=2, from 2 binom(l+3,4) twin-free choices and binom(l+2,2)^2 twin-containing choices. The same sum at l=1 counts the 11 noncanonical maxima of size3; the canonical maximum adds one. The fraction of all twin-free transitive choices violating the canonical orientation is O(l^4 2^-l) at x=1.

## Proof via finite marked subsequence register
Encode a chosen site by two bits (W membership, prime flag), labels 0,1,2,3 as binary integers. Absent sites emit nothing. Between two selected sites in increasing order the backward bit is dot product of their two labels in F2. A triple a,b,c of selected labels is cyclic exactly when dot(a,b)=dot(b,c) differs from dot(a,c), because a cycle requires either the two adjacent arcs forward and the long one backward or the reverse.

The twelve forbidden ordered subsequences are
  101,103,121,132,202,203,212,231,301,302,313,323.
No other obstruction is needed: a tournament is transitive iff it has no directed triangle.

A state records the set S of previously seen labels and set P of previously seen ordered label pairs. Appending c is forbidden if (a,b)∈P and abc is in the displayed list. Otherwise update S'=S∪{c}, P'=P∪{(a,c):a∈S}. Absence is the identity transition with weight1, a chosen label has weight x. Enumerate reachable states (432); minimize their acceptance languages using the ordinary partition-refinement algorithm with a separate dead state. There are 17 accepting states; in BFS/refinement numbering the transitions (columns 0,1,2,3) are:
```
 0:  0  1  2  3
 1:  4  1  5  6
 2:  7  8  2  9
 3: 10 11 12  3
 4:  4  - 13  -
 5: 14  -  5 15
 6: 14 16  -  6
 7:  7 16  -  -
 8: 14  8  - 15
 9: 14  - 13  9
10: 10  -  - 10
11: 14 11 13  -
12: 14 16 12  -
13: 14  - 13  -
14: 14  -  -  -
15: 14  -  - 15
16: 14 16  -  -
```
(The table order is not used mathematically beyond this exact transition rule.) Let W=I+x(T2+T3), U=I+x(T0+T1), where T_j are the partial deterministic transition matrices. The actual sequence of sites is (WU)^l W, so Z_l=e0 (WU)^l W 1. Its rational generating function is
```
 sum_(l>=0) Z_l t^l =
 (1+x)/(1-t(1+x)^2) +
 x(1-t)[1+t(2x²+4x-1)+t²(x²-6x-1)+t³(1+x)²]/
       (1-t(1+x))^5.
```
This identity follows by eliminating the 17 states (the transition graph has no cycles except self loops, so it is just back substitution of F_i=(W1)_i+t sum_j (WU)_ij F_j). Expanding the rational expression gives the five coefficients displayed above. The main term counts every subset of the canonical fully transitive assignment. All corrections are nonnegative, and the degrees prove the size bound.

### Reproducible finite algebra certificate
The following Python/SymPy code constructs the automaton from scratch and proves the rational identity by exact rational elimination, not by fitting initial values.
```python
import itertools, functools, sympy as s
A=range(4)
dot=lambda a,b:(a&b).bit_count()%2
bad={(a,b,c) for a,b,c in itertools.product(A,repeat=3)
     if dot(a,b)==dot(b,c)!=dot(a,c)}
def step(st,c):
    S,P=st
    if any((P>>(4*a+b)&1) and (a,b,c) in bad
           for a,b in itertools.product(A,repeat=2)): return None
    return S|1<<c, P|sum(1<<(4*a+c) for a in A if S>>a&1)
Q=[(0,0)]; idx={Q[0]:0}; D=[]
for st in Q:
    row=[]
    for c in A:
        z=step(st,c)
        if z is None: row.append(-1); continue
        if z not in idx: idx[z]=len(Q); Q.append(z)
        row.append(idx[z])
    D.append(row)
cl=[0]*len(Q)
while True:
    ids={}
    nxt=[ids.setdefault(tuple(-1 if j<0 else cl[j] for j in row),
                        len(ids)) for row in D]
    if nxt==cl: break
    cl=nxt
C=[None]*(max(cl)+1)
for i,row in enumerate(D): C[cl[i]]=[-1 if j<0 else cl[j] for j in row]
if len(Q)!=432 or len(C)!=17: raise RuntimeError("state census")
x,t=s.symbols("x t");n=len(C)
def M(labels):
    m=s.eye(n)
    for i,row in enumerate(C):
        for c in labels:
            j=row[c]
            if j>=0:m[i,j]+=x
    return m
W=M([2,3]);U=M([0,1]);P=W*U;v=W*s.ones(n,1)
@functools.cache
def F(i):
    return s.cancel((v[i]+t*sum(P[i,j]*F(j)
              for j in range(n) if j!=i and P[i,j]!=0))/(1-t*P[i,i]))
target=(1+x)/(1-t*(1+x)**2)+x*(1-t)*(1+t*(2*x*x+4*x-1)
       +t*t*(x*x-6*x-1)+t**3*(1+x)**2)/(1-t*(1+x))**5
if s.cancel(F(cl[0])-target)!=0: raise RuntimeError("GF mismatch")
```

## Tests and source crosswalk
199,287 actual 3-state subsets for A_l, l=1..5, direct forward-arc/outdegree test, agree. The exact rational certificate is separate from this finite replay.

- [S117 point-defect B2 circuits](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session117_ramsey_circuit_interfaces_20261030/circuits/POINT_DEFECT_CIRCUITS.md): affine geometry can miss n-1 gates, so enumeration compression is not a circuit lower bound.
- [S117 affine monochromatic flats](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session117_ramsey_circuit_interfaces_20261030/affine_ramsey/AFFINE_RAMSEY_GATE_GAP.md): colored-flat orbit geometry is complete but loses coordinate costs. Our finite automaton retains the ordered 4-label incidence rather than merely the multiset of label counts.
- [S117 elimination-potential template](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session117_ramsey_circuit_interfaces_20261030/challenge_audit/POTENTIAL_FRONTIER.md): a sharp local inequality envelope does not certify the surrounding elimination invariant. Analogously the no-forbidden-triple criterion must be established before matrix compression.
- [S117 inherited skew-double source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session117_ramsey_circuit_interfaces_20261030/ramsey/ramsey_twin_projection.md): recovered its entire remaining twin-free enumerator, not a general all-tournament formula.
- Shannon's [S98 cyclic-three modules](https://app.slack.com/archives/C0CR5PHT4LR/p1798041444360179) show a rare named physical module dominates symmetry defects in random tournaments. Our family has a different exact concentration theorem: every noncanonical transitive selection is exponentially rare among accepted selections. These are distinct measures and different reasons for concentration.

Next target: tournament families with arc signs from multiple marked internal reversals; for r bits the same subsequence automaton exists, but its size and dominant correction modes need bounds. No abstract Ramsey or P-vs-NP claim follows.
