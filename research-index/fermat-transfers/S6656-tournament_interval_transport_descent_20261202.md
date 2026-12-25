# S6656: Exact endpoint marginal in strict cover transport

Source record 1954, 2026-12-02: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_interval_transport_descent_20261202/README.md

## Exact extension

Choose a fixed normalized Hamilton record in the archive's strong-interval tree. Sample a labelled representative uniformly from the cyclic-triple fibre (independent uniform child orders at linear nodes, independent fair signs at prime nodes). Its first vertex distribution is a recursive marked walk: at every visited prime node, choose the first or last child record with probability 1/2 (if they are the same record combine the probabilities); at a linear node choose uniformly among the child records in that visit, because a uniform child order restricts uniformly to those visited. Then descend into the chosen visit record and repeat. Proof: decode the normalized record at the root, select its first child, and continue down the strictly smaller nested node; orientation choices lower in the tree remain independent of selection since only ancestor orders/signs have been consulted. Thus a leaf probability is the sum over its selected nested visit routes of products of factors 1/2 and 1/(visited child count), with deterministic one-record nodes. Any leaf occurs at most once in the full path, so at most one such route leads to it. The same law holds for a specified slot of an ordered cover, with its own visit record. This computes named endpoint marginals over a deck rather than claiming their invariance under transport.

Status: proved in the stated model. Source read at pinned snapshot.
