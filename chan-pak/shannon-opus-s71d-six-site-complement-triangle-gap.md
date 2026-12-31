# S71d six-site complementary triangle gap, exact structural census

Source [opus S71d](https://github.com/eliottcassidy2000/math/commit/da258ef75e6ba59a434e46806c111bf254f6b87f) explicitly asks why alpha_2=3 is absent at n=6,c_3=8. In a six-site tournament c_3=8 iff three scores are 2 and three are 3, by c_3=binom(6,3)−Σ_v binom(d_v,2) and strict convexity. The exact possible counts of complementary directed-triangle pairs are 1,2,4, with labeled multiplicities 1680,720,240 respectively. This proves the gap without extrapolated lattice geometry.

## Every such board has at least one complementary pair

Pick a directed triangle A indexed cyclically 0,1,2. If remaining B is cyclic we are done. Otherwise B is transitive, ordered b0→b1→b2. Let M_ij=1 for A_i→b_j. Since every score is 2 or3, row sums are 1 or2, column sums belong respectively to {2,3},{1,2},{0,1}. Write f(j) for the unique i with M_(i+2,j)=1,M_(i+1,j)=0 when column j is nonconstant. The mixed partition consisting of A minus i plus b_j and its complement is cyclic on both sides iff i=f(j) and M_(i,k)=1,M_(i,l)=0 at the two remaining columns k<l.

If column0 is full and col2 empty, j=1 works. If column0 full and col2 has one 1 at v, j=1 works unless f(1)=v; then M_(v+1,1)=0 and f(2)=v+1, so j=2 works. The case col0 sum2 and col2 empty is dual (reverse all arcs and reorder). Remains col0 missing one row u, col2 one 1 at v. If u=v, j=1 works unless f(1)=u; then M_(u+2,1)=1 and f(0)=u+2, so j=0 works. If u≠v, the remaining row w has col0=1,col2=0, while row u has col1=1 and row v col1=0 by row margins. Rotate u=0. For v=1, w=2=f(0)=f(2), and whichever value col1 has at w gives j=0 or j=2. For v=2,w=1, f(1)=w, giving j=1. This exhausts the cases.

## Two cyclic shores force a no-two-mutual-pairs rule

Now fix a complementary pair A,B, both cyclic and indexed 0→1→2→0. Every row and column of M has 1 or2 ones. In addition to the pure partition, a mixed cyclic pair indexed by omitted A_i and included B_j is equivalent to the four literal conditions
M_(i+2,j)=1, M_(i+1,j)=0, M_(i,j+1)=1, M_(i,j+2)=0 (indices mod3).
They mean f(j)=i and g(i)=j, with g the unique oriented row descent. Distinct mutual pairs use distinct rows and columns. Rotate labels and choose the first of two matches so they become (0,0),(1,1) or (0,0),(1,2). The latter is impossible: the first forces M_02=0, the second forces M_02=1. In the former the four constraints of (2,2) are already among the first two sets. Thus the number of mixed pairs can be 0,1 or3 but never 2. This gives alpha_2=1,2,4.

## Exact multiplicities

There are 6³ row-nonconstant matrices. Inclusion-exclusion excluding constant columns gives 216−3·54+3·18−6=102.
For prescribed match (0,0), four entries fixed; free entries a=M00,b=M11,c=M12,d=M21,e=M22 satisfy b+c≥1,d+e≤1,b+d≤1,c+e≥1, and a free. If d=1 then b=e=0,c=1; if d=0 then c=1 permits all four b,e, c=0 forces b=e=1. Thus 12 matrices per match, 108 total incidences. A complete 3-match bijection must be cyclic shift i−j constant, three possible shifts, each fixing off-diagonal positions and leaving its three diagonal entries free. So 24 complete matrices, 36 single-match matrices, and 42 no-match matrices. Ten unordered named complementary triples times four choices of cyclic orientations gives 40 times these counts; divide by each board's number of complementary pairs to avoid repetition. Exact multiplicities 40·42=1680,40·36/2=720,40·24/4=240. Exhaustive replay over all 32768 labeled six-site tournaments confirmed the 2640 near-regular boards and these counts.

The archive's "all n≥8 I(-1)<0" cannot literally hold: the ordered join of two strong four-site sole-return tournaments has P(x)=(1+2x)^2, so P(-1)=1, unchanged by arbitrary ordered singleton padding. This does not refute a separately posed restriction to strong boards.

Archive lenses: [named shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [ordered degree-four parity](https://github.com/eliottcassidy2000/math/commit/19cc0b0fe0d6d50f6c9052b61f969e1fb740b4c1), [six-site junctions and two-read Vandermonde](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). The integer gap is a directed complement matching constraint, not a universal rule for larger odd-cycle packings.
