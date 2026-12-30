# Transfer 669 (death-star S75): the binary-form nullcone is an exact marked orthogonal orbit

Source: [S75 full reflection](https://github.com/eliottcassidy2000/math/blob/2491625a69194c17ca5e1477d981e9c638da506c/07-reflections/transitivity-is-the-rational-normal-curve-vertex-tournaments-as-binary-forms-deathstar-S75.md). The archive identifies the transitive characteristic form with the pure power and proposes a GIT stratification. Here is an exact criterion for *every* tournament, including nontransitive unstable boards; this is not a Hamilton-path extremal theorem.

## Theorem
Let A be the 0/1 adjacency of an n-vertex tournament, S=A-A^T, e=1, m=ord_{x=0} det(xI-A), and C=-(I+S)(I-S)^{-1}. Then C is a rational orthogonal matrix. Put d_k=e^T C^k e and h=(I-C)e/2. For 0<=r<=n,
`m>=r iff d_k=n-2k for 0<=k<=r`.
For r>=1 this is equivalent to h,Ch,...,C^{r-1}h being an orthonormal bank, with ||h||=1. In that case each bank vector has inner product 1 with e. The first failed orthogonality after a nonempty bank of length m<n is precisely its lag-m autocorrelation.

Proof: use A=(S+ee^T-I)/2. With z=x/(1+x), matrix determinant lemma gives
`det(xI-A)=2^{-n} det((2x+1)I-S) F(z)`,
where `F(z)=1-(1-z)e^T(I-C)(I-zC)^{-1}e/2`.
The exterior prefactor is nonzero at 0 (real skew S has imaginary eigenvalues); z preserves the local order. Expanding the geometric series gives F(0)=1-(d_0-d_1)/2 and [z^k]F=-(2d_k-d_{k-1}-d_{k+1})/2 for k>=1. Hence zero coefficients give the stated linear sequence, and conversely. Orthogonality of C follows from skew symmetry. The squared norm of h is (d_0-d_1)/2, and h^TC^kh=(2d_k-d_{k-1}-d_{k+1})/4 for k>=1. Also e^TC^kh=(d_k-d_{k+1})/2. These yield all the equivalences without numerical tolerance. For m=n the orthonormal bank resolves the entire vector e and nilpotence is equivalent to transitivity. If m=0 there is no initial unit vector assertion.

## Complete GIT boundary
For n>=2 every eigenvalue lambda of A satisfies Re lambda>=-1/2, from v* (A+A^T)v=|e^Tv|^2-||v||^2 on any eigenvector v. In addition tr A=tr A²=0. A nonzero eigenvalue cannot have multiplicity >=n/2: if its minimal polynomial over Q has degree >=2, there can be at most two conjugates, and equality forces exactly two each with multiplicity n/2. Trace gives their sum zero and squared trace gives their squared sum zero, contradiction. Otherwise it is an integer; negative ruled out by the real bound, positive ruled out by trace (m-(n-m)/2>0). This argument includes the even equality case. The usual binary-form SL2 criterion (as in S75) now gives:
- stable iff m<n/2;
- strictly semistable iff m=n/2;
- unstable iff m>n/2.
Thus ONLY the zero root determines the entire GIT wall, not spectral discriminant or an unspecified distance from transitivity. A three-cycle with n-3 singleton components in ordered succession has m=n-3 and is unstable at n>=7, semistable at n=6, so unstable does not mean transitive. Paley stability is consistent, not a characterization.

## Exact finite control
All 1,098 labeled tournaments on 2..5 vertices checked independently with finite field arithmetic modulo 1,000,003. Gaussian solve for Cayley matrix, then repeated matrix-vector products compared the initial n-2k moments with the zero-root multiplicity from Newton coefficients of A. No discrepancy, no singular denominators in this field. Counts by n:m: {"2:2":2,"3:3":6,"3:0":2,"4:4":24,"4:1":16,"4:0":24,"5:5":120,"5:2":120,"5:1":240,"5:0":544}. This is modular exact finite control; the real/rational theorem above is the proof.

Replay pseudocode: for each labeled tournament, S=A-A^T, C=-(I+S)*inverse(I-S) mod p, v=e; for k=1..n, v=Cv and record sum(v). Count initial successes against n-2k. Independently compute tr(A^k) for k=1..n via multiplication; c[0]=1, c[k]=-(sum_{j=0}^{k-1}c[j]*tr(A^(k-j)))/k modulo p; count trailing zero coefficients of c. Compare counts.

## Bridges
[Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872): the marked rational transform is here a genuine orthogonal orbit, not a scalar spectral statistic. [Support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355): named vectors, not trace mass, realize the full initial nullcone order. [Principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c): reversing S reverses the Cayley orbit but preserves its Gram bank. Hadamard's ordered projection realization in the contemporary cubic thread is a separate example where an orthogonal/contractive marked carrier retains the clock relations absent from scalar data. Do not infer cubic rational solubility or Chan–Pak from the Cayley equivalence.
