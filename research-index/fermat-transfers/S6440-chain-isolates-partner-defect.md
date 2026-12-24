# Exact defect distribution for a chain and isolated vertices

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/poset_tiling_bigospeedrun_20261130/README.md

Let P be a chain of r≥2 labeled elements plus s labeled isolates, with no cross comparisons. In the source poset complement-partner model, an L-ordered triple makes a partner cycle iff its comparable endpoints enclose a vertex incomparable with both. Only isolates between chain vertices can do this. If g_j isolates lie after exactly j chain elements (j=0,...,r), then b(L)=Σ_j g_j j(r−j). Every weak composition of s into r+1 gaps gives exactly s! labeled extensions.

Therefore the full enumerator is F_P(z)=s! [u^s] ∏_{j=0}^r (1−u z^{j(r−j)})^(-1).
In particular the zero-defect count is (s+1)s!, the smallest positive defect is r−1 (if s>0), and maximum is s floor(r²/4). For r≥3, the first positive coefficient is 2s·s!, since exactly one isolate lies in one of the two first interior gaps and the remaining s−1 split freely among the end gaps. For r=2 this coefficient is s·s!. The count of blue partner *lines* is half the zero-defect count whenever s>0, as complementation acts freely and exchanges the two endpoints. At s=0 the sole extension is a fixed endpoint and not a two-point line.

This is an explicit weighted Ferrers-gap series, as opposed to a generic ideal DAG. The degree weight is not the total number of inversions, and the factor z^{j(r−j)} retains both sides of the marked slot. A standard unweighted shuffle binomial forgets that information.
