# Exact Hermite replay on a cyclic Fano fourfold

Independent numerical-arithmetic illustration of the degree-seven line-field Hermite theorem at [ebb37f8](https://github.com/eliottcassidy2000/each-problem/commit/ebb37f8d7903351d89b7ae2c468868576a1b74ae). The universal proof does not depend on this example; this is literal integer verification, not a claim that this chosen weight has the full swap kernel.

Let E be the degree-seven subfield of Q(zeta_29), with basis η_i=Σ_{a in C_i}ζ^a, C_i=2^i〈2^7〉 in (Z/29)*. The cosets are
[[1,12,28,17],[2,24,27,5],[4,19,25,10],[8,9,21,20],[16,18,13,11],[3,7,26,22],[6,14,23,15]].
Their sums give trace η_i=-1 and η_0 minimal polynomial (ascending)
["1","-9","14","28","-7","-12","1","1"].
Each product is computed by counting sums modulo 29, replacing the coefficient at exponent 0 by minus that coefficient in each η_i. The Galois generator η_i→η_{i+1} gives the seven point labels. Fano lines are translates of (0,1,3) mod7. For an element y∈E, put x_j=σ^j(y). The rational cubic is the sum over non-Fano triples of x_i x_j x_k. Cut by Tr(η_0 y)=0, whose coefficients in the η basis are (25,-4,-4,-4,-4,-4,-4).

We describe a six-degree-coefficient seven-coordinate tuple (seven η coefficients, with the trace constraint at each degree). With α=η_0 impose x_j(U(α))=0 for j∈{2,4,5,6}, and (Σ_{j∈{2,4,5,6}} x_j)'(U(α))=0, meaning differentiate the polynomial in the parameter before evaluation. All this is 6+28+7=41 integer linear equations in 42 coefficients. Integer elimination gives rank 41 and the following primitive solution, rows η_0,...,η_6; columns t^0,...,t^5:
```
-9592124 29734232 4053460 -14938568 -366772 -1488936
-17417610 48306539 21956310 -15390121 -7649432 1147401
6346057 -32500444 -12055929 27276059 -1839496 -5199228
-11073519 40160809 -31341767 -45422811 7158407 -749886
-7825972 33426831 -21847874 -17836843 14533768 -2932452
-4632330 13989381 -914414 -14632005 -5387386 17548
-25347401 82455834 69537799 -27360329 -9108186 -1589233
```
The exact identity after expanding all 28 squarefree triple products over E is
F(U(t))=m(t)^2 ( -22088033938523797495174 + (-1198161215199047013007) t ).
Thus t=-761656342707717155006/41315903972380931483 yields a rational point. Homogenizing evaluation to degree 5 and dividing the seven resulting integers by their common gcd gives this actual nonzero point in the η basis:
```
22818917687603004837288147523098530839061344692675587602038407726777981269085253173560230836561899287619636684
-22827921480409370914141389439777457566961069210167391057417722517711111946905016572312131190250930662168573016
75655008502352984381258754893141976530212317899832399727843296497165092717307806159460659572379683174911212103
19096305373260836339489413293440264479232140091201121929817292375652080035227788921496606726132144427761269793
56837442025602718813180611277446904051395960499672490406482428748273422129603237745243149595949485946782700914
-4025855437371787874220978595427490370180016540989248677527069844645639922227857183021651650093789130723847860
17883256564083399487484510590541620620434071589673050183541823033628539918776873263884809674395276791059967341
```

The following verifies entirely with integer arithmetic (Python standard library); its matrix is not needed to verify the identity, trace and receipt directly.
```python
C=[[1,12,28,17],[2,24,27,5],[4,19,25,10],[8,9,21,20],[16,18,13,11],[3,7,26,22],[6,14,23,15]]
U=[[-9592124,29734232,4053460,-14938568,-366772,-1488936],[-17417610,48306539,21956310,-15390121,-7649432,1147401],[6346057,-32500444,-12055929,27276059,-1839496,-5199228],[-11073519,40160809,-31341767,-45422811,7158407,-749886],[-7825972,33426831,-21847874,-17836843,14533768,-2932452],[-4632330,13989381,-914414,-14632005,-5387386,17548],[-25347401,82455834,69537799,-27360329,-9108186,-1589233]]
m=[1,-9,14,28,-7,-12,1,1]
q=[-22088033938523797495174,-1198161215199047013007]
a,b=-761656342707717155006,41315903972380931483
pt=[22818917687603004837288147523098530839061344692675587602038407726777981269085253173560230836561899287619636684,-22827921480409370914141389439777457566961069210167391057417722517711111946905016572312131190250930662168573016,75655008502352984381258754893141976530212317899832399727843296497165092717307806159460659572379683174911212103,19096305373260836339489413293440264479232140091201121929817292375652080035227788921496606726132144427761269793,56837442025602718813180611277446904051395960499672490406482428748273422129603237745243149595949485946782700914,-4025855437371787874220978595427490370180016540989248677527069844645639922227857183021651650093789130723847860,17883256564083399487484510590541620620434071589673050183541823033628539918776873263884809674395276791059967341]
from itertools import combinations
from math import gcd
from functools import reduce
def add(x,y):return [a+b for a,b in zip(x,y)]
def mult(x,y):
    z=[0]*29
    for i in range(7):
        for j in range(7):
            for r in C[i]:
                for s in C[j]:z[(r+s)%29]+=x[i]*y[j]
    return [z[c[0]]-z[0] for c in C]
def sig(x,j):return [x[(i-j)%7] for i in range(7)]
def trace(x):return -sum(x)
eta=[1]+[0]*6
cols=list(map(list,zip(*U)))
assert all(trace(mult(eta,x))==0 for x in cols)
def evalE(P,x):
    r=[0]*7
    for c in reversed(P):r=add(mult(r,x),c)
    return r
assert evalE([[-k]*7 for k in m],eta)==[0]*7
O=[2,4,5,6]
for j in O:
    assert evalE([sig(x,j) for x in cols],eta)==[0]*7
der=[[k*x for x in cols[k]] for k in range(1,6)]
assert reduce(add,[evalE([sig(x,j) for x in der],eta) for j in O])==[0]*7
L={tuple(sorted((i+j)%7 for j in [0,1,3])) for i in range(7)}
P=[[0]*7 for _ in range(16)]
for i,j,k in combinations(range(7),3):
    if (i,j,k) in L:continue
    for r,x in enumerate(cols):
        for s,y in enumerate(cols):
            z=mult(sig(x,i),sig(y,j))
            for v,w in enumerate(cols):P[r+s+v]=add(P[r+s+v],mult(z,sig(w,k)))
def con(A,B):
    C=[0]*(len(A)+len(B)-1)
    for i,x in enumerate(A):
        for j,y in enumerate(B):C[i+j]+=x*y
    return C
assert P==[[-z]*7 for z in con(con(m,m),q)]
p=[sum(row[k]*a**k*b**(5-k) for k in range(6)) for row in U]
d=reduce(gcd,p)
assert [v//d for v in p]==pt
assert trace(mult(eta,pt))==0
f=reduce(add,[mult(mult(sig(pt,i),sig(pt,j)),sig(pt,k)) for i,j,k in combinations(range(7),3) if (i,j,k) not in L])
assert f==[0]*7 and any(pt)
```
No reliance is placed on a numerical point or on a small Kummer kernel. The same linear algorithm works for the full-swap charts by the universal theorem.
