# Pass 971 — Exact attention quotient, sharp finite-jet identifiability, and quaternion equivariance

Source [Kind-Pasteur March 21 S18v](https://github.com/eliottcassidy2000/math/commit/c7e364cb79a1fcebbc81d13380ce8ac696a11ad4), raw 708/index 707. The source claims four projections intrinsically form a quaternion. There is a rigorous structure available, but it is different: four projections collapse into two effective bilinear/linear factors, with two independent gauge groups.

[Tay et al., ACL 2019, §3.3 and Table 3](https://aclanthology.org/P19-1145.pdf) actually introduce quaternion-valued linear maps and a componentwise softmax; their 75% saving is weight sharing at fixed real width, and their translation experiments include a partial model with 29M vs 44M parameters (embeddings excluded) and a full model with 11M, with varying accuracy. A quaternion matrix of shape a×b has **4ab real parameters**, not ab. The source's architecture claim does not follow from these experiments. Our exact theorem below is for ordinary real scalar-softmax attention with arbitrary real input vectors, optionally endowed with quaternionic linear projections, not the paper's componentwise quaternion attention.

## 1. Single head: two products and a sharp third-jet observer

For fixed number n>=2 of tokens, let X in R^(n×d), M=W_Q W_K^T/sqrt(r) in R^(d×d), N=W_V W_O in R^(d×d'). The bias-free, no-mask head is
```
F_(M,N)(X)=softmax_rows(X M X^T) X N.
```
If N≠0, the function on all X determines M and N uniquely. Moreover its first and third homogeneous Taylor jets at X=0 already suffice.

For all-constant rows x, every output is xN, determining N. For first row x and all other rows y, v=x-y, its output divided by t at input tX is
```
yN + f_n(t² x^T M v) vN,
f_n(z)=1/(1+(n-1)e^(-z)).
```
The derivative f_n'(0)=(n-1)/n² is nonzero. Equality of cubic jets thus gives (x^T(M-M')v) vN=0 for every x,v. The condition vN≠0 defines a dense open set of v, hence M=M'. In particular no claim that a quaternion couples distinct products is needed. With a full causal mask the last row sees all previous rows plus itself and the same argument works at that row. With n=1, M is invisible; when N=0, the entire head is zero.

Generically with real query/key width r<=d and value width s<=min(d,d'), the raw parameter dimension is 2dr+s(d+d'). On the full-rank factorization locus, the independent internal transformations W_Q→W_Q G, W_K→W_K G^(-T), W_V→W_V H, W_O→H^(-1)W_O exhaust the continuous factorization fiber. G in GL_r(R), H in GL_s(R). Dimension of the function quotient is r(2d-r)+s(d+d'-s). Rank-deficient factors can have larger fibers. The number four counts maps, not four scalar coordinates on which gl(4) must act.

## 2. Exact multihead identifiability and a sharp finite-jet bound

Let F be the sum of finitely many such heads, absorbing output projections in N_h. Group equal score matrices M and add their value matrices N_M, omitting zero sums. For n>=3, this finite dictionary {(M,N_M)} is **uniquely determined by the full function** even when head labels are forgotten. In fact the first through degree 4H-1 jets suffice to compare two models with at most H heads each, and this uniform bound is sharp.

Proof. For the difference of two dictionaries, let g be the number of distinct score matrices M_i with difference matrix D_i. We can take g<=2H. On identical rows the linear jet gives sum_i D_i=0. On repeated rows x,y as above, the normalized output difference is
```
y sum D_i + sum_i f_n(t² s_i) vD_i, s_i=x^T M_i v.
```
For n>=3 every derivative of order j>=1 of f_n at zero is nonzero. To see it set a=n-1>=2. Near zero expand f_n(z)=sum_(k>=1)(-1)^(k-1) a^(-k)e^(kz). The j-th derivative is proportional to the Eulerian polynomial E_j(-1/a), since sum k^j u^k=u E_j(u)/(1-u)^(j+1). The recurrence E_1=1, E_(j+1)=(1+ju)E_j+u(1-u)E'_j proves E_j is monic with constant 1. Its only possible rational roots are ±1, not -1/a.

Choose v outside the finitely many kernels of M_i-M_l; then choose x outside the hyperplanes where s_i=s_l. The equal linear and higher jets through degree 2g-1 give
```
sum_i s_i^j vD_i=0 for j=0,...,g-1.
```
The Vandermonde matrix is invertible, giving vD_i=0 for all such v; by density each D_i=0. This includes a possible zero score matrix. The argument needs neither actual training dynamics nor any inference from the number of parameter blocks.

Sharpness for H>=1: take d=d'=1 and score values M_i=i+1, i=0,...,2H-1; difference value weights D_i=(-1)^i binom(2H-1,i). Divide into any two groups of H, negating the second's weights. Each is a legal scalar H-head model. For every X, the coefficient at degree 2j+1 has the common tensor-in-X factor times sum D_i M_i^j, by expanding softmax(t² M_i XX^T). The sums vanish for j<2H-1 by finite differences, and not for j=2H-1. Repeated-row probes attain a nonzero coefficient at that last degree. Therefore degree 4H-1 is genuinely needed in the worst case, including the third-jet threshold for one head.

For n=2 there is an additional exact alias. Since f_2(z)+f_2(-z)=1, the function determines precisely the total sum N_all and the **signed differences N_M-N_-M for nonzero score pairs {M,-M}**, not each matrix individually. Necessity follows by choosing generic x,v so |s_i| are distinct and using odd j=1,3,... in the expansion of f_2-1/2. Every odd derivative is nonzero: the tanh differential equation has alternating nonzero odd Taylor coefficients by induction. Vandermonde on s_i² then separates the nonzero pairs. Sufficiency follows from the displayed logistic complement identity. Two opposite heads with equal values can exactly collapse to a single uniform-score head at sequence length two, but generally not at length three.

This gives a literal distinction between a two-token geometry and a three-token geometry. For n>=3, on the generic distinct-score/full-factorization locus, the only remaining symmetries of the four projection matrices are the two independent factorization gauge groups per head and permutations of heads.

## 3. Exact criterion for quaternion equivariance

Let d=4a,d'=4b. Let R_g,R'_g be the orthogonal real matrices acting on row features by right multiplication by a unit quaternion g. The single or multi-head model is equivariant when F(XR_g)=F(X) R'_g for every X and unit g. For n>=3 and the reduced nonzero dictionary, this is equivalent to **each named score and value product intertwining the actual quaternion action**:
```
R_g M R_g^T=M,    R_g N_M=N_M R'_g.
```
Indeed apply the real-head identifiability theorem to the two effective dictionaries (R_g M R_g^T,R_g N_M) and (M,N_M R'_g). The finite score set must be invariant under the connected group of unit quaternions. Continuity forces each score to be fixed, not merely permuted. Equality of its grouped values supplies the second condition. Conversely the conditions make all scalar scores invariant and the output transform correctly. A single head has the same equivalence already for n>=2, by the third-jet result. If N=0, no such constraint on M can be recovered, so nonzero groups are essential.

The resulting score centralizer really is Mat_a(H) (up to choice of row/column convention and opposite algebra). Its real dimension is 4a²; the commuting real maps from input to output have dimension 4ab, compared with 16ab for arbitrary real linear maps of the same widths. This recovers the genuine factor-four compression but does not identify four independently trained real projections as one quaternion.

Furthermore the Cartan split of this *actual* centralizer is:
- skew-Hermitian quaternion matrices: 2a²+a real dimensions (a imaginary diagonal entries plus four per offdiagonal pair);
- Hermitian quaternion matrices: 2a²-a (a real diagonal entries plus four per pair);
- after removing the real scalar, the Hermitian traceless space has 2a²-a-1.

For one quaternionic feature (a=1) the centralizer is 4=3+1, with no nonzero traceless Hermitian part. In contrast gl(4,R) is 16=6+9+1. Quaternion invariance therefore does **not** force the 6/9 ratio. The gauge criterion is a concrete equality test rather than a supposed consequence of having Q,K,V,O.

Exact finite arithmetic replay: solve the real centralizer equations for right-i and right-j (integer signed permutation matrices) modulo 101 and separately impose real symmetry/skew. The ranks agree with the explicit quaternion bases for a=1,2,3. Independently evaluate the scaled Eulerian derivative numerators for n=3..10,j=1..20 (all 160 are nonzero).
```json
{
 "data": [
  {
   "a": 1,
   "dim": 4,
   "sym": 1,
   "skew": 3
  },
  {
   "a": 2,
   "dim": 16,
   "sym": 6,
   "skew": 10
  },
  {
   "a": 3,
   "dim": 36,
   "sym": 15,
   "skew": 21
  }
 ],
 "checks": 160,
 "evals": [
  [
   1,
   "1"
  ],
  [
   2,
   "1"
  ],
  [
   3,
   "-3"
  ],
  [
   4,
   "-15"
  ],
  [
   5,
   "21"
  ],
  [
   6,
   "441"
  ]
 ]
}
```

## Cross-index and next boundary

Three archive lenses: [Hurwitz finite stabilizer tower](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/research/littlewood-equianharmonic-hurwitz-dyadic-stabilizer-tower.md) identifies the actual quaternion module action rather than counting components; [Clifford multiplicity cancellation](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/research/hadamard-odd-name-multiplicity-quaternion-cancellation-20261223.md) uses a named centralizer to decide what is genuinely free; and [two-and-three Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) is an earlier finite observer, here lifted to sharp Taylor-jet separation. The peer's [six-site row-law collision](https://github.com/eliottcassidy2000/each-problem/commit/8e7ec134104d2383495754bd3cb1cbe568f7ede8) and subsequent determinant-form distinction remind us that aggregate observers can hide genuinely signed higher interactions; this theorem specifies the full functional tensor read and its exact alias at two tokens. No trained model, modular-form dynamics, or quaternion componentwise-softmax equivariance is asserted. A natural next test is how the exact threshold changes when only a finite sparse family of input probes or embedded tokens (rather than all real X) is allowed.
