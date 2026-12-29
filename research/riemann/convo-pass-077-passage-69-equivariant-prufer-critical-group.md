# Conversation pass 77/87, passage 69 — the exact symmetry price of the Prüfer–critical-group address bridge

Corpus: convo.md, lines 38129–38188, bytes [910535,913876), SHA256 b7fd8d5b5badcafcbc630efa44f9db64c67abef4470e67c028232e99e677b4d1. Read the whole marked passage and its preceding definitions of the relational obstruction and rooted-tree address map (lines 37445–37655). The passage distinguishes individual transportation, traffic, and coordination, and explicitly asks for a deeper unification of integral obstructions, Prüfer addresses, tournament switching fibers, and prime-local synchronization. Its cardinality match is Cayley: both spaces have n^(n-2) points. The missing marked issue is whether the bijection can be made equivariant under changing perspectives. Here is an exact criterion and a sharp cost of making that possible.

## 1. Natural actions, not arbitrary Prüfer coordinates

Let X be an n-element set (n>=3), r a fixed root, Y=X\{r}. Let T(X,r) be the spanning trees of K_X, all with edges directed toward r. Let K(X) be the natural complete-graph critical group (the cut/cycle gluing quotient in the source), with the permutation action induced on its divisor lattice. Using the root to eliminate one coordinate, the reduced Laplacian is nI-J on Z^Y. Summing its columns gives the all-ones vector, and adding that vector to each column gives n times the corresponding coordinate vector. Thus, equivariantly for permutations fixing r,

    K(X) = (Z/n)^Y / <1_Y>.

This has n^(n-2) elements, but should **not** be confused with an arbitrary coordinate permutation of a chosen Prüfer code.

For any subgroup H<=Sym(Y), a class [a] is H-fixed iff a is constant along H-orbits. Indeed h.a-a=c_h*1 modulo n. For each cycle of h on Y, its length times c_h=0. Summing all cycle lengths gives (n-1)c_h=0, hence c_h=0 mod n. If H has b nonroot orbits, therefore

    |K(X)^H| = n^(b-1).

Every such fixed class is represented by an orbit-constant vector, and only global additive constants are identified. This also holds prime-locally with n replaced by each prime-power factor, since gcd(n-1,n)=1.

## 2. All-subgroup tree mark

For H acting on X, group its orbits into isomorphism types of transitive H-sets. Denote a representative orbit by O_lambda=H/H_lambda, its multiplicity by m_lambda, its physical size by d_lambda. Put

    q_lambda = |Aut_H(O_lambda)| = |N_H(H_lambda)/H_lambda|,
    A_lambda = sum_{mu: d_mu<d_lambda} m_mu * |Hom_H(O_lambda,O_mu)|.

A homomorphism of H-sets here means an equivariant map of sets, not a homomorphism of arithmetic groups. It is determined by the image of one marked point; the number of maps to O_mu is the number of H_lambda-fixed points there. The type 0 is the fixed-point type, with multiplicity m_0>=1 including r.

**Theorem (all-subgroup tree mark).**

    |T(X,r)^H| = m_0^(m_0-2) * prod_{lambda != 0}
                 A_lambda (A_lambda+q_lambda m_lambda)^(m_lambda-1),

where the first factor is 1 when m_0=1. In particular, for a single permutation with c_d cycles of length d (including the root),

    |T^<sigma>| = c_1^(c_1-2) *
       prod_{d>1:c_d>0} A_d (A_d+d c_d)^(c_d-1),
    A_d = sum_{e|d,e<d} e c_e.

The cyclic case is classical (Labelle); see [Russo, Section 3, Proposition 1 and Remark 1](https://www.mdpi.com/2227-7390/15/1/65). We give the orbit-type proof for arbitrary subgroups because a single-permutation character does not generally determine an equivariant set.

**Proof.** A rooted tree is a parent map on X\{r} for which every iterated parent chain reaches r. It is H-invariant exactly when its parent map is H-equivariant. The image of each orbit lies in an orbit of size dividing its own. Equal-size equivariant maps must be isomorphisms; they exist only within the same orbit type. A parent map on the orbit set is a directed forest to r, not allowed to create cycles: a quotient cycle would trap every vertex in its finite orbit union, whereas a quotient path to {r} forces the actual parent path there too.

The fixed singleton orbits form a usual rooted labelled tree on m_0 vertices. Every nontrivial type consists of m distinguishable equal-size orbits. Each can have a parent in any smaller orbit, with A choices of equivariant map in total, or in another orbit of its own type, with q choices (never itself). Collapse all smaller destinations into one virtual sink with edge weight A. The choices for this type form a weighted rooted tree on the m orbit-nodes and that sink. The directed matrix-tree determinant is

    det[(A+qm)I_m-q J_m] = A(A+qm)^(m-1).

Every selected sink edge is lifted using its actual choice of smaller destination and transport, and all smaller types have already descended. Multiply over types, using the fact that arrows between types strictly decrease size. A>=1 because the marked root is always a destination. This gives the product and proves the theorem.

For all H the tree mark is at most the critical-group mark. If m_0>=2, bound the first factor by n^(m_0-2) and each other factor strictly by n^m: A<n and A+qm<=n, since q<=d and every map has at most d_mu choices. Thus any nontrivial action with m_0>=2 gives a strict gap. If m_0=1, choose a nonroot type of smallest size; its A=1, giving at most n^(m-1), while every other type contributes at most n^m (strict if present). Equality in this case is possible only with one nonroot orbit type. For one type equality holds when m=1, or q=d (equivalently its point stabilizer is normal in H). These inequalities are counts, not an equivariant injection between equal-total sets.

For a transposition fixing the root at n>=4 the marks become (n-2)^(n-3) versus n^(n-3), so the relative difference is substantial: tree/group ratio tends to exp(-2). At n=4 this is 2 versus 4 fixed addresses. This is a genuine obstruction already at the tetrahedral rung, not a numerical alias.

## 3. Sharp equivariant bijection criterion

**Theorem.** For any H<=Sym(Y), an H-equivariant bijection T(X,r) -> K(X) exists if and only if H acts freely on Y, that is, no nonidentity h fixes a nonroot vertex.

Necessity: if a nonidentity h fixes a vertex of Y, the cyclic subgroup <h> has at least two fixed singleton orbits (including r) and at least one nontrivial orbit. Its tree fixed count is strictly below its group fixed count by section 2, contradicting equivariance.

Sufficiency: for every J<=H, J also acts freely on Y. If J is nontrivial, its b=(n-1)/|J| nonroot orbits all have regular type, q=|J|, A=1. The tree mark is n^(b-1), precisely the critical-group mark. The trivial subgroup gives equality by Cayley. Equal fixed-point counts for *every* subgroup imply isomorphic finite H-sets: decompose into transitive H-sets H/L; descending order of subgroup size determines the multiplicity of each conjugacy class of L from its fixed-point count, subtracting the already determined larger stabilizers. The diagonal term is |N_H(L)/L|>0. This is the table-of-marks argument and constructs a bijection by matching the remaining orbit copies of each type. It does not assert a distinguished bijection, only existence.

In particular the natural root-fixed symmetric group fails at every n>=4, even though its trees, group elements and marked Prüfer words all have the same total count. A root plus a cyclic order on all other vertices, however, gives residual symmetry C_(n-1), which acts freely. More generally all actions of a free subgroup work, even noncyclic ones.

**Exact extra-mark price.** Suppose the added mark ranges over a transitive Sym(Y)-set M and for every mark an address bijection is chosen, naturally transported by that symmetric group. Such a family exists iff the stabilizer of a mark acts freely on Y: necessity by equivariance under the stabilizer, sufficiency by transporting any stabilizer-equivariant bijection to the other marks (independent of choice of transporting permutation). A free subgroup has order <=n-1, so

    |M| >= (n-1)!/(n-1) = (n-2)!.

This bound is attained by the cyclic order mark on Y, whose stabilizer is the rotation group. So the smallest orbit of auxiliary marks enabling equivariance has exactly the factorial size of the Prüfer address length's permutations. The logarithm of that cardinality measures the additional mark budget; it is not a claimed physical minimal bit code for all possible nontransitive protocols.

## 4. Switching fibers and conditional Chan–Pak

If a group H fixes the root and acts on a tournament switching class, the map from rooted trees to the unique switched tournament containing their tree directions is H-equivariant: transform the tree and its containing tournament together, and use uniqueness of the switch on a spanning tree. For every subgroup J one gets the refined conservation law

    sum_{T in S^J} #{rooted trees inside T, fixed by J}
       = |T(X,r)^J|,

not automatically |K(X)^J|. The all-subgroup tree formula gives its actual right side; equality with the canonical arithmetic fixed-point count holds for freely acting groups, and the stronger address-bijection assertion holds exactly in that case. Root-end Hamilton paths are fixed only by the identity permutation (their direction orders every vertex), so a nontrivial J has zero individually fixed Hamilton addresses, even if its trees and switch representatives have nonzero fixed counts. Thus the actual path subregister must still be selected after any equivariant address transport. No additional proof of L2 or L3, and no proof of unrestricted Chan–Pak or Legendre's conjecture follows.

### A literal Paley seven-site marked packet

A contemporaneous [peer endpoint result](https://github.com/eliottcassidy2000/proven-conjectures/commit/56a696c2c02f0517d91886a9df9cdad32913c15e) decomposes all 189 Hamilton paths into nine free 21-element orbits. For our root 0, its stabilizer is multiplication by 2, a cyclic group of order 3 acting freely on the two nonroot shores O={1,2,4}, I={3,5,6}. The 7 invariant trees must have both shores point to the root (one possibility) or one shore point to the other with one of three phases (six possibilities). The four invariant switched boards, in order switch neither / O / I / both, receive **2,4,0,1** rooted invariant trees. In the original Paley orientation, two of the three O-to-I phases and one of the three I-to-O phases are forward. To send both shores to 0 switch O only; sending O to I (I to root) needs zero or O switch, with phase multiplicities 2,1; sending I to O (O to root) needs O-only or both switch, with multiplicities 2,1. Thus the packet sums to seven without treating all four binary perspectives as equiprobable. The 27 root-ending paths in the original board instead form nine free triples. This is an explicit correction to any identification of tree-address symmetry with Hamilton-path symmetry.

## 5. Three past sessions and peer link

- [S127 stabilizer-code syndrome bridge](https://github.com/eliottcassidy2000/math/commit/50c720b717e155818ce68f79afd292eb4ec68167): both codes and tournament counts use partition-function reads, but a scalar score need not determine the named structure. Here even equality of total address counts doesn't preserve all subgroup marks.
- [Klein S34 Bass/cut-cycle dictionary](https://github.com/eliottcassidy2000/math/commit/f9d3b386daaa9aaa047ff06ab2f6e60a4521417b): matrix-tree access to the sandpile cardinality. Our determinant is an actual reduced matrix on orbit types and retains which transports are allowed. This uses the matrix-tree bridge, not an assertion that an Ihara factorization identifies all integral structures.
- [S46 twisted Burnside tiling-line census](https://github.com/eliottcassidy2000/math/commit/b805877033388c502e3e472850b453f01ba1aa16): the full symmetry type matters and scalar self-line extrapolations fail. Here the table of marks, rather than just an averaged Burnside count, proves existence of a compatible bijection.
- Peer [Euler's rotation quotient of Lucas tilings](https://github.com/eliottcassidy2000/each-problem/commit/bab11998b2ca27d4eeb4ccece0a8c442f06e34c3) similarly counts periodic marks instead of discarding named winding. The sharp difference is that our free rotation marker lives on n-1 nonroot sites; the root is never moved. Try the next natural question: with a prescribed switching class and root, can a free-group-equivariant address bijection be chosen with a simple prime-local test for the Hamilton-path subregister, rather than just matching orbit types? This is the missing typed compatibility, not a scalar cardinality problem.

## Replay

Enumerate distinct trees from all Prüfer words, and independently enumerate canonical critical-group representatives, for every cycle type of the root-fixed permutations at n=3,...,7 plus a bank of noncyclic-generator tests. 41 subgroup tests, 18,247 distinct labelled trees, 284,238 tree tests and the same number of address tests. The code below builds the full group and computes the orbit hom set using stabilizers. All checks passed. Also checked the Paley rooted packet over the full 7^5 tree set.

```python
from itertools import product
from collections import Counter
from heapq import heapify,heappop,heappush
def parts(n,lo=1):
    if not n:yield ()
    for a in range(lo,n+1):
        for t in parts(n-a,a):yield (a,)+t
def perm_from_parts(p):
    s=[0]
    for a in p:
        i=len(s);s.extend(range(i+1,i+a));s.append(i)
    return tuple(s)
def compose(a,b):return tuple(a[i] for i in b)
def group(n,gens):
    I=tuple(range(n));G={I};q=[I]
    for a in q:
        for b in gens:
            c=compose(a,b)
            if c not in G:G.add(c);q.append(c)
    return G
def orbit_types(n,G):
    remaining=set(range(n));O=[]
    while remaining:
        u=min(remaining);o={g[u] for g in G};remaining-=o
        O.append((u,o,{g for g in G if g[u]==u}))
    # equivariant maps out of orbit determined by image fixed by stabilizer
    h=[[sum(all(g[v]==v for g in H) for v in o2) for _,o2,_ in O] for _,_,H in O]
    classes=[];left=set(range(len(O)))
    while left:
        i=min(left);same={j for j in left if len(O[i][1])==len(O[j][1]) and h[i][j]};left-=same
        classes.append((i,same))
    fixed=len(classes[0][1]);T=fixed**(fixed-2) if fixed>=2 else 1
    for i,C in classes[1:]:
        m=len(C);d=len(O[i][1]);a=h[i][i];A=sum(h[i][j] for j in range(len(O)) if len(O[j][1])<d)
        T*=A*(A+a*m)**(m-1)
    return T,n**(len(O)-2)
def code_edges(n,word):
    deg=[1]*n
    for a in word:deg[a]+=1
    Q=[i for i,d in enumerate(deg) if d==1];heapify(Q);E=[]
    for a in word:
        v=heappop(Q);E.append(tuple(sorted((a,v))));deg[a]-=1
        if deg[a]==1:heappush(Q,a)
    E.append(tuple(sorted(Q)));return frozenset(E)
def is_fixed(E,s):
    return all(tuple(sorted((s[u],s[v]))) in E for u,v in E)
def fixed_addresses(n,gens):
    total=0
    for tail in product(range(n),repeat=n-2):
        x=(0,0)+tail # x[0] ignored (root), x[1]=0 gauge
        if all(len({(x[s[i]]-x[i])%n for i in range(1,n)})==1 for s in gens):
            total+=1
    return total
checks=0;trees=0;cards=0;extra=0
for n in range(3,8):
    E=[code_edges(n,w) for w in product(range(n),repeat=n-2)];trees+=len(E)
    bank=[(perm_from_parts(p),) for p in parts(n-1)]
    # generate noncyclic tests: adjacent swaps on various blocks, paired regular involutions
    for b in range(3,n):
        gens=[]
        for i in range(1,b):
            s=list(range(n));s[i],s[i+1]=s[i+1],s[i];gens.append(tuple(s))
        bank.append(tuple(gens));extra+=1
    if n>=5:
        bank.append(((0,2,1,4,3)+tuple(range(5,n)),(0,3,4,1,2)+tuple(range(5,n))));extra+=1
    for gens in bank:
        G=group(n,gens);t,k=orbit_types(n,G)
        assert t==sum(all(is_fixed(e,s) for s in gens) for e in E),(n,gens,t)
        assert k==fixed_addresses(n,gens)
        # For any element that fixes a nonroot point and moves another, strict inequality.
        if len(gens)==1 and any(gens[0][i]==i for i in range(1,n)) and any(gens[0][i]!=i for i in range(1,n)):assert t<k
        if all(all(g[i]!=i for i in range(1,n)) for g in G if g!=tuple(range(n))):assert t==k
        checks+=1;cards+=len(E)
print('groups',checks,'noncyclic-test entries',extra,'distinct trees enumerated',trees,'tree/address checks per group',cards)
# Ballot of fixed tree directions in Paley(7), rooted at zero.
s=(0,2,4,6,1,3,5);counts=Counter()
for w in product(range(7),repeat=5):
    E=code_edges(7,w)
    if not is_fixed(E,s):continue
    adj=[[] for _ in range(7)]
    for a,b in E:adj[a].append(b);adj[b].append(a)
    seen={0};Q=[0];switch=[0]*7
    for p in Q:
        for v in adj[p]:
            if v in seen:continue
            seen.add(v);Q.append(v)
            switch[v]=switch[p]^((p-v)%7 not in (1,2,4))
    assert len({switch[v] for v in (1,2,4)})==1
    assert len({switch[v] for v in (3,5,6)})==1
    counts[(switch[1],switch[3])]+=1
assert [counts[i] for i in ((0,0),(1,0),(0,1),(1,1))]==[2,4,0,1]
print('Paley rooted fixed tree switch counts',dict(counts))

```
