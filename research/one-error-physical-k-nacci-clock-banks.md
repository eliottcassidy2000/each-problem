# Exact one-error prices for literal k-nacci clock entries

This solves the one-error question in [the literal k-nacci clock bank](https://github.com/eliottcassidy2000/each-problem/commit/358e6d5e5d4569f50019b348127c207b48556b72). Let k≥3 be odd and h=k+1. Allow at most one adversarial wrong **entry** in a bank with no physical coordinate reread.

* At mod 2, where the trace is constant, the minimum fixed bank of literal matrix coordinates is \(\lceil(6h-1)/5\rceil\).
* At mod \(2^a,\ a\ge2\), **if the whole trace block is trusted**, the minimum fixed *extra* bank is \(\lceil3h/4\rceil\). After learning the trace phase, three distinct adaptive extra coordinates are necessary and sufficient in the worst case. We do not address a corrupted trace block.

## Mod 2: the optimal incidence graph

Use the known coordinate supports \(\{i+1,i-j\}\bmod h\) as graph edges on the phases. Every unordered pair is available. Supports with both endpoints nonzero have two distinct physical coordinates; those through zero have just one. Thus an entry bank can be a multigraph, and the distance of the phase columns at u,v is \(d(u)+d(v)-2m_{uv}\), with \(m_{uv}\) the multiplicity. One-error correction is equivalent to minimum distance three.

If there is an isolate, every other degree is at least three, so the bank has size at least \(\lceil3(h-1)/2\rceil\), sufficient for the lower bound for h≥5; h=4 still needs five edges by integrality. Otherwise there is at most one leaf. Degree-two vertices form an independent set (even a single edge between them would violate the distance condition). With no leaf, write a for their number and b=h−a for vertices of degree ≥3. The high-degree sum is at least both 3b and 2a, giving \(2|E|\ge2a+\max(3b,2a)\ge12h/5\). With one leaf, its neighbor needs degree at least four, while every other low vertex has degree two. The high-degree sum is at least both \(3b+1\) and \(2a+1\), where \(h=a+b+1\). Thus \(2|E|\ge2a+2+\max(3b,2a)\ge (12h-2)/5\). This lower bound applies even with repeated supports.

For attainability use simple banks, so parallel-coordinate availability is not needed:
* h=4: \(K_4\) minus one edge. h=5: \(K_{2,3}\). h=6: \(K_{2,3}\) plus a leaf attached to an original degree-three vertex.
* h=7: on high nodes u,v,w keep edge uv and subdivide a multigraph with multiplicities uv=1, uw=2, vw=1, inserting a distinct degree-two node for each edge.
* h=8: subdivide C4 and also add a matching of edges on its four original nodes. h=9: subdivide C4 plus one additional edge wz between two designated consecutive original nodes, and add edge uv between the two other original nodes. The subdivided multigraph yields a simple final bank.
* Add disjoint \(K_{2,3}\) blocks for each increment of five vertices. Distances between different components remain ≥3: every ordinary vertex has degree ≥2 and there is at most one leaf.

The seed sizes 4–9 use respectively 5,6,7,9,10,11 edges, matching the formula. In a simple bank with no isolate, the conditions “at most one leaf, its neighbor has degree ≥4, degree-two vertices are independent” are also sufficient. Thus the equality check for any proposed simple optimal bank just combines these local conditions with the stated edge count.

## Higher precision: a three-cover of separated phases

Once the exact trace phase is known, only two candidate matrix powers remain. Each selected coordinate distinguishes them at precisely its marked support \(\{p,p+1\}\triangle\{r,r+1\}\), up to the uniform phase translation established in the source. To correct one arbitrary wrong extra entry, every phase requires at least three separating coordinates. A coordinate covers at most four phases, yielding \(\lceil3h/4\rceil\).

Partition the phases into adjacent dominoes starting at odd names, so no start is zero. A coordinate with two starts as its phase support covers exactly those two disjoint dominoes. There are h/2 dominoes, and every pair of starts is available twice through distinct physical entries. For h/2≥4 put a simple graph of minimum degree three and \(\lceil3(h/2)/2\rceil\) edges on these dominoes. One construction: a circle plus a diametric matching when its size is even; for size \(2s+1\ge5\), use the circle plus pairs \(i,i+s\) for \(0\le i<s\), and the pair \(2s,s\). For three dominoes take pair multiplicities (1,2,2). For two dominoes, h=4, the supports {0,2} and {1,3} together supply three distinct coordinates, each covering all four phases. These attain the bound at every precision simultaneously; a common shift of masks preserves three-coverage.

After learning the trace phase select three distinct entries covering that phase and correct by pairwise distance three (or majority on the candidate-relative votes). Two queries cannot suffice in the worst case: if a first separating reply favors one candidate, a second separating reply can favor the other, giving one allowed error under either; if either query does not separate, one candidate can imitate the other with at most one error. This remains true for an adaptive rule. No result about literal entries of any other physical presentation or about a faulty trace is claimed.
