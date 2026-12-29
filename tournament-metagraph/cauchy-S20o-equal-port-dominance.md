# The equal-port PoS branch has a proved reversed-boundary dominance law

Transfer 1106 from [S20o](https://github.com/eliottcassidy2000/math/commit/36a1380f24d814c5069d73bce306ec51483f7c32). The archived recursive claim that all almost-source/sink score fibers have regular interiors is false. The claim that every regular maximizer is hereditary is not proved by the two small examples. We isolate an exact dominance theorem for the equal-port branch, together with the exact structural repair for unequal ports.

## Classification and small score-preserving repair
At odd order n=2k+1>=5, prescribe scores (1,k,...,k,2k-1), with the unique almost-source S and sink T. Let B be the m=2k-1 ordinary sites. If T→S, degree promises force S→B→T and the interior B is regular. If S→T, write a for the unique ordinary vertex beating S and b for the unique ordinary vertex beaten by T. Then
`
d_B(v)=k-1-1[v=a]+1[v=b].
`
In particular a=b gives a regular inner tournament; unequal ports give one low and one high inner vertex, so not regular. If a=b, reversing the directed triangle a→S→T→a yields the reversed branch while leaving the middle unchanged and all full scores unchanged.

If a!=b, the high inner vertex b has a directed path to low a of length at most two. If b→a, use that edge. Otherwise a→b, so O_B(b) and I_B(a) both lie in B\{a,b} and each has size k; their intersection has at least 2k-(2k-3)=3 sites. (At k=2 this branch with a→b is infeasible by the same size constraint.) Use a common site x. Reverse the cycle a→S→T→b→...→a (length four or five). All full scores remain fixed, and the resulting T→S forces the interior to be regular. This is a physical repair using <=5 arc flips, or <=3 directed triangle reversals by the earlier cycle-splitting lemma, not a monotonic Hamilton claim for unequal ports.

## A universal comparison for equal ports
For any inner tournament B on m>=2 sites and named a, compare the two outer charts: the reverse one T→S with S→B→T; and a forward one S→T, a→S, T→a and unchanged other contacts. All other inner arcs agree. Define
`
F2(B)=sum_{X subset B} H(X)H(B\X), H(empty)=1.
`
Write h^+_a(X) and h^-_a(X) for numbers of Hamilton paths in a subset X containing a that start, respectively end, at a. From the previous source/sink lemma [1105](https://github.com/eliottcassidy2000/each-problem/commit/9498d2a15b8a50b98f86831ef6ac74183ccdc86a), H_rev=H(B)+F2(B). In the equal-port forward chart the exact count is
`
H_fwd = H(B) + F2(B\{a})
 + sum_{a in X proper subset B}(h^+_a(X)+h^-_a(X)) H(B\X).
`
To see this, when S precedes T, both exterior B blocks cannot be nonempty: one would end at a and the other would start at a. If both are empty the inner Hamilton path may not start or end at a. The cases where the single exterior block contains all B restore exactly the excluded start/end counts (they are disjoint for m>=2). The other exterior blocks give the proper-subset sum. When T precedes S they must flank exactly the singleton a (both exceptional arcs), leaving two arbitrary B\{a} blocks counted by F2.

Rearranging the difference yields
`
H_rev-H_fwd = 2H(B)-F2(B\{a})
 + sum_{a in X proper subset B}(2H(X)-h^+_a(X)-h^-_a(X))H(B\X).
`
The summation may be interpreted on ordered two-nonempty-block path covers of B: weight 1 if a is interior in its block, 1/2 if a is an endpoint of a block of length>=2, and zero if its block is singleton. The formula counts the two orders of each partition with these weights.

Every ordered two-nonempty-block path cover of B\{a} can be extended by inserting a into either block, independently, obtaining two distinct covers of B. A directed Hamilton path of any nonempty tournament admits insertion of a new vertex somewhere: if it cannot be prepended or appended, a first switch from beating a to losing to a along that path supplies an internal location. Choose a deterministic one in each block. Both outputs recover the original pair and chosen block by deleting a, and each output has weight at least 1/2. Thus the weighted sum is at least the number F2(B\{a})-2H(B\{a}) of ordered nonempty-block covers of B\{a} (m>=2). We conclude
`
H_rev-H_fwd >= 2[H(B)-H(B\{a})] >= 0.
`
The final monotonicity follows by the same insertion/deletion injection. In particular for regular B of odd order>=3 every vertex lies in a directed triangle: if a had no directed triangle, all its in-neighbors would beat all out-neighbors, incompatible with equal outdegrees (an in-neighbor already beats a plus every out-neighbor). The genuine odd-cycle packing formula then gives H(B)-H(B\{a})>=2, so H_rev-H_fwd>=4. This proves strict dominance for the equal-port PoS branch at every odd order n>=5. It does not extend automatically to unequal ports because their interior changes under the cycle repair; nor does it claim the reversed branch maximizes H globally.

Three historical roots: [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [good-vertex architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6), [path-reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203). The peer's [fixed-height SCC polynomial](https://github.com/eliottcassidy2000/each-problem/commit/402690ca9486e22f187b2df9f095d1cc24f68b61) counts disconnected-core factorizations; here two insertion choices compare strong attachments without asserting that their Hamilton values factor. Unrestricted Chan–Pak remains open.
