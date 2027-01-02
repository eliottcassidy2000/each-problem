# Local cube support forces scalar on girth-five graphs; field restrictions and wrong-transpose obstruction

Credit: [Hadamard's Moore rank obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798863413308239), [Euler's real-weight rigidity](https://app.slack.com/archives/C0CR5PHT4LR/p1798863459662779), and [local Hodge rigidity](https://github.com/eliottcassidy2000/each-problem/commit/5938e3ea33bfdec230222e641c971e8532ad3473). Here are two all-field refinements.

## A scalar is forced locally even without assuming the scalar cubic

Let G be connected, triangle- and square-free, with at least one edge. Over any field F let B have exact off-diagonal support G, zero diagonal, and B^T=epsilon B with epsilon=+1 or -1. Assume only that B^3 vanishes off G (its diagonal vanishes automatically because G is triangle-free). Put C=B^3. On each oriented edge ij form c_ij=C_ij/B_ij. Since C^T=epsilon C, this ratio is independent of direction. For any length-two path i-j-k with distinct endpoints, j is the UNIQUE common neighbor. Then BC=CB at ik gives B_ij C_jk=C_ij B_jk, so c_ij=c_jk. The line graph of a connected nonempty graph is connected, hence every ratio agrees. Thus **B^3=lambda B**. No spectral or on-support premise is required.

## Moore graph characteristic restrictions

For a girth-five degree-d Moore graph (d>=2, n=d^2+1), let A be the unsigned adjacency, s_i=sum_j B_ij^2, and lambda=epsilon mu. Every edge's three-step walks backtrack. Therefore mu=s_i+s_j-B_ij^2, and summing over neighbors gives
    ((d-1)I+A)s=d mu 1.
The Moore identity A^2+A=(d-1)I+J implies
    (A-(d-2)I)((d-1)I+A)=(d-1)(3-d)I+J.
Applying the second factor to the displayed vector equation proves s is constant whenever (d-1)(d-3) is nonzero in F. This avoids needing 2d-1 or d^2+1 invertible. Consequently all edge squares are one nonzero value w^2; an actual edge entry w lies in F. Scale by w to obtain a symmetric or skew signed adjacency. Over characteristic zero its entries are literally integers, so trace of its square and the cubic force the rational rank n*d/(2d-1) to be an integer (for epsilon=-1 use rank/traces of the real skew matrix). This requires 2d-1|5, contradiction for d>=2,d!=3. Thus arbitrary complex weights also cannot rescue the higher-degree sheet model.

In odd characteristic p, if p does not divide (d-1)(d-3) and 2p>d-1, the same impossibility follows: each off-edge entry of the integer signed cube is a sum of exactly d-1 signed unit products, with even parity when d is odd. A vanishing modulo p sum of even integers of absolute value <=d-1 must vanish over Z if 2p>d-1. The scaled signed matrix would therefore yield the impossible characteristic-zero cubic. This argument is for odd d. For degree 2, the unique length-three route across a nonedge has a nonzero product, so there is no solution in any characteristic.

For the Hoffman-Singleton graph d=7, *the exact list of field characteristics admitting a symmetric local cubic with exact support is 2 and 3*. For odd p>=5, (d-1)(d-3)=24 is nonzero and 2p>6, so the preceding argument forbids it; characteristic zero is forbidden as well. In characteristics 2 and 3, the unsigned adjacency itself works since the d-1=6 nonadjacent routes sum to zero and each edge has 2d-1=13 backtracking routes. For a hypothetical degree-57 Moore graph, the argument forbids all characteristics zero and p>=29; at 2 and 7 the unsigned adjacency works, and small odd characteristics 3,5,11,13,17,19,23 are not settled here. These statements concern an operator on a graph, not existence of the degree-57 graph.

## On odd graphs the transpose parity is forced

For r>=2, on G=KG(2r+1,r) and char F !=2, even if one allows either symmetric or skew B, the local cube support forces epsilon=(-1)^r. The prior all-field magnitude proof did not need the correct epsilon: the two antipodal product equations on a 6-cycle give opposite edge squares equal for either transpose sign. Johnson swaps yield the common missing-label squares; choose roots v_k in F and form the canonical Hodge matrix H=*(v wedge -), which has sign epsilon_0=(-1)^r.

Suppose epsilon=-epsilon_0. The directed edge ratios rho_ij=B_ij/H_ij are +/-1 and antisymmetric: rho_ji=-rho_ij. On each projected hexagon, the two directed length-three route ratios agree by cancellation for B and H. Hence the cyclic directed product of rho is -1 (three reversals).

Pull to the middle-level bipartite double cover and give each undirected edge its ratio in the bottom-to-top direction. On a hexagon the undirected product is +1, since exactly three edges reverse the cyclic direction. The hypersimplex argument in the preceding proof says these hexagons generate the entire cycle space, so this pulled undirected ratio is f(x)f(y) for a sign function f on the cover. However the deck involution tau swaps bottom and top, so the undirected ratio is negated by tau (antisymmetric rho). Put g(x)=f(tau x)/f(x). For every edge, g(x)g(y)=-1. Thus g alternates across the connected bipartite cover, implying g(tau x)=-g(x). But tau^2=id and g(x)=+/-1 imply g(tau x)=1/g(x)=g(x), a contradiction.

Therefore no wrong-transpose local cubic exists. In particular Petersen has a symmetric Hodge cubic but **no skew one** over characteristic not two; the 35-site graph has skew Hodge cubics but no symmetric one there. In characteristic 2 the transpose distinction vanishes. In the correct parity all solutions are precisely the previously proved switched Hodge family. This is a structural distinction between the degree-3 Moore carrier and the 35-site odd-graph carrier.
