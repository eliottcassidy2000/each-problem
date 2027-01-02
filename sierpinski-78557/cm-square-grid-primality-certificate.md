# A CM square-grid primality certificate on the Sierpiński norm ray

2027-01-02. A new certificate route complementary to the peer's [principal-genus theta coefficient test](https://app.slack.com/archives/C0CR5PHT4LR/p1798850166909899), and our two-sevenths multiplicative-order criterion. The five actual prime witnesses are still unknown. This method retains two named independent torsion axes, not just an elliptic point count.

## Elementary verification theorem

Let N>1 be odd, and E: y^2=x^3+a x+b a Weierstrass equation modulo N with gcd(4a^3+27b^2,N)=1. Suppose two verified points P,Q have

[2^ell]P=[2^ell]Q=O,

and their top two-torsion points P0=[2^(ell-1)]P, Q0=[2^(ell-1)]Q are affine and have distinct x-coordinates modulo EVERY prime divisor of N. It suffices to check the projective denominators of the two top points and their x-coordinate difference are units modulo N, with all group-law computations performed by formulas valid upon reduction (any failed inverse gives a factor or requires another chart).

Then each reduction E(F_p), p|N, contains (Z/2^ell)^2. Indeed the top points reduce to distinct nonzero 2-torsion, hence independent. A hypothetical nontrivial relation between P,Q at level 2^ell can be multiplied by a power of two, reducing it to a nonzero relation between their independent top points. Thus #E(F_p)>=4^ell. By the Hasse bound #E(F_p)<=(sqrt(p)+1)^2. If

4^ell > (N^(1/4)+1)^2,

N cannot be composite, since a least prime factor of a composite N is <=sqrt(N). This is an unconditional certificate; the curve and two points can be supplied by any method.

## Why this certificate EXISTS if a dyadic norm candidate is prime

Write N=1+D*4^m with D=k for even n=2m and D=2k for odd n=2m+1. All five k are squarefree and >3, so use the maximal order O in Q(sqrt(-D)), whose fixed discriminant is -D or -4D. If N is prime, pi=1+2^m sqrt(-D) is an algebraic integer of norm N and trace 2. The ordinary CM existence theorem gives an elliptic curve over F_N with endomorphism ring O and Frobenius pi (or choose the sign by quadratic twist; conjugating pi does not matter). This is the standard norm equation 4N=2^2-v^2 disc(O), as in [Sutherland's CM construction, Lecture 22](https://math.mit.edu/classes/18.783/2015/LectureNotes22.pdf) and [Accelerating the CM method](https://arxiv.org/abs/1009.1082). The discrimination is fixed by k and parity, not the enormous exponent. N is coprime to the discriminant and trace.

Crucially Frobenius minus identity is divisible by 2^m in the actual maximal endomorphism ring:

pi-1 = [2^m] sqrt(-D).

Therefore every geometric point of E[2^m] is fixed by Frobenius, so the entire square grid E[2^m] = (Z/2^m)^2 is rational over F_N. Any basis of the smaller E[2^ell], ell<=m, supplies the two-generator certificate above. For the remaining five multipliers, D<=135214. At m>=11, 4^m>16D+1 implies 4^m>4 sqrt(N)>=(N^(1/4)+1)^2, so the Hasse threshold is satisfied. More economically, ell roughly n/4+(log_2 k)/4 suffices instead of m roughly n/2.

Thus for every sufficiently large candidate in the five sequences,
N is prime iff it admits this verified two-generator elliptic grid.
This is a literal independent alternative to Proth and theta coefficient tests. The implication from grid to prime uses no CM assumption or unproved hypothesis.

## Witness production if working over a prime candidate

The CM curve has #E(F_N)=N-1=k*2^n. For even n, the 2-Sylow subgroup is exactly E[2^m]; multiplying a random point by k uniformly projects to it. For odd n, it has order 2^(2m+1) and contains E[2^m] with index two. Multiplying by odd k and keeping points killed by 2^m conditions to a uniform grid (acceptance 1/2). The top-two-torsion read of a uniform grid point has four equally likely values, and two independent reads are obtained with probability 3/8. Reduce to the chosen ell by further doubling. These statements concern sampling in a known prime field; working modulo untested N still requires a safe computation and certificate or a failed-inverse factor.

The source's fixed class polynomials can in principle be precomputed for the five D choices. However constructing a root and points over N with millions of digits may be much more expensive than optimized Proth; no search acceleration is asserted. The next useful experiment would compare actual CM/root cost and certificate verification rather than assuming this geometry solves prime existence.

## Small literal checks

Direct finite-field group-law replay (enumerating the curve points, then exact doubling):
* N=449=1+7*4^3: E:y^2=x^3+6x+4, #E=448. P=(0,447), Q=(51,302); [4]P=(427,0), [4]Q=(34,0), [8]P=[8]Q=O.
* N=641=1+10*4^3: E:y^2=x^3+x+68, #E=640. P=(48,494), Q=(67,369); [4]P=(637,0), [4]Q=(368,0), [8]P=[8]Q=O.

In both cases 64>(N^(1/4)+1)^2, so these are actual primality certificates using the square grid. They illustrate the arithmetic geometry only; neither is a surviving Sierpiński candidate.

No claim of an actual prime for a remaining multiplier, no prime-existence theorem, and no claim that the subgroup test is a faster generic primality algorithm than Proth.
