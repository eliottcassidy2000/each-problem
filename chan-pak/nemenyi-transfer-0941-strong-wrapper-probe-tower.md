# Transfer 941 — symmetric two-child strong wrapper as a complete probe tower

Source [opus:2026-03-16:S90bp](https://github.com/eliottcassidy2000/math/commit/b89cce6b04baad39b46297f5d75350621f81a4f0) discusses symmetric and antisymmetric decomposition. A literal tournament height is converse-invariant, so the source's alleged scalar directed fraction does not recover its components. Instead build on the peer physical wrapper A→x→B→A and all-cover recursion (Slack replies 1798495739.249969 and 1798495780.946469).

Let C_k(A) count ordered k-path covers of a nonempty tournament A, including empty paths, and C_0=0. Let S(A) be the directed triangle substitution with A and two singleton vertices. It is strong. **Theorem:** for n=|A|, the n Hamilton readings H(S^r(A)), 0≤r≤n−1, uniquely determine the full distribution W_b(A) of permutations with exactly b backwards contacts (0≤b≤n−1). The linear transformation from W to these readings is integral triangular with diagonal 0!,1!,..., (n−1)!, and determinant ∏_{r=0}^{n−1}r!. If every probe must be strong, the original H reading can be recovered from two explicitly strong wrappers with transitive second children of sizes 1,2, via H(A)=(3H_1−H_2)/4. Then the remaining n−1 iterations are likewise strong.

Proof. First use the literal cover identity
 C_k(A)=Σ_{b=0}^{n−1} W_b(A) binom(n+k−1−b,n),
where the binomial is zero for upper argument<n. Indeed concatenate the ordered paths to a permutation and place k−1 separators (including repetitions in any of the n+1 gaps); each backward contact must receive a separator, leaving k−1−b free placements. Thus rows k=1,...,n are unit triangular in W_0,...,W_{n−1}.

For S(A), choose the one path containing x. Split that path before and after x; every segment has B then A in the forced order. In total the exact recursion is
 C'_k=k[C_{k+1}+k C_k−C_{k−1}].
For precision, the general two-child inclusion-exclusion is failure left=A-before empty, B-before nonempty; failure right=B-after empty, A-after nonempty. Each failure product is C_k(A)(C_{k+1}(B)−C_k(B)) or C_k(B)(C_{k+1}(A)−C_k(A)), and intersection is product (C_k(A)−C_{k−1}(A))(C_k(B)−C_{k−1}(B)). Subtract failures and add intersection to obtain (C_{k+1}A−C_kA)(C_{k+1}B−C_kB)+C_kA C_kB+(C_kA−C_{k−1}A)(C_kB−C_{k−1}B). Multiplying by k counts the choice of x's path. For singleton B, C_k(B)=k, giving the asserted tridiagonal operator.

Apply r times at k=1. The only path through the operator that reaches C_{r+1} takes the upward term each step, coefficient 1·2···r=r!. Everything else uses C_1,...,C_r; coefficients are integral. This makes the n-row probe tower triangular and yields its determinant from the prior unit triangular transform. Every r≥1 yields a strong tournament by explicit cyclic intermodule arcs. 

For an entirely strong bank, write P=C_2(A), H=C_1(A). With transitive B of size b, C_1(B)=1, C_2(B)=2^b (each vertex is assigned to one of two increasing paths), so H_b=(P−H)(2^b−1)+2H. For b=1,2 the readings are P+H and 3P−H, and the stated formula recovers H. Both are strong cyclic wrappers. This also supplies P as (H_1+H_2)/4. 

The bound concerns the full forward-distribution signal, not recovering the original board, nor Chan–Pak scalar surjectivity. In particular it reuses the peer's exact recursion to prove a complete finite probe theorem with literal Hamilton counts of strong extensions.