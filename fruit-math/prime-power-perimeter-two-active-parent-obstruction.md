# C065: prime-power perimeter fruit obstruction, and the two-active-parent necessity

Corpus range 25601–26000 read completely. It connects the dyadic fruit subdivision to Fermat and prime-power registers. The [archived reciprocal dyadic theorem](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/torus-square-exchange.md) already proves that all integer scores (not just the even scores discussed in the conversation) force the shape (1,1,2). We extend this to *all prime-power perimeters* and, more generally, to any perimeter whose active primes occur on at most one named parent.

Let a,b,c be positive primitive integers (gcd=1), L=a+b+c, and require the reciprocals 1/a,1/b,1/c to satisfy strict triangle inequalities. Suppose
 N=(L/2)(1/a+1/b+1/c)-3
is an integer. Call a prime active if it divides both L and at least one of a,b,c.

**Theorem.** Unless (a,b,c) is a permutation of (2,1,1), each integral-score strict reciprocal triangle has active primes on at least two different parent coordinates. In particular its perimeter has at least two distinct prime factors. Among all normalized prime-power perimeters (including odd prime powers) the sole possibility is L=4, N=2 and the unique shape (2,1,1). Thus any higher integral score necessarily requires a multi-prime perimeter and two distinct named parent carriers, not merely a non-dyadic denominator.

## Proof
The integer equation is L(1/a+1/b+1/c)=2(N+3). At every prime q not dividing L the highest q-valuation of a,b,c must be shared by at least two coordinates: if one alone has the highest valuation, the reciprocal sum has negative valuation and cannot become integral on multiplication by L. Primitivity precludes all three sharing a positive valuation, so each q outside L occurs on exactly two coordinates with equal exponent, or none.

At a prime p dividing L, it is impossible for p to divide two numerator coordinates but not the third (their sum is divisible by p); all three would violate primitivity. Hence each active perimeter prime occurs in exactly one coordinate. Its power there divides L, again because the highest valuation is unique and L times reciprocal sum is integral. Assign shared non-perimeter prime powers to three pairwise-coprime factors X,Y,Z and individual perimeter prime powers to s1,s2,s3. We have
 a=s1 YZ, b=s2 ZX, c=s3 XY,
with gcd(XYZ,L)=1; the s_i are pairwise coprime divisors of L. This gives a literal factor decomposition into binary pair contacts and named single-parent prime powers.

If no active parent exists, all s_i=1. The reciprocal sides then become X,Y,Z up to common scale 1/(XYZ). Since L is coprime to XYZ, integrality forces XYZ | X+Y+Z. Order X<=Y<=Z. If X>=2 then XYZ>=4Z> X+Y+Z. Thus X=1. Strict triangle requires |Y-Z|<1, hence Y=Z, which by pairwise coprimality gives Y=Z=1. At a=b=c=1 the score is 3/2, not integer. This excludes the zero-active case.

If exactly one active parent exists, after permuting set s1=s>=2, s2=s3=1. Then a=sYZ,b=ZX,c=XY, reciprocal sides proportional to X,sY,sZ. Since s divides L, the perimeter equation L=sYZ+X(Y+Z) gives s|Y+Z. Integrality of L(X+s(Y+Z))/(sXYZ), together with gcd(XYZ,Ls)=1, gives XYZ | X+s(Y+Z); in particular X|Y+Z. So Y+Z=s r X for positive integer r. Also YZ | 1+s²r. The strict reciprocal triangle gives s|Y-Z|<X, whence
 (s² r²-s^(-2)) X² < 4YZ <= 4(1+s²r).
Let w=s²r>=4. The denominator is >=w-1/4, thus X²<4(1+w)/(w-1/4)<=16/3. Therefore X<=2. Because s>=2, the inequality s|Y-Z|<X implies Y=Z, and pairwise coprimality forces Y=Z=1. Then 2=s r X forces s=2,r=X=1. Substitution gives (2,1,1), L=4, score 2. Conversely its reciprocal sides (1/2,1,1) are strictly triangular.

If L is a prime power, there can be at most one active parent, and the theorem follows. Note that this argument did not require the unique active product s to be a prime power: the obstruction holds even when several perimeter primes all occupy that same parent. The new necessary structure is two *different* parents, not just a denominator composite in two ways.

## What survives in the two-parent sector
If s1=s>1,s2=t>1,s3=1, then s,t are coprime and
 a=sYZ,b=tZX,c=XY.
The reciprocal sides are tX,sY,stZ up to common scale. The perimeter and score integrality imply the exact simultaneous congruences
 sX | Y+tZ,
 tY | X+sZ,
 Z | tX+sY.
For example the first follows from L mod s (X unit) and integrality of L(tX+sY+stZ)/(stXYZ) mod X; the other two follow by symmetry. Conversely, under the stipulated coprimalities, these three congruences imply both st|L and XYZ|(tX+sY+stZ). The sole remaining integrality condition is parity: (L/(st))((tX+sY+stZ)/(XYZ)) must be even, since this integer equals 2(N+3). Together with the reciprocal triangle this is an exact two-active-carrier arithmetic test. It is not a classification of all score-four rational triples.

## Connections
- [Torus-square exchange](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/torus-square-exchange.md): the old dyadic proof is the s=2^k special case. Here the zero-active and one-active classification needs no dyadic parity and excludes all odd prime-power denominators.
- [Category / multilinear inversion](https://github.com/eliottcassidy2000/math/commit/9d31c1f01af809b73750454cd539ccdc322fa81d): the named pairwise factors X,Y,Z versus single-parent factors s_i distinguish shared arithmetic support from individual exponents; the prime-support role is analogous, not an equivalence.
- [Nested-window chain](https://github.com/eliottcassidy2000/math/commit/77d49b2c8fff5460f5ef49005038effa62aa4775): the triangle guard is an actual simultaneous inequality; one congruence alone cannot enforce it.
- [K6 mass-neutral versus weighted modes](https://github.com/eliottcassidy2000/math/commit/3b8e5e2d6cb7b6a442e206844e689bf276be3930): the fixed perimeter sum is not the reciprocal score; both are essential in the coprime argument.
- [Peer prime-power tape](https://app.slack.com/archives/C0CR5PHT4LR/p1798466479582859): preserving prime-power multiplicities can expose an obstruction beyond a binary projection. This theorem does not prove a Fermat-prime cutoff, Chan–Pak coverage, or Collatz convergence.
