# Which named edges are uniform in locally transitive tournaments?

Let $G$ be a fixed simple graph on a subset of the named vertices. Under the uniform labeled locally transitive tournament law, the orientations of $E(G)$ are jointly independent and fair **if and only if (G) has no even cycle**. Equivalently, every nontrivial block of (G) is a bridge or an odd cycle.

## Odd cactus suffices

Use the [uniform order-and-switch representation](https://github.com/eliottcassidy2000/each-problem/commit/92ab7b777bc45df7d2ddc7b51232f71557435158). Conditional on the latent order, independent fair vertex switches make every compatible edge pattern on (G) equally likely. Compatibility means agreement of the sign products on a cycle basis: the edge-sign differences must be a cut, as is also seen by propagating switch signs down a spanning forest. Each cycle-product fiber therefore has the same size.

Draw the latent order from independent uniform phases in ([0,1)). A cycle's sign product is invariant under moving the cut on the circle: one vertex crossing the cut flips two factors. Given the phase of an articulation vertex in an odd leaf block, put the cut there. Simultaneous reflection of the other phases fixes that articulation, preserves their conditional law, and flips the product, as the cycle has odd length. Conditional on all phases outside the leaf block the product is therefore a fair sign. Iteratively remove leaf blocks to see that the sign products of all odd cycle blocks are independent fair signs. These blocks give a cycle basis, proving the claimed uniform orientation law.

For the graph characterization, a 2-connected block containing a cycle and larger than that cycle contains an ear (a chord is allowed), giving a theta graph. Among its three connecting paths there are two of the same parity, making an even cycle. Thus a graph with no even cycle is exactly a forest of blocks which are bridges or odd cycles.

## Every even cycle distinguishes

Let $K(x,y)=\operatorname{sgn}(y-x)$ be the kernel of a real Hilbert–Schmidt operator on $L^2[0,1]$. For a fixed cyclic traversal of $2r$ vertices, vertex switching leaves its sign product unchanged. Under the latent order the expectation is the integral of the product of $2r$ kernels around the cycle. Splitting at antipodal traversal sites gives
$$
\iint K^r(x,y)K^r(y,x)\,dx\,dy=(-1)^r\lVert K^r\rVert_{\mathrm{HS}}^2.
$$
It is nonzero because $K$ is nonzero and skew-adjoint, hence normal; a nonzero normal operator is not nilpotent. Independent fair edges would have zero cycle-product expectation.

For a 4-cycle, $K^2(x,y)=2|x-y|-1$, so the expectation is $+1/3$. A specified directed 4-cycle asks for positive product, available on $2/3$ of the latent orders; its switch-conditioned probability there is $1/8$. Thus the exact probability is $1/12$, versus $1/16$ without the locally transitive restriction. Direct permutations give counts 16 positive and 8 negative at length four, balanced four sign pairs (30 each) on two triangles sharing a vertex, and 312 positive versus 408 negative at length six.
