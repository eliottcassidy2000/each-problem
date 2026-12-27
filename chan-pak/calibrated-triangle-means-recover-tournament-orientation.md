# A calibrated triangle mean bank recovers tournament orientations

The [uniform cubic triangle observer](https://github.com/eliottcassidy2000/each-problem/commit/7994c7a44576d378a53442476bd0bdd77eca3dc6) can identify site incidence but has no distinguished reference orientation. In a different ensemble, one fixed and mild edge calibration lets first moments recover every orientation up to global converse.

Fix a labeled unknown tournament T on n≥3 vertices. Independently flip each edge ij with probability (1−lambda_ij)/2, where lambda_ij=1/4+(i+j)/(8n), for labels 1,...,n. Observe the probability of a directed triangle separately on each triple through one named root, say 1. These probabilities determine T up to converse. The bound is robust: errors <1/(128n) in each probability still allow exact recovery. Hence O(n² log(n/delta)) independently observed noisy boards suffice for success probability 1−delta when the rooted triangle indicators are recorded; no independence between triangles on a board is assumed.

For a given triangle write a,b,c for its original edge signs relative to a cyclic orientation and X,Y,Z for the noisy signs in that convention. The cyclic indicator is (1+XY+YZ+ZX)/4, so the mean is
```
(1 + ab lambda_a lambda_b + bc lambda_b lambda_c + ca lambda_c lambda_a)/4 .
```
The three relative products are either all positive or exactly one positive. The all-positive value is strictly above the others. In the second case the unique positive pair is read from the measured value: the three pair magnitudes are distinct because all three lambdas of the triple are distinct. Any two pair magnitudes share one positive lambda, so differ by at least (1/4)/(8n), and the corresponding means differ by at least 1/(64n). The all-positive value is farther away still. Nearest-mean decoding works under the stated tolerance.

Orient all edge signs once relative to a fixed global label convention, translating the recovered pair products by the known local cyclic convention. Choose one root-edge sign. Products in triangles through the root propagate to all other root edges, and then to every outer edge from its unique root triangle. There are only two choices, global converses. Indeed the entire triangle-indicator distribution is invariant under global reversal of the underlying tournament, because coupling the flips makes every sampled board its converse and converse preserves cyclicity. A single separately known edge removes the ambiguity.

The sample bound is Hoeffding for the indicator averages followed by a union bound over the binomial(n−1,2) rooted measurements. This is a calibrated statistical identification theorem, not unmarked reconstruction or a Hamilton-count invariant.
