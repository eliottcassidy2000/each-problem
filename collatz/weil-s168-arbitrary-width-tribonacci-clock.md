# S168: exact arbitrary-width clock spectrum and unconditional stretched-exponential periods

Transfer 539/5415, index 5185, [S168 clock packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session168_computational_structures_20261103/clocks/NOTE.md). This is a specified external linear cellular clock, encoded in a constant path-cover-profile tournament family. It is not an autonomous update of unmarked tournaments, a Collatz reduction, or a universality claim.

Let K=F_27=F_3[alpha], alpha^3=alpha²+alpha+1, ord(alpha)=13. On k sites the archived update Psi=alpha I+S is multiplication by alpha+z in A=K[z]/(z^k-1), with delta seed 1. The archive covers k a power of 3. We now give every width and a growing family with periods larger than any polynomial of k.

## 1. All-width primary spectrum
Write k=e m where e=3^a and 3 does not divide m. Factor z^m-1=prod_i g_i(z) over K into distinct monic irreducibles of degrees f_i. By CRT A is the product of K[z]/g_i^e. On the factor g_0=z+alpha, if it is present, Psi multiplies by z+alpha and is nilpotent. It occurs iff 26|m (equivalently 26|k), because -alpha has exact order 26. This proves the precise invertibility cutoff.

On any other factor define d_i=ord(alpha+z mod g_i) in its residue field K[z]/g_i. If the state has valuation w_i<e, its least period is
d_i * 3^ceil(log_3(e-w_i)).
For zero factor contribution define the period as 1. Proof: d_i is prime to 3 and (alpha+z)^d_i-1 has g_i-adic valuation exactly one, since its derivative d_i(alpha+z)^(d_i-1) is nonzero at every root of g_i. In characteristic 3, raising to a 3^b power multiplies that valuation by 3^b, and any further exponent coprime to 3 leaves it unchanged. The formula follows by multiplication on a state of valuation w_i. On the singular factor, the exact preperiod of a nonzero value of valuation w_0 is e-w_0; that factor then vanishes. Global eventual period is lcm of local periods; global preperiod is the singular length or zero.

The number of fixed points of Psi^N (N>=1), including zero, is exactly
27^( sum_{i nonsingular, d_i|N} f_i min(e,3^v_3(N)) ).
The number of states whose preperiod is <=h and whose eventual period divides N is this count times 27^min(e,h) if singular, and unchanged otherwise. This yields the entire exact period/preperiod distribution by differences and Möbius inversion. In particular at width 26 there are 27^25 periodic states, every other state has preperiod one, and the eventual period divides 26. The delta seed has exact preperiod e if singular and period the lcm of d_i times e over nonsingular factors. For k=1,2,3,4,5,6,7,8,9,10,12 direct finite exact delta replay gives periods 26,26,78,364,106288,78,728,728,234,531440,1092. No finite replay claim for k=11.

## 2. A physical hidden-state family with stretched-exponential period
Choose k=5^b, b>=1. Since 27 has order 4 mod 5 and v_5(27^4-1)=1, binomial lifting gives ord_(5^b)(27)=4*5^(b-1)=d. Therefore the primitive k-th roots form a single Frobenius orbit in the algebraic closure of K, with irreducible cyclotomic factor of degree d. Let zeta be one primitive root and beta=alpha+zeta. For every j coprime to 5, alpha+zeta^j is a Frobenius conjugate of beta, so belongs to the cyclic group <beta>.

Let J=floor(sqrt(d)), and E={1<=j<=J:gcd(j,15)=1}. For every subset I of E form P_I(X)=prod_(j in I)(alpha+X^j). Degrees <=J(J+1)/2<d since d>=4. These polynomials are distinct: after cancelling common factors, take the largest remaining exponent j. Since 3 does not divide j, there exists a root r of exact order 26j with r^j=-alpha. Indeed a primitive (26j)-th root raised to j is a primitive 26th root; choose a primitive exponent by CRT lifting its required exponent mod 26 to a unit mod 26j. No smaller exponent i has r^i=-alpha, since that would imply r^(j-i)=1 contrary to its exact order. Thus the factor for j has a zero not shared by any smaller remaining factor. This proves distinctness.

Evaluation at zeta is injective on polynomials of degree <d by its minimal polynomial, so the 2^|E| distinct products P_I(zeta) all belong to <beta>. As |E|=(8/15)J+O(1), the delta seed's exact period is at least
2^( (8/15)*sqrt(4k/5) - O(1) ).
This is an unconditional exp(Omega(sqrt(k))) lower bound, using no Artin primitive-root conjecture. It is not an exponential-in-k lower bound. The archived ternary compiler uses 3k trits to represent the field states, hence 18k tournament vertices, with identical complete path-cover polynomial (r^6+12r^4+16r²)^(3k) and H=29^(3k). A scheduled state transition flips as many classes as changed coordinates; it is not one intrinsic tournament flip. Strong wrapping adds only a fixed linear factor in order. Stretched-exponential period in a profile fiber does not make the Collatz map computationally universal.

## 3. Connections
- [Marked tournament computation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session168_computational_structures_20261103/turing/NOTE.md): supplied programming and tape marks are not extracted from a Hamilton count.
- [Cayley-Dickson tower](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session168_computational_structures_20261103/tower/STRUCTURE.md): a fixed signed-unit register has exponent four even as its dimension grows; here the spatial cyclotomic factor supplies growing orders.
- [Reversible cellular lifts](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session168_computational_structures_20261103/cellular/NOTE.md): a physical one-bit deck tracks logical returns, not a sufficient intrinsic program.
- Peer [quadratic ideal cubic return](https://github.com/eliottcassidy2000/each-problem/commit/08a3e5817e486f476ec8987a013cfd5b2ec49f08) and S167 cubic ideal count keep primary ring factors. Here the exceptional 26-dividing width is the unique entire nilpotent clock branch.
