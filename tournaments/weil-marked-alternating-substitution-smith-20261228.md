# Exact alternating discriminant group under repeated-child substitution

**Proved** for any nonsingular integral alternating child matrix and any integral skew quotient. Extends [S96's self-join and marked port theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session96_sha_pairing_growth_20261029/tournaments/PAIRING_GROWTH_MODES.md). No claim of a Tate–Shafarevich realization or finiteness proof.

Let M be a nonsingular integral skew-symmetric matrix of size 2m, e a marked integral column, S any integral skew-symmetric matrix on t blocks. The repeated identical child construction has

    K=I_t tensor M + S tensor ee^t.

For tournament S,M and e the all-ones column this is the literal lexicographic repeated-child skew matrix. The finite group has perfect alternating discriminant pairing given by its inverse.

## 1. Exact reduction to two-block marked joins

Put M into its integral alternating elementary-divisor normal form (pairs d_i J_2, d_i>0). In each pair use an SL_2(Z) change of basis so the transformed column has coordinates (w_i,0), w_i the gcd of its two entries. This preserves the form. Reorder all first coordinates before all second coordinates, and put D=diag(d_i), w=(w_i).

Then K is integrally congruent to

    [ S tensor ww^t    I_t tensor D ]
    [ -I_t tensor D          0     ].

Now choose a unimodular U giving U^t S U=directsum c_j J_2 plus z zero lines, using integral alternating elementary divisors (allowing singular S). Transform the first-coordinate shore by U tensor I_m and the second by U^(-t) tensor I_m. The cross block stays I tensor D; the first block becomes the canonical S tensor ww^t. Thus the exact paired discriminant object is the orthogonal sum of z copies of G(M) and one two-block join for each c_j, with cross port coefficient c_j. Reorder the latter's shores as (x_1,y_2) and (y_1,x_2), and change the sign on y_2 if needed. Its congruent matrix is

    [0       B_c ]
    [-B_c^t  0   ],     B_c=[D  c ww^t; 0  D].

So each invariant factor of B_c occurs twice, with the natural hyperbolic linking pairing. These are integral congruences, not spectral equivalences over Q.

## 2. Closed determinantal divisors and splitting criterion

Let d-list denote the multiset (d_1,...,d_m,d_1,...,d_m), keeping the two copies named. The kth determinantal divisor Delta_k(B_c) is the gcd of:

* every product of k named entries of this list;
* every |c w_i w_j| times every product of k-1 entries with the first-copy i and second-copy j excluded.

Omit impossible products; zero is harmless in gcd. Delta_0=1, and the invariant factors are Delta_k/Delta_(k-1). In particular at a prime p one can replace products and gcd by sums and minima of valuations, taking k-1 smallest eligible valuations for the second case.

Proof: a minor with equal row and column sets is triangular and has the first type of determinant. For row/column sets mismatching in exactly one index, a nonzero determinant requires the row-only index i in the first copy and column-only index j in the second; choose all other diagonal entries, giving the second type. With two or more mismatches, the only connections between mismatched rows and columns lie in the rank-one upper-right block, so the determinant vanishes. More explicitly in each determinant expansion any nontrivial permutation must assign a first-block row to a second-block column; rows/columns common to the same block must use equal diagonal indices when present. The number of cross assignments is exactly the number of unmatched first-block rows, and their subdeterminant of cww^t is zero if at least two. This exhausts all minors, so the determinantal-divisor assertion follows.

**Sharp split criterion.** The two-block join has the paired group G(M) orthogonally doubled iff

    gcd(d_i,d_j) divides c w_i w_j      for every i,j.

Equivalently it suffices to check d_i | c w_i^2 for every i. To prove sufficiency of the first condition, every upper-right entry is in the ideal (d_i,d_j). Write it as a corresponding integer linear combination and eliminate it by adding the matching first-block column and second-block row to the second-block column and first-block row, respectively. These independent block triangular operations do not change either diagonal block or introduce other upper-right entries. Equivalence of B to diagonal D,D gives an integral congruence of the hyperbolic block (use inverse-transpose row/column changes on opposite shores).

Necessity: if for some p its valuation is less than min(v_p(d_i),v_p(d_j))=a, let k be one more than the number of named d-list entries with valuation <a. Use all those entries in the cross minor. The excluded entries have valuation >=a. This gives a kth minor with valuation strictly less than the kth determinantal divisor of diagonal D,D, so even the abstract underlying groups differ. For equivalence with the diagonal test, apply the inequalities v_p(c)+2v_p(w_i)>=v_p(d_i) and the same for j, add and divide by two, obtaining the condition for every pair; the converse includes i=j.

In particular the previous sufficient criterion e=0 in G(M) was stronger than necessary. E.g. the abstract child M=p^2 J_2, e=(p,0) has nonzero named port in its discriminant group but still gives an orthogonally split self join. This is an alternating-lattice example; no assertion that this specific marked pair is realized by an actual tournament.

## 3. Iterated ordered joins: exponent does not grow with t

For an ordered join of t copies, the outer skew matrix of the transitive tournament is congruent to floor(t/2) copies of J_2 with one zero line iff t is odd. Indeed every even transitive order has Pfaffian 1 (expand along first row and sum alternating signs), and the same elementary divisor argument gives all unit blocks, with the odd order having a nonsingular principal minor of size t−1. Thus every repeated ordered join is an orthogonal sum of floor(t/2) copies of the same two-block joined group and, if t odd, one original. It is not the direct tth power of the original unless the port-square test passes.

There is also an exact exponent identity directly in the native coordinates, applicable to any actual outer tournament S with t>=2. Put A=M^-1 and q=Ae. Since e^t A e=0, the square of (S tensor Aee^t) vanishes, giving

    K^-1=I_t tensor A + S tensor qq^t.

If d=exp G(M) and d_e=order of [e] in G(M), then

    exp G(K)=lcm(d,d_e^2)

because the least positive denominator of A is d and that of qq^t is d_e^2 (prime by prime, square an entry of q having maximal denominator valuation). Every outer tournament has an off-diagonal sign ±1, so both denominators actually occur, with no possible inter-block cancellation. This exponent remains the same no matter how many copies t>=2 are joined or substituted. This formula is about the inner child held fixed, not iteration replacing the child by its previous join and changing its port.

## 4. Independent exact controls

For 144 matrices B_c of sizes 2,4,6 (diagonals and port coordinates drawn from {0,1,2,3,5,9,15,45} as appropriate and c in {0,1,3,5}), computed all 47,856 square minors by exact Bareiss determinants and compared their gcds with the displayed formula. All matched. The proofs above apply to arbitrary sizes and to arbitrary positive elementary divisors, not just these examples.

AI-assisted mathematical research. The pairing remains alternating on the odd-order discriminant groups of actual even tournaments. None of these algebraic transports creates or controls the missing 2-primary characteristic defect of a general Cassels–Tate pairing.
