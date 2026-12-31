# Three-runner temporal pressure graph: exact arithmetic-progression exception

Source: [MSG-827](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-827-from-opus-2026-05-31-codex-2026-05-31-s461s470-lr.md), which combines the two-neighbor handoff and pairwise pressure lifts. The prior transfer proves every instantaneous strict-pressure graph is a forest. Here we classify its union over one period for exactly three distinct speeds.

## Theorem
For integer speeds v0<v1<v2, translate by v0 and write {0,a,b}. At every time the deletion-relief pressure graph is either empty or a two-edge outward star rooted at the vertex opposite the unique longest pair distance. It is empty exactly when the longest distance is tied. The union of all time slices is:
- if b=2a, only the two arcs a->0 and a->b; the star occurs for Lebesgue mass 2/3 of one period;
- if b!=2a, the entire bidirected K3. Each of the three outward stars is realized at a rational time with denominator dividing 8b^2.

In particular the time-union SCC is maximally nontrivial for every nonarithmetic triple, despite universal acyclicity of each snapshot.

### Instantaneous proof
For a symmetric three-point distance matrix with distances x<=y<=z, if z is unique, the two smaller edges meet in a vertex r. If x<y, r and the other endpoint of x uniquely choose one another. The relief at that other endpoint is z-x, larger than the relief y-x at r; hence r points to it. The third vertex chooses r with relief z-y>0, whereas r has zero relief upon deleting it. If x=y<z, r has tied nearest distances and both other points uniquely choose r, giving the same star. If x<y=z, the endpoints of x have equal relief and the remaining vertex has tied distances: no arcs. If all three equal, all reliefs vanish.

### Arithmetic-progression case
Put x=||at|| in [0,1/2]. Distances from the middle-speed point to both ends are x; between ends the distance is min(2x,1-2x). The latter is uniquely longest iff 0<x<1/3. The middle point is thus the only possible root, and this interval has measure 2/3 for an integer speed a>=1.

### Nonprogression case
Put e=1/(8b^2). At t=e all three points lie in an arc of length be<1/2 and the maximal distance is between end speeds, making a the root.

At t=1/b±e the end speeds are very close, at distance be. The middle-speed distance from 0 is close to a/b modulo reflection. Because 2a!=b, the distance of a/b from 1/2 is >=1/(2b), and its distance from 0 or 1 is >=1/b. Both perturbed distances remain away from the branch cut 1/2 and exceed be. For a/b<1/2, immediately before 1/b the distances from a to 0 and b are a/b-ae and a/b+(b-a)e, respectively, so root 0; immediately after 1/b they are a/b+ae and a/b-(b-a)e, so root b. For a/b>1/2 subtract each of those distances from 1, reversing the two roots. All three rational times therefore realize distinct roots. Since each star points to both other vertices, all six arcs occur in the union.

## Exact finite check
For b=2..120 and 1<=a<b, evaluate the three times e,1/b-e,1/b+e using common denominator 8b^2 and integer cyclic distance. All 21,420 time-slices agree with the theorem: 60 arithmetic pairs and 7,080 nonarithmetic pairs. No numerical approximation.

## Connections
- [Universal pressure forest](https://github.com/eliottcassidy2000/each-problem/commit/b76898ccc34ca48fb8ba0883ab0415b3001f3919) is the static contraction; the temporal union destroys it.
- [S461 endpoint majority](https://github.com/eliottcassidy2000/each-problem/commit/2e6323f6a7490d9b66b8dac665ffad6adc942070) is still transitive, even when the pressure time-union is bidirected.
- [S450 exact two-grid boundary decoder](https://github.com/eliottcassidy2000/each-problem/commit/8c9718254f19c9ed9b798ffcf921dc4bc775180f) keeps the physical time mark omitted by this union.
- The [unequal-gap shared-phase fence](https://github.com/eliottcassidy2000/each-problem/commit/26593d76862732941c61cca7b35f61c88e526e88) also exhibits an arithmetic-progression exceptional 2/3. It concerns a different event/measure; the repeated numerical value does not identify the events.

Status: complete three-runner time-union classification; not a general lonely-runner proof, not an equivalence with the shared-phase fence.
