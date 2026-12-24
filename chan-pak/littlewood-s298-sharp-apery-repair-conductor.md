# S298: exact Apéry repair graph, and a sharp all-order conductor bound

[Archive S298 finite legal repair geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session298_exact_target_geometry_20261113/LATTICE.md) proves eventual coverage in one residue when all edges are already verified renewable physical translations. Here is an explicit exact algorithm, a universal sharp weighted graph conductor bound, and a literal equality family. The substantive hypothesis of actual translation is retained throughout.

## Set-up and exact normalized residue graph

Let G be a finite strongly connected directed multigraph of N marked interface states, each edge e:u→z an actual nonnegative integer translation x↦x+w_e, w_e≤W. Every path from the seed v is assumed legal and renewable in exactly the stated interface state. Assume at least one closed walk has positive weight. Let d>0 be the gcd of directed cycle weights, and let a be the weight of any **actual positive closed walk at v** (choose the smallest if available). Write q_z for the minimum actual weight of a path from v to z; q_v=0.

Compute d without enumerating cycles:

    d = gcd_{e:u→z} (q_u+w_e−q_z).

The defects are nonnegative by shortest path optimality. Any cycle sum telescopes its q terms, so their gcd divides every cycle weight. Conversely choose a path z→v; the two actual closed walks obtained by appending it to the shortest v→u plus e and to the shortest v→z differ by that edge defect. All closed weights are multiples of d, so d divides every defect. Equality follows. This is an exact Kirchhoff potential removal, not a claim that all unsigned edge weights themselves are divisible by d.

Define A=a/d and normalized edge costs c_e=(q_u+w_e−q_z)/d (nonnegative integers). Build the directed lift on pairs (z,r), z∈V(G), r∈Z/A, with edges

    (u,r) → (z,r+c_e mod A), cost c_e.

Starting at (v,0), let h_z(r) be its shortest-path distance to (z,r). Along any original path to z its normalized cost is exactly (weight−q_z)/d. The normalized weights of closed walks at v have gcd1. Their residues modulo A compose additively and hence form a subgroup (a finite submonoid of Z/A is a group). Thus all A residues occur at v, and a fixed path to z transports all residues to z. In particular every lifted vertex is reachable and its distance finite.

For each z and r, set m_z(r)=q_z+d h_z(r). Then **the entire attainable weight set at z**, not only a tail or a gcd, is precisely

    union_{r mod A} { m_z(r)+j a : j≥0 }.

Necessity: an actual path has one normalized residue and weight ≥ its shortest representative, and the difference is a nonnegative multiple of a. Sufficiency: prepend j copies of the fixed actual positive v→v walk of weight a to the shortest path. The renewed guards make that an actual route. No cancellation or signed traversal is needed.

This gives the exact Apéry register on a finite graph of N A states, with Dijkstra on nonnegative integer costs; reconstruction returns the actual paths, plus the number of repeat cycles. It is pseudo-polynomial in the numerical modulus and makes no claim to strongly polynomial complexity. The conductor in the residue class q_z mod d, counting all negative weights as absent, is

    C_z = max_r m_z(r)−a+d.

Indeed in each of the A residue subclasses the last absent integer is its minimum minus a. After the largest such absent integer, every further integer in the q_z mod d class is present.

## Universal bound and exact sharpness

Use the original weights w_e on the same lifted edges (the normalized weights differ by a terminal potential, so shortest paths agree at each fixed destination). A shortest lifted path can be chosen simple: deleting a repeated-state cycle has nonnegative weight and the same final state. It uses ≤N A−1 edges. Hence

    C_z ≤ W(NA−1)−a+d = W(N a/d−1)−a+d.

This bound is sharp even for every N≥1 and d=1, at infinitely many a,W. Take a directed ring v_0→v_1→...→v_(N−1)→v_0 with weight W on each edge and a second closing edge of weight W−1 (W≥2). For N=1 these are just two loop commands. Start at v_0 and end at v_(N−1). Exactly two complete-turn weights are possible: a=NW−1 and a+1=NW. The fixed terminal prefix weight is q=(N−1)W; the full attainable set is q+⟨a,a+1⟩.

For consecutive generators the minimum in residue j mod a is j(a+1) for 0≤j<a: any representation (a+1)y+ax has y≡j mod a, x,y≥0. Its maximum is (a−1)(a+1). Thus

    C = q + a(a−1) = a²−W+1
      = W(Na−1)−a+1.

Equality holds in the universal bound. Scaling every weight by d gives equality families for any d. This separates actual finite renewal geometry from a merely formal lattice span. The example is an abstract legal-translation multigraph, not a newly established physical tournament repair.

## Exact replay of equality family and arbitrary graph Apéry sets

The test below uses original weights in the literal residue lift and compares the terminal conductor with the independent two-generator formula. The largest shortest simple lifted path is bounded as above. The ring may have parallel commands and N=1.

```python
from heapq import heappush,heappop
from math import inf
def apery(adj,v,a):
    n=len(adj)
    D=[[inf]*a for _ in range(n)];D[v][0]=0
    Q=[(0,v,0)]
    while Q:
        h,u,r=heappop(Q)
        if h!=D[u][r]: continue
        for z,w in adj[u]:
            k=(r+w)%a
            if h+w<D[z][k]:
                D[z][k]=h+w;heappush(Q,(h+w,z,k))
    return D
control=0
for N in range(1,11):
    for W in range(2,21):
        a=N*W-1;q=(N-1)*W
        adj=[[( (i+1)%N,W)] for i in range(N)]
        adj[-1].append((0,W-1))
        d=apery(adj,0,a)[-1]
        assert max(d)-a+1==q+a*(a-1)==W*(N*a-1)-a+1
        assert set(d)=={q+j*(a+1) for j in range(a)}
        control+=1
assert control==190
```

## Historical connections / next constraint

* S298's neutral root movement at H=2^m+1 (root-star held while position changes) and THM-2230 planar Jacobian exact-target shear: one marked coordinate can cross a defect wall while the scalar remains fixed. The conductor theorem applies only if the next real operation is already a translation on a repeatable state, which is not implied by the R^kNR formula.
* THM-4739 Kirchhoff/Hodge ledgers: the potential q exactly separates an edge's scalar difference from the nonnegative cycle-cost register. It is a graph algorithm, not a Hodge cycle lifting result.
* S296's pure dyadic many-mode obstruction: finite affine/dyadic source charts cannot continue the actual ternary target forever; a genuinely renewable additive repair with primitive d instead has the exact positive conductor here. The two hypotheses are not interchangeable.
* S297 optimal adaptive Ferrers divisor grid: the genuine query alphabet determines which states can be recovered, just as the physical route language determines which residue costs can be composed.
* Noether S298 four-birth physical entry theorem provides actual marked sources, but not yet a finite state translation loop with primitive holonomy. To apply this result toward Chan–Pak, a concrete renewable translation bank and its cycle weights are the missing evidence.

Scope: exact conductor and optimal uniform bound given verified renewal. Does not establish such a graph in the required physical tournament constructions, and does not solve unrestricted Chan–Pak or Collatz.
