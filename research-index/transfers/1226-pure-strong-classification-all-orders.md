# Transfer 1226 — complete pure grid-symmetric class classification

[S20dd pinned receipt](https://github.com/eliottcassidy2000/math/commit/6db93ef922dbb4f1a31d5dc6fb7173fb24bbcbb7), raw 963/index 962, explicitly corrects the earlier explorer coordinate-order error. The previous [transfer 1225](https://github.com/eliottcassidy2000/each-problem/commit/1a04424a03d58d8657d0de19bff8416d979fb6d3) proves outer-component reduction but leaves the central pure strong classes open. Here we close that gap.

**Theorem.** A strongly connected tournament in which every Hamilton path is grid-symmetric (its literal reversal permutation is an anti-automorphism) is the singleton, the directed triangle, or the regular five-vertex tournament. Hence all pure classes are exactly palindromic SCC words with outer singleton/triangle components and one of those three central components or no central component. Their ordinary generating function (empty included) is
P(z)=(1+z+z³+z⁵)/(1-z²-z⁶).

## The all-order exclusion

Assume a pure strong tournament T of order n>=8. Choose a directed Hamilton cycle and index its sites cyclically by Z/n. Every rotation of that cycle as a spanning directed path has its reversal anti. Hence:
* All reflections x->2i-1-x (mod n) are anti-automorphisms.
* Rotation by 2 is an ordinary automorphism (product of consecutive reflections); for odd n, so is rotation by 1.
* All forward skip-two chords x->x+2 have the SAME truth value: rotation by two handles within parity; for even n the anti-reflection, reversing the edge, maps a forward skip-two to a forward skip-two in the other parity. For odd n rotation alone suffices.
* If n is divisible by 4, rotation by two has even order, impossible in a tournament's ordinary automorphism group. We may still use the following argument at all n>=8 without that observation.

We use the following local certificate repeatedly: if P is a directed Hamilton path written as a permutation sigma of the standard order (0,...,n-1), pure implies sigma R sigma^-1 is anti with R(x)=n-1-x. Thus g=sigma R sigma^-1 R must be an ordinary automorphism.

### Case 1: forward skip-two

If there is ANY forward skip-three chord, rotate the Hamilton cycle indexing so that it is 0->3. Then P=(0,3,4,...,n-1,1,2) is a directed Hamilton path: the exceptional jump n-1->1 is the forward skip-two. Its product automorphism g sends n-4 to 1 and n-3 to 0. This reverses the known successor arc n-4->n-3, impossible because 0->1.

If instead every skip-three is backward, take P=(1,3,0,2,4,5,...,n-1), legal using two forward skip-two jumps and 3->0. Here sigma permutes only the first four positions and is the 4-cycle (0 1 3 2). Its reflected support is the last four positions, disjoint because n>=8. Thus g restricts on the first four positions to that very 4-cycle, giving an even-order ordinary automorphism, impossible. So no pure board of order >=8 can have a Hamilton cycle with forward skip-two.

### Case 2: backward skip-two

Let d>=3 be the smallest cyclic forward step beyond 1 which occurs anywhere around the Hamilton cycle. Such a step exists because all backward skip-two arcs are forward step n-2. Suppose 2d<n. Rotate labels to put one such d-step at n-d-1 -> n-1. The path
P=(0,1,...,n-d-1,n-1,n-d,...,n-2)
is legal: its d-jump is chosen; from n-1 to n-d is the backward (d-1)-step which is forced by minimality of d. Sigma is a rotation supported on the last d sites. Since 2d<n, its reflected support is the first d sites, disjoint, and the product g fixes d and cycles the first d sites transitively. This is impossible: d-1->d is a successor arc, but d->d-2 is a backward skip-two. The fixed vertex d cannot see a transitive orbit with both incidence types. Hence d>=n/2.

If n=2m+1 is odd, then m>=4 and every step 2,...,m is backward everywhere. Therefore step -2 is forward, and the entire succession by -2 is another directed Hamilton cycle (gcd(2,n)=1). In its indexing skip-two is physical step -4, which is forward since 4<=m. This contradicts Case 1.

If n=2m is even, m>=4. The divisible-by-4 case was already excluded, so m is odd and at least 5. Every step 2,...,m-1 is backward everywhere, all opposite steps forward. Build a new directed Hamilton cycle by starting at x, taking all m vertices of its parity by successive steps -2 (ending at x+2), jumping forward by 1 to y=x+3, then taking all m opposite-parity vertices by -2 (ending y+2=x+5). The final closing arc requires step n-5. If m>=6 this is forward because 5<m or equivalently n-5>m. If m=5, the closing arc is antipodal and one of x=0 or x=1 gives the desired direction: rotation by two preserves each parity's antipodal orientation and opposite parities have opposite orientation. Thus this is genuinely a Hamilton cycle. In the first parity run, one skip-two is physical step -4, forward because 4<m. The uniform skip-two law for this new Hamilton cycle now implies Case 1, contradiction.

Every pure strong core of order >=8 is excluded. For orders <=7 the independent [exact census from transfer1225](https://github.com/eliottcassidy2000/each-problem/commit/1a04424a03d58d8657d0de19bff8416d979fb6d3) can be reproduced by enumerating all fixed-spine masks, canonicalizing score-ordered adjacency and its converse, and checking the true chord reflection. Only C3 and the regular five-vertex tournament are pure nontrivial strong; the singleton is trivial. In particular the order-seven case is a finite check, not inferred from the large-order argument.

## Exact pure count and a Fibonacci-like recurrence

All outer components must have pinned-chart count one, which was classified in transfer1225 as singleton or directed triangle. Every such palindromic word with one of the four allowed central choices is pure by the product law. Thus the announced generating function is exact for every order, not merely a lower bound. If a_j counts compositions of j into 1 and 3, with a_0=1, a_j=0 for j<0, then
P_(2j)=a_j,
P_(2j+1)=a_j+a_(j-1)+a_(j-2),
a_j=a_(j-1)+a_(j-3).
The counts begin 1,1,1,2,1,3,2,4,3,6 (orders 0..9), and grow unboundedly. All pure classes are SC; there are no pure NS classes. This completes the color-type question from the archived session while retaining the distinction between pure node fibers and pure edge incidences. It does not imply SC-SC graph connectivity.

## Cross-index bridges

* [S20dc old pure-class experiment](https://github.com/eliottcassidy2000/math/commit/9b614df09b5f65e14ea475bf13a5f9821ec8b5e5) and [S20dd corrected order](https://github.com/eliottcassidy2000/math/commit/6db93ef922dbb4f1a31d5dc6fb7173fb24bbcbb7) isolate the original indexing error.
* [Cayley reversal/time reflection](https://github.com/eliottcassidy2000/math/commit/8b9b12251840a963f8da42b0834874a26bac4b9d): products of actual anti-reflections are ordinary rotations, a stronger requirement than a scalar symmetry count.
* [Grid-symmetry pairing](https://github.com/eliottcassidy2000/math/commit/a05d23c480c8ef30fbc513299c0ae127d4229c57): the reflected local move support is the key to producing a forbidden even-order auto.
* [Fibonacci switch norm fence, convo47](https://github.com/eliottcassidy2000/each-problem/commit/d28dae3790dfe6ff5c85234863ef1f3aa66d6004): the 1/3 recurrence here comes from literal SCC lengths, whereas that passage's consecutive-Fibonacci pairs obey a different norm restriction.
* [Ramanujan's antipodal all-k coverage](https://github.com/eliottcassidy2000/math/commit/c8f9285d45fec3f8c1b70999c993cabc758a8e09) uses arbitrary Hamilton cycles as marked carriers. Our argument also constructs an alternative actual spanning cycle, but forces symmetry failure on a new skip-two chart. No unrestricted Hamilton maximality or Chan–Pak result.

This completes the particular pure-class classification, not the many other open conjectures in the research corpus.
