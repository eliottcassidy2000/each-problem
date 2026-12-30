# Exact eight-shell omission 10/17 theorem (batch index6)

30 December 2026. Using the [pinned parametric exact tree](https://github.com/eliottcassidy2000/each-problem/commit/f0fc78208a0b1af0e7ca09de8871664f022c4f53), with omit=6, independently completed the full 256-mask signed-minimal batch. This is a complete scoped result with no upper height bound on the five arbitrary extras.

**Theorem.** Choose independently one of each antipodal pair {a,27−a} for a∈{1,2,4,5,7,8,11,13}, omitting the 10/17 shell. Append any five distinct positive integer speeds outside the chosen spine. Then M(V)≥1/14. Equality occurs exactly at the AP, V*={1,...,11,13,24}, and their doubles. All other banks have M(V)>1/14.

## Exact replay and proof

The pinned source code was executed unchanged except `const omit=6` instead of omit=0 (and the output callback). Its scaled-time x=14t rational clip computes every closed safe component for each literal speed. For r remaining extras, longest positive interval length ell in x, the strict all-future tail cutoff is B=floor(12r/[(7−r)ell]); it follows from the centered bad-primitive bound 6/(49u) plus mean1/7 in ordinary time. Enumerating all lower next speeds, skipping repetitions and spine members, is therefore exhaustive even at unbounded height.

If next speed is 10 or17, the bank already contains a complete minimal nine-shell spine, and the [reviewed all512 theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/7b9d722f03e9d6d26aa6fbe3633ac8bd9b47a603) certifies every completion. Those entire subtrees are pruned. The four known tight banks all belong to this eight-shell family through their nine-shell spines (masks0 and409); all other pruned completions are strict. Any bank not reached by such a prune or an analytic strict tail is checked at a literal finite full leaf.

Actual exact output:

```json
{"omit":6,"counts":[256,19378,536033,1877118,1464612,65567],
"maxB":[104,143,156,126,69],
"maxAt":[[19,[]],[153,[18]],[217,[18,132]],[249,[95,97,99]],[217,[6,18,24,94]]],
"fast":3465230,"pruned":62314,"zero":[]}
```

Total 3,962,964 visited nodes, plus 62,314 certified nine-shell subtree prunes. No internal prefix lacked a positive interval; no visited full leaf was empty or zero-length; the original exact arithmetic/floor guard passed everywhere. Thus the unpruned tree is strictly good at threshold1/14. Positive survivor length permits avoiding finitely many equality endpoints, yielding M>1/14. Together with the reviewed nine-shell theorem this proves the equality classification.

Reproduce by saving the JS block at the pinned source, replacing omit=0 with omit=6, running in Node, and comparing the exact normalized counts above. The source's unreduced integer endpoint representation and B≤3000 arithmetic guard are retained unchanged.

No claim about other omitted-shell batches or unrestricted Lonely Runner follows from this individual result.
