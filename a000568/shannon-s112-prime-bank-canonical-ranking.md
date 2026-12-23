# S112: polynomial prime-bank rank/unrank via a single cut frontier

2026-12-23. All-depth theorem for the specified O_k action. The source explicitly leaves prime-prefix ranking open.

Credit: [S112 prime convolution](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session112_counting_interfaces_20261030/symmetry/PRIMENESS_INTERFACE.md) already obtained the prime orbit counts independently; our S111 circular-pass interval formula recovered these counts, not historical priority. Its added two-shore asymptotic is separate. Here we extend [S112 unrestricted constructive ranking](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session112_counting_interfaces_20261030/counting/BANK_RANKING.md) to prime canonical representatives.

## The statement

For p>=5, k>=2, actual ramified bank dimension D=p^k-1, there are exact prime-only rank and unrank algorithms with bit cost polynomial in D. In the valuation-ascending named block order, the continuation table requires at most O(pk^3) states: the old k+2 stabilizers plus ONE integer frontier in [0,2k-1]. The original archive block order can be preserved instead by storing a mask of the 2k-1 proper valuation cuts, which also has polynomial complexity in D, but a larger state space. No claim of a full tournament isomorphism ranker.

## A new necessary and sufficient period criterion

Let m=2k. At absolute valuation d there are h=(p-1)/2 named cyclic blocks of length L_d=p^e, e=ceil((m-d)/2)-1. Choose the fixed orientation by leading residue and bases compatible with scalar shift. A proper module cut at ideal delta^r, r>d, demands that the signs on that layer descend to the quotient of residual depth r-d. As a map on the scalar coordinate this is the cyclic reduction modulo p^(ceil((r-d)/2)-1). It is independent of the choice of compatible cyclic base: the fibres are exactly congruence classes.

Therefore a block of exact ordinary bit period p^v obstructs precisely the cuts

    d+1 <= r <= min(m-1,d+2v).

When v=0 the interval is empty. The criterion is exact: all signs descend iff they are constant on all reduction fibres. Layers d>=r are untouched. Using the inherited ideal-module theorem, a bank is prime iff the UNION of its block obstruction intervals covers {1,...,m-1}. This is why neither free-action status nor a single final stabilizer detects primeness.

## Frontier transfer

Order blocks by increasing d, and fix the named ordering of the h copies; this changes the archive's lower-block order but not the set of orbits. After previous layers are completed, reject immediately if some cut <=d is uncovered: no future interval starts there. Thus the covered prefix is [1,f], and all earlier intervals form exactly a prefix, since any interval at d begins at d+1 and f>=d. After processing a block of period p^v update

    f' = max(f,min(m-1,d+2v)) for v>0;
    f' = f for v=0.

After all blocks of layer d, reject if f'<min(d+1,m-1). Accept at the end exactly when f=m-1. This is both necessary and sufficient, including singleton blocks. The number of frontier values is m, independent of the explicit bank dimension.

Let H be the current stabilizer, from the k+2 family proved by S112. If H's shift image on the block is p^q Z/L_d, a word of exact ordinary period p^v has orbit size p^max(0,v-q), leaves stabilizer H_v=H∩{shift divisible by p^v}, and has canonical-block multiplicity

    N_v = (Q^(p^v) - [v>0] Q^(p^(v-1))) / p^max(0,v-q).

Here Q=2 for one prime tournament; general Q=2^r and the cut condition counts joint colors with no common cut, not necessarily r individually prime tournaments. Each block's true orbit size is used, no independent palette gauge.

A bottom-up continuation table T(i,H,f) multiplies N_v by T(i+1,H_v,f'), sums over v, and discards impossible states per frontier rule. Its terminal weight is 1 exactly when complete coverage holds. The induction is the same canonical orbit/stabilizer argument as S112, but the new frontier makes primeness exact.

## Threshold queries: the missing short-period refinement

The archive's packet-necklace threshold automaton distinguishes packet periods, not all ordinary bit periods. That distinction is essential when the packet period is one.

For v>q, group consecutive p^q bits into packets, exactly as in S112. Primitive packet period p^(v-q) is equivalent to exact ordinary bit period p^v. The source's proved circular trace automaton returns exact canonical necklaces below any threshold by subtracting smaller-period traces and dividing by the packet period.

For v<=q, H acts trivially on the entire ordinary-period-p^v bank. Count repetitions of every Q-ary word u of length p^v of total length L_d that are strictly below t. Write X for the integer value of the first p^v digits of t, interpreted in base Q. There are exactly X such repetitions with smaller first block, plus one if the repetition of that first block itself is below t. (At the upper sentinel t=Q^L_d all Q^(p^v) words qualify.) Subtract the same count at v-1 when v>0, to isolate exact ordinary period. Thus the old packet-period-one bin is split at no exponential cost.

For each candidate block threshold t, multiply its exact-period canonical count below t by T(i+1,H_v,f'), including the frontier gate. Binary search over numeric block values gives unrank and subtraction gives rank. Both are exact, with no unlabeled-witness multiplicity. The number of block positions O(pk), stabilizer choices O(k), frontier states O(k), period options O(k), and threshold matrix dimension <=D give polynomial bit cost in D log Q. Writing an output already requires D log Q bits; no polynomial-in-k claim.

If the original top-A/top-B/lower-increasing-size order is required, replace the frontier by its exact union bitmask. The 2^(2k-1) possibilities are <=(D+1)^log_p(4) and thus still polynomial in D. The frontier is the stronger compressed native valuation-order interface.

## Finite controls

Independent literal group stabilizer transfer using the period counts and frontier recovers:
- p=3,k=2: 16 prime-condition permutation-model orbits (not a p=3 ramified arithmetic theorem);
- p=5,k=2: 665856 prime orbits, 12 reachable nonterminal memo states;
- p=5,k=3: 170141183461701127141876840654909440, 54 memo states;
- p=5,k=4: same exact result as S111 independent cut-inversion computation, 116 memo states;
- p=13,k=2: 2213872302702432822840147105623313161874151833600, 40 memo states.

These verify the period/frontier total transfer, not a benchmark or complete implementation of the threshold ranker; the latter is proved by the threshold decomposition above.

## Archive connections

- [S112 weighted power observers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session112_counting_interfaces_20261030/arithmetic/POWER_OBSERVERS.md): 97,47,17,31 are the four distinct dyadic roots with identical square-weighted observations. Exact period v<=q is similarly hidden by the observed packet rotation.
- [S112 normalized norm signs](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session112_counting_interfaces_20261030/norms/NORM_SIGNS.md): squareclass30 selects the composing orientations; the exact interval mask here selects prime orientations instead of retaining every failed equation separately.
- [S112 random selectors](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session112_counting_interfaces_20261030/symmetry/PROOFS.md): one delta displacement removes the remaining reflection phase at depth two. Moving a period frontier by one layer removes a different, named obstruction; no identification of the two actions.
- Hardy S213's opposite-end Bernoulli convolution needs both endpoint registers. Here every possible prime cut is paid by its *named* interval, but a valuation order permits compressing the already-paid portion exactly. This is not an analogy between their probability distributions.

Remaining: rank primes under the full effective normalizer and actual graph transporter, and determine whether any of these modules provide the universal arithmetic gluing promised by absolute shtuka. The specified O_k prime canonical rank problem is resolved.

Independent threshold check: 3,204 comparisons for binary cycle lengths 3,9,5, each allowed shift stride q0=p^q, each ordinary period p^v<=q0, and every numeric threshold including the sentinel. Enumerate the literal rotation minima and compare the exact ordinary-period count against the repeated-prefix subtraction. Every comparison passes.
