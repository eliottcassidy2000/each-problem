# Infinite independent positive-offset valuation species

Archive [S263 converse positive-offset source code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session263_spin_flip_20261111/converse/PROOF.md) and [open question 6](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session263_spin_flip_20261111/OPEN_QUESTIONS.md). The source has six literal independent species; here an inductive fresh-prime certificate gives infinitely many by sparse subselection. No assumption about new Fermat primes.

For m=2^k, k>=1, use source's actual directed cyclic triangle blowup M_m=TT_m→x→y→TT_m, with
```
h_m=2^m+1,
q_m=2·3^m+4·2^m−2,
rho_m=q_m/h_m.
```
Every h_m≡5 mod12, so the Jacobi symbol (3/h_m)=-1 by quadratic reciprocity. Hence some prime p|h_m has (3/p)=-1 and occurs to odd exponent. Such p is not 3. Its order of 2 modulo p is exactly 2m, since 2^m=-1 and m is a power of 2. Therefore p≡1 mod 2m and p≥2m+1.

Modulo p, q_m≡2(3^m−3). If p divided q_m then 3^(m−1)≡1 mod p. But m−1 is odd and the order of a nonsquare 3 modulo p is even (Euler criterion), contradiction. So
`v_p(rho_m) = -v_p(h_m)<0.`
This supplies a negative private candidate at EVERY power-of-two exponent, even for composite Fermat numbers with many factors. It does not require the numerator to be coprime to the whole Fermat number.

**Sparse infinite extension.** Begin with any certified finite independent species bank, in particular the original six. Choose a new power of two m larger than previous m and so large that 2m+1 exceeds every earlier h_i and q_i. Choose p from the preceding Jacobi argument. Then p cannot divide any earlier numerator or denominator, but has negative valuation on this new species. Append this valuation row: lower-left old-column entries are all zero, new diagonal is nonzero. Earlier chosen rows may see the new species but cannot destroy triangular block rank. Iterating yields a countably infinite multiplicatively independent subsequence extending the original six. Choices are effective via finite integer factorization and testing the Legendre symbol, though very large. Equivalently every finite allocation problem can obtain as many independent literal species as requested.

The source's intact ordinal allocation theorem immediately yields for every chosen finite prefix and multiplicities n_i:
```
H=D=P=prod h_i^n_i, W=S=E=0,
U=2P prod rho_i^(n_i-a_i), V=2P prod rho_i^a_i.
```
All choices 0<=a_i<=n_i have identical complete unmarked profiles j³prod Q_j(M_i)^n_i and exactly prod(n_i+1) different signed U−V responses. Balance iff every n_i even and a_i=n_i/2. Full literal source order is 3+sum n_i(m_i+2). This closes the infinite species existence question, not the growth/efficiency of the species, independence of ALL consecutive Fermat species, or the target coverage gate.

Controls: first m=2,4,8,16 use h prime, (3/h)=-1; at m32 its two factors 641,6700417 have respectively (3/p)=-1,+1. At m64 the factor 274177 is +1, while the other 67280421310721 is -1; the source's original certificate remains valid independently. No claims of Fermat primality beyond m16 are used in the proof. A new prime can be chosen by full factorization, not from an unverified database.

Three historical mechanisms: S260 prime-order clone content, S259 paired sum/product prime-square sources, S262 exact ordinal all-slot multiplication. The fresh-order receiver connection is especially close to the fixed-support divisor-order budget: here one prime receiver's order 2m forces separation from all sufficiently small older coordinates. The Jacobi sign gives a genuinely arithmetic witness, not numerological equality or a conjectural fresh-prime assumption.
