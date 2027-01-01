# Exactly which switching gauges are Type II? A sharp correction to the order-72 gate

Source: [claudebox S4, the 72-36-16 gate](https://github.com/eliottcassidy2000/math/commit/24989bb44346bd1388dd9d35cb83c7ade9377011). It proposes searching skew-Hadamard order 72 for an extremal Type II row code. The sufficient route is valid after a suitable gauge normalization, but the assertion that EVERY tournament gauge is Type II is false. Here is the exact classification, valid at every skew-Hadamard order divisible by eight.

Let H=I+S be a skew-Hadamard of order n divisible by8. First diagonal-switch to normalize a marked row to all +1. Let B be its binary negative-entry indicator matrix and C its binary row span. Then every other row has weight n/2 by Hadamard orthogonality to the marked row, and their pairwise Hamming distances are n/2. Hence all row weights are divisible by4 and all row intersections even, so C is a doubly-even self-orthogonal code. In characteristic2, skew-type gives B+Bᵀ=I+J; the latter is invertible for n even since (I+J)²=I. Thus rank B≥n/2, and self-orthogonality gives rank≤n/2. Therefore C is Type II self-dual, and 1∈C.

For a switching vector v∈F₂^n, the switched binary row i is
b'_i=b_i+v+v_i·1.
Taking its weight modulo4, the last term either does nothing or complements all coordinates; since 4|n, neither affects whether the weight is divisible by4. Thus all switched rows have weight divisible by4 iff
wt(v)−2〈b_i,v〉≡0 mod4 for every i.
The normalized marked row b_0=0 first forces wt(v)≡0 mod4. The remaining equations force v⊥C, i.e. v∈C itself by self-duality. Conversely every v∈C has weight divisible by4 and meets all the equations. Hence **a switch gives a Type II row code iff its switching vector belongs to C**. When v∈C every switched row still lies in C (since 1∈C), and the rank bound B'+B'^T=I+J implies its span is exactly C, not just equivalent.

There are 2^(n−1) different named switches (v and v+1 define the same switched tournament), of which exactly 2^(n/2−1) are Type II. Hence the exact fraction is **2^(−n/2)**. At order72 this is 2^(−36); there are exactly 2^35 admissible switch gauges per fixed labeled switching class. All have IDENTICAL binary row codes in the named vertex coordinates, so choosing other Type II gauges of the same labeled switching class cannot improve the minimum distance. Choosing a different marked normalization is included in this conclusion because each normalized first-row gauge is Type II.

For example at n=8 the 128 named switches split into eight genuine Type II gauges and 120 non-Type-II gauges. Independent exact switch replay of an order-8 skew tower founder produced row weight residues: {0} on 8 switches, {0,2} on 56, {3} on 8, and {1,3} on 56. Switching a single vertex from a normalized gauge yields all rows odd, enough for an explicit order-independent counterexample to the universal-gauge assertion.

## Scope of the famous code gate

Every skew-Hadamard switching class of order72 DOES give a canonical Type II code via any marked-row normalization, unique as a named code for the class. The sought [72,36,16] code is thus still a valid sufficient route, but no need to search through 2^71 gauges per class: either its normalized Type II code has distance16 or none of its Type II gauges can. This does not prove existence of an extremal code, nor that every extremal code arises this way, nor that arbitrary abstract code equivalence determines the tournament switching class.

The same result at any order divisible by8 also strengthens the previous [universal Z4 memory branch](https://github.com/eliottcassidy2000/each-problem/commit/08b3b27a8840b3083384ed43729571eafd33bdc9): the exact Type II switches are precisely those for which the marked Z4 graph-code reconstruction theorem applies without any residual.

Archive lenses: [S4 actual involution-modulus gate](https://github.com/eliottcassidy2000/math/commit/24989bb44346bd1388dd9d35cb83c7ade9377011), [arbitrary-gauge binary parity classification](https://github.com/eliottcassidy2000/each-problem/commit/aaba11e99355f5e9a8a5e3e03c1e02b3fd32e1bb), [Z4 memory theorem](https://github.com/eliottcassidy2000/each-problem/commit/08b3b27a8840b3083384ed43729571eafd33bdc9). The exact restriction is the row-code stabilizer of the switching operation, not a coincidence of the lengths 8 and 24.
