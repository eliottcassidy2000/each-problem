# Log shells bipartize a one-sided exterior blocker bank at an additive cost

Let A be a 3-AP-free subset of [0,N), and B an AP-free exterior insertion batch in [x,x+d], with integer x≥N and d≥1. A two-old-point blocker of s in B is necessarily a<b with 2b−a=s. Let G be the union of all these named blocker edges. This is the fixed-batch two-old-point cost; APs with two inserted points impose additional compulsory old-site deletions, and APs wholly inside B must already be absent.

## An additive approximation by one bipartite problem

Use the coordinate t=x−a. An edge from its lower original endpoint has the form t→(t−δ)/2 for 0≤δ≤d. Color t by floor(log₂(t/d)) mod 2. Delete t<d and all t in [d·2^j,d·2^j+d), j≥0. Every remaining edge changes the level by exactly one: no dyadic boundary lies in (t−δ,t], so t and t−δ have the same level; then dividing by two changes it by one. If x≥d the number deleted is at most (2+floor(log₂(x/d)))r₃(d): each strip and the terminal interval is an integer interval of length at most d, and A is AP-free. Without x≥d simply delete the terminal interval.

There is also a weighted average with a randomly shifted phase. For θ uniform in [0,1), use d·2^(j+θ) as all level boundaries. Delete a source at t≤d, or if some boundary lies in (t−d,t]. Its probability is at most min(1,log₂(t/(t−d))) for t>d, and 1 otherwise. This covers every bad edge simultaneously, not a separate deletion charge for each label. For nonnegative deletion weights w_a, there exists a phase with removed weight at most the sum over a of w_a times its stated probability; beyond any R≥2d the total is bounded by (2d/(R ln2)) times the total weight there. Testing the finitely many phase breakpoints suffices.

On the remaining bipartite graph the exact weighted vertex cover is a min cut. Its value is a lower bound on the original optimum, and adding the removed sites gives an upper bound with the stated additive gap. If the insertion batch imposes compulsory old deletions from pairs of its sites, delete these first and apply the same argument to the remaining graph. In particular the gap between the integral repair and its fractional edge-covering relaxation is at most this same error. For d=0 the unshifted log₂ coloring works without any deletion.

## A sharp obstruction to replacing the strip by a forest argument

Fix just two exterior points x<y and d=y−x. A simple cycle using exactly one y-edge consists otherwise of an x-chain: the x-edges individually have one possible predecessor and successor. If the chain has L≥2 edges and begins at offset t=x−a, its end is at t/2^L, while the y-edge goes from t to (t−d)/2. Hence t=2^(L−1)d/(2^(L−1)−1). This fixes the entire cycle for prescribed d,L. It is integral iff d is a multiple of 2(2^(L−1)−1). It lies within distance 2d of x. There is no simple cycle with exactly one x-edge: relative to y its shortcut is (t+d)/2>t/2, so it cannot jump at least two edges down a y-chain.

Every length L+1≥3 occurs as an isolated induced cycle on an AP-free physical carrier. Take d=(2^L−2)q and A={x−q·2^j : 0≤j≤L}, with q positive and x≥q·2^L. The powers of two are AP-free (in a putative equation, the smaller endpoint has strictly smaller 2-adic valuation than twice the middle), and the only y-edge joins the first and last vertices of the x-chain. For a direct replay, enumerate all pairs and verify 2b−a∈{x,y}; L=2 through 60 were also checked exactly. Odd cycles attain a positive fractional-cover gap even though each single-center graph on the same carrier is a forest.

The [single-center path/square result](https://github.com/eliottcassidy2000/each-problem/commit/b7e2da7599327ce55482c6b97bf32b368ff6434b) keeps exact components for one insertion. Here two insertions need not be acyclic, but a whole one-sided bank admits a common low-cost bipartite remainder. This does not supply a lower tail of cheap repairs on actual maxima. Neither signed mean nor the fixed-length equivalent follows.

## Three independent archive lenses

- [Multi-tail dyadic seam](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/01-canon/theorems/THM-2064-multitail-sheet-capacity-and-dyadic-seam.md): union capacity on a common phase, rather than a loss charged once per label.
- [Plane parity obstruction](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/05-knowledge/results/plane_odd_cycle_channels_20261011b.md): a triangle-only obstruction bank misses all longer odd cycles, literally here.
- [Marked FCC parity sheet](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/research/littlewood-pollock-fcc-five-distinct-density-one.md): control parity on the actual retained carrier, rather than merely counting labels without their sheet.
