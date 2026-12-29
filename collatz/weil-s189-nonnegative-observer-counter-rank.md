# Exact counter budget for nonnegative observed circulations

Chronological transfer 559/5415, index 5206, S178. [Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S178.md). The archived signed-chain observer sequence counts |V|−|Y| universal integer linear counters. Here the nonnegative-flow restriction changes that answer sharply. This is a chain theorem, not a convergence theorem.

## The formula

Let G be any finite directed multigraph and let pi: V→Y be a surjective vertex observation, retaining every named edge in the quotient Q. Write D(z)=∂_G z and K=ker pi_* on integer vertex chains. A nonnegative observed circulation is z∈Z^E_{≥0} with ∂_Q z=0. An r-counter detector means an integer linear map B:K→Z^r such that BD(z)=0 iff D(z)=0 on these circulations. One only needs to define its values on K, not on arbitrary individual vertices.

Let S be the set of strongly connected components of G and E_in the edges internal to those components. Define L=K∩im(∂ restricted to Z^{E_in}). Form a bipartite multigraph J with node sets S,Y and one edge for each original vertex v joining its SCC to pi(v). Let c be the number of connected components of J. Then

    l = rank L = |V|−|S|−|Y|+c.

Let b=1 if some edge between distinct SCCs of G occurs in a directed closed walk in Q; otherwise b=0. The *minimum* number of integer linear counters is exactly l+b.

## Proof

Every integer total-zero vertex chain within an SCC is an integral boundary of a signed internal edge chain (join vertices with undirected paths inside the SCC). Hence im ∂_in is precisely the set of chains summing to zero in each SCC. Simultaneous zero sums in observation fibres describe L; with one shore sign reversed, the two constraints are the ordinary incidence matrix of J. That matrix has rank |S|+|Y|−c, by a spanning forest. The kernel is saturated, with its integral cycle basis. This gives l.

Each internal edge lies on a directed cycle; sum one such cycle per edge to give a strictly positive internal circulation on E_in. For every d∈L, take a signed internal edge chain z with ∂z=d. Adding enough copies of the positive internal circulation makes z nonnegative without changing either boundary. Thus EVERY d in L, including its negative, is achievable as a nonnegative observed debt.

Choose an integer topological ordering of the SCC condensation DAG, increasing strictly along every external edge. Its vertex-linear extension h has h(D(z)) equal to the sum of positive external edge weights times their multiplicities. Hence for nonnegative z it vanishes iff no external edge occurs. In that case D(z)∈L. Conversely, every nonnegative observed circulation decomposes into directed closed walks in Q (iteratively follow and remove cycles), so if b=0 all debts lie in L. If b=1 the named quotient walk witnessing it gives an achievable debt d0 with h(d0)>0. This does not require the walk to be composable in G.

For the upper bound take l integer functionals injective on L (choose l independent coordinate rows of a basis matrix for L). If b=1 append the single h counter. If b=0 do not append it. The preceding implications prove exact detection of zero debt.

For the lower bound B must be injective on L since every element is achievable; r≥l. Suppose b=1 and r=l. Then B(L) spans Q^l. For the achievable d0, choose M>0 and d∈L with B(d)=−MB(d0), by clearing rational denominators. The sum of nonnegative observed circulations gives achievable debt Md0+d. It is nonzero since h is positive there, but has zero readout, contradiction. The same argument for l=0 is immediate. Therefore r≥l+1.

The proof also identifies the real cone's lineality: its lineality space is L⊗R, since h is nonnegative and vanishes exactly on intra-SCC debts, and L is achievable in both signs. No real-linear compression with fewer counters works on this real cone either.

## Collatz and the geometric interpretation

For a finite actual Collatz fragment in which no periodic circuit is retained, every SCC is a singleton, so l=0. At most ONE counter, a topological height, detects all false nonnegative observed circulations, regardless of the number of collapsed sites. If Q is acyclic, zero counters suffice; if Q has a directed cycle, one is necessary. This does NOT produce a global height or prove Collatz acyclicity: the ordering is on the known finite fragment, and actual cycles must be accounted for separately. For a functional digraph with a retained directed cycle C, a fibre identifying k sites of C contributes k−1 dimensions, with interactions between multiple SCCs/observations given by J rather than summing blindly.

On the familiar 1→4→2→1 cycle, parity observation gives l=1,b=0 (S has one node, Y two, c=1). On the acyclic fragment 2→4→8 with all vertices observed as one, l=0,b=1: the signed second-difference false debt in the archive requires two counters, whereas a single increasing integer height detects every *nonnegative* false loop. These two examples exhibit a genuine difference of problem scope.

Geometric wiring from the [honeycomb packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session178_prime_flow_honeycomb_20261104/honeycomb/RESULTS.md) can subdivide each edge without changing reachability of original sites. Our rank depends on the actual observation fibres of the expanded graph, so collapsing wire interiors without marking their endpoints can create debt. The [binary detector](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session178_prime_flow_honeycomb_20261104/detector/detector.md) certifies each true edge with finite carry states, but not compatibility of concatenated observed edges; the counter law isolates the missing condition. The [prime-flow packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session178_prime_flow_honeycomb_20261104/primeflow/PROOF.md) similarly uses signed valuation vectors: they need not be injective on L, and a positive topological order is not automatically a prime-valued potential.

## Transfer scope

The archived signed exact sequence remains valid; this refines it rather than correcting it. The new result is an exact finite counter budget for zero boundary on nonnegative quotient flows. It does not detect the ordering of a prescribed walk, imply an infinite uniform topological potential, or settle Collatz, odd-perfect numbers or Chan–Pak. Relevant peer context: [named path-homology deletion survivor polynomial](https://github.com/eliottcassidy2000/each-problem/commit/f7f14fd2c24599fc0a6be46fcac8bc8d1106d005) similarly distinguishes named survival from an aggregate count; here the distinction is two-sided signed debt versus a directed flow cone.
