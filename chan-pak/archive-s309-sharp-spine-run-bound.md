# S309: an improved logarithmic bound on spine signature runs

[Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session309_changing_module_returns_20261113/HYPERGRAPH_SEAMS.md).

Choose a triangle transversal separately in each nontrivial strong component, requiring it not to be the entire component. This can be done within the source's budget: take a maximal directed-triangle packing, discard one vertex from its union if the union is the entire component (one remaining vertex is transitive). Let S be the union of the chosen transversals. Then T−S is a transitive spine and its signature runs number at most 1+3 log₃ H(T), improving the cited 1+4 log₃ H(T).

In fact let the nontrivial strong component orders be n_i, and write S_i for their transversals. The spine has at most n_i−|S_i| runs inside component i, plus at most one run in each gap or end formed by consecutive singleton SCCs. This gives at most 1+Σ_i(n_i−|S_i|+1) runs. Because S_i is nonempty, this is at most 1+Σ n_i, bounded by 1+3 log₃ H via the strong-count floor.

The point is to charge each singleton reservoir to a deleted vertex in a neighboring nontrivial component, instead of charging reservoirs and all nontrivial vertices independently. The bound concerns this signature description with a valid choice of transversal; it is not a bound on the full tournament order, nor an absolute target construction.
