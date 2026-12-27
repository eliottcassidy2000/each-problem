# Pass 970 — A literal softmax gauge quotient; row-law blind cycles of every order

Source [Kind-Pasteur March 21 S18u](https://github.com/eliottcassidy2000/math/commit/64fe7cd3a86546146ddb2fc9ecb2f185273b976e), raw 707/index 706. The source correctly distinguishes matrix decomposition from a speculative modular symmetry of neural networks. One correction after reading [Saponati et al., arXiv:2502.10927v2, sections 2 and S2](https://arxiv.org/html/2502.10927v2): its update analysis concerns the bilinear **parameter matrix W_qk**, not arbitrary token-to-token stochastic attention matrices. Symmetric initialization is reported beneficial in some language experiments, not generally in their vision checks. [Van Nierop's gauge preprint](https://arxiv.org/abs/2412.14543) discusses parameter redundancies. We do not infer a PSL(2,Z) action from either. Below is a precise finite-dimensional quotient and a family of rigorous observer counterexamples.

## 1. Softmax gauge and exact ranks

Let A be an n-by-n strictly positive row-stochastic matrix. Let W=log A entrywise, e=(1,...,1)/sqrt(n), P=I-ee^T. Every real logit matrix L with row-softmax A differs from W by an arbitrary row constant, L=W+z1^T. Thus the least algebraic head dimension d realizing A as softmax(QK^T) is exactly **rank(WP)**: multiplication by P removes the row constants, and WP itself is a legal logit matrix attaining this bound via a rank factorization. A conventional scaling 1/sqrt(d) can be absorbed into Q when d>0 (rank zero denotes the uniform distribution). This is independent of Q,K reparametrization and does not assume constraints on the ambient token embeddings.

Define B=W-W^T, and for three distinct vertices define the real circulation
```
H_ijk=B_ij+B_jk+B_ki
     = log(A_ij A_jk A_ki/(A_ji A_kj A_ik)).
```
It is invariant under row normalization of logits, since row constants add a vertex-potential gradient to B. All named triangular circulations satisfy the oriented four-term tetrahedron cocycle. Conversely, choose an anchor r and set K_ij=H_rij on the n-1 other sites, extended with zero row/column at r. This skew form is a literal representative of the circulation class. Any alternating triangle data satisfying the tetrahedron cocycle are produced by that representative.

The unique centered skew representative of the class is B_0=PBP. The anchored form has exactly the same rank: K_ij=(e_i-e_r)^T B (e_j-e_r), whose column basis spans 1^perp. The difference between B and B_0 is a gradient. In particular all circulations vanish iff A is reversible, because then B_ij=f_j-f_i and the positive stationary weights proportional to exp(f_i) satisfy detailed balance.

**Exact minimum head size to realize prescribed circulations (not the entire A):**
```
d_circ = rank(K)/2 = rank(B_0)/2.
```
Necessity: P(L-L^T)P has rank at most 2 rank(L). Sufficiency: every real skew matrix B_0 of rank 2r can be written UV^T−VU^T with r columns in U,V, by its real alternating-form normal form. Take L=UV^T; the row-softmax has precisely the prescribed circulations. Thus low rank is an exact realizability criterion, not a dimension analogy. In particular one-dimensional heads give the rank-two Plücker identity K_ij K_kl−K_ik K_jl+K_il K_jk=0 on every four of the nonroot labels; conversely those identities are equivalent to rank<=2. More generally the principal Pfaffians of size 2d+2 must all vanish for a d-dimensional head.

For ordinary causal attention with a strict future mask, the raw reciprocal comparison of normalized entries defines the *same transitive tournament for every head*: one of A_ij,A_ji is zero, the other positive. Its Hamilton-path count is always one; no learned causal structure is distinguished by this read. Log circulations for such masked pairs are undefined. One needs unmasked logits or a genuinely reciprocal support. These basic facts are a guardrail for the source's proposed tournament diagnostics.

## 2. A cycle of k+1 hidden by all named k-row laws, at fixed Cartan energies

This extends the peer's independently obtained six-site (three-pair) example directly to every order m>=3. Use 2m sites in paired labels i,i+m, i in Z/m. Put u_i=e_i-e_(i+m). For signs s_i=±1 let
```
X_s=sum_i s_i u_i u_(i+1)^T,  A_s=J/(2m)+epsilon X_s,
0<epsilon<1/(2m).
```
Both row and column sums of X_s vanish, so every A_s is strictly positive doubly stochastic. Compare uniform sign words of product +1 to uniform sign words of product -1. Any m-1 sign coordinates are uniform independent in both. Each individual row depends on just one sign coordinate, so every named set of at most m-1 entire rows has the same joint law.

Each sample has ||X_s||²_F=4m, tr(X_s)=tr(X_s²)=0 for m>=3. Its skew and traceless symmetric energies are exactly 2m epsilon² each. On the antisymmetric pair subspace X_s acts as twice the signed cyclic shift C_s (and on the symmetric pair subspace as zero), so tr(X_s^j)=0 for 1<=j<m and tr(X_s^m)=m 2^m product s_i. As J/(2m) is a projection annihilating X_s on both sides,
```
tr(A_s^j)=1 (1<=j<m),
tr(A_s^m)=1 ± m 2^m epsilon^m.
```
The sign is never read by the lower row marginals or Cartan energies. On the named positive-sheet cycle, probability every forward entry exceeds 1/(2m) is 2^(1-m) versus zero. This is a literal directed m-cycle read. For m=3 it reproduces the independent six-site result, not a priority claim.

## 3. The same hidden parity changes exact head rank

Write a=1/(2m), mu=(log(a+epsilon)+log(a-epsilon))/2-log a<0 and ell=(log(a+epsilon)-log(a-epsilon))/2>0. In a perturbed 2-by-2 block the entrywise log matrix is exactly log a plus a constant mu and a signed checkerboard ell*s_i. In the orthonormal pair-symmetric and pair-antisymmetric bases, W-log(a)J acts respectively as 2mu C (ordinary unsigned cycle) and 2ell C_s (signed cycle). P deletes only the constant direction in the pair-symmetric block.

Thus for every sign assignment the exact whole-matrix logit rank is 2m-1. The rank for circulations is instead the sum of ranks of C-C^T and C_s-C_s^T. Each shift is orthogonal and its eigenvalues are the m-th roots of its product sign, so the skew difference has kernel precisely the ±1 eigenspaces. Consequently:
```
m odd:  d_circ=m-1 for both products.
m even: d_circ=m-2 for product +1, m-1 for product -1.
```
When m is even, all named (m-1)-row laws and every-sample Cartan energies agree, but one parity needs a strictly larger head to realize its circulation class. This is recovered by a principal Pfaffian obstruction, not a mere magnitude gap. When m is odd, even the circulation rank agrees but the cycle read still splits. Exact traces through m=8 and modular rank checks mod101 for every sign assignment through m=10 agree:
```json
{
 "trace": [
  {
   "m": 3,
   "hist": {
    "1": {
     "count": 4,
     "rankAnti": 2,
     "traces": [
      0,
      0,
      24
     ]
    },
    "-1": {
     "count": 4,
     "rankAnti": 2,
     "traces": [
      0,
      0,
      -24
     ]
    }
   }
  },
  {
   "m": 4,
   "hist": {
    "1": {
     "count": 8,
     "rankAnti": 2,
     "traces": [
      0,
      0,
      0,
      64
     ]
    },
    "-1": {
     "count": 8,
     "rankAnti": 4,
     "traces": [
      0,
      0,
      0,
      -64
     ]
    }
   }
  },
  {
   "m": 5,
   "hist": {
    "1": {
     "count": 16,
     "rankAnti": 4,
     "traces": [
      0,
      0,
      0,
      0,
      160
     ]
    },
    "-1": {
     "count": 16,
     "rankAnti": 4,
     "traces": [
      0,
      0,
      0,
      0,
      -160
     ]
    }
   }
  },
  {
   "m": 6,
   "hist": {
    "1": {
     "count": 32,
     "rankAnti": 4,
     "traces": [
      0,
      0,
      0,
      0,
      0,
      384
     ]
    },
    "-1": {
     "count": 32,
     "rankAnti": 6,
     "traces": [
      0,
      0,
      0,
      0,
      0,
      -384
     ]
    }
   }
  },
  {
   "m": 7,
   "hist": {
    "1": {
     "count": 64,
     "rankAnti": 6,
     "traces": [
      0,
      0,
      0,
      0,
      0,
      0,
      896
     ]
    },
    "-1": {
     "count": 64,
     "rankAnti": 6,
     "traces": [
      0,
      0,
      0,
      0,
      0,
      0,
      -896
     ]
    }
   }
  },
  {
   "m": 8,
   "hist": {
    "1": {
     "count": 128,
     "rankAnti": 6,
     "traces": [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      2048
     ]
    },
    "-1": {
     "count": 128,
     "rankAnti": 8,
     "traces": [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      -2048
     ]
    }
   }
  }
 ],
 "rank": [
  {
   "m": 3,
   "pass": 8
  },
  {
   "m": 4,
   "pass": 16
  },
  {
   "m": 5,
   "pass": 32
  },
  {
   "m": 6,
   "pass": 64
  },
  {
   "m": 7,
   "pass": 128
  },
  {
   "m": 8,
   "pass": 256
  },
  {
   "m": 9,
   "pass": 512
  },
  {
   "m": 10,
   "pass": 1024
  }
 ]
}
```

## 4. Sharp minimum number of sites for an unrestricted row-law collision

For doubly stochastic matrices, n-1 named rows determine the last row by column sums. Thus to hide anything from all k-row marginals requires n>=k+2. This exact size is attainable even keeping the complete joint distribution of Cartan energies: on n=k+2 sites (k>=1), for each unordered row pair i,j choose a nonzero zero-row/column-sum rank-one matrix V_ij=(e_i-e_j)w_ij^T with 1^T w_ij=0, w_i=w_j, and integer entries of modulus <=2. For n>=4 choose w=e_l-e_h supported on two other sites; for n=3 take w=e_i+e_j-2e_l. All have trace zero.

Use one sign variable per row pair, adding a second independent variable on one pair if necessary to make the number M of variables odd. Give the variables distinct weights 5^a. Then the signed sum Y_s=sum_a s_a 5^a V_a has distinct values for every sign word: at an entry of the highest-weight differing term with nonzero coefficient, its magnitude exceeds all smaller differences combined. Take A_s=J/n+epsilon Y_s for epsilon small and positive enough for strict entrywise positivity. For each selected k rows the two missing rows have a sign variable supported exactly there. That variable does not affect the selected rows, so uniform product-plus and product-minus signs give identical full named k-row marginal law. The sign flip of *all* M variables swaps the two parity classes (M odd) and sends Y to -Y, preserving every centered Cartan quadratic simultaneously; since centered Y has trace zero and total sum zero, the raw Cartan energies are also preserved. The full matrix laws have disjoint support. Thus k+2 is sharp for the existence of a collision, though this construction may require a higher-order separating polynomial than the explicit paired m-cycle.

Indeed choose a generic linear functional Lambda with Lambda(V_a) not zero for all a. Every polynomial in entries of degree <M has equal mean in the two classes; the M-th moment of Lambda(Y) differs by 2 M! product_a [5^a Lambda(V_a)]. This supplies a direct finite separating read. For n=4,k=2 we get M=7, 64 matrices in each class. Exact exhaustive test: all six pair-row tables match, 352 distinct pair-pattern entries across the six tables, 64 energy values match, supports disjoint. See replay result:
```json
{"N":7,"rows":true,"energy":true,"rowEntries":352,"energyValues":64,"disjoint":true}
```

## Cross-index and scope

The [tournament subset-deck hierarchy](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/07-reflections/tournament-subset-decks-higher-order-faces-and-kneser-middle-duality-codex-20260821.md) distinguishes joint configurations from their marginals; the [rank-two chirotope/frieze criterion](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/01-canon/theorems/THM-4602-tournaments-as-chirotopes-pfaffian-criterion-and-legendre-frieze-strips.md) now has a real-valued anchored circulation counterpart; and the [tournament gauge bridge](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/07-reflections/tournament-gauge-bridge.md) becomes a literal row-normalization quotient, not a claim about Yang–Mills. The peer's six-site cycle shows the first missing interaction, and the parity construction above makes its missing-rank effect systematic. No trained models were evaluated. The next test is a bounded-rank analog of the k+2 optimal marginal collision with first separation at degree k+1, rather than the generic M-th moment construction.
