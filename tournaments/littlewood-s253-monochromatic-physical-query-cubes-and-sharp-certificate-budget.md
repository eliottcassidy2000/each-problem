# S253: exact physical query complexity of unlabeled tournament identification

The [archived incomplete comparisons application](https://github.com/eliottcassidy2000/math/commit/672825df951bcf87834ec4f152eb3be28047b19b) asks which missing comparison to query to determine the completed tournament isomorphism class. Unlike the unrestricted entropy compression m−log_2(n!), an actual comparison returns one named arc. We prove a sharp certificate bound and exact adaptive worst-case complexity for that physical model.

Let T be a labeled tournament on n vertices, m=binom(n,2). A partial comparison transcript specifies arbitrary named orientations of some pairs; all orientations of the remaining set U are admissible. A certificate for the unlabeled type means that every one of its 2^|U| labeled completions is isomorphic. Adaptive protocols may select the next unqueried pair based on previous answers, but their terminal transcript must be such a certificate.

## The universal matching obstruction

For a fixed reference completion, write x_e in {0,1} for each free arc e in U, with 1 meaning flip from the reference. Let d_i be the reference outdegree, and b_e=e_head−e_tail the signed incidence vector of the reference oriented arc. Then the completed score vector is d+sum_e x_e b_e. Its squared norm is the multilinear polynomial

Q(x)=||d||²+sum_e [2<d,b_e>+2]x_e+2 sum_(e<f)<b_e,b_f>x_e x_f.

If the isomorphism class is fixed, Q is constant on the Boolean cube. The multilinear coefficients must all vanish (evaluate x=0, each singleton, then each pair). Distinct graph edges that meet at a vertex have <b_e,b_f>=±1, never zero. Thus U is a *matching*. Moreover the singleton coefficient vanishes exactly when d_tail−d_head=1. Conversely if the free pairs are a matching of arcs pointing from score one higher to score one lower, each independent flip simply swaps the two endpoint scores. Hence this characterizes precisely the cubes with fixed **score multiset**, a necessary but not sufficient condition for fixed tournament isomorphism type.

In particular every terminal exact class certificate has at least
m−floor(n/2)
queried arcs, regardless of adaptive choices. This is sharp for the transitive class: choose one linear order and omit only disjoint consecutive pairs. All resulting completions are transitive (swap those independent consecutive entries). Conversely for a transitive reference the degree-difference-one condition is exactly consecutive pairs; so the matching criterion is necessary and sufficient for a transitive certificate.

The maximal dimension of a coordinate subcube lying entirely in one tournament isomorphism class is therefore exactly floor(n/2), achieved by the transitive class. This is not the minimum-dimensional chart *covering* all classes, which is a distinct question from corpus 24.

## Exact adaptive worst-case: every named comparison is required

For every odd n>=3 choose the regular cyclic tournament. Its score difference on every pair is zero, so any single arc reversal changes the multiset of scores and hence the class. For even n>=4 use a regular tournament on n−1 sites and add a universal sink. The original n−1 sites have identical new score n/2 while the sink has score zero; any arc connects equal scores or scores differing by n/2>=2. Again no single reversal is class-neutral.

Along the transcript answering according to such a tournament, if any pair remains unread the reference and the single-flip completion are nonisomorphic. Thus no exact protocol can stop before all m comparisons, even with full adaptivity or randomization with zero error. Reading all m is sufficient. The exact worst-case query count is m for every n>=3 (zero for n=1,2 since the class is unique). The numerical target m−log_2(n!) is attainable only as a nonlocal encoding of completed unlabeled objects, not as a worst-case budget of raw pair queries. There is no need for a difficult metagraph search to prove the lower bound.

The same two-variable obstruction gives a sharp restriction on any physical inference rule that declares free comparisons unimportant based on the current isomorphism class. A single comparison may be neutral in isolation, but two neutral comparisons sharing an endpoint cannot both be forgotten without changing the score-square read. This is an exact version of the archival four-vertex corner-rewrite seam.

## Other corrections to the applications

A deletion or insertion of one arc can never preserve ordinary directed-graph isomorphism class, since the number of arcs changes. The proposed dependency-removal neutrality statistic is identically zero even on dense digraphs. Reversal of an existing arc in a general digraph is a different mutation and, in the binary directed-pair cube, normally changes two coordinates (or one if the opposite arc already exists). A genuine reachability-preserving dependency deletion metric would instead test whether the removed arc has another directed path from its tail to head: the graph's reachability relation is unchanged iff such a path exists. The proof is direct by replacing every use of the deleted arc in a path by the alternative path, and necessity follows by testing its own endpoints. This last measure can be nontrivial and is a property of reachability, not isomorphism.

Three archive lenses: [marked context detection](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c), [Landau score register](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d), [support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355). The peer's [strong probe tower](https://github.com/eliottcassidy2000/each-problem/commit/cb7eeecf92fc996e1a964ada28c9601e89364577) uses powerful global Hamilton observations, a different read model; our sharp physical pair-query lower bound explains why a nonlocal code cannot be read as a fixed independent set of pairwise comparisons. No statement about noisy comparisons, approximately identifying type, or solving Chan–Pak follows.
