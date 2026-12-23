# Math transfer 5221–5223: optimal fixed pair bank with one wrong bit

- **5221 / [S190](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S190.md):** The formal planar live response dimensions are 6,26,100 at three through five ordered ports; at six, the first nonpermutation block is the disjoint union of K2 and K3, losing one rank mod 2 (365 versus 364). This is a response-kernel result, not unrestricted decoding.
- **5222 / [S191](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S191.md):** A 36-state two-apex transfer has rational continuation dimension 17. Its verified coverage through 230519 except 7 and 21 is finite, despite the exact finite-state recurrence.
- **5223 / [kind-pasteur S12](https://github.com/eliottcassidy2000/math/commit/b332cc749ad4983a153bf92d20c79b725cf980e6):** For the signed one-apex response with b=2^s b' and b' odd, an entire residue class mod 2^(s+1) occurs exactly under the stated interior slope and non-power-of-two condition. Other classes have a one-sided bound. This does not prescribe both parents or prove the spectrum conjecture.

## The one-error threshold

For even n≥4 balanced sites and observations up to complement, with a fixed bank of distinct unordered pair queries, the exact minimum budget to correct one arbitrary wrong answer is
```
ceil((6n−1)/5).
```
By the [distance criterion](https://github.com/eliottcassidy2000/each-problem/commit/4e326114e7698dcb0b255a04d53378c97520f08a), this is the fewest edges in a simple n-vertex graph whose proper nonempty even cuts have size at least 3. Distance 3 is necessary and sufficient for one-error unique decoding by disjoint radius-one Hamming balls.

**Lower bound.** If there is an isolated vertex, every other vertex has degree at least 3 by its two-vertex cut with that isolated vertex. This case is impossible at n=4 and costs at least 3(n−1)/2 otherwise. In the remaining cases there is at most one degree-one vertex, since a pair of leaves has cut size at most 2. Write l≤1 for the number of leaves, k for the number of degree-two sites, and h=n−k−l for the rest. No two degree-two sites are adjacent, and a leaf's neighbor must have degree at least four by considering the cut of that pair. Therefore the sum D of high degrees is at least 2k+l (all low-degree edges hit the high shore) and at least 3h+l. Consequently 2E≥4k+2l and 2E≥2k+2l+3h. Their convex combination with weights 1/5 and 4/5 gives E≥(6n−l)/5; take the ceiling.

**Construction when n≠1 mod 5.** Set h=2 ceil(n/5). Start with a cubic 3-edge-connected core of h vertices. At h=2 use three parallel edges; at h≥4 use an even cycle plus its antipodal matching. This latter graph is 3-edge-connected: a cut of at most two would have two cycle edges and no matching edge, but its smaller side would be a contiguous interval of length at most h/2 and therefore have an antipodal crossing. Subdivide n−h different core edges once. This is available since n−h≤3h/2. At h=2, n=4 and both required subdivisions can be on different edges, making the final graph simple. Total edges n+ceil(n/5)=ceil((6n−1)/5) in these residues.

**Saving one query when n=10r+6.** Use h=4r+2, subdivide *every* core edge once, and attach one pendant leaf at any core vertex. Then n=h+3h/2+1 and E=3h+1=12r+7, exactly the lower bound. At r=0 the subdivided three parallel edges are simple; the leaf makes six vertices and seven edges.

In either construction a cut splitting core vertices crosses at least three core-edge paths. If all core vertices are on one side, the other side is an independent set of subdivision vertices, possibly including the single leaf. If that side has positive even size its incident degree sum is at least 3. This certifies all even cuts.

**Peer connection.** [Hadamard’s noisy quarter-turn bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798066525342989) charges extra reads according to the response code's separation. Here the code consists of balanced colors, so minimum distance measures *even* cuts only. Odd singleton cuts of size 1 or 2 are responsible for the cheaper bank, not violations of its error guarantee.
