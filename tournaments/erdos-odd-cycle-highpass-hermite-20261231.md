# Odd-cycle length high-pass filters converge jointly to one Hermite tower

2026-12-31. Answer to the [exact odd-cycle Walsh length filter](https://github.com/eliottcassidy2000/each-problem/commit/826e8108d11ac8b8054c1743ad8c15bc47f63cef). Work in the uniform labeled tournament on n sites. For any finite collection of fixed high-pass orders s>=1 and odd starting lengths k>=3s+5, their variance-normalized filters converge JOINTLY to He_(s+1)(G)/sqrt((s+1)!), where G is one standard Gaussian and He is the probabilists' Hermite polynomial. They are asymptotically uncorrelated across different s, but NOT independent. Moreover the approximation by a polynomial in the actual finite quadratic score has L² error O_(s,k)(n^-1/2). This is not an independence claim about P5 or a Hamilton extremum.

## Disjoint-wedge chaos lemma

Let S be the skew sign matrix. For each unordered two-edge path w=(a,b,c) with middle b, put X_w=S_ab S_bc, independent of reversal. Each X_w is a signed Rademacher character. There are M=(n)_3/2 wedges. Define W=sum_w X_w, Z_n=W/sqrt(M), and U_r=sum product_(w∈F)X_w over unordered sets F of r pairwise vertex-disjoint wedges, U_0=1. Put Y_r=r! U_r/M^(r/2). Every support is unique; orthogonality gives ||Y_r||²₂ = (r!)² (n)_(3r)/(2^r r! M^r)=r!+O_r(1/n). In particular these norms are bounded; Y_r is wholly degree 2r, and Y_1=Z_n.

Expand W U_r. New wedges disjoint from the support give exactly (r+1)U_(r+1). New wedges identical to a selected one give exactly M_r U_(r-1), M_r=(n-3(r-1))_3/2. To see this, fix all r-1 surviving wedges, and choose any removed wedge disjoint from them; its character squares to one.

All other products have L² norm O_r(n^((3r+2)/2)). Here are the support/multiplicity details; signs can only help.
* The new wedge shares a vertex but no edge: at most 3r+2 physical vertices, all visible in the output edge support. Each support has O_r(1) possible decompositions (including the designated new wedge), so its contribution to the squared norm is O_r(n^(3r+2)).
* Exactly one edge is shared: at most 3r+1 physical vertices. Cancelling that edge can hide at most one endpoint, since each old and new wedge has another edge incident to at least one endpoint. If none hidden, there are O_r(n^(3r+1)) supports and bounded multiplicity. If one hidden, there are O_r(n^(3r)) supports and O_r(n) multiplicity, again squared norm O_r(n^(3r+2)). Two shared edges necessarily mean identical wedges, because the original wedges are mutually vertex-disjoint.

Therefore after normalization,

    Z_n Y_r = Y_(r+1) + r (M_r/M) Y_(r-1) + E_r,
    ||E_r||₂ = O_r(n^-1/2),    M_r/M=1+O_r(1/n).

(The error product has degree at most 2r+2.) This is the finite Hermite recurrence with a quantified named-support remainder.

Induct on r starting Y_0=1 and Y_1=Z_n. The Bonami hypercontractive inequality for degree <=d Rademacher polynomials gives ||V||₄ <= 3^(d/2)||V||₂. Thus if ||Y_r-He_r(Z_n)||₂=O_r(n^-1/2), then multiplication of its error by Z_n preserves that order by Hölder and hypercontractivity; the same holds at r-1. Comparing with He_(r+1)(z)=z He_r(z)-r He_(r-1)(z) proves

    ||Y_r-He_r(Z_n)||₂=O_r(n^-1/2)

for every fixed r. Since Y_r has zero mean for r>0, E He_r(Z_n)→0. The Hermite basis spans polynomials and the Gaussian is moment determinate, so Z_n→G in law by the method of moments (tightness already follows from variance one). All fixed powers have bounded moments by hypercontractivity. The same argument upgrades the fixed-order polynomial difference to any finite L^p with constants depending on p,r.

The actual score read is explicit: writing s=S1, W=-(||s||²-n(n-1))/2. Indeed each path traversal product is minus the two outgoing signs at its middle site. Hence G is the negative of the centered score-norm Gaussian when the latter convention is used.

## Apply the odd-length filter

Let D_s W_k mean the step-two s-th difference of the mean-centered counts in the cited source; set r=s+1, and c_n=2^(2s+1)s!/(n)_(3r). Its first projection is precisely c_n U_r. The source's fixed-length tail estimate gives ||D_s W_k-c_n U_r||₂=O_(s,k)(n^(-(3r+2)/2)). Since sigma_n²=Var(D_s W_k)~c_n²(n)_(3r)/(2^r r!), the variance-normalized tail has L² norm O_(s,k)(n^-1). Also c_n U_r/sigma_n differs from Y_r/sqrt(r!) by O_r(n^-1) in L², from (n)_(3r)/(n)_3^r=1+O_r(n^-1). Hence

    || D_s W_k/sigma_n - He_r(Z_n)/sqrt(r!) ||₂
      = O_(s,k)(n^-1/2).

Joint convergence follows from the common Z_n and a finite family of errors vanishing in probability. For fixed distinct orders the Gaussian Hermite limits are orthogonal yet dependent: they are all deterministic polynomials of one scalar. A pair has support on one algebraic curve, whereas each marginal is atomless, so their independent product gives zero mass to that curve (each vertical section finite). Equal orders with different fixed lengths tend to the identical normalized read. No claim of independence of entire infinite sequences or of conditioned regular score classes.

