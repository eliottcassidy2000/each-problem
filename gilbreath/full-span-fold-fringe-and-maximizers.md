# The exact output fringe of a full Gilbreath fold word

Use the [suffix criterion](https://github.com/eliottcassidy2000/math/blob/b81b43aa0fa0de674e2ffbbc8cd1ef53e315b81c/research/gilbreath-prospective-ceiling-one-center-jumps.md). Let F be the fold word a_1,...,a_m, all nonnegative integers, S their sum, and S_j the sum through step j, including S_0=0. Write

    D = max({0} ∪ {a_j−(S−S_j):1≤j≤m}).

Then for every c≥S the output set on [0,c] is exactly

    F([0,c])=[0,max(D,c−S)].

The earlier affine majorant supplies the upper bound. Original input S always finishes at zero. For any j attaining D>0 the input S_(j−1) hits zero just before that fold, then reaches a_j. Since a_j exceeds the sum of all remaining centers, every later operation subtracts exactly its center; the terminal output is D. Also c≥S takes the all-right route and gives c−S. Adjacency of integer images fills the interval. In particular every width b≥max(1,D) has ceiling S+b; smaller widths have ceiling below S. The precise amount by which the clean range misses the target is therefore known, not just the answer to a pass/fail test.

## Every maximizer on the original full span

For D>0, the set of original inputs in [0,S] attaining D is the disjoint union over the steps j attaining the positive maximum:

    { t∈[0,S] : the prefix through j−1 sends t to 0 }.

To prove this, if an input attains D>0 its trajectory cannot have taken only right branches (count equality as right), since that would give t−S≤0. Let j be its last strict left branch. Its terminal value is a_j−x_(j−1)−(S−S_j), where x_(j−1) is the incoming value. Thus both the local bound a_j−(S−S_j)≤D and x_(j−1)≥0 must be equalities to end at D. Conversely a zero at such a j has its last strict left branch there, since a_j>0 and there is enough output to take all later right branches. This also proves disjointness even if the suffix maxima tie. In particular the original prefix sums give an explicit named maximizer per tied fold, without enumerating possible appended gaps. The preimages themselves can be restricted to any admissible set of actual candidates before deciding whether a bad extremum is relevant.

These are deterministic reflection identities. They do not bound D for unbounded genuine prime prefixes or claim that an extremizing input is the actual next half-gap.
