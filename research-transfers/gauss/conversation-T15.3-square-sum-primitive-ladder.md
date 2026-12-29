# The 7·3^j square-sum ladder has exact primitive/descendant ledgers
Archive source https://github.com/eliottcassidy2000/math/blob/main/research/collatz-7-21-63-square-sum-zsigmondy-chan-pak-ladder.md. The themes also include Fermat doubling orders, perfect numbers at 6 and 496, Paley quadratic shores, the first four primes and Mazur torsion, and 27/125/16 partitions. Numerical coincidences do not supply an equivalence with Moore-57 or Chan–Pak.

Put N_j=7·3^j, m=(N_j-1)/2, h=m+1. Let C_j count named simple three-edge paths m→u→v→h in the square-sum graph restricted to [1,h], where edge sums are perfect squares of positive roots a,b,c. Thus u=a²-m, v=c²-h, and a²-b²+c²=N_j. Let P_j count those with gcd(a,b,c,3)=1.

## 1. The primitive branch
For j>=1 reduction mod3 gives either all three roots divisible by 3, or b and exactly one of a,c are units. In particular an odd exponent j cannot have a symmetric root word a=c: repeatedly divide both sides of 2a²-b²=N_j by 9 as long as possible (mod3 forces both roots divisible); j odd eventually requires valuation one, impossible. For even j>=2 the symmetric word is unique. Indeed a=3^(j/2)A, b=3^(j/2)B and 2A²-B²=7. The vertex constraints give (m+1)<=a²<=m+h, so 7/2<A²<=7, hence A=2,B=1. The resulting u=(3^j+1)/2, v=(3^j-1)/2 are positive distinct interior vertices, giving the unique symmetric route. At j=0 that word has v=0 and is excluded.

## 2. Scaling and exact recurrence
Scale each root by 3, replacing each vertex w_i (i=0,1,2,3) by 9w_i+(-1)^i·4. Adjacent vertex sums scale by 9, endpoints go to the required consecutive endpoints, and interior vertices remain positive and in range, distinct (opposite-parity collisions would require 9 to divide 8). This maps C_(j-2) injectively into C_j.

For j>=3, every nonprimitive route descends uniquely under the inverse operation. The roots divide by 3, and consecutive vertices have residues 4,5,4,5 mod9. The inverse u',v' satisfy 1<=u'<=h_old and 0<=v'<=m_old. If v'=0 then c'^2=h_old, impossible since h_old=2 mod3 (j-2>=1). If u'=m_old then a'^2=N_old-1=2 mod3, impossible. Same-parity endpoint repeats are excluded by the original simplicity; v'=h_old impossible by the bound. If u'=v' then c'^2=a'^2+1, impossible for positive roots. Hence the inverse is a valid simple confined path. Therefore the exact arithmetic recursion is
C_j=C_(j-2)+P_j, j>=3.
The base j=2 has one route descending to the path 3→1→0→4 at j=0, which was not allowed because of vertex zero. It is a genuine boundary birth, not a primitive root word.

## 3. Reflection and parity
At every j>=2, interchange a and c, equivalently (u,v)→(v+1,u-1). This is an involution on valid routes. u>=2 since u=1 would imply a²=h=2 mod3; v+1 cannot equal m since then c²=N-1=2 mod3. Other endpoint equalities are excluded by original simplicity and bounds. The two new interiors cannot coincide since u-v=2 would imply a²-c²=1 for positive roots. Thus all routes pair except the unique symmetric even-j word. C_j is odd for even j>=2, even for odd j>=1; P_j is even for j>=3. In the primitive sector exactly one outer root is divisible by 3, and the involution exchanges that named shore.

Exact enumerator through j=11 gives C=(0,0,1,0,1,0,1,4,5,24,17,84), P=(0,0,0,0,0,0,0,4,4,20,12,60). For j=7, first odd seed a,b,c=92,74,111 with path 7654→810→4666→7655. Scaling produces a valid odd route for every odd j>=7. Combined with even family and finite absence at j=0,1,3,5, the exact support is even j>=2 or odd j>=7. This refines the archived eventual-odd statement with a primitive/descendant recurrence and a parity invariant.

For replay, enumerate integer a,c with m+1<=a²<=m+h and h+1<=c²<=2h, compute u,v as above; check u+v is square and all four labels distinct. There are no hidden dependencies. All finite counts are independent from the proofs of the recursion and parity. It remains false that the unrefined confined square-sum acceptance equals Chan–Pak acceptance (63 onward), since j=3,5 are missing in the former but present in the latter by ordered joins. No Fermat-prime cutoff follows.
