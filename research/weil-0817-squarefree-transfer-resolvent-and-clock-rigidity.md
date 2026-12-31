# Squarefree resolvent, marked deletion and scalar rigidity for the two-port transfer (S23b)

Source: [kind-pasteur S23b](https://github.com/eliottcassidy2000/math/commit/a3265ed8f3f9011aec42759f64570272570bee28), frozen chronological index 49, Weil transfer 817. Read its numerical verification, LGV/cofactor, vertex-deletion and Pfaffian scripts. The source's difference of two homogeneous polynomials is not itself an insertion recurrence; its finite even-power checks were subsequently proved by [THM-112](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-112-key-identity-even-r.md). Transfer 816 gave a direct cut-forest coefficient proof. Here is a separate all-order algebraic recurrence, a natural determinant *ratio* in the correct ring, and a sharp obstruction to ordinary small linear determinants.

## Squarefree path resolvent

Fix distinct roots a,b, U the remaining vertices, N=|U|, and skew weights S on all vertices. Put T_ij=r+S_ij for i≠j. Define M_ab as in the source: sum over disjoint complementary paths ending at a and starting at b, with sign (-1)^(number of nonroot vertices on the a side). Work over the commutative ring R=Z[S_ij,r,x_u:u∈U]/(x_u²:u∈U); X=diag(x_u), e=ones, K=I-S_U X. All inverses below exist because their constant terms are units. Define
```
C=e^T X K^(-1)e,
A_i=1+S_iU X K^(-1)e  (i=a,b).
```
A_i enumerates pure-skew outward rooted paths, with the monomial of the visited unmarked vertices. C enumerates nonempty unrooted paths. No repeated vertex survives in R; diagonal entries of rank-one perturbations are harmless. Reversal cancels every even-cardinality unrooted path in C.

For an outward path with scalar r, the generating series is
B_i(r)=1+(S_iU+r e^T) X (K-r e e^T X)^(-1)e.
The rank-one identity (or multiplying by K-r e e^T X) gives
(K-r e e^T X)^(-1)e=K^(-1)e/(1-rC).
Hence B_i(r)=A_i/(1-rC). Reversing the a-path absorbs its sign, turning every weight r+S_ji into -r+S_ij. Therefore
```
M_ab(r)=[x_U] B_a(-r)B_b(r)
       =[x_U] A_a A_b /(1-r² C²).
[r^(2j)] M_ab = [x_U] A_a A_b C^(2j).
```
Thus symmetry in a,b and evenness are immediate, integrally. The top coefficient for even N is N!, since C starts with Σ x_u and A_a A_b starts with 1. For odd N the top possible exponent is N-1. More generally an outward rooted assignment with scalar weights r_i has generating product (∏ A_i)/∏(1-r_i C); signed roots give r_i=±r, recovering the complete homogeneous factor from transfer 816. In particular this formula does not assert an ordinary determinant of the numerical full adjacency matrix.

Indeed, writing D=det K, D_i=det(K+e S_iU X) and D_±=det(K±r e e^T X), the rank-one determinant lemma gives the exact alternative
```
M_ab=[x_U] D_a D_b / (D_+ D_-).
```
D is a squarefree principal-minor series with even-size coefficients det(S_J)=Pf(S_J)^2. It is a finite nilpotent division, not a rational-function evaluation at x=1. This explains why plain cofactors in the source lose the vertex usage register.

## A literal vertex deletion recurrence

Delete v∈U, write W=U\{v}, and let A_i^0,C^0 be the series on W. In the full ring write A_i=A_i^0+x_v A_i^1, C=C^0+x_v C^1. With K_W=I-S_W X_W put
```
L_i=S_iv+S_iW X_W K_W^(-1) S_Wv,
L_*=1+e_W^T X_W K_W^(-1) S_Wv,
R_v=1+S_vW X_W K_W^(-1)e_W.
A_i^1=L_i R_v,  C^1=L_* R_v.
```
These are the paths split at their unique physical visit to v. Products in the squarefree ring discard any common vertex on the two sides. Take I=(1-r²(C^0)²)^(-1); direct expansion in x_v (x_v²=0) yields
```
M_ab on U=[x_W] ((A_a^1 A_b^0+A_a^0 A_b^1) I
                     +2r² A_a^0 A_b^0 C^0 C^1 I²).
```
This is an actual marked insertion formula preserving evenness separately in the two displayed contributions, rather than the observation that the difference of two even polynomials is even. It also separates the marked-root visit from a visit inside a free segment. It works in arbitrary characteristic by the integral polynomial identity.

## No ordinary 2-by-2 affine-linear determinant; precise field distinction

At N=2, use a=s_02,b=s_03,c=s_12,d=s_13,e=s_23 with roots 0,1. Direct expansion of the six covers gives
M=ad+bc+e(a-b+c-d)+2r²
 =(a-e)(d+e)+(b+e)(c-e)+2e²+2r².
(The six individual covers have the signs in the source's transfer definition.) The change of variables to A=a-e,D'=d+e,B=b+e,C'=c-e,e,r is invertible. The quadratic rank over characteristic zero is 6, or 5 after r=0. A 2-by-2 determinant of arbitrary affine-linear forms has quadratic rank at most four, since its quadratic part depends on at most four linear forms. Thus *no* such determinant exists even over C, even on the pure-skew specialization. This upgrades the source's finite search over literal arc entries.

Over R the full quadratic has signature (4,2); a 4-by-4 alternating Pfaffian in six independent entries has signature (3,3), and its pullback cannot have positive index four. Hence no 4-by-4 affine-linear real Pfaffian exists for the full transfer either (also over Q). Over C a Pfaffian does exist: express the last pair as 2(e+ir)(e-ir), and use Pf=p12 p34-p13 p24+p14 p23 with entries A,D',B,-C',2(e+ir),e-ir. At r=0 there is a real Pfaffian, using 2e,e. These obstructions concern the specified dimensions and linear entries only, not larger matrices or nonlinear/rational representations. Equivalently the minimum number of real products of linear forms is exactly four (at r=0 three), since each product has positive index at most one; the displayed normal form attains it. Over C the minimum is three by rank and the same factorization.

## Uniform scalar clock is forced, already at the first odd coefficient

Replace T_ij by r w_ij+S_ij with arbitrary symmetric constants w_ij=w_ji over a characteristic-zero field, holding roots a,b fixed. For N≥1 the entire polynomial M is even in r for all skew S iff all used w_ij are equal (w_ab never enters). In fact vanishing of [r]M alone forces this.

For N=1 the coefficient is w_bv-w_av. For N≥2 choose any singleton free vertex x and any i∈U\{x}. Fix a skew monomial consisting of a singleton a and one path starting at b through every remaining vertex except x, ending at i. Its N-1 skew edges determine this forest uniquely; the coefficient multiplying r is, up to its oriented skew sign, w_ix-w_ax, because exactly two scalar attachments are possible: x at the b-path tip, or x before a, with opposite assignment signs. Similarly fix the singleton b and a path ending at a starting at i: the coefficient is ±(w_ix-w_bx). Consequently w_ix=w_ax=w_bx for every x and i≠x. Symmetry then forces a single common value on all used edges. Conversely the resolvent proof with r replaced by this common value times r proves evenness. This is an all-order rigidity result on the full card, not an assertion that a numerical frozen tournament always detects nonuniformity.

## Exact replay

Independent BigInt subset DP on skew matrices with entries in [-4,4], 20 deterministic samples each at N=0..7, five integer values r=-3,-1,0,1,2. It enumerated rooted paths through each subset by last vertex and convolved on disjoint masks. All 25,500 subset coefficients agreed with A_a A_b Σ_j r^(2j) C^(2j); all 12,700 coefficients containing the last vertex agreed with the deletion recurrence using the low/high subset halves. The replay uses integer arithmetic, not source floating tolerance. Reproduce by initializing dp[1<<j,j]=S_root,j+r for rooted paths (1 for free paths), dp[mask|1<<k,k]+=dp[mask,j]*(S_jk+r) for unused k; sum terminal columns, setting constant 1 for roots and 0 for C. Multiply mask arrays only for disjoint masks. For deletion split each array into masks excluding/including the top bit, expand the displayed formula directly. Seed 817, advance unsigned 32-bit state by state=1664525*state+1013904223 mod 2^32; entries state mod 9 minus 4.

Archive lenses: [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [rank-one ideal reset](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) (shifted independence basis), [finite Fredholm logs](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114). The rank-one denominator is compatible with [Shannon's ordered-run lex compiler](https://github.com/eliottcassidy2000/each-problem/commit/c59a22df807e4a105248bab0cd203d85c8c091c5), but the squarefree ring retains the named nonrepetition constraints. Neither the ordinary Hamilton extremal conjecture nor Chan–Pak is settled here.
