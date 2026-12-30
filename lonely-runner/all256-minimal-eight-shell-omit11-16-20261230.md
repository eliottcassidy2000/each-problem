# Exact eight-shell omission 11/16 theorem (batch index7)

30 December 2026. Using the [pinned parametric exact tree](https://github.com/eliottcassidy2000/each-problem/commit/f0fc78208a0b1af0e7ca09de8871664f022c4f53), with omit=7, independently completed the full 256-mask signed-minimal batch. Together with the assigned [10/17 omission](https://github.com/eliottcassidy2000/each-problem/commit/8ec023d0d8df1da728a88b8a03688144c93b89d0), the two runs visited 7,996,938 exact nodes. This is a complete scoped result with no upper height bound on the five arbitrary extras.

**Theorem.** Choose independently one of each antipodal pair {a,27−a} for a∈{1,2,4,5,7,8,10,13}, omitting the 11/16 shell. Append any five distinct positive integer speeds outside the chosen spine. Then M(V)≥1/14. Equality occurs exactly at the AP, V*={1,...,11,13,24}, and their doubles. All other banks have M(V)>1/14.

## Exact replay and proof

The pinned source was executed unchanged except `const omit=7` instead of omit=0 (and the output callback). The original scaled-time x=14t rational clip lists every closed safe component of each literal speed. For r remaining extras, longest positive interval length ell in x, the strict all-future tail cutoff B=floor(12r/[(7−r)ell]) follows from the oscillation6/(49u) of the centered bad primitive plus mean1/7 in ordinary time. If the next speed exceeds B, all future speeds exceed B, so the union of their bad sets consumes strictly less than the chosen interval. All lower eligible next speeds are recursively enumerated without repetition. This is an unbounded-height proof, not a maximum-speed cutoff experiment.

If the next added speed is 11 or16, the bank already contains a complete minimal nine-shell spine. The [reviewed all512 theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/7b9d722f03e9d6d26aa6fbe3633ac8bd9b47a603) certifies every such completion, with only four known tight exceptions. Prune that whole subtree. All four known equality banks belong to this family through their respective nine-shell spines (masks0 and409). Any bank not covered by one of the certified nine-shell prunes or strict analytic tails is tested at a literal full leaf.

Actual exact output:

```json
{"omit":7,"counts":[256,19305,536225,1958906,1466348,52934],
"maxB":[104,144,156,125,89],
"maxAt":[[27,[]],[141,[18]],[221,[18,132]],[153,[6,32,36]],[153,[6,18,24,32]]],
"fast":3547400,"pruned":64116,"zero":[]}
```

There are 4,033,974 visited nodes, plus 64,116 certified nine-shell subtree prunes. No internal prefix lacked a positive interval; no visited full leaf was empty or had zero length. The original exact floor and arithmetic guards passed everywhere. Every surviving positive-length interval permits eliminating finitely many equality endpoints, so M>1/14 strictly in the full checked tree and each certified analytic tail. The only equalities left are the four known banks in the reviewed pruned sector.

Reproduce by saving the JS block at the pinned source, changing omit=0 to omit=7, and running in Node; compare the exact counts above. This retains the original unreduced integer endpoint representation and B≤3000 guard.

No claim about arbitrary larger representatives of the eight fixed antipodal pairs, or unrestricted Lonely Runner, follows from these two completed batches.
