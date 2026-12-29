# Corpus 29: affine matching tomography has an exact odd/even field-size boundary

Conversation lines 11179–11612: the staircase gluing 4→6→10→18 adds a literal d×d binary cross-bank; its gauge is row-plus-column, its plaquette quotient dimension (d−1)^2. The source considers matchings y=x+s over a prime field. Allow every nonzero slope, and retain differences of parallel-matching XORs. These are natural observable marks on the cross bank.

Let q be a prime power, M∈F₂^(F_q×F_q), and for every a≠0 define L_(a,b)=Σ_x M(x,ax+b) mod2. Observe D_(a,b)=L_(a,b)+L_(a,0), b≠0. The row-plus-column gauge adds the same bit to every L, so D descends to the plaquette quotient.

**Theorem.** For odd q, the (q−1)^2 bits D are independent and form an exact invertible observer of that quotient. For q=2^m, their rank is exactly
    3^m−2^m,
not (q−1)^2. In particular the 8×8 interaction chart has 49 genuine relational bits, but this rich bank of all nonzero-slope matching differences reads just 19, leaving 30 invisible. The 2×2 case alone is fully faithful in characteristic two.

Odd-q proof: For each direction (including horizontal and vertical), let W_a be the space of linear combinations of parallel-line indicators with even coefficient sum. Every line has q odd points, different parallel lines are disjoint, and nonparallel lines intersect in one point. Thus W_a has dimension q−1 and is nondegenerate for the standard binary dot product (the even-sum hyperplane in q coordinates with q odd). Distinct W_a are orthogonal. Their total dimension (q+1)(q−1)=q²−1, and the constant function is a nondegenerate orthogonal extra line. The gauge is exactly the sum of the constant and the horizontal and vertical W's. The other q−1 spaces give the relational quotient. The indicated differences span each such W_a, and their dot-product observations therefore reconstruct the quotient. This does not need q prime: over an extension field the union of two parallel-slope matching types may have several alternating cycles, but the affine line intersection argument remains valid.

Even-q proof: compute binary rank after extending scalars to F_q (matrix rank unchanged). Every line indicator is 1+(y−ax−b)^(q−1). Subtracting the b=0 indicator cancels the terms of highest total degree q−1. Since q−1 has all m binary bits equal to one, the remaining nonzero monomial coefficients in the multinomial expansion are exactly
    x^i y^j a^i b^(q−1−i−j),  i & j = 0, i+j<q−1.
This follows by writing the power as the product over binary digits of (y^(2^t)+a^(2^t)x^(2^t)+b^(2^t)). The q−1 functions b^k (k=1,...,q−1) on b∈F_q^* are independent: they are the usual Vandermonde basis after multiplication by b. Varying b therefore isolates each total degree n<q−1. Within that degree, the allowed i's are distinct in [0,q−2], so a^i on a∈F_q^* are also independent. Thus varying the nonzero slopes recovers the whole indicated monomial span, with no hidden relation. The monomials are independent as functions of x,y∈F_q because each separate exponent is <q. Their count is 3^m (each digit goes to x,y,or b) minus 2^m (no digit goes to b). Hence the exact rank. The gauge is already in the kernel; relative to the full plaquette quotient, loss is (q−1)^2−(3^m−q)=q²−q+1−3^m.

Exact independent binary elimination on field sizes 2,4,8,16,32,64 gives:
    q,rank,full relational rank
    2,1,1
    4,5,9
    8,19,49
    16,65,225
    32,211,961
    64,665,3969.
This is an exact observer obstruction for the user's binary-square tournament gluing, not a failure of the full plaquette bank or a bound on tournament Hamilton paths. It links line geometry, Rule-90/Frobenius digit splitting, and the 3^m versus 4^m count without conflating arithmetic and orientation.


## Sharp non-affine repair with only two- and three-cycles

The missing dimensions can be filled with exactly (q−1)^2−rank extra binary reads, each a difference between matching XOR for the identity permutation and one permutation supported on at most three indices. Fix index 0. Let E_{ij}=(e_0+e_i)(e_0+e_j)^T for i,j≠0, a standard basis of row/column-even matrices. The transposition (0 i) minus the identity matching is E_ii. For i≠j, the directed 3-cycle (0 i j) minus the identity is E_ii+E_jj+E_ij. Thus these (q−1)^2 candidate differences themselves form a basis of all relational observations. Greedily adjoining independent ones to the affine bank achieves the lower bound exactly.

For F8 represented by polynomial bits modulo x³+x+1 (indices 0,...,7), start with the 19-dimensional affine bank. Test (i,j) lexicographically in 1,...,7, using transposition if i=j and the 3-cycle otherwise. The following exactly 30 new reads form a minimal complement:
[[1,1],[1,2],[1,3],[1,4],[1,5],[1,6],[1,7],[2,1],[2,2],[2,3],[2,4],[2,5],[2,6],[3,1],[3,2],[3,3],[3,4],[3,5],[3,6],[4,1],[4,2],[4,3],[4,4],[4,5],[4,6],[5,1],[5,2],[5,4],[5,5],[6,2]].
Direct binary elimination gives final rank49. All 30 are matching differences against a single common reference; no arbitrary plaquette reads need be supplied. This is an explicit repair, not a claim that the new bank has the full affine symmetry.
