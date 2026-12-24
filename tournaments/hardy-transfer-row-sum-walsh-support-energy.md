# Transfer row sum: marked root support and exact shell

Historical [S35c7](https://github.com/eliottcassidy2000/math/commit/0110a98c1321db9b5853129aceda7a37f58191b0) corrects the missing unmarked-path orientation factor. Let R_a=Σ_{b≠a}M[a,b]. The [exact off-diagonal amplitude](https://github.com/eliottcassidy2000/each-problem/commit/9f0eeffaf4b79c6c3d140a10bc98201d194ef4b4) yields the following complete row law, including even order.

For a linear forest S of d edges and B=n−d even, B≥2, the row coefficient vanishes unless a is an endpoint of its component (including a singleton) and every other component has even length. If so, with root length L and r nontrivial other paths,

R_a_hat[S] = epsilon (−1)^L 2^r (B−1)!/2^(n−2),

where epsilon traverses the root toward a and other paths arbitrarily. For odd n this forces L odd, so a cannot be absent from S. For even n the root can be a singleton; the constant term is (n−1)!/2^(n−2).

Proof: if an odd unmarked component is allowed by an individual M[a,b], then b must root it. Its two endpoint choices give opposite signs, hence cancel in the row. If every other component is even, each unmarked singleton contributes the full 2^r amplitude, each nontrivial path contributes two endpoint choices each with 2^(r−1) amplitude and the same sign. Thus each of the B−1 other blocks contributes one full amplitude; multiply (B−2)! by B−1. All other support restrictions persist.

**Exact row energy.** Write e=d mod 2. Under the uniform board measure, the squared Walsh mass at degree d is
(n−1)!(B−1)!/4^(n−2) · [z^d] z^e/(1−z²) · ((1+z²)/(1−z²))^(B−1)
for B≥2 even; otherwise zero. Count the arbitrary root length L of parity e with z^e/(1−z²). Choose the ordered labels in all remaining paths, divide by two for each unmarked reversal, by r! for their order, and by (B−1−r)! for singleton permutation. Squaring the amplitude and summing r yields the displayed binomial coefficient.

This is different from [one fixed pair energy](https://github.com/eliottcassidy2000/each-problem/commit/5a0574ef57f010af40f14f6e8811057b427c3b5c): summing b cancels whole odd components and retains a unique rooted odd path at odd order. It gives an exact row support classification, not invertibility of the full M matrix. The archival self-converse assertion must be interpreted with the actual witness permutation: M(T^op)=−M(T) off-diagonal at odd order plus permutation equivariance gives anti-equivariance, not entrywise zero unless the witness fixes the pair.

Replay: 15 exact row energy shells, n=2..6, named root 0; independently expanded every split and every possible second endpoint. Zero discrepancies.
