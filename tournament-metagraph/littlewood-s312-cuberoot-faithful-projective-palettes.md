# S312: optimal-order small palettes for rigid Berggren–Price residue trees

[Archive S312](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session312_cluster_pythagorean_symmetry_20261113/README.md) proves that an injective palette on odd projective residues makes every mixed Berggren–Price schedule rigid and recovers the seed residue. We replace the p+1 distinct leaf colors at an odd prime p by **Theta(p^(1/3)) colors**, optimal in order for the one-level reset-free specification, with exact small-prime minima. The colors can be any sufficiently many distinct rigid equal-Q tournament modules as supplied by S311. This is an existence and counting result about physical palette codes, not count coverage.

## 1. Specification and all-depth implication

Let N=p+1, projective points P¹(F_p), represented by (x,1) for x=0,...,p−1 and (1,0). Use the exact ordered branch maps from S312,
    B: (n,2n−m),(n,2n+m),(m,2m+n),
    P: (2m,n+m),(n−m,2n),(n+m,2n).
All six act as projective permutations at odd p. Call a coloring with c colors *one-level faithful* if, in each family independently:
* no seed's three ordered child colors are all equal (so their cyclic join is rigid);
* distinct seeds have different child color triples modulo cyclic rotation.

S312 proves that no two distinct projective seeds with fully named residues have ternary tuples equal up to a rotation, nor can a residue triple be constant. Its exact determinant equations apply even when the target seed equals the source. With a one-level faithful coloring the same result now holds on colored child tuples. By induction up any fixed mixed schedule of positive depth, child isomorphism classes are injective functions of their seed residues, and are rigid. Then the source's exact projective alignment test forces identity cyclic alignment unless the compared seed is identical, and disallows a nontrivial rotation of a parent. Thus all mixed schedules of depth≥1 are rigid and their classes retain the entire odd residue. We **do not** claim different schedules cannot coincide, or injectivity at height0.

All N seed residues occur for actual primitive positive opposite-parity Euclid parameters 0<m<n: for x≠0 take a fixed positive odd m≡x mod p, then even n≡1 mod p, n≡1 mod m using CRT (m coprime to p), arbitrarily large. For x=0 take m=p,n even ≡1 mod p; for infinity take m=1,n a large even multiple of p. Thus the lower bound concerns actual seed states.

There are exactly (c³−c)/3 nonconstant cyclic triples of c colors (nonconstant words have rotation orbit3). Necessarily (c³−c)/3≥N, so c=Ω(N^(1/3)). A binary palette cannot meet this one-level specification even for p=3.

## 2. Matching asymptotic upper bound by dependent bad-event analysis

Independently color each of the N projective states uniformly in c colors. Define a bad event for each seed and family where its sibling tuple is monochromatic, and for each ordered pair of distinct seeds within one family and each cyclic shift where their color tuples agree. Each event requires equality along some graph on at most six projective points. Loops are irrelevant; the number of independent equality constraints r is the graph's vertex count minus its component count (including isolated points if present). Its probability is exactly c^(-r). For monochrome comparisons r∈{1,2}; for collisions r∈{1,2,3}. No event has r=0, by the full-residue alignment theorem just recalled.

The key is to distinguish the many rank-three events from the rare potentially cheaper ones. For any fixed projective state x, in either family x belongs to at most three child triples because the branch maps are permutations. Thus at most 18N ordered collision events of that family involve x (3 seeds, N possible other seeds, 3 shifts, either side). Both families: at most 36N.

In a collision event, if the two actual residue supports are disjoint and at least one tuple has three distinct points, all three equality edges are distinct and form a forest (each vertex on that distinct side has degree one), so r=3. Hence an event of rank≤2 requires either overlapping supports or two tuples with repeated points. For either branch family there are at most six seeds with repeated actual points: each equality T_i u=T_j u among the three distinct projective maps has at most two fixed points. For a fixed first seed u, at most nine choices of v overlap its support (each of three points in any of three branch positions), and at most six duplicate candidates v. Therefore at most 2·3·(9+6)·3=270 rank≤2 collision events per family involve a specified state x. Add the at most six monochrome events across both families: at most 546 low-rank events per state. This bound does not grow with p.

Use the asymmetric Lovász local lemma in its standard independent-variable form: events have dependency edges when sharing one of the projective color coordinates; sufficient condition is Pr(A_e)≤x_e Π_{f~e}(1−x_f). Assign x_e=2/c^r for an event of rank r. Since it depends on at most six states, the total of weights of all neighboring events is at most

    6·546·2/c + 6·36N·2/c³
       = 6552/c + 432N/c³.

For c≥max(26208,ceil(12 N^(1/3))) this is ≤1/2 (and each x_e<1). Therefore Π(1−x_f)≥1−Σx_f≥1/2, and the sufficient LLL inequality holds. With positive probability none of these actual constraints fails. This proves existence of a one-level faithful coloring and hence the asserted O(N^(1/3)) asymptotic palette bound, with a coarse explicit constant. For smaller p, the original injective palette can of course be used if cheaper.

This is a precise resource compression: full residue injectivity at the leaves is not necessary when the three-branch addresses are observed. The nonconstant cyclic-word count forces the cube-root scale, and correctly charging low-rank actual overlaps (not all ordered collisions as if independent) attains the same order.

## 3. Exact finite palette minima

The small-prime results below are actual one-level faithful colorings for both families, listed in projective point order (0,1),...,(p−1,1),(1,0).

| p | exact minimum c | color word |
|--:|--:|:--|
|3|3|0120|
|5|3|012210|
|7|4|01012203|
|11|4|010220213133|
|13|4|01001223323312|
|17|5|010001012323124434|
|19|4|01120102323312302013|
|23|5|010000110123442422334312|

The cyclic-necklace lower bound already proves minimality except p=7 and17. For those two, an exhaustive backtracking rejecting completed duplicate or constant triples proves no coloring with c=3,4 respectively (35 and 152,357 accepted-prefix recursive nodes in the original replay). In particular the apparent cube capacities 8 and20 are not automatically realizable at p7,17; the shared projective coordinates impose real constraints.

The following standard-library verifier checks the literal words and exhausts just these two impossible cases, allowing repeated colors but not treating different color names as meaningful (restricted growth representation).

```python
def triples(p):
    V=[(x,1) for x in range(p)]+[(1,0)]
    families=[[(0,1,-1,2),(0,1,1,2),(1,0,2,1)],
              [(2,0,1,1),(-1,1,0,2),(1,1,0,2)]]
    def point(x,y):
        x%=p;y%=p
        return p if not y else x*pow(y,-1,p)%p
    return [[tuple(point(a*x+b*y,c*x+d*y) for a,b,c,d in T)
             for x,y in V] for T in families]
def admissible(F,colors):
    for T in F:
        seen=set()
        for t in T:
            z=tuple(colors[i] for i in t)
            if -1 in z: continue
            k=min(z[i:]+z[:i] for i in range(3))
            if len(set(z))==1 or k in seen:return False
            seen.add(k)
    return True
W={3:(3,"0120"),5:(3,"012210"),7:(4,"01012203"),
   11:(4,"010220213133"),13:(4,"01001223323312"),
   17:(5,"010001012323124434"),19:(4,"01120102323312302013"),
   23:(5,"010000110123442422334312")}
for p,(c,w) in W.items():
    assert len(w)==p+1 and len(set(w))==c
    assert admissible(triples(p),list(map(int,w)))
def exists(p,c):
    F=triples(p); colors=[-1]*(p+1);nodes=0
    def visit(i,largest):
        nonlocal nodes
        nodes+=1
        if i==p+1:return True
        for x in range(min(c-1,largest+1)+1):
            colors[i]=x
            if admissible(F,colors) and visit(i+1,max(x,largest)):
                return True
            colors[i]=-1
        return False
    return visit(0,-1),nodes
assert exists(7,3)==(False,35)
assert exists(17,4)==(False,152357)
```

## Retrieval and next directions

* S312 determinant loss and odd residue rigidity: mixed schedules now need only a cube-root-order palette, while full arithmetic precision is recovered at positive tree height. The dyadic Price erasure is a different mechanism and not repaired by this argument.
* S311 equal-Q stable palette and two symmetry measures: fixed-count leaf modules support these new observer codes without changing H at all, unlike a numerical reconstruction of a prescribed target.
* S297 physical query budget and S295 exact mod9 observer: nominal code capacity can be smaller than physical compatibility. The p7/p17 failures explicitly separate these two.
* The older Ramsey/property-B and Pythagorean tree studies now have an actual rank-sensitive equality-event hypergraph. The local lemma uses genuine shared states and accounts for the exceptional low-rank overlaps.
* Fermat's ternary contact arity and Hadamard's joint-tensor readback distinguish local labels from complete recoverability, in the same resource-budget sense.

Open: sharp asymptotic constant, explicit deterministic palette construction with optimal order, prime-power extension and minimum colors for delayed (height>1) recovery; all-target Chan–Pak and arithmetic reverse compiler remain open.
