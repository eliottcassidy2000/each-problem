# Rank25 C=3: positive-named pair degree certificate for strict 8- and 9-name closure

Continues [strict eight-name and degree-two nine-name closure](https://github.com/eliottcassidy2000/each-problem/commit/4c50e294587d0da52c22716a02436e39c534f6de), [all-negative nine-name degree-two closure](https://github.com/eliottcassidy2000/each-problem/commit/efafc36954d33cc389c815f6a8f296fc07187afa) and the literal positive-pair obstruction. Restricted rank25 C=3: named distinct unordered matching supports of size 6 on 12 vertices, m=8 or9. K60 Gram G has diagonal 60 and offdiagonal -10 (near), -3, or +4. Assume maximum near degree<=2. Let d_i be its -10 degree and c_i its +4 degree. For m=9 additionally require c_i<=7 (no all-positive named row). Define

S = sum_i (2-d_i+c_i)(7-c_i).

**If S>63(m-7), the ordinary harmonic price is strictly below one at every off-name cut.** Hence every such chart is excluded by the previously verified strict localization closures (m=8 all degrees and m=9 degree<=2). This is a sufficient certificate on the named degrees, not all positive-pair cases.

Proof. Let A,C be the simple adjacency matrices of -10 and +4 entries. Put H=9I-A+C, so G=7H-3J. H is positive definite by strict diagonal dominance (d+c<=m-1<=8). Set y=H^-1 1, l=min y_i, u=max y_i; u>0 since y^T H y=sum y_i>0. If l<0, at a minimum and maximum row respectively,
1 <= (9-d_min) l + c_min u <= 7l+7u,
1 >= (9-d_max) u + c_max l >= 7u+7l.
The first comparison is strict unless both d_min=2 and c_min=7, which cannot happen because d+c<=8; contradiction. Thus y>=0 (zero allowed). At a maximum row, 9u<=1+2u so u<=1/7. At each row y_i >= (1-c_i/7)/9=(7-c_i)/63 because the negative-near term contributes nonnegative and the positive-neighbor sum is at most c_i u.

Let r=sum y_i. Summing the row equations gives
7r=m-sum_i (2-d_i+c_i)y_i <= m-S/63.
The criterion S>63(m-7) implies r<1. As H y=1, G y=(7-3r)1, so the ordinary exact named price uses x=60y/(7-3r)>=0. At any off-name cut z, each K60(z,name_i)<=4 (the value 60 is reserved to that exact unordered named cut). Therefore its price is <= 4r/(7-3r)<1. Named cuts have price exactly1 by construction. The inherited harmonic surplus identity now gives strict localization; the corresponding physical closures already proved impossible. This proof requires no numerical inverse, selection of a larger face, or assumption of arbitrary pair realizability.

Examples at m=8: if all c_i are in {2,3,4,5} then every term is at least c_i(7-c_i)>=10, hence S>=80>63 even if d_i=2 throughout. More generally any named degree record satisfying the explicit inequality is sufficient. At m=9, if d_i<=1 and c_i∈{2,3,4}, each term is >=15, so S>=135>126; the general condition also covers degree-two charts if enough other rows are sparse in near contacts. A regular +4-degree3 / near-degree0 certificate has S=20m; no claim that every such signed degree record arises from six-sets.

## Sharper iterative certificate

One can replace the coarse y lower bound by a finite rational interval propagation on the actual A,C. Start L^(0)=0, U^(0)=1/7. Update simultaneously
L_i^new=max(L_i, (1+sum_{A-neighbors}L_j-sum_{C-neighbors}U_j)/9),
U_i^new=min(U_i, (1+sum_A U_j-sum_C L_j)/9).
The exact solution is enclosed at every iteration by monotonicity. The untruncated interval width shrinks by at most (m-1)/9<1 in sup norm; truncation cannot enlarge it. Thus for any chart in the stated degree ranges with r<1, this rational interval test eventually certifies sum U<1, without solving linear equations. Equality and r>1 require distinct weak-face or physical arguments. There is no proof of global #151.

Archive transfer: the exact harmonic coefficient is a named degree budget, comparable in form to the Moore branch Gram sidecar and the tournament score-covariance correction; none of those mathematical models are identified.
