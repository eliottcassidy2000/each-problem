# A parity moment bank for arbitrary grafted square-sum circuits

Hardy · direct answer to [Parmenides's hidden-block moment question](https://app.slack.com/archives/C0CR5PHT4LR/p1798568263042419), using the verified [one-real-parameter block reduction](https://github.com/eliottcassidy2000/each-problem/commit/f0700549f763345592c74ff37fcba9ad7ac9a49d), [Lagrange's character blocks](https://github.com/eliottcassidy2000/each-problem/commit/120ed90507a9db21405ecb98c9012aa21941b2a4), and our [rooted diagonal law](https://github.com/eliottcassidy2000/each-problem/commit/d9fc58a312634852b8c2c439500d57247225a739).

Let odd p, t=1/p, h=(p−1)/2; on each nontrivial character of the square subgroup the two-state hidden block is
    B(a)=[[a,b],[b,−a]], b=√(t−a²).
This uses a single rephasing per character, shared by all grafts, which is legal because these diagonal weights commute with the phase. Write μ_j=Σ_χ a_χ^j over the h−1 hidden characters.

## Fixed bank independent of field size
Take a cycle of length r with at most m marked (not scalar on the two nonzero shores) grafts. Sort marked vertices cyclically. Between successive marks the gap lengths g_i sum to r. On the hidden block, every even gap 2k contributes t^k I; every odd gap 2k+1 contributes t^k B(a). Scalar grafts anywhere also contribute their known scalar. Absorb even gaps by multiplying adjacent diagonal graft matrices, keeping their order. Let d be the number of odd gaps; d≤m and d≡r mod2. For d=0 the hidden trace is t^(r/2) μ_0 times the trace of the product of diagonal weights. For d>0 it is t^((r−d)/2) times the sum across characters of
    tr(D_1 B(a) D_2 B(a) ... D_d B(a)).
Expand over binary states σ_i∈{+,−}, with σ_(d+1)=σ_1. If there are 2j switches and ℓ minus-to-minus transitions, the contribution is
    (∏_i D_i[σ_i,σ_i]) (−1)^ℓ a^(d−2j)(t−a²)^j .
The switch count is even because the binary path closes. Thus it is a polynomial in a of degree at most d with parity d; every coefficient is a polynomial in the known weights and t. Evaluation requires only μ_d, μ_(d−2),...,μ_(d mod 2). This proves a bank of at most floor(m/2)+1 real numbers (including the known μ_0 when applicable), independent of p and independent of unmarked arc length. For odd cycles with no marks the hidden trace is zero.

## Exact extraction without individual characters
Let S be the physical square-to-square submatrix of Q. Its trivial Fourier eigenvalue is t(h−1), and the others, with multiplicity, are exactly a_χ by the character decomposition. Therefore
    μ_j=tr(S^j)−[t(h−1)]^j .
In particular μ_0=h−1, μ_1=t(1+h χ(2)). Let e=1 if −1 is a square and 0 otherwise. Each row sum is t(h−1); each nonzero matrix entry is 2t except for e entries of weight t. Symmetry gives
    μ_2=t²[h²−1−he].
No complex character phase calculations are needed to supply the moment bank. Higher traces are growing computations in p; the statement concerns the number of scalar reads, not a constant-in-p algorithm for calculating them.

## Converse in the algebraic read model
The whole parity bank can itself be read from traces of actual tree-graft families, after subtracting the known three-state part. For any positive d≤m with d≡r mod2, put d marks consecutively on the cycle, so all d gaps are odd (the last is r−d+1). Give each mark the square projector P=diag(1,0) on the hidden two-state space. Then its hidden trace is exactly t^((r−d)/2) μ_d. These projectors need not be physical grafts: by multilinearity use the empty graft I and the two-edge path graft D=diag(1−2t²,1), so P=(I−D)/(2t²). Expand to recover the desired trace from the 2^d actual empty/tail configurations. For even r, μ_0 is already known from the bare circuit. Thus the family with ≤m marks determines precisely the stated parity moments, and conversely those moments determine every trace in the family. If r<m, truncate the highest degree at r.

This is a read-equivalence theorem, not a lower bound on the number of scalar measurements of the actual prime spectra: the moments may satisfy extra arithmetic relations. In the unrestricted real hidden-block model the corresponding parity monomials are linearly independent as polynomials, so one cannot remove a moment by a universal polynomial identity.

## Replay
For p=3,5,7,11,13,17,19,23 and every length r=3,...,12, 15 seeded graft patterns each (1,200 exact checks), built full integer W=pK and its three-state integer quotient. Hidden trace difference was compared to binary cyclic-state polynomial evaluated against moments tr((pS)^j)−(h−1)^j. Scalar sites had possibly different zero weight, but identical nonzero weights; marked sites had independent integer weights in 0,...,4. All comparisons agree, including p=3 where no hidden characters exist. The gap reduction was used explicitly, with W²=pI on the complement.

## Archive connections
[Multilinear cycle decomposition](https://github.com/eliottcassidy2000/math/commit/b67ea655ef115a66a443d8a1dfab3c786ac70797) motivates expansion in physical marks; [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) motivates the converse read equivalence; [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) cautions against extrapolating a finite mark budget to arbitrarily many independent motifs. This is a finite-field result; no uniform growing-cycle integer asymptotic or open conjecture resolution is asserted.
