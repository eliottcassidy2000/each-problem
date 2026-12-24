# Exact random port rigidity law: a disjoint minimal obstruction forest

**Status:** all-order probability identity and sharp geometry-specific thresholds for the labelled relative boundary fiber in [S292 colored modular trees](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session292_triple_bridges_20261113/triples/COLORED_FIBERS.md). Uses its inherited realization theorem; not a statement about full tournament automorphism groups or Chan–Pak.

Let a tournament be given via its canonical strong-module tree. Each leaf receives an independent uniform color in a q-element palette, representing the incidence of k independent ports when q=2^k. S292 counts the exact boundary fiber F by independent monochromatic prime reversals and factorial permutations of same-color pure runs at linear nodes. It gives a union bound for failure. A sharper result is possible without assuming those full node events independent.

## Minimal supports, and exact product

Let e be the total number of consecutive pairs of **singleton children** at all linear nodes, irrespective of their random colors. Let P_min be the prime nodes whose children are all leaves (bottom prime nodes), and write s_v for their arity (>=3). Then

 Pr(F=1)=(1−1/q)^e product_(v in P_min)(1−q^(1−s_v)).

Proof. Any entirely monochromatic nontrivial node necessarily contains a degeneracy: descend to a lowest nontrivial node, which is either prime on singleton leaves or linear with adjacent singleton children. Both cause a nontrivial allowed operation in the source formula. Thus a monochromatic prime with a nontrivial child is redundant for the uniqueness event: the child already contains a degeneracy. A same-color run of length at least two at a linear node contains an adjacent pair of pure children. If either is nontrivial, monochromaticity of that child already causes degeneracy. Therefore a nontrivial fiber exists iff some bottom prime is monochromatic or some consecutive singleton pair at a linear node has equal colors. Conversely each such event directly unlocks a source operation.

These reduced supports have disjoint underlying leaf sets except for adjacent edges within singleton runs at the same linear node: each leaf's parent is unique, and leaves belonging to bottom prime nodes cannot belong to any singleton run at another parent. Along a path of singleton leaves, equality indicators for consecutive independent uniform q-colors are independent Bernoulli(1/q): the first color has q choices, then each edge equality gives one possible next color and each inequality q−1. Thus all reduced obstruction indicators are *jointly independent*. Bottom prime monochromatic probability is q^(1−s_v). Multiplying the complementary probabilities proves the product.

The number of q-color engineered discriminators is consequently exactly q^n times this product. For q=2 it counts the successful single-port assignments, with the given arcs amongst old vertices held fixed for purposes of constructing the new port. It counts relative uniqueness, not unmarked primality.

## The exact random threshold depends on the modular tree

Let P_s count bottom prime nodes of arity s. The generating function of the number B of minimal unlocked supports is

 E[z^B]=(1−1/q+z/q)^e product_s(1−q^(1−s)+z q^(1−s))^(P_s).

The sum B is a diagnostic of minimal obstructions, not log F (larger ancestor operations may unlock simultaneously). For q→∞ define Lambda=e/q+sum_s P_s/q^(s−1). Then
 -log Pr(F=1)=Lambda+O(Lambda/q),
 by the logarithm expansion, since every individual obstruction probability <=1/q. If Lambda→lambda finite, the independent Bernoulli sum B converges in total variation to Pois(lambda), via coupling each term to an independent Poisson (error <=sum probabilities squared<=Lambda/q).

Thus the transitive example has e=n−1, threshold q of order n. In contrast for a balanced iterated C3 substitution of size n=3^h (prime cyclic nodes throughout), e=0, P_3=n/3, and the exact probability is (1−q^-2)^(n/3). Its relative rigidity threshold is q of order sqrt(n), or about half log2(n) random ports. At q/sqrt(n)→c>0 the success limit is exp(−1/(3c²)). For an unbounded single prime tournament with n leaves, success is 1−q^(1−n), already near one with just one fair random port. These are separate physical modular geometries, not a universal logarithmic requirement for every source.

## Biased iid port signatures cannot improve uniqueness

For an arbitrary iid palette distribution (p_1,...,p_q), the same reduction to disjoint leaf supports applies. A bottom prime fails with probability sum p_i^s, minimized by uniform probabilities by convexity. Each singleton run survives iff its independent color word has unequal consecutive letters. For any such run, replacing p_a,p_b by their average (keeping their sum fixed) weakly increases the survival probability: condition on positions whose colors belong to {a,b} and on all other colors. Each maximal such segment must alternate a,b. A segment of even length2t contributes conditional probability 2(ab)^t, and one of odd length2t+1 contributes (a+b)(ab)^t, where a,b are the two normalized conditional probabilities summing to one. Both increase under averaging. Boundaries to other colors impose no extra conditions. If p_a+p_b=0 nothing changes. Iterating pair averaging toward uniform and using continuity proves the survival probability of each run, hence their independent product with the prime factors, is maximized by uniform iid palette probabilities. This does not rule out non-iid engineered ports (indeed S292 constructs one).

## Archive bridges

- [S234](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S234.md): ordered SCC blocks and exact finite core carriers distinguish literal component decomposition from a numerical support.
- [S65](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S65.md): guarded native clocks retain the ordered module control sidecar; here ancestor constraints reduce to a minimal literal leaf support, not a global count.
- [S223](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S223.md): exact root-change local factors and a two-run product; here unlike generic overlapping constraints the minimal supports really factor.
- [Peer K5-free conflict graph threshold](https://github.com/eliottcassidy2000/each-problem/commit/cbc00e574a309ea286e9d9664eec66896c98b599): its physical strong-component split produces a forced product of small conflict cliques. Here the prime/linear modular decomposition produces a different but equally literal minimal-obstruction product.

Next: beyond uniqueness, compute the full distribution of F on arbitrary trees by retaining the monochromatic per-color subfiber state through each node. Ancestor redundancies only disappear for the zero-obstruction event; they cannot be dropped from multiplicities or automorphism-sensitive continuation data.
