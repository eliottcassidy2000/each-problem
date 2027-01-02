# S79 Fibonacci-Petersen period: an exact inverse Pisano conductor, 874 moduli at period 120

Source [fibonacci_petersen_bridge.py](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/fibonacci_petersen_bridge.py), 14,667 characters fully read. Its numerical pi(30)=120=|Aut(Petersen)| is correct, but a cyclic return is not a symmetric-group action. The inverse period problem has an exact conductor law.

Let Q=[[1,1],[1,0]] and pi(m) be its order modulo m (pi(1)=1). For h>=1 put
    D(h)=gcd(F_h,F_(h+1)-1).
Since Q^h has entries F_(h+1),F_h,F_h,F_(h-1), and F_(h-1)=F_(h+1)-F_h,
    pi(m)|h  iff m|D(h).
The conductor simplifies completely:
    D(h)=F_(h/2) if h=0 mod4,
         L_(h/2) if h=2 mod4,
         2 if h odd and 3|h,
         1 if h odd and 3 does not divide h.

Proof: For h=2n, F_(2n)=F_n L_n and F_(2n+1)=F_(n+1)L_n-(-1)^n. If n odd, subtract1 and take gcd to get L_n, using gcd(F_n,F_(n+1))=1. If n even, Cassini yields F_(2n+1)-1=F_n(F_(n+1)+2F_n). The gcd of L_n=2F_(n+1)-F_n and F_(n+1)+2F_n divides 5 from the determinant of this coefficient pair and the consecutive Fibonacci gcd. But Lucas numbers mod5 are 2,1,3,4 periodically, never zero. Thus the gcd is1 and D(2n)=F_n. For odd h and Q^h=I mod m, determinants give m|2; Q mod2 has order3.

Consequently for every h there is an exact formula for the number of positive integer moduli with period exactly h:
    N(h)=sum_(d|h) mu(h/d) tau(D(d)).
It is a finite divisor calculation, not a period scan. Every even h>=6 occurs: for h>=12, put n=h/2>=6; F_n>L_floor(n/2) (for j>=3, F_(2j)>=F_(j+3)>F_(j+1)+F_(j-1)). Every proper divisor d of h satisfies d<=h/2, so D(d)<=max(2,L_floor(n/2))<D(h). Hence pi(D(h)) cannot be a proper divisor of h. The small h=6,8,10 have conductors 4,3,11 with periods 6,8,10. Alongside 1 and3 these are exactly the possible period lengths, since h=2 or4 has D=1 and odd h only permits modulus1 or2.

## Exact order 120 rather than a unique numeral

D(120)=F_60=1548008755920=2^4*3^2*5*11*31*41*61*2521.
There are 960 divisors. Proper maximal period divisors are 60,40,24, with conductor divisors counts 64,16,15. Their three pairwise intersections have periods dividing20,12,8, with counts4,4,2, and the triple intersection count1. Hence
    N(120)=960-64-16-15+4+4+2-1=874.
Exact enumeration of the 960 divisors and 120-step recurrence gives histogram:
    1:1, 3:1, 6:1, 8:1, 10:1, 12:1, 20:2, 24:10, 30:8, 40:11, 60:49, 120:874.
The least modulus of period120 is indeed30, and the greatest is F_60 itself. No prime-size extrapolation is involved. The modulo-30 period is a C120 torsor; S5 has no element of order120 and cannot furnish this time-shift action. This tells precisely what the earlier graph/Lie comparison does and does not preserve.

Other source cautions: the quartic reciprocal substitution repeats the unequal-coefficient mistake already corrected in the [Petersen transfer](https://github.com/eliottcassidy2000/each-problem/commit/098a80fada14840f58d75e1f3edcb391d35251b8); the H4 exponent product is 6061, not a multiple of30; and a naive simultaneous Galois embedding of 120 unit icosians is not itself a proof of 240 E8 roots. A cyclic conductor is a concrete arithmetic register, but no automorphic or number conjecture follows.

S79 partial source progress: two of ten scripts fully read. Cursor not advanced.
