# Odd pure-cube branch of Erdős 366: exact trace obstruction to a principal cube root

AI-assisted partial result. This refines the [complementary imaginary-quadratic Thue chart](https://github.com/eliottcassidy2000/each-problem/commit/21082a0f8005724b965c3eaf042d0b9a87c26aae), for the specific zero-odd-mark case y=z=1, x odd. It is an all-height conditional obstruction and not a replacement for the existing finite-box verifier.

**Theorem.** If x>1 is odd and x³−1 is powerful, write x³−1=d u² with d positive squarefree, d|u. Then Cl(Q(sqrt(−d))) has nonzero 3-torsion. More precisely, the actual integral ideal B satisfying (1+u sqrt(−d))=B³ is nonprincipal, hence its own class has order exactly three. In particular the entire odd pure-cube row is impossible in class-number-prime-to-3 imaginary quadratic fields, without assuming a bound on x.

Proof: gamma=1+u sqrt(−d) has norm x³ and trace2. The two ideals (gamma), (conjugate gamma) are coprime since any common prime divides 2 and x is odd. Consequently every dividing rational prime is split and only one prime ideal over it divides gamma. Its exponent is a multiple of three, giving an integral ideal B with norm x and (gamma)=B³. Suppose B is principal, B=(g); g is integral, and gamma=epsilon g³ for a unit epsilon.

All units in imaginary quadratic fields apart from d=3 have cube-surjective unit group (orders2 or4). Thus the unit can be absorbed. For d=3, reduction mod 3 supplies the missing actual mark: since d|u, gamma≡1 in O_K/(3), and Norm(g)=x is a unit mod3 because x³≡1 mod3. In that ring write g=s+t sqrt(−3), where s,t lie in F3 (2 is invertible); the second generator squares to zero. The cube is the scalar s³=s≠0. Since gamma is scalar, epsilon must be scalar mod3. Exactly ±1 among the six units of Q(sqrt(−3)) are scalar modulo 3, and both are cubes. So in every case we may take gamma=g³.

Write g=(a+b sqrt(−d))/2 with integers a,b in the actual quadratic-integer parity chart. Because u>0, b≠0. The constraint Tr(g³)=2 becomes
a(a²−3 d b²)=8.
Thus a∈{±1,±2,±4,±8}. The only cases with db² a positive integer are (a,db²)=(-1,3),(-4,6),(8,21). Squarefreeness of d forces |b|=1 in all three. The latter two cases have d=6 or21, hence O_K=Z[sqrt(−d)] and both a,b must be even: impossible. For d=3,a=-1,b=±1 the norm is1, contradicting x>1. This rules out principal B at every height, regardless of whether a finite scan would recognize it.

As a limit on the reduction, 3-torsion alone does not furnish an admissible cube: the class B must be the specific class marked by the split prime factors of x, not just any class of order three. Likewise even x has a split-2 exception and is not addressed here. General low-mark y,z≠1 need the real trace in their marked Thue equation rather than this simple cube factorization.

A small exact replay: enumerate a|8 and positive square divisors of (a²−8/a)/3. The only triples (a,|b|,d) are (-1,1,3),(-4,1,6),(8,1,21) as proved, with legal first triple norm1. This is a finite trace check, not an audit of the full weighted 2^200 box.