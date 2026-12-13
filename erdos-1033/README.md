# Erdős #1033: optimize the Mantel-threshold degree sum

## Target and scope

Among graphs above the Mantel edge threshold, estimate the minimum possible largest sum of degrees on one triangle. The old proposed asymptotic constant was refuted. A [public computer-assisted proof](https://github.com/1337isnot1337/solved-conjectures/blob/89f19cae8c658b15fc59b55a3bbe6fb23d64ffea/results/erdos-1033-triangle-degree-sums/PROOF.md) claims the sharp estimate $h(n)=yn+O(1)$, with $y\approx1.463877226961$: the lower bound is strict for every $n\ge3$, and the upper bound is $yn+300$ for sufficiently large $n$. The authors' [self-audit](https://github.com/1337isnot1337/solved-conjectures/blob/main/results/erdos-1033-triangle-degree-sums/REVIEW.md) reports no independent mathematical review, external refereeing, or Lean verification. No exact finite formula or uniqueness claim is made. The optimized upper-bound construction is credited to Wouter CvB, following rickyc and ChatGPT; the new lower bound is reported by the solved-conjectures project. [Formal statement and variants](https://github.com/google-deepmind/formal-conjectures/blob/main/FormalConjectures/ErdosProblems/1033.lean).

## Next proof test

Use a clean marked triangle to transfer degree sums to book-admissible cloning without confusing the two problem targets. Compare [Erdős #600](../erdos-600/README.md) and its [triangle ledger](../erdos-600/triangle-degree-bridge.md). The reported #1033 estimate does not settle either fixed-book-cap gap in #600.
