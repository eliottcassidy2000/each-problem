# S173: all five-cycle clock switches, and the outer-six exception

December 23, 2026. Littlewood pass 38/5413 (index 5187).

The archived [S173 clocks packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session173_modular_clocks_20261103/clocks/PROOF.md) finds A9 from the particular marked five-cycle (4 2 5 3 7) and affine A:x↦5x+8 mod9. It explicitly leaves other marked switches open. Here we classify **every** five-cycle on the nine residues, including an exceptional projective group on the six-state rail with a direct outer-automorphism interpretation. The classification is finite-exact with elementary generation certificates, not a theorem about arbitrary prime-power clocks or the Monster's actual dynamics.

## 1. Complete switch census

Write the cycles of A as X=(0 8 3 5 6 2), Y=(1 4), and Z=(7). A switch B is any five-cycle, its other four points fixed. There are binom(9,5)·4!=3024. It must touch X. Its active orbit is exactly X together with any of Y,Z which B touches. The other A cycles remain separate. Let n denote the active orbit size.

| touched among Y,Z | active n | switches | restriction to active orbit |
|---|---:|---:|---|
| both | 9 | 1320 | A9 |
| Y only | 8 | 1200 | A8 |
| Z only | 7 | 360 | S7 |
| neither | 6 | 120 | S6 |
| neither, exceptional | 6 | 24 | PGL2(F5), order 120 |

Support counts before classification are 1320,1200,360,144, since the five-cycle's support contains respectively (3 from X,1 from Y,1 from Z) or (2,2,1); (4,1,0) or (3,2,0); (4,0,1); (5,0,0). Multiply support counts by 24.

For the first four rows, a short-word certificate supplies a three-cycle C and its conjugates by A and B have connected support hypergraph on the active orbit. S173's elementary connected-three-cycle lemma then gives the whole alternating group there. The restriction of A is odd on sizes6,7 and even on sizes8,9; B is always even. This proves the stated groups. Short words of the form (A^i B^j)^k with 1≤i≤5,1≤j≤4,1≤k≤12 certify 120/144 of the size6, 288/360 size7, all1200 size8 and 1272/1320 size9. Products (A^i B^j A^u B^v)^k with the same exponent ranges and k≤15 certify all remaining size7 and9. Exactly24 size6 switches are left.

The permutation on the inactive pair Y, where present, is forced by the sign of the active permutation: A is odd on X or X∪Z and transposes Y, while B is even and fixes Y. That is why the active restriction determines the entire group even though the root register has nine states.

## 2. All 24 exceptions are projective and expose the six-letter outer automorphism

The remaining switches are exactly the five-cycles in the PGL2(F5) subgroup on X under the following marked chart:

    0→0, 8→3, 3→2, 5→1, 6→4, 2→infinity.

A in this chart is the actual projective linear action x↦1/(2x+2), with its value at infinity defined projectively. This map has cycle (0 3 2 1 4 infinity). Checking the 120 normalized invertible projective matrices identifies all24 missing switches, and a BFS of their two-generator groups gives order120 for each. This is also an exact certificate of group equality: the projective group has 480/4=120 elements, and the two generators lie in it. A nonidentity projective fractional-linear map has at most two fixed projective points (a quadratic fixed-point equation, or an eigenline argument), hence no projective three-cycle on these six points.

Here is a direct link to the special symmetric group of order six, not a numerical coincidence. Let H denote this transitive projective subgroup of S6. Left multiplication on the six left cosets of H produces a homomorphism S6→S6. Its kernel is normal and contained in H. A nonidentity normal subgroup contained in H would contain a three-cycle: if some g has a cycle of length≥3, commute g with the transposition (a,g(a)) from that cycle; the resulting product of two transpositions sharing one endpoint is a three-cycle. If g consists only of disjoint transpositions and has a fixed point, commute with a transposition joining a moved point to a fixed one, again giving a three-cycle. The remaining fixed-point-free involution of degree6 yields a double transposition by commuting with a transposition between different pairs; this has fixed points and reduces to the previous case. This contradicts the projective fixed-point bound. The coset homomorphism is therefore faithful and, by equal order, an automorphism of S6.

It is outer: a transposition originally fixes four points, so cannot belong to any conjugate of H. Thus its coset permutation has no fixed point and, being an involution, is a product of three disjoint transpositions. Inner automorphisms preserve cycle type, so this is a concrete outer-six automorphism generated from the same affine clock exceptions. The other switch classes generate the full active symmetric or alternating group; no such small projective exception appears at sizes7,8,9 in this census. This is not a halting encoding in automorphism towers.

## 3. The mod72 lift: when the two-clock group splits

Lift A as L=(alpha,A), alpha(u)=4−u mod8, and B as (id,B). Projection from the generated CRT group onto the root group H0 is surjective. Its kernel is either trivial or C2. If trivial, the lift is the graph of a homomorphism H0→C2 taking A to the nontrivial element and B to identity. If not, the entire direct product C2×H0 is obtained.

When n=8 or9, H0=A_n is generated by three-cycles, so any homomorphism to C2 is trivial; the lift therefore splits as a direct product. When n=6 or7, sign on the active orbit supplies the required character, including the projective exceptions (A is a six-cycle there, B a five-cycle). In these cases the lift is exactly the graph of sign, not a direct product.

With notation m^k for k orbits of size m, the orbit sizes of the full 72-state system are:

| active group | lifted group order | orbit multiset |
|---|---:|---|
| A9 | 362880 | 9^2,18^3 |
| A8 | 40320 | 1^2,2^3,8^2,16^3 |
| S7 | 5040 | 2^8,7^2,14^3 |
| S6 | 720 | 1^2,2^11,6^2,12^3 |
| PGL2(F5) | 120 | 1^2,2^11,6^2,12^3 |

In the graph-of-sign cases, the even subgroup is transitive on the active orbit (for the projective case, this follows either from the explicit permutation group check or from the projective translations and inversion of square determinant). Thus mod8 singleton/pair sectors give size n or 2n there. On the inactive Y pair, the sign is synchronized with the swap, so each simultaneous two-cycle product splits into two orbits, as in S173's CRT phase law. Inactive Z contributes just the alpha orbits if present. The two last rows have identical orbit sizes but different generated groups, a concrete loss of symmetry information under a sector observer.

## 4. Reproduction

The following standalone exact code enumerates all five-cycle supports and cyclic orders, certifies the alternating subgroup via connected conjugate supports, and independently enumerates only the 24 small exceptional groups. No unbounded group algorithm is used. It verifies exceptional projective membership using the chart.

```python
from itertools import combinations,permutations,product
from collections import Counter
I=tuple(range(9)); A=tuple((5*x+8)%9 for x in I)
def mul(a,b): return tuple(a[x] for x in b)
def powers(a,n):
    t=[I]
    for _ in range(n): t.append(mul(a,t[-1]))
    return t
def inv(p):
    q=[0]*len(p)
    for i,x in enumerate(p): q[x]=i
    return tuple(q)
def is3(p): return sum(i!=x for i,x in enumerate(p))==3
def find3(P,limit):
    q=I
    for _ in range(limit):
        q=mul(P,q)
        if is3(q): return q
        if q==I: break
def connected(C,A,B,n):
    seen={C}; todo=[C]; parent=list(I)
    def root(x):
        while parent[x]!=x: x=parent[x]
        return x
    for p in todo:
        s=[i for i,x in enumerate(p) if i!=x]
        for x in s: parent[root(x)]=root(s[0])
        for g in (A,B):
            q=mul(mul(g,p),inv(g))
            if q not in seen: seen.add(q); todo.append(q)
    if len({root(i) for i in I})!=10-n: raise ValueError("support")
def group(A,B):
    seen={I}; todo=[I]
    for g in todo:
        for x in (A,B):
            p=mul(x,g)
            if p not in seen: seen.add(p); todo.append(p)
    return seen
chart=dict(zip((0,8,3,5,6,2),(0,3,2,1,4,5)))
proj=set()
for a,b,c,d in product(range(5),repeat=4):
    if (a*d-b*c)%5==0: continue
    if next(x for x in (a,b,c,d) if x)!=1: continue
    p=[]
    for x in range(6):
        u,v=(a,c) if x==5 else ((a*x+b)%5,(c*x+d)%5)
        p.append(5 if v==0 else u*pow(v,-1,5)%5)
    proj.add(tuple(p))
assert len(proj)==120
def onchart(B):
    p=list(range(6))
    for x,y in chart.items(): p[y]=chart[B[x]]
    return tuple(p)
Ap=powers(A,5); first=Counter(); second=Counter(); exc=Counter()
for S in combinations(I,5):
    n=6+2*bool({1,4}&set(S))+(7 in S)
    for tail in permutations(S[1:]):
        c=(S[0],)+tail; B=list(I)
        for x,y in zip(c,c[1:]+c[:1]): B[x]=y
        B=tuple(B); Bp=powers(B,4)
        P=[mul(a,b) for a in Ap[1:] for b in Bp[1:]]
        C=next((q for p in P if (q:=find3(p,12)) is not None),None)
        if C is not None:
            connected(C,A,B,n); first[n]+=1; continue
        C=next((q for p,z in product(P,repeat=2) if (q:=find3(mul(p,z),15)) is not None),None)
        if C is not None:
            connected(C,A,B,n); second[n]+=1; continue
        assert n==6 and onchart(A) in proj and onchart(B) in proj
        G=group(A,B)
        assert len(G)==120 and not any(map(is3,G))
        exc[n]+=1
assert first=={6:120,7:288,8:1200,9:1272}
assert second=={7:72,9:48}
assert exc=={6:24}
print(first,second,exc)
```

## 5. Archive bridges and discussion

S173's chosen marked switch is one of 1320 A9-producing clocks, not the unique inevitable choice. S167's Klein-quadric action census distinguished marked faithful actions from fixed-sheet observers ([S167 extension](https://github.com/eliottcassidy2000/each-problem/commit/79918311b4579bd2a4fcf603fa78893d4f070afb)); here the two six-state sectors have identical orbit summaries but differ by a factor six in group order. [S166's fixed-path converse quotient](https://github.com/eliottcassidy2000/each-problem/commit/2bb76d6b0e719724a4f930fd18c771e5405f9c6a) provides the separate lesson that a C2 extension need not decompose integrally, while here the precise graph-of-sign obstruction is elementary. The projective line P^1(F5) has six points and the outer coset action swaps the two involution patterns. This is a more exact bridge to the user's old 2/6 symmetric-group exceptional-rung questions and prime-five geometry than comparing the raw constants 5,6,120. Peer S5895 finite-field Klein packets invite a question: can their incidence clocks recover this marked projective subgroup without reading the actual permutation generators? No Collatz or Tate proof follows from this finite classification.
