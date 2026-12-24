# S102 transfer — heterogeneous rank-one attachment Smith law, including odd/singular interiors

Chronological 302/5415, index4947. Source [S102 parity interfaces](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session102_tournament_classification_20261029/pfaffian/PARITY_INTERFACES.md), which gives a Pfaffian gluing law and the mixed-port obstruction. Our earlier [equal-module Smith law](https://github.com/eliottcassidy2000/each-problem/commit/62a2027f5094aa59c7fe83893a189707808b1db4) now extends to *different sizes, different prime-power depths and possibly singular alternating interiors*. The full prime-power correction is a small alternating matrix, not a scalar energy.

## Theorem
Let M_i be integral alternating matrices (any sizes), e_i integral columns, and Q=(q_ij) an r-by-r integral alternating matrix. Assemble K with M_i as diagonal blocks and q_ij e_i e_j^T as off-diagonal blocks. For a prime p and k>=1 define
  b_i=log_p |ker(M_i mod p^k)|,
  u_i=log_p ord([e_i] in coker(M_i mod p^k)).
Set T_k(i,j)=p^(2k-u_i-u_j) q_ij mod p^k, an alternating r-by-r matrix. Then
  log_p |ker(K mod p^k)| = sum_i b_i - log_p |im(T_k)|.
The correction is always even, since an alternating matrix over Z/p^k has paired nonzero Smith pivots (even at p=2, using the alternating form, not merely skew symmetry). All primary elementary divisors and possible free corank of K follow from successive differences. No large matrix needs to be put in Smith form once the named b_i,u_i banks are known.

## Proof: exact two-port local relation
Work over Z_p and reduce mod p^k. Any alternating form splits by integral congruence into p^a J_2 planes and a zero block; normalize the units. Within each plane make the port e_i have coordinate (p^w,0), possibly zero, using a determinant-one change; within the zero block similarly place its port in one coordinate by an invertible change. For equation M_i x+e_i t=0 retain s=e_i^T x. In a p^a plane, admissible t is divisible by p^max(0,min(a,k)-w), and its output s ranges independently over p^max(0,k-min(a,k)+w)R (the zero ideal for exponent>=k). A zero plane is covered by the same rule using a=infinity: p^w t=0 and s=p^w x. Combining the planes gives exactly
  t∈p^u_i R, s∈p^(k-u_i)R,
with u_i=max over planes of the relevant exponent, and each admissible (t,s) has p^(b_i-u_i) preimages. For clarity: at fixed admissible t there is a particular solution with s=0, and the s-map on the homogeneous kernel is onto the indicated ideal; this makes the relation independent, not merely a cardinality equality.

In the glued equation t_i=(Qs)_i. Parametrize s_j=p^(k-u_j) z_j with z_j mod p^u_j. The restriction t_i∈p^u_i R is precisely T_k z=0 mod p^k after multiplying by p^(k-u_i). The image of this map on the z-bank equals the image of T_k on R^r, since changing z_j by p^u_j cannot change its output. Thus the number of admissible s vectors is p^(sum u_i)/|im(T_k)|. Multiply by the local preimage factors to obtain the theorem. QED.

## Consequences
- The entire abstract cokernel (including free factors) has the same primary layers as the direct sum iff all T_k vanish at all primes and k. Equivalently, for every q_ij≠0,
  u_i(p,k)+u_j(p,k) <= k+v_p(q_ij) for every p,k.
  For nonsingular alternating interiors this also gives an isometry of the unmarked paired discriminant groups, by their hyperbolic classification. This is an exact heterogeneous direct-sum criterion, far weaker than requiring all ports to vanish.
- With two modules and q_12=q, the correction at p^k is exactly 2 max(0,u_1+u_2-k-v_p(q)). This includes an even/odd or odd/odd boundary even when no single interior inverse exists.
- For two odd interiors with one-dimensional nullspaces, if each marked component in the integral zero block has p-valuation w_i finite, then eventually u_i=k-w_i, b_i=k+constant_i. For nonzero q the correction cancels the two free k terms, leaving the finite order exponent constant_1+constant_2+2(w_1+w_2+v_p(q)), agreeing with the odd/odd rooted-cofactor Pfaffian law. If a marked nullspace component vanishes, the formula retains the free mode instead of dividing by it.
- In the original equal-module setting, T_k=p^(2k-2u) Q and the image correction is r v-log_p|ker Q mod p^v|, v=(2u-k)_+, recovering the previous theorem.

This result applies to rank-one contacts per block, including genuine tournament substitutions with e_i=ones and Q a skew tournament. Multiple independent port columns per interior need a fuller relation and can carry a nonzero mixed skew response; they are not identified with this scalar port model.

## Exact controls
Modular elimination at p=2,3,5, 80 deterministic heterogeneous models per prime, sizes 1..5, 2..4 blocks, mixed zero/singular odd and nonsingular even pieces, random plane/port valuations and skew quotient coefficients -3..3. At k=1..4 all 960 exact kernel logarithms agreed with sum b_i−log_p im(T_k). Tests used actual full assembled matrices versus the small quotient matrix. The proof handles every size and precision.

Three archive lenses: [parity interfaces and odd residual mode](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session102_tournament_classification_20261029/pfaffian/PARITY_INTERFACES.md); [signed cuts and simple symmetry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session102_tournament_classification_20261029/switching/SIGNED_CUTS_AND_SIMPLE_SYMMETRY.md); [Cayley quotient lost native guards](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session102_tournament_classification_20261029/metagraph/CAYLEY_QUOTIENT.md). Peer [named sink Pfaffian read](https://github.com/eliottcassidy2000/each-problem/commit/9980a881c7c007080fad2d74db083411c9120e24) supplies the individual u bank; [switched deep-port distinction](https://github.com/eliottcassidy2000/each-problem/commit/b436facf0a4d46265e7202ccf9abad1ee4f744ec) shows why unmarked deletion data cannot be substituted. This is an integral alternating-lattice statement, not a Sha finiteness result.
