# Transfer 955 — one-read arithmetic versus polynomial information

Source: [S19i](https://github.com/eliottcassidy2000/math/commit/d3fbc4af0cbf94e76812bd15f06c401478403b7a). Let P_T(X)=sum d_k(T) X^k, counting vertex-disjoint directed triangle packs, d_0=1. Degree at most floor(n/3), and equality is realizable by ordinal sums of directed triangles. At n=3 even three arcs already permit nontrivial information; the Petersen's ten arcs are not a minimum. The degree alone does NOT give an exact minimum number of scalar evaluations on the discrete set of realized polynomials.

## A universal obstruction to fixed rational observation

For every positive rational x=p/q (coprime positive integers), there exist same-order tournaments T,U with different polynomials but P_T(x)=P_U(x). Moreover the polynomial difference is exactly q X(X-x).

To realize 1+cX for any nonnegative integer c, take a transitive spine of length r=2ceil(sqrt(c)) (r=0 if c=0) and a single apex. Orient apex contacts by a binary word with exactly c inversions (a 1 preceding a 0, where 1 means apex points to the spine). Such words with ceil(sqrt(c)) ones and as many zeros realize every inversion count 0..ceil(sqrt(c))²: begin with sorted word at zero and successively swap adjacent 01 until reversed. Each cyclic triangle uses the apex, precisely one per inversion, since the spine is transitive. Two triangles cannot be disjoint.

Make T the ordinal sum of the chart for q and a directed triangle. Make U the chart for q+p+1. Directed triangles cannot cross ordinal blocks, so P_T=(1+qX)(1+X), P_U=1+(q+p+1)X, and P_T-P_U=qX²-pX. Pad both with transitive singleton sites to common order at most max(2ceil(sqrt(q))+4, 2ceil(sqrt(q+p+1))+1). This is O(sqrt(p+q)). No claim for both being strong. Conversely any transcendental x, or an algebraic x of degree >=floor(n/3) at nonzero x, reads the entire polynomial injectively, since every difference has zero constant term and division by X gives degree at most floor(n/3)-1. Thus 'two evaluations are needed at n=6' is false without restricting evaluation points.

## Small-order sharp bank
Enumerate all 2^binom(n,2) labeled masks for 3<=n<=7, arc i<j occurs when bit is 1 in lexicographic pair order. For each triple i<j<k indicators are b_ij=b_jk!=b_ik; count a and unordered disjoint pairs b. Record one mask per (a,b); every positive collision root is (a-c)/(d-b) for a>c,b<d. The complete results (types, least positive integer injective read):
n=3: 2,1; n=4: 3,1; n=5: 6,1; n=6: 18,6; n=7: 68,9.
The bank of positive rational roots is exactly:
6: 1/2, 1/1, 2/1, 3/1, 4/1, 5/1.
7: 1/9, 1/8, 1/7, 1/6, 1/5, 1/4, 2/7, 1/3, 2/5, 1/2, 3/5, 2/3, 3/4, 1/1, 4/3, 3/2, 5/3, 2/1, 5/2, 3/1, 7/2, 4/1, 5/1, 6/1, 7/1, 8/1.
Counts and representative witnesses are below (no floating-point equality in collision testing).
```json
{"3":{"types":[["0,0",0],["1,0",2]],"roots":[]},"4":{"types":[["0,0",0],["1,0",2],["2,0",4]],"roots":[]},"5":{"types":[["0,0",0],["1,0",2],["2,0",4],["3,0",8],["4,0",12],["5,0",76]],"roots":[]},"6":{"types":[["0,0",0],["1,0",2],["2,0",4],["3,0",8],["4,0",12],["5,0",20],["6,0",24],["5,1",80],["4,1",83],["2,1",87],["7,0",88],["6,2",144],["6,1",146],["7,1",148],["7,2",152],["8,2",280],["8,1",344],["8,4",408]],"roots":[["1/2",[[7,0,88],[6,2,144]]],["1/1",[[3,0,8],[2,1,87]]],["2/1",[[4,0,12],[2,1,87]]],["3/1",[[5,0,20],[2,1,87]]],["4/1",[[6,0,24],[2,1,87]]],["5/1",[[7,0,88],[2,1,87]]]]},"7":{"types":[["0,0",0],["1,0",2],["2,0",4],["3,0",8],["4,0",12],["5,0",20],["6,0",24],["7,0",40],["8,0",48],["9,0",56],["5,1",144],["4,1",147],["2,1",151],["6,2",160],["5,2",163],["3,2",167],["8,1",168],["7,1",169],["9,2",176],["8,2",177],["10,0",184],["6,1",274],["7,2",280],["7,4",288],["7,3",290],["6,3",291],["8,3",292],["8,4",296],["5,3",299],["10,4",304],["9,4",305],["10,2",308],["8,6",544],["9,5",548],["8,5",549],["10,6",552],["9,6",553],["9,3",554],["10,5",564],["11,6",568],["11,4",696],["9,8",800],["10,8",801],["11,8",816],["11,5",820],["12,8",1080],["12,6",1208],["12,10",1336],["11,10",1337],["12,12",1584],["13,12",1592],["10,7",4642],["9,7",4643],["11,7",4656],["12,7",5233],["12,5",5361],["11,1",5617],["13,10",5682],["10,10",8992],["11,9",8993],["12,9",9320],["13,8",9400],["13,9",9520],["13,7",9524],["12,11",9780],["14,14",17976],["14,10",22066],["14,7",85298]],"roots":[["1/9",[[11,1,5617],[10,10,8992]]],["1/8",[[10,0,184],[9,8,800]]],["1/7",[[10,0,184],[9,7,4643]]],["1/6",[[9,0,56],[8,6,544]]],["1/5",[[9,0,56],[8,5,549]]],["1/4",[[8,0,48],[7,4,288]]],["2/7",[[11,1,5617],[9,8,800]]],["1/3",[[6,0,24],[5,3,299]]],["2/5",[[10,0,184],[8,5,549]]],["1/2",[[4,0,12],[3,2,167]]],["3/5",[[11,1,5617],[8,6,544]]],["2/3",[[7,0,40],[5,3,299]]],["3/4",[[10,0,184],[7,4,288]]],["1/1",[[3,0,8],[2,1,151]]],["4/3",[[9,0,56],[5,3,299]]],["3/2",[[6,0,24],[3,2,167]]],["5/3",[[10,0,184],[5,3,299]]],["2/1",[[4,0,12],[2,1,151]]],["5/2",[[8,0,48],[3,2,167]]],["3/1",[[5,0,20],[2,1,151]]],["7/2",[[10,0,184],[3,2,167]]],["4/1",[[6,0,24],[2,1,151]]],["5/1",[[7,0,40],[2,1,151]]],["6/1",[[8,0,48],[2,1,151]]],["7/1",[[9,0,56],[2,1,151]]],["8/1",[[10,0,184],[2,1,151]]]]}}
```
## Replay (Python 3)
```python
from itertools import combinations
from fractions import Fraction
for n in range(3,8):
    pairs=list(combinations(range(n),2))
    idx={p:k for k,p in enumerate(pairs)}
    triples=[(idx[i,j],idx[j,k],idx[i,k],(1<<i)|(1<<j)|(1<<k)) for i,j,k in combinations(range(n),3)]
    dis=[(i,j) for i,j in combinations(range(len(triples)),2) if not triples[i][3]&triples[j][3]]
    types={}
    for mask in range(1<<len(pairs)):
        f=[(mask>>i&1)==(mask>>j&1)!=(mask>>k&1) for i,j,k,_ in triples]
        a=sum(f); b=sum(f[i] and f[j] for i,j in dis)
        types.setdefault((a,b),mask)
    roots={Fraction(a-c,d-b) for a,b in types for c,d in types if a>c and b<d}
    print(n,len(types),sorted(roots))
```
The preceding proof concerns exact scalar reads of triangle-packing information, not recovery of the conflict graph, Hamilton extremality, Chan–Pak, or an unrestricted conjecture. See the prior transfer 954 polynomial-to-conflict-graph counterexample and independent witness on named overlap correction [peer example](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117).
