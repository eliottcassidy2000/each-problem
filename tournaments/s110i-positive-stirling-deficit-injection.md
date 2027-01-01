# S110i transfer: literal injection explains the missing Stirling weight

Actual archive [S110i](https://github.com/eliottcassidy2000/math/commit/e1ce8dc4adb6e13f0d38145023791dd6ad9b92b8) is mathematical commit text plus session-state diff. It correctly finds the k=3 deficit 4*binom(g+1,3), but hypothesizes changed multi-component forest amplitudes to recover the old energy surrogate. The preceding [transfer 608](https://github.com/eliottcassidy2000/each-problem/commit/8b86745679d288fa515fff8f0fb8a991b810f5fc) identifies B(g,k)=#{x in Z^g : ||x||_1=k}, with corrected energy B(g,k)/(n)_(2k). Here is a literal positive deficit explanation that does not change any forest amplitude.

Fix g,k>=1, quotient the nonzero lattice shell by x↦-x. A support of size r has a positive multiplicity vector summing to k and 2^(r-1) relative sign patterns after forcing the smallest occupied label positive. Inject this sign bank into permutations of the r occupied labels, for example by lexicographic rank, since 2^(r-1)<=r! (equality r=1,2 only). Write a word of length k by listing each occupied label in the selected permutation and repeating it |x_i| consecutive times. The word recovers its support, multiplicities, and permutation, hence relative signs. This is an injection into all g^k words, retaining the marked support set and each absolute multiplicity.

The omitted words come in precisely two disjoint classes: (I) a label occurs in separated runs, so the word cannot be a one-run-per-label word; (II) every label occupies one run, but its permutation was not selected by the sign code. At fixed support r their counts are respectively
r! [S(k,r)-binom(k-1,r-1)]
and
(r!-2^(r-1))*binom(k-1,r-1),
because all surjective words on the fixed support number r! S(k,r), and one-run words number r! binom(k-1,r-1). Every term is nonnegative: interval partitions are among all set partitions of k positions.

Multiplying by 2 and summing over supports gives an exact all-order positive expansion
2g^k-B(g,k)=sum_r binom(g,r)[2r! S(k,r)-2^r binom(k-1,r-1)].
At k=3 it is 4 binom(g,2)+4 binom(g,3)=4 binom(g+1,3). The first coefficient is four missing signed two-label words per support (alternating repetitions), the second four missing relative-sign/permutation words per three-label support. At k=4 the expansion is 16 binom(g,2)+48 binom(g,3)+32 binom(g,4), directly from S(4,r)=(1,7,6,1). Strict deficit for any g>=2,k>=3 already witnessed by a word with labels 1,2,1 in separate runs, with arbitrary remaining copies of 1. No changed forest interaction is required. This compares lattice words and ordinary words; the actual Hamilton coefficient has the previously proved forest model, not an arbitrary sign-permutation assignment.

The injection parallels the HN §18 separation of one physical move from repeated quiet padding: retaining marked contiguous runs is different from allowing a separated return. It is not a deterministic high-degree estimate or a geometric HN proof.
