# GLn Narrow: local state and spill transport halve the global sorter bank

Pinned [constantterm/gln 9924a353](https://github.com/constantterm/gln/tree/9924a353b78b2920c20fdf585ae0e302d6206451). This is a direct Narrow-produced System -> Machine specialization, not a change to generic PackClaim or a compiled patch.

The peer's [coordinatewise tags](https://github.com/eliottcassidy2000/each-problem/commit/2982af197b10c57288fe67a0d7c090989a58f235) give B+4 by splitting the wide state tag into narrow sorting words. We can leave the state entirely outside the global sort, and move physical report spill along the same literal one-step neighbor. Then the sort uses 2V physical slots per node, not 4V. No additional witness choices arise.

## Source reads/re-reads

- [Machines.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Machines.lean): Machine.value presents the low w-bit register of every neighbor, including r=0, the cyclic successor i+1 mod N.
- [Packing/Line](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Packing/Line.lean): Packed and offset/place. An item of degree d takes d+1 consecutive global slots (one separator); Small bounds total length by NV.
- [Packing/State](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Packing/State.lean): six fields, next, cycle_iff, isOrderedState_iff and final_iff.
- [Packing/Words](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Packing/Words.lean): literal emit, spread, count_spread, delivered_iff and parity tags.
- [Packing/RoutingMachine](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Packing/RoutingMachine.lean): Ok, sent and got, accepts_iff, CounterWithinBound.
- [Packing/Value](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Packing/Value.lean): canon, value_routingSystem and cutoff agreement.
- [SortingNetworks/RoutingMachine](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/SortingNetworks/RoutingMachine.lean): Check, Passes, rows, dig, view_eq, deliver.
- [SortingNetworks/Main](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/SortingNetworks/Main.lean): Fast local verification of all indexed checks.

Use the previous [Narrow exponent](https://github.com/eliottcassidy2000/each-problem/commit/937e7370773e27e373cc52005547bbf80fc4b178) with B=max(4,69C+1), k=4tC+3, h=16^t. Put N=2^h, V=h^B. The underlying Packed item guesses and cutoff T remain intact.

## 1. The state recurrence is already a physical neighbor

Let f_i(j) be P's local item-start array at node i, and G_i the original six state fields together with f_i. Use the earlier quadratic counter base h*(4h+2) and strengthen the same local Ok bounds. Keep original packed guesses G_i outside the low communicated prefix; in that prefix include the six current state fields encoded with 10h^2+1 bits each. Check this encoding agrees with G_i. Instead of sending the odd named tags into the global sorter, directly require

    encode_state(P.next(input_i,G_i)) = state_tag at neighbor i+1 mod N.

The node's own input and guess supply next, and r=0 supplies the neighbor tag (Machine.value and global Ports use additive neighbor, not XOR). Require the individual fields of next to fit the same bound, so equality is literal, not modulo. The tag's decoding is injective on these verified fields. This reimposes exactly the same cyclic recurrence as the odd-tag count equality, including its wrap at N. By cycle_iff these states are precisely the canonical states of the item array. No new choice of state tag can occur. Sign/share still read the same G_i and the same weight cutoff.

## 2. Transport spill before sorting

For a side sigma, define physical item contribution from starts in block i by source

    S_i^sigma(p) = spread S.item V sigma f_i p,    0<=p<2V.

Any valid item has deg<=V. Hence no contribution exists for p>=2V: its start j<V and port index<deg<=V. The source used M>=2V in count_spread for this reason.

For each node store the incoming array

    L_i^sigma(j) = S_(i-1)^sigma(V+j), 0<=j<V,

for both signs, in compact low communicated fields. The predecessor need not be a directly readable neighbor: check at node i that its outgoing array S_i^sigma(V+j) equals the *incoming* array of successor i+1. At node 0 require incoming arrays zero. Every array is forced by the guessed item starts. For a physically valid packed run (Small), no report goes past NV, so the wrap equality is satisfiable. There is no independent routing choice or guessed origin index.

The new physical bags have exactly 2V slots at node i, per side:
- slots 0..V-1: source emit S.node sigma input_i, padded with zero;
- slots V..2V-1: S_i^sigma(j)+L_i^sigma(j).

Check at every item slot and each side that at most one summand is nonzero. For a legal packed run this is automatic: item offsets partition disjoint intervals of global positions, and no interval extends past the global capacity. Soundness does not need to assume the guarantee before decoding: the explicit nonoverlap check suffices. Thus the local addition only changes placement, never the actual port value or multiplicity. Every original item port at global start iV+j and local offset p is in the same block if j+p<V, otherwise in successor block at j+p-V. So the total multiset of **positive** physical words is exactly the original source emission multiset, for each side. Equal fixed bag cardinalities on both sides turn positive multiplicity equality into full multiset equality including zeros.

## 3. Sort only the redistributed physical bags

The actual word width at the improved k is smaller than the uniform Large bound. Division.Defs gives hb=(2h+69(k+2)+1)*(17(k+2)+1)=O_C(h log h). In Words.codeOf, own and nb are hb-bit values; the Nat.pair field A has <2hb bits in the sense A<2^(2hb). The wordOf tuple's adjusted first coordinate is <2^(2hb+2), and the remaining physical coordinate bounds follow from Large.legs, Framed.place_le and kind<4. Taking a generous q=8hb+12h+20 gives every literal code, node word and key <2^q. No mixed-radix replacement is needed, although [the peer's radix carrier](https://github.com/eliottcassidy2000/each-problem/commit/8fd08b6a97729455eff066c0d3f8ba26bdabf73f) tightens the constant.

Use s=q+4tB+2 bits for emit, spread, spill, and sorter words. The extra log2 V allows even malformed sums; valid slots have at most a single contribution. Check all relevant values fit (or reject malformed guesses). Set beta=1+4tB, H=h+beta, R=H(H+1)+2, using the exact Batcher row budget. Since 2^beta=2V, store the two physical sorter traversals as in SortingNetworks.rows and Check. The sorter input rows are the redistributed physical send/recv arrays above, rather than Post.sent/got with odd tags. Adjust dig offsets to read only the sorter block of the neighbor's low register; the source view_eq identity still holds for that block by extracting a known positional field. At final row require equality exactly as source Passes. The deterministic comparator recurrence uniquely fixes every row on any accepted base guess G, and final equality is equivalent to global physical bag equality.

The entire communicated width (including both incoming side arrays) is

    w = 2 V s R + 2 V s + 6(10h^2+1).

The stored auxiliary fields are exactly this width, followed by the original base guess fields; sign/share ignore the auxiliary fields. The local checks above use only source arithmetic, digit extraction, polynomial-index sums and comparisons. Their indices have polynomial bounds in h, so the same Fast closure and eventual exponent argument as SortingNetworks.Main applies, after enlarging Fast's K. In particular local slot comparisons and encoding checks do not require global unbounded table lookup.

## 4. Exact value and cost

A canonical original accepted packed guess G extends uniquely to the auxiliary state, spill, and deterministic sorter rows. Conversely an accepted new guess enforces Ok, the exact state recurrence, and original physical bag equality; thus the original accepts_iff proof gives the same run and counter cutoff. Small guarantees no wrap spill for every such actual run. Therefore the weighted value of the new Machine is the same cutoff sum as source Packing/Value, and its existing cutoff error bound applies unchanged. The old base guesses, counter weights and multiplicities are preserved.

We have w=O_C(V h^3 log h)<h^(B+4) eventually, matching the peer's split-tag exponent but *halving the leading physical sorter bank* from 4V to 2V while removing all state tags from sorting. More precisely for the same s and R, the ratio to 4VsR tends to 1/2 because the added transport width 2Vs+O(h²) is lower order. The exponent is 69C+5 for C>=1; C=0 gives 8. This is not an additional exponent reduction and not a claim about arbitrary System.Fits.

Source-level proof, not a compiled patch. The key abstraction remains exactly the source's add-one neighbor; if a different machine carrier lacks it, this direct transport is unavailable.

## Archive bridge
- [The literal neighbor and endpoint contract](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) distinguishes a local shared port from unrestricted coordination.
- [The source-derived exact width](https://github.com/eliottcassidy2000/each-problem/commit/a40dbd90f2806d411f1743c43a7dc366bcd4cfe9) keeps actual digit bounds; the new schedule only reassigns their transport.
- [The peer's exact physical seam rank](https://github.com/eliottcassidy2000/each-problem/commit/53b98a57981f453b351b7da5c7921aa9ee80ba30) identifies which local quantities really need crossing. Here successor state and spill need no global permutation.
