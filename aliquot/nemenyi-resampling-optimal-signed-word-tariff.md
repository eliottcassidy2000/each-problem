# Exact signed coefficient tariff for finite divisor resampling words

Source: [S88 divisor conditional projection model](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session88_symmetry_certificates_20261028/README.md). For a declared unitary split N=AB, proper-divisor three-flag weights give two orthogonal averaging projections P,R and common averaging E. On the constants-removed plane their rank-one directions u,v have inner product gamma=sqrt(N/sigma(N)), chosen positive. Write rho=gamma²∈(0,1). The following costs are for the three-flag space, not the enlarged full divisor-coordinate space with extra zero modes.

## Approximation with native positive words
A nonempty reduced word W of length L in P,R (alternating after idempotent deletions) satisfies ||W-E||_op=gamma^(L-1). Each application contributes one inner product between its two unit directions. Thus for tolerance 0<epsilon<1 the exact least native word length is 1+ceil(log epsilon/log gamma). No finite positive word gives equality. In contrast the signed formula can.

## Exact signed recovery cost
Allow real signed linear combinations of nonempty words of lengths at most L, with coefficients summing to one. Price a combination by its negative mass sum max(0,-coefficient) (equivalently half of its l1 excess above one). Then for L>=3 the minimum price of an EXACT representation of E is
```
rho^j/(1-rho^j),     j=floor((L-1)/2).
```
Length 1 or 2 cannot represent E at all. Thus an even extra step contributes no improvement in the optimal signed tariff. For L=3 this is rho/(1-rho)=N/s(N), recovering the original three-step signed filter.

Proof: conjugating by the orthogonal swap of u and v and taking transpose preserve E, the available words and coefficient sums, and cannot increase negative mass under averaging. Work with symmetrized words. On the constants-removed plane, odd length 2a+1 contributes rho^a (uu^T+vv^T)/2. Even length 2a contributes gamma*rho^(a-1)(uv^T+vu^T)/2. The two displayed symmetric matrices are linearly independent: in the bisector/antibisector basis the first has positive eigenvalues on both lines, the second has opposite signs since 0<gamma<1. Therefore odd- and even-word scalar contributions must each vanish separately.

For any scalar bank of positive weights between m and M, where m<M, a zero weighted sum with ordinary coefficient sum A>=0 requires negative mass at least m A/(M-m): the positive mass is A+negative mass and its weighted contribution >=m times that, whereas the negative contribution <= M times its mass. Equality uses the two extremes. If A<0 reverse signs to obtain lower bound M|A|/(M-m). A bank of a single weight can only carry A=0. In our odd bank m/M=rho^j; in the even bank its minimum/maximum ratio is rho^(floor(L/2)-1), no smaller than rho^j. Their ordinary coefficient masses A_odd,A_even add to one, so summing the scalar lower bounds requires total negative mass >=rho^j/(1-rho^j). The same argument with both banks single-weight excludes L<=2.

Attainment: choose W=(PR)^j P of length 2j+1, whose nonconstant restriction is rho^j P. Then
```
E = (W-rho^j P)/(1-rho^j).
```
It has precisely the required negative mass. This proves the signed price, not just existence of a formula. If repeated words are combined, the l1 triangle inequality shows the same lower bound; no hidden savings arise from symmetrization.

## Historical context
The S88 21 example introduces denominator11 (weights1,3,7); the perfect N=6 example costs negative mass one for the shortest exact filter; the N=30 three split realizations share the same real gamma but have different integer denominators. They show why real negative mass and arithmetic height are separate tariffs. Compared with the older Rule90 reset and Gilbreath first-hit boundary, alternating resampling has an exact contraction clock plus a different signed-repair law. These are declared finite projection models, not claims about native aliquot iteration, Jones towers, or a Collatz descent theorem.
