# Paley spectral radix: three unavoidable seven-cycles under full cyclic digit symmetry

Transfer of archived [S71w](https://github.com/eliottcassidy2000/math/commit/505b00052776c0f9d0b82e14b70c114e2aef8465), 2026-12-29. The archive correctly observes that a nonconstant Paley eigenvalue has squared norm (p+1)/4, uniquely 2 at p=7. The equality with the odd-cycle evaluation point does not itself explain OCF. Here it has a literal new arithmetic interpretation, with a symmetry obstruction inspired by the Collatz/Langton ant transient-versus-cycle question and Fermat's [weighted reset-law work](https://github.com/eliottcassidy2000/each-problem/commit/a4275a004a90995d847e948c5672a6f95f8f9cdd). No ordinary Collatz conclusion is claimed.

## 1. Exact unramified radix layers of every doubly regular tournament

Let A be the adjacency of a doubly regular tournament of order n=4m-1, m>=2, and let L={x in Z^n: sum x_i=0}. Put B=A^T. Common outneighbor counts give AA^T=mI+(m-1)J, while A+B=J-I. Restrict to L to obtain AB=mI and A+B=-I, hence A^2+A+mI=0. In particular both operators have complex conjugate eigenvalues alpha=(-1+sqrt(1-4m))/2, beta=conj(alpha), each repeated r=(n-1)/2 times by reality. Thus |det A|=|det B|=m^r on L.

For each t>=1, A^t and B^t are comaximal as commuting endomorphisms over the integers: expand (-A-B)^(2t-1)=I, every term belonging to one of the two power ideals. Hence A^t L+B^t L=L and A^t L intersection B^t L=A^tB^t L=m^tL. For the intersection, if x=A^t u=B^t v and I=P A^t+Q B^t in the commuting ring, then x=A^tB^t(Pv+Qu). Chinese remainder yields
```
L/m^t L = L/A^t L direct-sum L/B^t L.
```
Each summand is a direct summand of a free (Z/m^t)-module and hence free over every local prime-power factor (elementary local basis lifting). Its order is m^(tr), because of the determinant. Its local free rank is therefore r at every prime dividing m. Thus **L/A^t L is (Z/m^t)^r, exactly** (and likewise B). The Smith form of A^t on L consists of r units and r entries m^t. This is not a critical-group assertion for A's Laplacian.

Any complete digit set D for L/A L supplies a unique finite depth-t address modulo A^t L: iterate x -> A^{-1}(x-d(x)), where d(x) is the representative. Every list of t digits occurs, by building x=sum A^j d_j. This yields m^(tr) addresses with a real inverse on the finite quotient. It does NOT force termination on actual integer vectors.

## 2. A terminating scalar radix (and a symmetry-broken Paley7 radix)

For alpha^2+alpha+m=0, the order Z[alpha] has a canonical base-alpha expansion with digits 0,...,m-1. Direct proof, without invoking a general canonical-number-system theorem: write z=a+b alpha, q=floor(a/m), d=a-mq. The quotient (z-d)/alpha=(b-q)-q alpha. Its complex modulus contracts with additive error at most m-1:
```
|z_next| <= (|z|+m-1)/sqrt(m).
```
Thus all integer-pair orbits eventually enter a finite bounded set, and are eventually periodic. Along a periodic orbit with quotients q_i, the literal recurrence is q_(i+2)=floor(-(q_i+q_(i+1))/m). If not identically zero, it has positive maximum P and negative minimum -N (a sequence of only one sign would force the opposite sign). Then P<=floor(2N/m)<=N and N<=ceil(2P/m)<=P. Equality P=N>0 is impossible for m>2. For m=2, achieving q_(i+2)=P requires two successive q's equal -P; two consecutive -P's are themselves impossible, because following one -P and any q<=P gives a nonnegative next quotient. Hence only the zero cycle, and all pairs terminate. The expansion is unique since its first digit is the unique residue modulo alpha, followed by the same argument.

In Paley7 with QR={1,2,4} and coordinate convention (Ax)_i=sum_(s in QR)x_(i+s mod 7), put f_i=e_i-e_6. The six columns f0,Af0,f1,Af1,f2,Af2 in the first-six-coordinate basis of L form the matrix
```
1  0  0  1  0  1
0  0  1  0  0  1
0 -1  0 -1  1 -1
0  1  0  0  0  0
0 -1  0  0  0 -1
0  0  0 -1  0  0
```
with determinant +1 by expansion. Since A^2+A+2I=0, these are three independent integer alpha-radix rails. The eight digits sum_(i=0)^2 eps_i f_i, eps_i in {0,1}, therefore give termination for every vector of L. The marked f_i basis is not cyclic-equivariant.

## 3. Universal obstruction to keeping full cyclic symmetry

Define R by (Rx)_i=x_(i-1 mod 7); R^7=I and sum_(j=0)^6 R^j=0 on L. The physical Paley matrix is A=R^(-1)+R^(-2)+R^(-4). Hence
```
I-AR = -R^4(I+R^2).
```
On L the factor I+U for U=R^2 is integrally invertible: (I+U)(U+U^3+U^5)=U+...+U^6=-I. So I-AR is unimodular. By conjugating with the coordinate multipliers by 2 and 4, I-AR^j is unimodular for j=1,2,4.

Now let D be ANY translation-equivariant choice of digit representatives for L/A L: R(D)=D. Its zero digit must be 0, the unique R-fixed vector of L. For any nonzero d in D and each j=1,2,4 define the actual integer vector
```
x_j=(I-AR^j)^(-1)d.
```
It exists integrally and is nonzero. Its residue modulo AL selects exactly d and its radix quotient is R^j x_j. Equivariance propagates this at every step. Since R has order seven and no nonzero R-fixed vector, the result is an exact period-seven orbit. Those three orbits for distinct j are disjoint, since every point of such an orbit determines D(x)=R^j x and distinct rotations cannot agree on a nonzero point. Thus **every fully translation-equivariant digit choice has at least three genuine nonzero cycles of length seven**. This is not a finite-prefix artifact. In particular there is no cyclic-symmetry-preserving canonical terminating radix of this type despite strict linear contraction and finite digit addresses.

## 4. Sharpness for the shortest natural cyclic digits

Choose D={0} union {e_i-e_(i+1): i mod 7}. To test a residue x mod AL use (A+I)x mod 2; this is exact since A^{-1}=-(A+I)/2. The eight digit keys in order are
```
0000000,0101110,0010111,1001011,1100101,1110010,0111001,1011100.
```
All distinct, so these are representatives. Each nonzero digit has norm sqrt(2), the smallest possible lattice norm. A^T A=2I on L, and quotient norm <= (norm(x)+sqrt(2))/sqrt(2), strictly smaller outside radius 2+sqrt(2), with squared radius 6+4sqrt(2)<12. The ball of squared norm <=11 is invariant by the same bound and integral squared norms. Every orbit enters it (strict decrease of integer squared norm outside it). Enumerate it by the first six coordinates in [-3,3] and the seventh equal to minus their sum, keeping norm squared <=11. The 2,535 vectors give exactly four cycles: zero and the three forced seven-cycles. One representative of each nonzero cycle is
```
(1,0,0,-1,0,0,0)
(0,-1,0,1,-1,0,1)
(-1,0,1,-1,1,-1,1)
```
The full cycles are their cyclic shifts, with transition shift respectively 2,1,4 (can read directly from coordinates; direction refers to the R convention above). The three nonzero periods attain the universal lower bound. This is a concrete nontermination regime in a contracting, finite-digit radix, and breaking cyclic equivariance as in Section 2 restores termination. Ordinary Collatz cannot inherit either conclusion without an actual transition-preserving map.

## 5. Controls and provenance

295,829 exact scalar pairs checked, all m=2..30 and a,b=-50..50, including reconstruction by Horner multiplication by alpha; max expansion length 17. Checked A^2+A+mI=mJ on every matrix entry (70,407 checks) for all primes p=7,11,19,23,31,43,47,59,67,71,79,83,103,107,127. Exact Bareiss determinants of I-AR^j on L in order j=0..6: 64,1,1,29,1,29,29. The cyclic-digit cycle census can be reproduced by the seven-bit key and the displayed exact quotient, following the 2,535 ball states until repetition. The terminating basis has determinant 1, independent of spectral approximations.

Archive readings:
* [S71w](https://github.com/eliottcassidy2000/math/commit/505b00052776c0f9d0b82e14b70c114e2aef8465), actual euler_identity_S71w.py: spectral norm is correct; support-only odd-cycle enumeration still misses multiplicity as audited in S71v. The claims that d^2=0 implies H2=0, or that free finite involution implies a nontrivial topological line bundle, do not follow. For example a chain complex with one Z in degree 2 and zero differentials has H2=Z while d^2=0. This result uses the actual integer adjacency identity, not a proposed equivalence of Euler identity and OCF.
* [Ramified complementary Paley prism rail Gram](https://github.com/eliottcassidy2000/math/commit/d60f31a92291de4a863c8c07cbb0ebdd5b706268): a different Laplacian setting where named rail products reduce Smith layers. Here the two conjugate adjacency rails are comaximal, which supplies exact splitting instead of an unresolved Gram.
* [Calibrated Paley27 Smith marks](https://github.com/eliottcassidy2000/math/commit/2b495e4ac3e6a5cadaea6284e6f083b64473b09d): physical named marks can support exact observer distance. The current three binary rails need a basis mark and deliberately break the cyclic symmetry.
* [Marked Cayley dyadic precision](https://github.com/eliottcassidy2000/math/commit/6d39d533ac8c022c98596783a25b3aeb8a6065d1): real contraction/range reduction and integral bit retention differ. Here we obtain exact radix quotient sizes and actual nonzero cycles despite norm contraction, making the firewall literal.

Next: characterize other doubly regular tournaments with unimodular I-AQ for a named automorphism Q. This supplies a universal equivariant-digit obstruction whenever Q has no fixed nonzero vectors. In contrast a non-equivariant canonical number system can terminate. Explore which physical extra register is minimal to lift the cyclic symmetry, not a claim of Turing completeness.
