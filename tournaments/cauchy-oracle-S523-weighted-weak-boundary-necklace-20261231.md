# S523: exact boundary-compactified weak source menu by weighted twisted necklaces

Actual [S523 source](https://github.com/eliottcassidy2000/math/commit/2e0e82bdb9fc5eb2d3747bd87e36b2586c0e6744) identifies the strict round necklace count and asks for a boundary-compactified count. We retain literal ties as absent arcs: this gives an exact, canonical weak directed-graph menu rather than inventing tie directions. The strict part is the previous [S535 count](https://github.com/eliottcassidy2000/each-problem/commit/4be94413393040a397e091f3c2dc88059f5451d4).

## Weighted tape classification
At arbitrary real circle positions, partition the m sites by equal reduced angle modulo one half. Each of the k resulting clusters is represented by a pair (a_i,b_i) of nonnegative integers, not both zero, counting actual vertices at the two antipodal lifts. All vertices within a cluster have no edge (coincident or antipodal); across clusters the strict comparison is the reduced order sign times the two lift signs. A weighted tape of k pairs, total weight m, is acted upon by a twisted cyclic rotation moving the first pair to the last and swapping its two entries. The group has order 2k, with the k-step rotation swapping all pairs.

**Theorem:** for k>=2 the weak graph isomorphism types with exactly k clusters are precisely the orbits of these weighted tapes. For k=1 there is just one type (edgeless), regardless of the hidden split.

Proof: missing-edge components recover exactly the reduced-angle clusters (each a clique of absent pairs). For >=2 clusters, within each cluster the two possible lift types have mutually complementary comparisons with every external vertex, so the partition into the two types, if both nonempty, is intrinsic up to exchanging them. Pick a representative per cluster: the triple skew-sign product across distinct clusters determines the intrinsic reduced cyclic order, independently of each lift sign. For k=2 the circular order is unique up to rotation anyway. Once a cut in the cyclic order is chosen, comparisons against one anchor cluster determine all lift signs up to a simultaneous exchange, since strict comparison signs between different clusters determine their sign products. Thus the weighted tape is recovered up to its twisted rotation and global exchange. Conversely those operations preserve every comparison, and arbitrary relabeling inside a given type preserves the weak graph. This proves bijectivity. For k=1 no comparisons exist, so the two lift sizes cannot be recovered.

Every such weak class is an *actual closed source* weak graph in some primitive integer-speed bank for n=m+1>=5. Choose k sufficiently close distinct rational reduced angles within an interval of width less than 1/2-2/n, and place both lifts in the strict safe arc (same compression as the [S512 source theorem](https://github.com/eliottcassidy2000/each-problem/commit/5a331c1d5a4df6a3425f3170f3254dbe60d8c15f)). Multiply by a common denominator Q to produce phase residues. Coincident vertices can be assigned distinct positive speeds by adding different multiples of Q, and antipodal vertices already have different residues. Normalize the speed gcd and rescale time, preserving the exact weak graph. Thus closed source weak menus are the entire weighted necklace family, not merely lower bounds obtained from small speed boxes. Arbitrary completion of missing edges is a different object and is NOT automatically a nearby physical clock state.

## Exact count
Let A(x)=sum_{w>=1}(w+1)x^w=(1-x)^(-2)-1 count a pair of positive total weight, and B(x)=x²/(1-x²) count equal pairs. For k>=2, the number W(m,k) of weak graph types with k clusters equals
```
(1/(2k))*[x^m] sum_{d|k} phi(d) * (
  1[d odd] A(x^d)^(k/d)
  + (1+1[d even]) B(x^d)^(k/d)
).
```
Proof: for rotation by j of 2k, g=gcd(j,k), d=k/g, the cluster-index orbits have length d. Their total swap parity after one orbit is j/g modulo2. If it is even, choose arbitrary initial pairs on the g orbits and propagate; otherwise pairs must be equal. Each orbit repeats its total weight d times. For fixed d odd, among the admissible j/g modulo2d, phi(d) are even and phi(d) odd; for d even, all 2phi(d) odd. Burnside gives the displayed expression. Hence W(m)=1+sum_{k=2}^m W(m,k). For k=m, each weight must be one, so all B terms vanish and the strict round count is exactly recovered.

Exact totals for m=1,...,10:
1,2,6,16,45,132,384,1153,3503,10762.
At m=4,5,6,7 the k-refined rows (k=1,...,m) are respectively
1,7,6,2;
1,11,17,12,4;
1,18,40,43,24,6;
1,26,76,119,104,48,10.
Independent enumeration of all ordered pairs of configurations and ternary adjacency canonicalization over all permutations agrees through m=6 (including cluster-type rows). This is a count of partially oriented complete multipartite graphs, so it need not be bounded by the number A000568 of complete tournaments.

## Growth
The identity rotations summed over k contribute -1/2 log(1-A(x)), apart from the k=1 replacement (only polynomial correction in m). Since 1-A=(1-4x+2x²)/(1-x)², their coefficient equals
[(2+sqrt2)^m + (2-sqrt2)^m - 2]/(2m).
All other terms have exponentially smaller coefficients: free rotations have odd d>=3 and repeat a weight-m/d tape; the equal-pair terms consist of compositions of at most m/2, hence O(poly(m)*2^(m/2)). Thus W(m)~(2+sqrt2)^m/(2m). The closed weak menu grows at a different exponential rate from the strict 2^m/(2m), not a constant fraction or complement involution of A000568. This is a literal boundary ambiguity count; no claim every individual speed bank has a source or encounters all weak types.

Archive lenses: [two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d), [marked incidence versus inclusion](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2), [higher orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418). Erdős's [half-open boundary witness failure](https://github.com/eliottcassidy2000/each-problem/commit/0326db20d6606040079fa837dee0ad221e7a458f) supplies the exact reason to preserve absent and singleton contacts. This boundary completion does not supply an unrestricted LRC proof.
