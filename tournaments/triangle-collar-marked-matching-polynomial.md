# The marked matching polynomial of triangle collars

Let A be the ordinal sum of m directed triangles, L a transitive r-vertex tournament (r >= 1), and x a singleton. Orient the three blocks A -> x -> L -> A. For m >= 1 this is strong. This extends [Gauss's two-triangle double star](https://github.com/eliottcassidy2000/each-problem/commit/185303b9d20380295243306ca7ddd5174fdb7451).

Use the graph with one vertex for each individual directed simple odd cycle (modulo cyclic rotation), adjacent when physically vertex-disjoint. The old m triangles form a clique. Every other odd cycle passes through x (deleting x leaves L -> A), so the rest form an independent set. The exact disjointness neighborhood of a cross cycle consists of the old triangles not visited.

For a prescribed set of j old triangles, the number of cross cycles avoiding all of them is F(m-j), where
```
F(k) = ((2^r-1)(10^k-1) - ((-2)^k-1))/2.
```
In fact, root the cycle at x. Its L part is a nonempty subset in fixed order. Its A part is a nonempty ordered selection of paths in successive available triangles, with three directed paths of each size 1, 2, 3 in a directed triangle. Thus the joint size polynomial, not counting x, is ((1+z)^r-1)((1+3z+3z^2+3z^3)^k-1). Take its even part at 1. Similarly, an exact named neighborhood of size j<m has multiplicity G(m-j) where G(k)=((2^r-1)9^k-(-3)^k)/2. The full neighborhood has multiplicity zero. This determines the whole disjointness graph and gives chromatic polynomial (q)_m times the product over j=0,...,m-1 of (q-j) raised to binom(m,j)G(m-j).

## Matchings, with a mark on the cross edges

For h specified old vertices let B_h be the number of injective assignments of adjacent cross cycles to them. Then B_0=1 and
```
B_h = sum over j=1..h of
      binom(h-1,j-1) (-1)^(j-1) (j-1)! F(m-j) B_(h-j).
```
To prove this, start with arbitrary assignments. Use the set-partition Möbius function to enforce distinct images: a block of j labels constrained to share one image contributes F(m-j) and Möbius factor (-1)^(j-1)(j-1)!. Separate the block containing the first label to get the displayed recurrence. The number of matchings with h cross edges and k old-old edges is then
```
binom(m,h) B_h binom(m-h,2k) (2k)!/(2^k k!).
```
Choose the h old endpoints of cross edges, assign their distinct partners, then pair the remaining chosen old endpoints. The recurrence evaluates the whole coefficient array with O(m^2) arithmetic operations, not a bit complexity claim. For m=2 this gives 1+(1+2F(1))t+F(1)^2 t^2 with both edge types weighted by t. For m>=2 the maximum matching size is m: each old vertex can be matched to a cycle with precisely that singleton neighborhood, and every edge uses at least one old vertex. This is graph matching, not a packing of more than one cross cycle in the tournament.

## Direct checks

I enumerated simple cross cycles with root x by depth-first traversal without repeated vertices, for all 12 pairs 1<=m<=4 and 1<=r<=3, and binned by the subset of old triangles avoided. Independently, a subset assignment DP inserted one available cross cycle at a time, with the choice to skip it or match it to any still-unmatched old neighbor. All 180 comparisons (each named common neighborhood and each named endpoint-set assignment count) agreed. For r=1 and m=3 there are 504 cross cycles; B_1=48, B_2=2298, B_3=109728. The first pair overlap loss is 48^2-2298=6, exactly the shared cross cycles avoiding both old endpoints.
