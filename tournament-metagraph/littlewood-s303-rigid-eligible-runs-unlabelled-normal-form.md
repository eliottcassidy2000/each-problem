# S303: eligible twin runs are pointwise rigid, so the expansion grammar is an exact A000568 class count

[Archive S303 normal form](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session303_ternary_normal_form_20261113/README.md) proves the confluent peel of a uniform directed triangle with exterior matching number ≤1, and gives the marked inverse choice polynomial of disjoint eligible TT2 modules. It expressly distinguishes marked choices from unlabelled classes. We prove that **for the reduced-core grammar those marked choices are in fact distinct unlabelled classes**, give their exact automorphism orders, and compute the self-converse filter as a path reflection polynomial. This is a local A000568 dictionary, not the full sequence recurrence.

## 1. Rigidity of the eligible runs

Use S303's maximal transitive twin runs, formed from overlapping uniform TT2 modules. They are ordered paths, each uniform to the exterior; eligibility (absence of a size-two matching of exterior out→in arcs at a contracted pair) is constant in a run. Let R be any eligible maximal run of length L≥2. Any automorphism of T permutes maximal twin runs and preserves their lengths and eligibility.

Suppose the orbit of R under Aut(T) has more than one element. Its runs are disjoint and their mutual arcs are uniform. Their quotient tournament is vertex-transitive: the automorphism action is transitive on that orbit. A vertex-transitive tournament on k>1 vertices is regular with common outdegree (k−1)/2, so k is odd≥3. Every vertex lies in a directed triangle. For completeness, if a given v had no triangle, all its in-neighbors would beat all its out-neighbors, so any in-neighbor would have at least 1+(k−1)/2 out-neighbors, contradicting regularity.

Thus some two runs S,U in the orbit have directions R→S→U→R. All three have length L≥2. On contracting any pair of R, S lies on the out side, U on the in side, and every arc between them goes from S to U. Pick two vertices from each and match them: this gives a size-two exterior return matching, contrary to eligibility. Therefore the orbit is singleton. Each automorphism fixes R setwise, and its induced action on the transitive total order of R is trivial. **Every eligible run is fixed pointwise.** This applies even before peeling and does not assert that the entire tournament is rigid.

## 2. Exact unlabelled expansion, automorphism and mass laws

Let T be a reduced nonempty core, H_0=H(T), a_0=|Aut(T)|, with eligible runs of lengths L_1,...,L_s. Each inverse expansion is obtained by a matching of edges along those runs and replacing each chosen TT2 by C3. Source S303 proves the expanded board has exactly the chosen peelable triples, inverse choices remain legal, and simultaneous peeling is canonical up to the harmless cyclic rotations within each triple.

For j triples, compress each peelable C3 into a formally ordered pair (two abstract positions labelled first, second), retaining its uniform exterior incidence. Any isomorphism of expanded boards induces an isomorphism of the reduced cores taking those named pair positions to the pair positions arising from the other board. Conversely an isomorphism of cores taking selected edges to selected edges lifts, since all inserted blocks are C3 with the inherited uniform directions. This construction is independent of the arbitrary retained two named vertices in a triangle, because their resulting ordered pair has precisely the same exterior response.

But every automorphism of the fixed reduced core fixes all eligible positions pointwise by Section 1. Thus distinct matchings in that core **cannot** merge, even if their counts agree. Let

    P_L(z)=Σ_(j=0..floor(L/2)) binom(L−j,j) z^j.

Then the actual number of ordinary isomorphism classes of expansions of T with j extra vertices, Hamilton count H_0·3^j, is

    N_j=[z^j] Π_i P_(L_i)(z).

This is an exact class count within a single normal-form fibre, not simply a count of labelled choices. Different reduced cores also cannot merge by canonical reduction.

There is a stronger structural invariant. Automorphisms of an expansion induce core automorphisms fixing every selected pair, and the kernel consists exactly of independent rotations of its j actual triangles. Every automorphism of T extends by its unchanged action away from the selected points and the identity on each expanded triangle. These extensions commute with all local rotations. Therefore

    Aut(expansion) ≅ Aut(T) × C3^j,
    |Aut(expansion)|=a_0·3^j.

Accordingly the number of Hamilton frame presentations **per ordinary expanded class** is constant H_0/a_0, even though both H and automorphism order triple at every birth. The whole level-j ordinary presentation mass is N_j H_0/a_0. This is an actual structural version of the distinction between tiling mass and class count.

## 3. Converse and the exact self-converse polynomial

If T is not self-converse, no expansion is self-converse: compression would give an anti-isomorphism of T. Otherwise choose an anti-automorphism τ of T, an arc-reversing permutation. It maps eligible runs to eligible runs of the same length, reversing their internal ordered positions. Its square is an automorphism and fixes all eligible positions, hence its action on eligible runs decomposes into fixed runs and exchanged pairs. Every other anti-automorphism acts in the same way there, differing from τ by an automorphism that fixes the eligible positions.

An expansion is self-converse exactly when its selected matching is invariant under this action (by the same compression/lifting argument). For two exchanged runs of common length L, choose a matching on the first freely and reflect onto the second. This contributes P_L(z²).

For an individually fixed run, the matching is reflection-invariant on a path of L vertices. Its polynomial Q_L is

    Q_(2m+1)(z) = P_m(z²),
    Q_(2m)(z)   = P_m(z²)+z P_(m−1)(z²),   m≥1.

Here P_0=P_1=1. At odd length the two central adjacent edges are reflected to one another, hence both must be absent (they cannot coexist in a matching). Select freely on the left m vertices and mirror. At even length the central edge is fixed: if absent, take left m vertices freely; if present, delete the neighboring edges, leaving m−1 vertices on each side. This proves both formulas.

Consequently define

    S(z)=Π_(fixed runs L) Q_L(z) · Π_(exchanged run pairs L) P_L(z²).

Then S_j=[z^j]S(z) is exactly the number of self-converse expansion classes. The converse-merged node count in layer j is (N_j+S_j)/2. If the reduced base is not self-converse, merge its whole ordinary expansion family with the converse base's family, giving N_j merged nodes and zero self-converse ones.

Concrete self-converse base: the apex-over-transitive word 1100 at H=11 has two eligible length-two runs exchanged by its obvious reflected anti-automorphism. It has N(z)=(1+z)^2, S(z)=1+z², so its two one-birth H=33 expansions form a converse pair, whereas the two-birth H=99 expansion is self-converse. In the pure transitive base of length L, there is one fixed run, so the ordinary/SC enumerators are P_L and Q_L respectively, all presentation masses 1. S302's asymmetric H=63 converse birth pair gives exactly eight ordinary expansions from each core, not eight potentially merged marked choices; no self-converse member lies in either core's expansion fibre.

## 4. Literal small-order rigidity replay

The following independent check enumerates all 33,866 labelled tournaments on orders 2..6, identifies every uniform transitive pair and its actual exterior matching guard, then checks every automorphism fixes the eligible endpoints pointwise. The 14,416 boards with eligible pairs have 17,456 automorphism instances, all satisfying the claimed rigidity. The all-order proof above does not depend on this census.

```python
from itertools import combinations,permutations
boards=with_pairs=auto=0
for n in range(2,7):
    edges=list(combinations(range(n),2))
    perms=list(permutations(range(n)))
    for mask in range(1<<len(edges)):
        A=[[0]*n for _ in range(n)]
        for k,(i,j) in enumerate(edges):
            A[i][j]=mask>>k&1; A[j][i]=1-A[i][j]
        E=set()
        for i,j in edges:
            outside=[x for x in range(n) if x not in (i,j)]
            if any(A[i][x]!=A[j][x] for x in outside): continue
            O=[x for x in outside if A[i][x]]
            I=[x for x in outside if A[x][i]]
            cross=[(x,y) for x in O for y in I if A[x][y]]
            if any(x!=u and y!=v for (x,y),(u,v) in combinations(cross,2)):
                continue
            E.update((i,j))
        boards+=1
        if not E: continue
        with_pairs+=1
        for p in perms:
            if all(A[i][j]==A[p[i]][p[j]] for i,j in edges):
                auto+=1
                assert all(p[i]==i for i in E)
assert (boards,with_pairs,auto)==(33866,14416,17456)
```

## Historical and current links

* S303 ternary peel normal form: inverse matching grammar now gets exact isomorphism and Aut, not just the named expansion choices. No new reduced core is created by an eligible peel.
* S302 seed-height tariff and S299 component elasticity: exact H tripling and exact Aut tripling preserve frame mass; this is different from counting atomic SCC factors.
* S297 cyclic origin reflection: fixed run vs exchanged pair is another real reversal orbit computation, with central edge absence/presence, not a coincidence of odd/even numbers.
* Fermat S6146's fixed-height palindrome dilution and Lagrange's center weight: here the ordinary vs frame measure on a fixed reduced-core fibre is literally the same at each j because H/Aut is constant. SC probability is instead determined by Q versus P, a named symmetry restriction.
* User's A000568 goal: this is a recursively generated exact class family attached to every reduced core, with precise blue/converse projection. Counting reduced cores and allowing nonuniform births remain separate problems.

Open: count-rearranging replacements reaching new peelable fibres, distribution of reduced cores by order, and the unknown prime-indexed ray births. This does not prove unrestricted Chan–Pak, and does not identify all tournament classes with this one expansion grammar.
