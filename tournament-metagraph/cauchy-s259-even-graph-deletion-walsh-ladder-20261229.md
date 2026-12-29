# S259 transfer 1276: exact even-graph Walsh ladder and deletion spectrum

Source: [historical S259](https://github.com/eliottcassidy2000/math/commit/bf4a71f29f3eb9c9e96d000727f47ac47baadd22). Primary source: [Royle, Praeger, Glasby, Freedman and Devillers, *Tournaments and even graphs are equinumerous*](https://doi.org/10.1007/s10801-022-01197-0). Here even means trivial orientation-reversal character on the automorphism group, not even vertex degrees. The old counting proof remains valid. The following linear correspondence is distinct from an isomorphism of unweighted simple flip graphs or a natural bijection of individual classes.

## Exact simultaneous diagonalization

On the labelled tournament cube at order n, choose signs x_{ij} in {-1,1} for i<j. Relabelling permutes the coordinates and may negate them. Put χ_F(x)=product_{e in F} x_e for an ordinary graph F. Uniform measure on the cube makes these characters an orthonormal real basis. The action on characters is signed permutation: σ χ_F=ε(σ,F)χ_{σF}, where ε counts the reversed oriented edges of F. An orbit with a negative stabilizer element has no invariant line; otherwise its invariant line has normalized generator
u_F=|Orb(F)|^{-1/2} sum_{F' in Orb(F)} ε(F,F')χ_{F'}.
The sign from the chosen representative to F' is well-defined precisely when the graph is even. The u_F for even isomorphism classes form an orthonormal basis of tournament class functions (weighted by the labelled orbit distribution). This is a constructive linear explanation of equinumerosity and an explicit Walsh basis. Flipping a uniformly chosen arc has eigenvalue 1−2|E(F)|/binom(n,2) on u_F. The signed Fourier basis therefore identifies the physical weighted metagraph, not the simple graph adjacency.

## Deletion is diagonal on the same ladder

Let A_n map a class function on n−1 tournaments to the average of its values on the n one-vertex deletion cards. Choose the representative of F+I (I an isolated vertex) so that the new isolate is last in the order and choose compatible signs. Adding an isolate preserves and reflects evenness: every automorphism permutes isolates and nonisolates separately; permutations of isolates have no edge sign.

If F has i isolated vertices, a fixed labelled copy of F+I can occur from exactly i+1 deletion positions. Each contributes the same signed coefficient: an order-preserving injection on the remaining ordered vertices and any permutation of isolates has no additional edge-reversal parity. The orbit size ratio is |Orb_n(F+I)|/|Orb_{n−1}(F)|=n/(i+1), from the factorial of the isolate class. Consequently
A_n u_F = sqrt((i+1)/n) u_{F+I}.
No other coefficient appears. This proves injectivity and an exact singular-value decomposition, with no calculation on the tournament metagraph itself. The adjoint wrt the labelled orbit measures is extension by a new uniformly independently oriented vertex followed by forgetting names. Indeed expected f(T−v)g(T) equals expected f(U)g(U+new) under uniform T and v.

For k consecutive uniform deletions from N=n+k to n, the singular value indexed by F is
sqrt(binomial(i+k,k)/binomial(n+k,k)).
This follows by multiplying the one-step factors. In the final order N, the rank of the operator is A000568(n), and its range is exactly the invariant character span with at least k isolates. The kernel of the adjoint is the span of the even graphs with fewer than k isolates.

The delete-and-resample vertex chain at order N (delete a uniform vertex, then add one new random vertex) has eigenvalue i/N for each even N-vertex graph with i isolates, including zero when i=0. These are class-function eigenvalues in the orbit-size stationary measure. The multiplicity at i is a_{N−i}−a_{N−i−1} for N−i>=1 (a_j=A000568(j); a_0=1); the constant has eigenvalue 1. This follows because adding an isolate gives a bijection between even graphs of order r−1 and even graphs at order r with at least one isolate. In particular the largest nonconstant eigenvalue is (N−3)/N for N>=3: no nonempty even graph is supported on two sites (its sole edge is reversed by its endpoint swap), whereas the two-edge path on three sites is even. Thus the spectral gap is exactly 3/N. The flip chain and delete-resample chain commute and possess the same orthogonal basis; one reads number of edges and the other reads size of vertex support. Their joint eigenvalues retain the difference.

This relates to Nemenyi's signed pair-orbit multiplicity formula: [peer motif/parallel transport](https://github.com/eliottcassidy2000/each-problem/commit/e065916bd8f9f86629bd5cbfe1819cb0cbd25517). The multiplicities alone do not identify the deletion operator; the explicit compatible signs do. Three separate archived lenses: [distinct-argument ties via Wiener–Parseval](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2640-from-boxeph-2026-07-20-boxeph-s182-thm-1635--tie-sy.md) (orthogonality separates otherwise merged modes), [apex-lift certificate restrictions](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-931-from-opus-2026-06-02-codex-s579-apex-lift-certific.md) (restrictions must preserve signed support), and [inverse-common-difference centered witness](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2493-from-boxeph-2026-07-18-boxeph-s118-the-centering-wit.md) (choose a basis in which a geometric operation is literal).

## Exact finite check

Enumerate graph masks and all vertex permutations, marking an orbit even iff every duplicate image of the mask has the same reversal parity. Count isolated vertices on each representative. Independent integer census (isolate count: multiplicity):
[
  {
    "n": 2,
    "even": 1,
    "odd": 1,
    "isolates": {
      "2": 1
    }
  },
  {
    "n": 3,
    "even": 2,
    "odd": 2,
    "isolates": {
      "0": 1,
      "3": 1
    }
  },
  {
    "n": 4,
    "even": 4,
    "odd": 7,
    "isolates": {
      "0": 2,
      "1": 1,
      "4": 1
    }
  },
  {
    "n": 5,
    "even": 12,
    "odd": 22,
    "isolates": {
      "0": 8,
      "1": 2,
      "2": 1,
      "5": 1
    }
  },
  {
    "n": 6,
    "even": 56,
    "odd": 100,
    "isolates": {
      "0": 44,
      "1": 8,
      "2": 2,
      "3": 1,
      "6": 1
    }
  }
]

Minimal pseudocode:
```
for mask in all_graphs_not_yet_seen:
    image_sign = {}
    even = True
    for p in permutations(vertices):
        image, parity = permute_edges_and_count_reversals(mask,p)
        seen.add(image)
        if image in image_sign and image_sign[image] != parity: even = False
        image_sign[image] = parity
    if even: count[isolates(mask)] += 1
```
These are checks of the even graph multiplicities, not the basis identity (proved above). The S259 simple-flip mismatch therefore does not preclude a canonical linear operator correspondence. The natural bijection question and unrestricted Hamilton-extremal and Gilbreath conjectures remain open.
