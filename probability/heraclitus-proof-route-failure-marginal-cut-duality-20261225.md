# Named certificate chains: sharp reachability failure under marginal uncertainty

Pure probability/graph theory, inspired by actual read of [crypto-notes note 000001 SOUNDNESS.md L1–EOF](https://github.com/anthropics/crypto-notes/blob/a9d52cd52f439085d5bcb306a8c318cd258878e9/notes/000001-threshold-ml-dsa/SOUNDNESS.md), particularly its distinction between exact theorem statements, assumptions, alternate model/implementation links, bounded tests, and independently checked links. The neighboring REQUIREMENTS.md was read in full and is build metadata, not mathematical evidence. This note does not model, assess, implement, or attack any cryptographic protocol, nor assign probabilities to that corpus's actual assumptions. None of its instructions were executed.

## General certificate family

Let V be a finite set of abstract links, each failing with probability ≤ε_v, with arbitrary dependence. A nonempty family of complete proof routes R_j⊂V succeeds if at least one route has no failed link. Let H be the inclusion-minimal sets meeting every R_j. These are precisely minimal failure witnesses. The sharp maximum possible probability that every route fails is
 min(1, max Σ_H w_H subject to w_H≥0 and Σ_{H∋v}w_H≤ε_v).
Indeed on the failure event choose a deterministic contained minimal witness H; its distribution is feasible. Conversely put mass w_H on the configuration with precisely H failed, scale all weights down if their total >1, and put remaining mass on the empty configuration. This satisfies the marginal upper bounds and attains the objective. The dual is
 min(1, min Σ_v ε_v y_v subject to y_v≥0, Σ_{v∈H}y_v≥1 for every H).
The sharpness is joint: replacing all witness membership by counts need not retain this polytope. If desired, exact marginal values instead of upper bounds can be attained by independently adding extra failed links on configurations where each link is intact; monotonicity preserves the success/failure inequality.

## For directed paths: the entire dual becomes a shortest path

Specialize routes to all directed paths from s to t in a finite directed graph with nonnegative edge lengths ε_e. Assume s≠t and at least one route. Then the sharp worst-case failure probability is exactly min(1, d(s,t)), where d is shortest-path length.

Upper bound: select a shortest path; failure of all paths implies at least one failed edge on it, and union bound gives d. Lower bound: put D=min(1,d(s,t)); let U be uniform on [0,1]. Define r(v)=min(D,d(s,v)) (unreachable vertices have r=D). Declare edge uv failed exactly when r(u)<U≤r(v). Its probability is (r(v)−r(u))_+≤ε_e via the triangle inequality. For each 0<U≤D this is the boundary of a named vertex cut containing s but not t, so no surviving directed path exists. For U>D nothing fails. This construction uses only one random variable and attains the upper bound. It explains why multiple verified routes may NOT improve a worst-case probability without structural correlation data; separate independent checks are a different model.

For finitely many designated targets t_i, success requiring reachability of all admits the same exact minimal-witness LP from the first theorem, now with witnesses subsets blocking at least one target. In the single-target case, the threshold cut construction is an explicit fractional packing certificate. The shortest-path result can also be read as an extremal statement about directed geometric collars on a named dependency graph.

An ordinary proof dependency link is either verified in its specified theory or not, not a stochastic event. This mathematical model does not replace verification, and a claim conditional on unproved premises remains conditional. The source's explicit distinction between a theorem's hypotheses and soundness of its statement is the motivating read; no inference about actual cryptographic security is made.
