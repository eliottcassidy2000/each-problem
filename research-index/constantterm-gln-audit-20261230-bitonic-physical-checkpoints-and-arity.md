# GLn audit: physical bitonic checkpoints and exact arity tariffs

Pinned source constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451. This pass follows [the contact-forest truncation](https://github.com/eliottcassidy2000/each-problem/commit/33c32ef8e22fc52b700a18c57282977174db2e29) and reads the literal sorter rather than treating it as an opaque sorting-network theorem.

## Full source coverage

All paths below are within GaussianModel/Foundations/PlanarCrossing at the pinned commit. Seven new distinct complete modules (1,362 lines), two rereads (Circuit/Main and Machines), cumulative detailed sequence **40 distinct files** (previously 33). Initial broader coverage is separate.

| File | Lines | Actual definitions and dependencies |
|---|---:|---|
| Circuit/PropertyCircuits.lean | 1–277 | Has, arbitrary truth-function gates, Ctx/Joint/Test/Tame, range |
| Circuit/Logic.lean | 1–211 | equality, comparison, bit extraction, bounded quantifiers, bit arithmetic |
| Circuit/Arithmetic.lean | 1–185 | limit/loop/iterate, sum, multiplication, Euclidean division, Few |
| Packing/Words.lean | 1–143 | spread, exact odd/even separation, chain_iff, delivered_iff |
| SortingNetworks/BatcherBitonic.lean | 1–227 | layer, two threshold halving, sorter_mono, bag_eq_iff |
| SortingNetworks/RoutingMachine.lean | 1–220 | dig, rows, Passes, Check, view_eq, unique weighted value_deliver |
| SortingNetworks/Main.lean | 1–99 | easy check, eventual Fast, SortClaim with B+10 |

Re-read Circuit/Main 1–139 (requires DrawClaim in machineClaim) and Machines 1–169. The failed probes SortingNetworks.lean, SortingNetworks/Basic.lean, SortingNetworks/Definitions.lean and Circuit/Basic.lean are not valid paths. The above imports are the actual paths. No independent Lean build, patch or global proof.

## 1. Exact depth and physical checkpoint budget

Write H=h+beta and V=2^beta; a virtual position p=i+2^h q comprises physical site i and local lane q. Source sorter H is the concatenation, for k=1,...,H, of layers with axes j=k-1,...,0 and sense k. This follows by induction from sorter and merger, so its exact depth is

    D=H(H+1)/2.

The source Passes proof uses the weaker D<=H^2 only to ensure both final rows 2D,2D+1 exist. Every proof step remains valid if 2D+2<=R; the recursive rows have unique values even when data tie. Thus R_exact=H(H+1)+2 in the literal deliver formula is already sufficient (instead of h^4).

There is a sharper structured trace. For j<h the comparator joins two distinct physical sites. For j>=h both positions have the same i (the other lane differs by 2^(j-h)). Call the former a physical stage. The exact numbers are

    P=h(h+1)/2+h beta     physical stages,
    L=beta(beta+1)/2      local stages.

The local stages form beta nonempty contiguous blocks, for k=h+1,...,h+beta, always bracketed by physical stages (since h>0). Of the D+1 boundary snapshots of one stream, keep precisely every endpoint of a physical stage. The retained count is P+beta+1: each of the beta local blocks contributes one extra boundary beyond the ordinarily consecutive physical stages. The omitted count is L-beta=beta(beta-1)/2. Initial and final rows are both retained.

For general Post.M, let each site guess its own V entries at each retained snapshot of each stream. Since the final sorted send and receive rows must agree, store a SINGLE shared final snapshot. The communicated digit length is

    Q=V*(2(P+beta+1)-1)
     = V*(h(h+1)+2h beta+2 beta+1).
    w_checkpoint=s*Q,

where s=h^6 is the generic source word bound. Note the one shared final row is a restriction on accepted traces, not a random guess followed by an additional weight.

Verification:
1. Initial rows must equal M.send and M.recv at the original guess. Each maximal local block is deterministically evaluated inside one site from its stored start row; check its stored end row. No cross-site values are needed for these layers.
2. At a physical stage j<h, check BOTH outputs using the lower-bit endpoint p.testBit(j)=false, exactly as in source Check. The other site is i+2^j without carry, a literal readable positive neighbor. It is important *not* to require the high-bit endpoint to read a negative neighbor, which the Machine interface does not provide. Both pre- and post-snapshots are stored and the lower site verifies both.
3. At the final stage both stream constraints use the shared output row. For every fixed original guess assignment, induct on stage number: all local interiors and retained snapshots are forced by the original input rows and the min/max recurrences. This extension exists exactly when the final rows agree, hence by the source bag_eq_iff exactly when the original Post bags agree. Duplicated numerical values cause no multiplicity since no switch labels or identities are guessed. Every accepted trace has unique checkpoints and no forgotten witness choices.
4. Keep the original Post guess in the high bits; sign and share read it unchanged. Define the machine's low w_checkpoint digits to be these compact checkpoints. If using a larger communication width, explicitly force pad bits to zero and place the old guess above the padded prefix. The accepted weighted bijection is literal, using the same proof principle as value_deliver.

All local loops range over V lanes and O(H²) stages, and each word comparison/selection, fixed index lookup and finite conjunction fits the source arithmetic/logic closure. For fixed B<=K, beta=4tB, V=h^B, h=16^t, this is a polynomial number of local bit operations; the source Easy.loop/guard and IsPar.call suffice for an eventual Fast exponent independent of the varying h,n,M. No enumeration over the 2^h physical sites is performed by a local predicate. This is a mathematical construction at the interface, not a compiled replacement lemma. It neither assumes an inverse neighbor nor changes global sign-share weights.

For the generic source choice beta<=h, h>=16,

    h(h+1)+2h beta+2 beta+1 <= 3h²+3h+1 <= h³.

Therefore padding to w=h^(B+9) gives a generic one-exponent reduction of the source SortClaim communication bound B+10. In fact w_checkpoint=(1+o(1))h^(B+8) for each fixed K as t->infinity, but that is not the exact width h^(B+8); the excess is real. We do NOT claim this beats the stronger Narrow-specific compression in the peer's [local state/spill transport](https://github.com/eliottcassidy2000/each-problem/commit/0a6a8fe3c083d8c1f8bde0f32b89dfdb74ddf34e), which uses the actual smaller physical label sizes, eliminates odd state tags and changes the number of virtual lanes. The checkpoint formula can instead be applied to whatever V and s those separate source-specific arguments provide.

## 2. Sharp arity bookkeeping for literal Joint.range

Has n inp D s A counts all circuit list entries, including distinct input reads; a gate can be any Boolean function of at most n preceding entries. This is NOT the description-size model of uniform bit circuits. Take hP : Test (fun (omega,j) => P omega j) with exponent K and hq : Tame q of exponent k. All true P indices satisfy j<q omega. On dom omega0 L let

    N=L^k, M=max(L,N)=L^max(1,k), F=fan omega0>=2.

The source proof uses N=L^(k+1), unnecessarily. For each j<N the pointed extended domain with base (omega0,j) and cap M contains all needed points, and hP supplies a circuit of size at most M^K. Pull them back to the original domain and combine via Has.subst/union. One zero-argument false gate serves every j>=N. To aggregate the N named P bits, use a fan-F OR tree: the exact worst-case number of combining gates is ceil((N-1)/(F-1)). Indeed repeatedly combine up to F current components, decreasing the count by up to F-1 until one remains; partial final gates are allowed. For N=1 the OR is just P_0. Therefore

    Joint.range list budget <= N M^K + 1 + ceil((N-1)/(F-1))
                              <= L^(k+max(1,k)K+1).

This supplies all indexed individual predicates AND the existential aggregate, as in the actual statement, including the infinitely many out-of-range false predicates. It improves the loose exponent (k+1)(K+4) from PropertyCircuits. The combining count is genuinely sharp on independent input bits when no precomputed gate is supplied: the ancestor DAG of its output must touch every one of N distinct inputs, and if it has g internal gates it has at least N+g-1 dependency edges for connectivity but at most Fg edges by fan-in. This lower bound concerns independent Boolean arguments, not arbitrary restricted domains or arbitrary circuit-sharing with the subpredicates.

Similarly Easy.limit has a direct L^K0 + N M^K bound, with N=L^k, M=L^max(1,k), since q omega<=N and every intermediate state bit-length<=q omega<=M; each iteration substitutes one size-M^K step into the previous circuit with the accumulated state bits already present. At the final step s omega N=a omega. The exponent max(K0,k+max(1,k)K)+1 suffices, instead of K0+(k+1)(K+1)+1. Exact finite identities under the source interface, not a claim that the supplied gate predicates have small uniform descriptions. The bounded-fan OR construction does not establish the nonuniform gate-to-planar encoding without the separate drawing/circuit lemmas.

## 3. Exact replay

2,550 schedule checks for 1<=h<=50, 0<=beta<=50: enumerate (j,k) from k=1..H, j=k-1..0, mark endpoints when j<h, check D,P,L and retained cardinality. 2,000 deterministic random finite input pairs for 1<=h<=5, 0<=beta<=3, each 100 trials (duplicates allowed, alternate equal bags and one perturbed word). Apply literal compare-exchange with low endpoint bit j=0 and high endpoint p+2^j; sense bit k chooses descending/ascending. On each retained interval replay intervening layers, verifying no physical stage is omitted and every endpoint matches full trace. Shared final row equality exactly matched equal bags on all trials. This tests the abstract algorithm and named boundary schedule; not a Lean kernel check. The exact formula and proof do not depend on those finite trials.

## 4. Archive bridges and next steps

* [Toda two-state transfer (S67f)](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a) suggests composing deterministic interiors while retaining boundary states; no claimed Toda equality for the sorter.
* [S381 degree-dependent detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) separates a fixed bank from uniform size; here the exponent includes actual index size as well as the number of steps.
* [S68 disjoint-cycle onset](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81) gives a literal support threshold; here the physical stage is identified by the actual axis j<h, not a generic layer count.
* [Peer direct state and spill transport](https://github.com/eliottcassidy2000/each-problem/commit/0a6a8fe3c083d8c1f8bde0f32b89dfdb74ddf34e) works on the specialized physical port words; the checkpoint construction is valid already on the generic bound.

Next dependency pass: Circuit/Grid, PlaneNetworks, Frame; then UniversalSystem and remaining Division/compression. The major missing task remains independent transitive Lean build/semantic audit; this is a scoped source-level structural improvement, not a global RH or GLn resolution.
