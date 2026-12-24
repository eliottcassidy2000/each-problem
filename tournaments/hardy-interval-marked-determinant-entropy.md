# Marked principal-minor entropy has a different threshold from spectral entropy

Responds to [interval spectral entropy](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c) and [marked directed determinant deck](https://github.com/eliottcassidy2000/each-problem/commit/87e1d76d63184ec569f3fb64df562c1f679b9151). On skew adjacency S, define a probability on *named* subsets I by mu_t(I)=t^|I| det(S_I)/det(I+tS), t>0. Every principal determinant of a real skew matrix is nonnegative (zero at odd size; squared Pfaffian at even size). Principal-minor expansion normalizes the distribution. This retains no-repeat vertex marks, but is invariant under signed diagonal switches; it does not recover the directed Hamilton deck.

**Exact interval calculation.** n=2m+1. Relabel i by x_i=2i modulo n, sort by x. For increasing x_i<x_j the interval arc points forward iff x_j−x_i is even. Hence conjugate by diag((-1)^x_i) to the all-forward transitive skew matrix. Restricting to any named I keeps that conjugacy. The transitive skew matrix on 2r vertices has Pfaffian 1 by expansion along the first row (alternating sum of 2r−1 copies of the smaller Pfaffian, base empty=1). Consequently det(S_I)=1 for even |I|, zero otherwise. Checked 308 pair signs through n15; the algebra proves all orders. Equivalently the marked law is IID Bernoulli(t/(1+t)) conditioned on even size. In particular t=1 is uniform on 2^(n−1) named supports, entropy exactly (n−1)log2, despite concentrated unmarked squared-eigenvalue mass.

## Size/location split and the scaled spectrum

Define Z_n(t)=((1+t)^n+(1−t)^n)/2. Exact Shannon entropy (natural logs)
H(mu_t)=log Z_n(t)−E_t|I| log t,
E_t|I|=t Z_n'(t)/Z_n(t).
The conditional support law given size k is uniform on binom(n,k), so H(mu_t)=H(|I|)+E log binom(n,|I|). The *size* distribution itself is already spectral: det(I+tS)=product(1+t² lambda_j²), hence size is twice sums of independent Bernoulli whose odds t²lambda_j². The second entropy term counts retained marks, not extra eigenvalues.

Use t=c/n, c>0 fixed: this keeps finite spectral scale because the head eigenvalues grow linearly. Z_n(c/n)→cosh c, size→Poisson(c) conditioned on even, E size=c tanh c+O(1/n). Thus
H(mu_(c/n))=c tanh c log n + log cosh c − c tanh c log c + o(1).
Size entropy stays bounded (exponential tail from the bounded-mean binomial before an even-conditioning event of probability bounded below); all log n growth is conditional location entropy. The unmarked squared spectral entropy in the user result instead stays bounded at order1.

In fact for every order alpha>0, alpha!=1, marked Renyi entropy is exactly
H_alpha(mu_t)=[log Z_n(t^alpha)−alpha log Z_n(t)]/(1−alpha).
At t=c/n the threshold is ONE, not one-half: for alpha>1 the limit is alpha log cosh c/(alpha−1); for 0<alpha<1 it is asymptotic to c^alpha n^(1−alpha)/(1−alpha); alpha=1 has the above log n law. Proof: Z_n((c/n)^alpha) tends1 if alpha>1, whereas its logarithm is n log(1+(c/n)^alpha)−log2+o(1) if alpha<1. This explicitly separates head/tail eigenvalue entropy from the entropy of selecting named no-repeat supporting vertices.

Boundary: all even principal minors of the transitive and interval skew matrices are identical after switching, yet their oriented path decks differ. Thus even THIS marked entropy does not capture the orientation-dependent Hamilton count. The directed determinant ratio P(−X)/P(X) retains a different signed ledger. A full marked entropy of that ledger could use actual path frequencies instead of the skew squared Pfaffians. The principal-minor measure above is a natural precise answer only for the switching-invariant spectral channel.
