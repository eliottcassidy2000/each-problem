# All-threshold finite cores: atomic cubes and a finite Euler transfer

For a labelled tournament let H be its Hamilton path count and X(n,B) the cubical sublevel of the orientation cube with H<=B. A cube is a partial orientation, allowing each free arc both choices. Form its union digraph by including both directions on every free arc and the fixed direction on each fixed arc. Its strongly connected components have a unique forward order: between two distinct components all arcs have the same forward direction. Call a partial orientation **atomic** if this union is strongly connected (including a singleton).

**Theorem.** Every cube in X(n,B) has a unique ordered decomposition into atomic cubes. Every atom is either a directed SCC of one corner with some internal arcs made free, or a free arc on two singleton sites. In particular if actual strong tournaments with H<=B have order at most s, every atom has at most max(s,2) sites. The cube's maximum Hamilton count is the product of the atomic maxima. This strengthens the finite-core edge-patch method to *all cells*, without overlap-counting errors.

## Proof by a maximal corner

Among corners of a cube choose one maximizing sum of squares of its SCC sizes. If a free arc crosses distinct SCCs, flipping it must not merge components by maximality. In the forward SCC order, a backward flip across two components merges those components and all components between, unless the edge joins two adjacent singleton components: there is an alternative forward path whenever either endpoint's component is nontrivial or there is an intermediate component. The old internal SCCs stay strong, so the resulting cycle merges the whole interval. Thus every external free arc at the maximal corner is an adjacent singleton swap. Two such free arcs cannot meet, since flipping both adjacent edges of a transitive triple leaves its long edge unchanged and creates a cycle, contradicting maximality. The union SCCs are therefore precisely the original SCCs, with the disjoint adjacent singleton pairs merged. This proves the bound and decomposition. All cross-atom arcs are fixed. Every choice of atom corners is allowed independently, and H multiplies under ordinal joins, so maxima multiply.

In particular the cube has a canonical **smallest** ordered-block product patch among valid patches that contain it (budgets are the atomic maxima). Any containing patch has cross-block arcs fixed forward, so cannot split a union SCC; its blocks coarsen the atomic decomposition. Its budget on each coarser block must be at least the product of maxima on the atoms inside, as these occur simultaneously among the cube's corners. Therefore it contains the entire canonical patch. This is a local intersection-control tool; it does not itself compute all homotopy groups.

## Euler transfer and the first new threshold

For each atom order j and maximum b let e_(j,b) be signed count by cube dimension of labelled atomic cubes. Use coefficient z^j/j! with multiplicative stock label [b], where [b][c]=[bc]. Sum the geometric series of ordered sequences of atoms, discard labels >B, then take n![z^n]. The result equals Euler characteristic of X(n,B), because the decomposition is unique and dimensions add. This is an actual finite computation at every fixed threshold: the ordinary lower bound H>=1+2(m-2) for a strong m-tournament bounds s.

At B=9, strong order >=6 is excluded: a strong tournament is pancyclic and has at least n-2 directed triangles (start with a triangle and grow a nested sequence of strong induced subtournaments using successive cycle lengths; or use the standard minimum triangle count); it also has a 5-cycle. Only orders one through five are needed. Here is an exact independent cube ledger by dimension, omitting leading/trailing zeros:

    singleton, b=1: [1].
    pair, b=1: dim 1 count 1.
    triple, b=3: [2,6,6,1].
    four, b=5: [24,108,186,152,60,12,1].
    five, b=9: [240,1200,2280,2040,840,120].

In particular the genuine five-site atoms have signed sum zero; the Euler novelty at threshold 9 is instead the *two triples* sector. Put D=1-z+z²/2. Then

    chi(X(n,9)) = n! [z^n] ( 1/D + z³/(6D²) - z⁴/(24D²) + z⁶/(36D³) ).

To replay the table: compute H for each orientation by subset/last-vertex DP. Start from vertices with H<=9 and iteratively join pairs of parallel cubical faces that differ at one fixed bit; retain the max of the two maxima. At each dimension count an atom only if the forward and backward reaches of vertex zero both contain all vertices in the union digraph. This enumerates every face once after storing it by fixed-bit and free-bit masks. The formula does not identify the five-site attachment up to homotopy or determine the higher sublevel homology.

Archive lenses: [Fourier completion and a terminating local lift](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L17308-L17313) motivates isolated small core checks; [two-bucket clean ruler](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L16311-L16316) separates an exact decomposition from its finite residue; [phase-resolved incidence program](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60123-L60129) is a related insistence on retaining the actual carriers. The latter and the first are old comparison references; the novel shadow of the finite-core transfer is the minimum patch and signed ordered-atom series. Atlas A05.
