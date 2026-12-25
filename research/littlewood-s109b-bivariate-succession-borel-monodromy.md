# S109b: exact Borel singularity and entire monodromy register for marked successions

[Archived S109b](https://github.com/eliottcassidy2000/math/commit/565beccad284cb3320fd68ff6934aaea7e7f26d1) guessed an EGF pole plus logarithm from an incorrect all-order Walsh-level formula. Its earliest wrong D_n(2) value is n=8 (49760 instead of 49752). The pole and leading logarithm are nonetheless correct. We can obtain the whole analytic continuation, not just a first asymptotic, and it works for both forward and backward fugacities.

## Exact theorem

Let P_n(x,y) count permutations weighted by x per forward succession and y per reverse succession, P_0=1. Put a=x-1,b=y-1. Define, near z=0,
```
C(z) = z/(1-a z)+z/(1-b z)-z,
h(z) = 1/z - 1/C(z),   (removable at 0),
B(z) = (z/C(z))*exp(h(z)) = sum_{j>=0} b_j z^j.
L(t) = sum_{j>=1} b_j (t-1)^(j-1)/(j-1)!.
```
For every fixed complex x,y the function L is entire. There is an entire function E(t) such that the exponential generating function is exactly
```
F(t) = sum P_n(x,y)t^n/n!
     = b_0/(1-t) - L(t) log(1-t) + E(t)
```
on the branch of log real at t=0, and on its continuation along every path avoiding t=1. In particular b_0=exp(a+b) is never zero, there are no other finite singular points, and the monodromy around 1 counterclockwise is precisely -2 pi i L(t). L can be identically zero (x=y=1), in which case the pole alone remains. Every fixed J gives the all-order factorial asymptotic
```
P_n(x,y)/n! = sum_{j=0}^J b_j/(n)_j + O_J(n^(-J-1)).
```
These formulas hold locally uniformly in the two complex parameters. This is an analytic theorem for permutations, not a new arithmetic tensor-geometry proof.

## Proof by separating the factorial carrier

The forced-bond expansion contracts each coherent directed run of length l into one component. Its weight for l>=2 is a^(l-1)+b^(l-1); the singleton weight is 1. Its value composition is ordered by intervals, and the contracted r components admit r! permutations. Consequently the formal ordinary generating series is A(C(z)), where A(u)=sum_{r>=0}r!u^r. (The ordinary series is generally divergent, so every step until defactorialization is formal.)

Write d=z/C=1-zh. Since C=z/(1-zh), expand the powers:
```
A(C)=d * sum_{r,k>=0}(r+k)! z^(r+k) h(z)^k/k!
    =d * sum_{k>=0}h(z)^k/k! * sum_{l>=k} l! z^l
    =B(z) A(z) + R(z),
R(z)=-d * sum_{k>=1}h(z)^k/k! * sum_{l=0}^{k-1} l! z^l.
```
Despite the nonconvergent A, both B and R are analytic near zero. For R, on a sufficiently small parameter-uniform disk |z|<=r, |h|<=M with rM<1, interchange the absolute sum in l and k. Its l-th term is bounded by l!r^l * exp(M) M^(l+1)/(l+1)!; summing this converges. Hence the Borel transform of R, dividing the n-th coefficient by n!, is entire.

Multiplication by z corresponds to the integration operator I from 0 to t on Borel transforms. Since the Borel transform of A(z) is 1/(1-t), the exact identity becomes
```
F(t)=sum_{j>=0} b_j I^j[1/(1-t)] + Borel(R)(t).
```
For j>=1 integrate the convolution kernel (t-u)^(j-1)/(j-1)! after writing t-u=(t-1)+(1-u). This gives
```
I^j[1/(1-t)] =
 -(t-1)^(j-1)/(j-1)! log(1-t) + Q_j(t),
Q_j(t)=sum_{l=1}^{j-1} binom(j-1,l)(t-1)^(j-1-l)
                     *(1-(1-t)^l)/(l*(j-1)!).
```
Q_1=0. Coefficient bounds |b_j|<=C r^-j and the denominator factorial in Q_j imply that sum b_j Q_j converges uniformly on all compact t sets; thus it is entire. This proves the claimed decomposition without treating the convergent correction as a polynomial or truncating an unsupported high-degree tail. A counterclockwise circle about t=1 adds 2 pi i to log(1-t).

Finally the original formal product gives the exact finite coefficient formula
P_n/n!=sum_{j=0}^n b_j/(n)_j+[z^n]R/n!. For j from J+1 to n/2 the tail is bounded by a geometric series C sum(2/(rn))^j, and j>n/2 contributes at most C n max(1,r^-n)/(n/2)^(floor(n/2)); the R term decays superpolynomially. The stated expansions follow.

## The Hamilton second-moment specialization

At x=2,y=0, a=1,b=-1, C=z(1+z²)/(1-z²), h=2z/(1+z²). Hence
```
B=(1-z²)/(1+z²) * exp(2z/(1+z²))
b_0,...,b_6=1,2,0,-14/3,-16/3,18/5,544/45.
```
The exact logarithm coefficient starts
L(t)=2-(7/3)(t-1)²-(8/9)(t-1)³+ (3/20)(t-1)^4+... .
In particular there is *no linear logarithmic singular term*. The usual normalization W_n=D_n(2)/n!-1 has expansion
2/n -14/(3 n³) -58/(3 n⁴)+... . The exact vanished factorial coordinate b_2=0 explains why the first moment correction's divergent logarithm is followed by a quadratic rather than linear logarithmic term. It is not a cancellation peculiar to the archived wrong grand formula. The factor B is also the formal homogeneous-solution coefficient in A(C)'s differential equation: the exponential carrier is e^(-1/z)B(z)/z. The same entire register reads the discontinuity of its Borel sum.

## Exact replay

Used rational polynomial arithmetic to verify every degree 0..40 of A(C)=B A+R independently of the identity (41 equalities). The first coefficients of D_n(2), starting n=0, are 1, 1, 2, 8, 32, 158, 928, 6350, 49752, 439670, 4327904, 46963358, 556953448. The first 13 b_j as numerator/denominator are 1/1, 2/1, 0/1, -14/3, -16/3, 18/5, 544/45, 178/63, -608/35, -6086/405, 35872/2025, 184234/5775, -899632/93555. Reproduce by truncated convolutions: build C and A(C) as sum r!C^r; compute exp(h) by e_n=(1/n)sum_{k=1}^n k h_k e_(n-k) at h(0)=0; then compute R using its displayed finite truncation, verifying the coefficient equality. The earlier [corrected variance expansion](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) independently matches both n^-3 and n^-4 coefficients. No OEIS submission made.

## Three archival lenses and a peer bridge

- [Defactorialization principle](https://github.com/eliottcassidy2000/math/blob/a7d6649d2171c84d47206ac83418424bd5418532/01-canon/theorems/THM-2040-the-de-factorialization-principle.md): retired into its own NC2-related theorem, but the specific factorial-division idea is a helpful analogy; here it turns the original divergent formal carrier into a meromorphic pole.
- [Faber pole order](https://github.com/eliottcassidy2000/math/blob/a7d6649d2171c84d47206ac83418424bd5418532/01-canon/theorems/THM-2827-uniform-pole-order-faber-nonresonance-atlas-and-double-pole-exclusion.md): the exact pole order is a sharper condition than numerical growth; the singularity type here is explicitly determined.
- [Finite Fredholm logarithm source](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114): a logarithm reads structure left after a leading factor; our entire coefficient recovers all factorial corrections, not simply the leading divergence.
- Hadamard's [iterated strong two-port cover observer](https://app.slack.com/archives/C0CR5PHT4LR/p1798212517392999) isolates successive cover coefficients by a triangular factorial gain. Here those factorials instead form a literal integration ladder and expose the first missing logarithmic coefficient. Can this separation of analytic germ and factorial carrier be applied to his ordinary cover-polynomial transform?
Search across each-problem and support repos did not identify this exact monodromy formula. No claim of unrestricted Hamilton extrema, Collatz, or Gilbreath.
