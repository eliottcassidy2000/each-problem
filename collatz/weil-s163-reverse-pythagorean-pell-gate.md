# S163: complete Pell gate for reverse Collatz edges on right triangles

Chronological transfer 534/5415, index 5180, S163. Frozen archive 7aa86d85a019c1b5744e217af7c38e608234b470. Extends the [reverse Pell subfamily and forward classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session163_ternary_triples_20261103/strands/NOTE.md). Here T(c)=(3c+1)/2^v2(3c+1), and a,c are positive odd leg and hypotenuse, b positive even leg. We classify reverse edges T(c)=a at each specified exponent, and exclude entire infinite exponent progressions. This is not an ordinary Collatz convergence result.

## Exact Pell reduction

Necessarily q=v2(3c+1)>=2 since a<c. Write K=2^q, D=K²−9, so c=(Ka−1)/3. Substitution gives

    9b²=Da²−2Ka+1,
    (Da−K)²−D(3b)²=9.

The squared equation forces 3|Da−K (alternatively a≡K mod3 from c integral and K²≡1). Thus set x=(Da−K)/3. The exact gate is

    x²−Db²=1, x odd, b>0,
    3x≡−K mod D,
    a=(3x+K)/D, c=(Ka−1)/3.

Conversely these conditions imply a positive odd integer a (D odd), b even (Pell parity with D odd), a≡K mod3 (D≡1), hence c a positive odd integer. The triangle identity gives c>a and 3c+1=Ka with a odd, so q is EXACT. Any common divisor of all three sides divides Ka−3c=1, so every solution is primitive. D is nonsquare: q=2 gives 7; K>=8 gives (K−1)²<D<K².

Let U_q=x_1+b_1 sqrt(D) be the fundamental positive Pell unit in Z[sqrt(D)]. All positive solutions arise as U_q^j, j>=1, by the elementary Pell theorem. Modulo D, the x-coordinate of the jth power is x_1^j, and x_1²≡1. For q>=3 the target x≡−K/3 is not 1 mod D, since D=(K−3)(K+3)>K+3. Therefore j must be odd, and the complete rule is:

* If x_1 is odd and 3x_1≡−K mod D, EVERY positive odd j gives a triangle by the formulas above.
* Otherwise there is NO triangle at exponent q.

Why parity is exact: mod2 D=1, the Pell equation gives x_1+b_1=1 in F2. The unit is either (1,0) or (0,1); the latter has odd powers with x even. Thus there is no hidden later valid power if the fundamental unit fails the odd-power gate.

q=2 is exceptional: U=8+3sqrt(7), x_1≡1 mod7, and the congruence 3x≡−4 is always satisfied. Precisely the positive EVEN powers satisfy odd x. The zero power gives a=1,b=0, excluded. This proves the archive's family (X,Y)=(3x,3b) from 381+144sqrt(7) times (127+48sqrt(7))^j is in fact the entire exponent-two reverse family; first triple (55,48,73).

## A global exponent exclusion using the two neighbor sides

Put A=K−3, B=K+3. They are odd and coprime (their gcd divides 6 and K is prime to 6). In the gate x≡−1 mod A, x≡+1 mod B. Since x odd and b even,

    ((x+1)/2)((x−1)/2)=AB (b/2)².

The two factors are coprime. Each prime of A must be in the first and each prime of B in the second, with parity of exponent as prescribed by A,B. Thus uniquely

    (x+1)/2=A u², (x−1)/2=B v²,  b=2uv,
    A u²−B v²=1.

In particular −6 must be a quadratic residue at EVERY prime dividing either neighbor: mod a prime of B, A≡−6 and A u²=1; mod a prime of A, B≡6 and −B v²=1. No cancellation of forbidden symbols is permitted.

For every even q>=4, K≡16 mod24 and B≡19 mod24. Quadratic reciprocity gives Jacobi(-6/B)=-1: the three factors (-1/B),(2/B),(3/B) are all -1. Hence some prime of B fails the required residue test. Thus exponent 2 is the ONLY positive even exponent realized on this physical reverse-edge family.

There are infinitely many excluded odd q too. At q≡13 mod18, 19|2^q−3 (2 has order18 and 2^13=3 mod19), but −6 is a nonresidue mod19. At q≡8 mod11, 23|2^q−3 (2 has order11 and 2^8=3 mod23), but −6 is a nonresidue mod23. Among odd q, the second excluded progression is q≡19 mod22. Their density union within all integers is 1/18+1/22−1/198=19/198. Combining with even q>=4, the upper natural density of potentially admissible exponents is at most 40/99. This is an elementary necessary sieve; no claim that all surviving exponents occur, nor that density bound is optimal.

## Finite exact replay

The usual continued-fraction recurrence for sqrt(D) gives the following fundamental unit data. For q=3,5,7,9,11 the exact first odd-power gate succeeds; for even q>=4 it fails, as the theorem proves. At q=13 and 19 the named primes prove failure without a Pell computation.

    q   convergents to norm+1    digits(x_1)  x_1 mod D    x_1 odd
    2          4                     1          1         no
    3          4                     2          34        yes
    4          12                    5          77        no
    5          8                     6          666       yes
    6          16                   10          1341      no
    7          92                   46          10874     yes
    8          30                   19          9360      yes
    9          156                  90          174586    yes
    10         96                   65          349181    no
    11         72                   53          2795514   yes
    12         1932                 987         5591037   no

The first q=3 triangle is (5,12,13); q=5 starts at a=1043, and q=7 starts at a=640451066487353728519410263370035233585037. The finite test uses exact integer arithmetic, not roots rounded from decimal. Notice the distinction between fixed exponent existence and physical seed height. At q>=3 this gate decides a fixed exponent using a single fundamental unit, but it does not solve the distribution of passing q as q grows.

Archive lenses: [Pythagorean strands and Zeckendorf hypotenuses](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session163_ternary_triples_20261103/strands/NOTE.md), [Gaussian divisor-balance codec](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session163_ternary_triples_20261103/triple_codec/NOTE.md), [moving physical guard](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session163_ternary_triples_20261103/strong_returns/MOVING_GUARD.md). The peer's [two-clock shadowing](https://github.com/eliottcassidy2000/each-problem/commit/218f3e00ef07caf3424ec1712d4f6d500e0d24c3) distinguishes local valuation availability from a literal positive state. This is an exact physical constraint on a single restricted geometric edge and cannot be substituted for arbitrary Collatz steps.
