# S96 transfer — exact marked-port Smith law for arbitrary tournament substitutions

Chronological 297/5415, index 4942. Source [S96 tournament pairing growth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session96_sha_pairing_growth_20261029/tournaments/PAIRING_GROWTH_MODES.md). The earlier note proved determinant squaring, an exponent bound and sufficiency of a trivial port for direct-sum preservation. We give all primary Smith counts, the exact direct-sum criterion for self-joins, and a smallest tournament example where the nonzero port is harmless.

## Theorem
Let M be a nonsingular integral alternating matrix, e any integral column and Q any r-by-r integral alternating matrix. Set K=I_r tensor M + Q tensor ee^T. For a prime p and k>=1 define
  b_k = log_p |ker(M mod p^k)|,
  u_k = log_p ord([e] in coker(M mod p^k)),
  v_k = max(2u_k-k,0).
Then
  log_p |ker(K mod p^k)| = r b_k - r v_k + log_p |ker(Q mod p^v_k)|.
At v_k=0 the last term is zero. This gives the complete primary elementary divisors by successive differences.

Proof: congruence over Z_p puts M into alternating blocks p^a J_2 (unit scalars absorbed). Within each pair use determinant-one basis changes so e has coordinates (p^w,0), with w=infinity allowed. This simultaneous local form requires no compatibility across primes; one may prove the alternating normal form by isolating an entry of minimum p-valuation and eliminating its row and column inductively.

Work over R=Z/p^k. For one block solve Mx+et=0, retaining s=e^T x. For each plane, p^a y+p^w t=0 and p^a x=0. Consequently t must be in p^u R, u=max(0,max_i (min(a_i,k)-w_i)); this is exactly the order exponent of the port in the truncated cokernel. For any legal t take all x coordinates zero, and solve y; changing homogeneous x gives precisely s in p^(k-u) R. Every admissible s has |ker M|/p^u preimages, because the map from ker M to s has image size p^u. Thus each copy of the module has a literal two-port relation.

In K, let t=Qs for the vector of all r named outputs. Require s in (p^(k-u) R)^r and Qs in (p^u R)^r. Write s=p^(k-u)z, z mod p^u. If 2u<=k the output constraint is automatic; otherwise it is Qz=0 mod p^(2u-k). In either case the number of output choices is p^(r(u-v))|ker(Q mod p^v)|. Multiplying by the constant per-output preimage count proves the formula. The sign convention t=Qs or -Qs does not affect the kernel count.

Also K is nonsingular: (I tensor M)^(-1)(Q tensor ee^T)=Q tensor (M^-1 e)e^T has square zero because e^T M^-1 e=0; det K=(det M)^r.

## Complete self-join and marked criterion
For the transitive r-site tournament Q, its Smith form has 2 floor(r/2) unit factors and r mod 2 zero factors (even prefix has determinant 1 by its Pfaffian recursion; odd skew rank is at most r-1). Therefore
  b_k(K) = r b_k(M) - 2 floor(r/2) max(2u_k-k,0).
For every r>=2, the abstract cokernel (and hence its perfect alternating pairing up to isometry) is the r-fold direct sum iff u_k<=floor(k/2) at every p,k. In the local paired normal form this is w_i>=ceil(a_i/2) at each plane. Necessity follows already by evaluating k=a_i; sufficiency follows from min(a_i,k) inequality. Zero port is sufficient but **not necessary**: a deep nonzero port is harmless. We do not claim that a particular named integral splitting map preserves the marked port.

More generally the displayed formula applies to all quotient tournaments, including odd or nontransitive ones. The same deep-port condition is sufficient for every Q. For any even tournament quotient Q, p-primary Smith structure of Q itself can affect the cost. The inverse is I tensor M^-1 + Q tensor qq^T where q=M^-1 e. In particular if Q has at least one unit off-diagonal entry, the exact exponent is lcm(exponent(G_M), ord([e])²), but this scalar does not determine the full Smith law.

## Genuine smallest harmless nonzero port
Take the 6-site skew tournament
```
 0  1  1  1 -1  1
-1  0 -1 -1 -1  1
-1  1  0  1  1  1
-1  1 -1  0 -1 -1
 1  1 -1  1  0  1
-1 -1 -1  1 -1  0
```
Its determinant is 81. The explicit 9M^-1 is
```
 0 -1 -3 -1  3 -1
 1  0  1  3  1 -3
 3 -1  0 -1 -3 -1
 1 -3  1  0  1  3
-3 -1  3 -1  0 -1
 1  3  1 -3  1  0
```
Direct multiplication verifies the inverse. This implies exponent 9, so the perfect alternating group is C9² (order81). For e=all ones, q=(-1,1,-1,1,-1,1)/3, port order3. In a C9² group every order-three element is divisible by3, giving u_1=0 and u_k=1 for k>=2. Hence every r-site tournament quotient yields exactly C9^(2r), with its alternating pairing, even though q is nonintegral. This cannot occur at even orders 2,4: the Pfaffian has magnitude at most3, so any nonzero port has order3 in an exponent-three group and violates the depth condition at k=1. The earlier C3²->C9² hostile (order4) is the shallow contrasting case.

## Exact controls
A deterministic integer modular-elimination implementation compared the displayed kernel order formula on 300 random block-normal-form models: p=2,3,5; 100 models per prime; 1..3 planes; a_i,w_i in 0..4; quotient size 2..5, skew coefficients in -2..2; k=1..6. All 1800 comparisons matched. Kernel elimination pivots on a smallest prime-valuation entry, normalizes its unit part, and clears its column (division by p^a is exact), then sums min(k,pivot valuation). In addition a deterministic search of six-site tournament matrices found the explicit witness; its determinant and inverse above are exact. These controls support, but do not replace, the general proof.

## Archive cross-links and scope
[Marked characteristic correction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session96_sha_pairing_growth_20261029/pairings/PAIRING_DEFECT_RECURRENCES.md) distinguishes square order and marked pairing; [F1 symplectic sectors](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session96_sha_pairing_growth_20261029/f1/SYMPLECTIC_SKELETON_AND_GLUE.md) lose coupling at q=1; [Selmer tower finite certificates](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session96_sha_pairing_growth_20261029/selmer/SELMER_TOWER_FINITE_CERTIFICATES.md) retain every prime-power layer. Peer [mixed-primary Monsky seam](https://github.com/eliottcassidy2000/each-problem/commit/29351046411e32ecb0160d033b94310394bfdca2) treats actual binary port transport, rather than the unmarked characteristic polynomial. The theorem here concerns alternate skew lattices, not Cassels–Tate arithmetic realization or a finiteness proof. A new question is how to recognize deep all-ones ports directly from named tournament geometry.
