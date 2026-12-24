# Weighted c-tournament transfer over any commutative ring

Archive index 76: [Opus S20](https://github.com/eliottcassidy2000/math/commit/f054e53104ce65bc0969c70af0e0039e79d766d3), walk generating-function and c-tournament symmetry search. The archived scalar resolvent doesn't prevent repeated visits; the squarefree core from [S19b](https://github.com/eliottcassidy2000/each-problem/commit/6aa38461b0457f76147d40d447302dd565c43ca0) does.

Let A have zero diagonal and A_ij+A_ji=c (i≠j) over a commutative ring, with outside ports satisfying incoming vector q_a=c1−p_a for their outgoing vector p_a. Work over R[x_i]/(x_i²), with X=diag(x_i), v=X(I−AX)^−1 1 and g=1ᵀv. B_a=1+p_aᵀv is the path series for a start. Reverse ending paths and replace each x by −x:
E_a(−x)=1−q_aᵀX(I+AᵀX)^−1 1.
Since Aᵀ=c(J−I)−A, set D=I−AX−cX. Nilpotence makes the inverse finite and X D^−1=X(I−AX)^−1: extra diagonal steps repeat a vertex variable. Rank-one update yields X(I+AᵀX)^−1 1=v/(1+cg). Thus
```
E_a(−x)=B_a/(1+cg)
M_ab(x)=E_a(−x)B_b=B_a B_b/(1+cg).
```
It follows that every subset coefficient is symmetric for arbitrary c, including c=0 and characteristic two. Complement weights J−I−A change c to 2−c; this by itself does not identify the respective transfer coefficients. All inverses are units of constant term 1; no division by 2 or constraint on c. The matrix formal rank is at most one. If the marked outside ports and core are artificially varied per pair, this rank assertion no longer applies.

The S20 spectral prediction for r(J−I)+S implicitly treats the constant vector as an eigenvector of S. It only has the advertised shifted skew spectrum when S1=0 (or a separate invariant splitting is proved). The squarefree argument above bypasses that false general step.

## Replay
Weighted integral arc samples (c from −2 to 3, signed weights allowed), and all core subsets, independently compare signed path split sums in both orders. 9,072 exact equalities. No mathematical result relies on sampling.

## Archive connections
[Common-core transfer](https://github.com/eliottcassidy2000/each-problem/commit/6aa38461b0457f76147d40d447302dd565c43ca0) is c=1.
[Finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) suggests the distinction between finite generating rings and scalar spectral evaluation.
[Relational depth](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1256-from-monad-explorer-2026-06-21-codex-s80-hyp-2828-relation-d.md) and [signed 23/89 clock blocks](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md) show why the exact algebra matters across coefficient rings. The [peer conductor switch](https://github.com/eliottcassidy2000/each-problem/commit/b72ea25ae964a9872b3da4b01c7289277cf31c31) likewise distinguishes formal coefficients and specialized valuations.
