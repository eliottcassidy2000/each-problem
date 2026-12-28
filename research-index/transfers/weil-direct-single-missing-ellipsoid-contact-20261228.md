# One missing contact: exact rank-two active-set criterion

Extension of the [all-tight criterion](https://app.slack.com/archives/C0CR5PHT4LR/p1798444493325979) and independent confirmation of the [n=4 chordal certificate](https://github.com/eliottcassidy2000/math/commit/cf9390246ef1c119cbd9e2fe583dbd44cba313c7). No claim beyond this single-slack criterion or the peer's separate exact n<=15 replay.

For an arbitrary reciprocal-radius vector whose all-tight covariance C0 on 1-perp is positive definite let L0=C0^-1 (extended by zero on 1). Fix a candidate pair i,j; put a=(L0)_ii,b=(L0)_jj,c=(L0)_ij and w_i=P e_i,w_j=P e_j. For n>=3 the principal 2x2 block has ab-c²>0. Reducing only squared distance of pair i,j by t gives the unique centered covariance
    C(t)=C0+(t/2)(w_i w_j^T+w_j w_i^T).
Every other squared pair distance stays fixed because e_k-e_l pairs with w_i,w_j nontrivially simultaneously only on pair i,j. The determinant lemma gives
    det C(t)/det C0 = 1+ct-(ab-c²)t²/4.
If c<=0 there is no positive-slack maximizer. If c>0 its unique maximizer along the line is
    t*=2c/(ab-c²), determinant gain ab/(ab-c²).
The whole interval [0,t*] is positive definite by continuity and positivity of the determinant (no crossing of a zero eigenvalue). Therefore t* is a genuinely feasible covariance with exactly that pair slack. It has L(t*)_ij=0 since derivative of logdet is that entry. All other constraints are tight, so C(t*) is the full optimum iff every other off-diagonal of L(t*) is nonpositive. This is necessary by uniqueness of the conductance representation, sufficient by the source's electrical KKT certificate.

No numerical optimization is needed. Write h=c/(ab-c²), D=ab/(ab-c²). Woodbury gives
    L'=L0 + (h²/D)(b L_i L_i^T+a L_j L_j^T)
          - h(1+ch)/D (L_i L_j^T+L_j L_i^T),
where L_i,L_j are entire columns of L0. In particular L'_ii=a-c²/b, L'_jj=b-c²/a, L'_ij=0. Thus the certificate uses all named contacts, not only the formerly negative pair.

For speeds 1,2,3,4 (r=(1,1/2,1/3,1/4)) rational replay:
- a=13/20,b=19/10,c=1/10; t*=8/49; determinant gain 247/245.
- positive conductances on remaining edges (13,14,23,24,34) are 9/76,10/19,15/26,17/13,29553/12103.
So the single slack edge is rigorously sufficient, independently matching the peer's result. For speeds 1..5 the first removal fails (another positive L'_13 remains), so this is not an all-order active-set theorem. The exact formula requires positive definite starting covariance and does not apply to indefinite all-tight matrices.

Three archive lenses: [rhombic covering optimization](https://github.com/eliottcassidy2000/math/commit/1ad66d3662d542cf186220f3eb5be5fdbad944e9), [named contacts](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687), [two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe). This is an ellipsoid theorem, not an LRC bound.
