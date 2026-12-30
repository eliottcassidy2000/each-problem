# A heptagon-marked ternary cover of actual Collatz inverse paths

The geometric comparison is the [hyperbolic heptagrid {7,3}](https://arxiv.org/abs/1606.09488): put seven phases around a heptagon. The boundary cycle C7 is also the degree-two Moore graph of diameter three, since each root sees itself and two vertices at each distance 1,2,3. The resulting phase cover below is not an isomorphism of the entire tiling's skeleton with a tree: the skeleton has heptagonal cycles. The actual tree here is constructed arithmetically, with a literal forward Collatz step on every edge.

Write T(x)=(3x+1)/2^k for accelerated odd Collatz and D=7m−4 sum k for the [7/4 debt](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md). Fix a positive odd unit y modulo 3. For the parity forced by 2^k y=1 mod 3, take the least k_*>=4 and write k=k_*+2j. Then

    x_j=(2^k_* y 4^j−1)/3,  j=0,1,2,...

is an actual positive odd preimage with T(x_j)=y. For distinct nonnegative j,j', the elementary valuation identity v3(4^(j−j')−1)=1+v3(j−j') (use absolute difference) gives v3(x_j−x_j')=v3(j−j'). Thus the refinement tree of residues of the valuation address j is isomorphic to the ordinary ternary refinement tree of x mod 3^h. At the same time, the forward-edge phase increment 7−4k mod 7 is a fixed phase minus j. Exactly one j mod 7·3^h gives any prescribed pair (landing trits, heptagon phase), and all realizations differ by integer multiples of 7·3^h. Inserting the next turn multiplies 3x+1 by 4^(7·3^h) and changes the unwrapped debt by −56·3^h. The trit and phase observer alone loses this winding completely.

## Literally three children, with arbitrary phase marks

From any such y, prescribe any one phase for the next edge. Among the first five nonnegative j in that phase class, at most two land at x=0 mod 3 (the index strides by 7). Keep the first three unit children. All have 4<=k<=73 and x>y. Repeat with any desired phase at each vertex, even choosing it based on the addresses already seen. This embeds the infinite rooted ternary tree into the actual inverse dynamics: T supplies the unique parent, and strict increase against the arrows forbids depth collisions. One can also prescribe a separate phase to each labeled child by reserving distinct indices; the same single-phase construction already realizes any common phase independently at each vertex.

This selected tree does not exhaust its basin. At any vertex y, the three distinct k have gaps at least two, and 1/x<=3/[y(2^k−1)]. The sum of reciprocal heights of the children is at most (4/15)/y, by a geometric bound beginning at k=4. In particular the tree has finite harmonic mass and zero natural density. Taking y=1 gives an actual all-convergent tree. The same construction works over any hypothetical nonconvergent unit y, producing an all-nonconvergent tree with the same phase grammar. Branching or the existence of the embedding cannot distinguish the two.

## Finite marked cylinders cannot separate basins if a counterexample exists

More sharply, if any positive integer fails to reach 1, then both labels occur in **every odd residue class modulo 2^a 3^b**, even if one keeps any compatible finite forward valuation tape and a prescribed heptagon phase on the next edge.

Fix a finite valuation tape of length m with sum K, and let its inverse affine map be F(z)=(2^K z−B)/3^m. It maps odd 2-adic tails exactly onto that valuation cylinder. For m>=1, B is a unit modulo 3: its last numerator term is a power of 2. For a prescribed trit address x=r mod 3^b, impose

    z=2^(−K)(3^m r+B) mod 3^(m+b).

Choose z to be an actual one-step inverse of root y=1 or of any hypothetical bad odd unit y (there is one by taking the odd part and accelerating once if needed). The trit/phase bijection above realizes the required z and phase in either case, with arbitrarily large positive z. Then x=F(z) is a positive integer in the class, its first m accelerated steps reach z with the given valuations, and its convergence label equals that of y. To handle any odd binary class modulo 2^a, choose a compatible tape with K+1>=a, so the whole valuation cylinder lies in that class. Such a tape can be taken from a positive representative, padded with actual additional steps. The m=0 case can instead use the same construction with a nonempty compatible tape. If the binary cylinder is refined further, extend the tape before imposing the trit address.

Thus ruling out a single bad integer requires more than distinguishing a finite joint binary, ternary and seven-phase view. This does not exclude a height-sensitive infinite argument. It says exactly what such an argument must preserve: the unwrapped winding or a named physical join, not just the address or branching count. No descent theorem or global Collatz proof is claimed.
