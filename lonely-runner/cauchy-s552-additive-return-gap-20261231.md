# S552: full sharp measure gap for primitive additive-return triples

Source [S552 adjacent-family theorem](https://github.com/eliottcassidy2000/math/commit/3aa49aaad6cbbe85077835c3b1b0520b7ba04d75) explicitly leaves primitive sums (a,b,a+b) as its next obstruction. Here is an exact all-height formula, including the adjacent result as a special case.

Let a,b positive coprime, a≠b, C=a+b. At any threshold 0<h≤1/3 the simultaneous safe set for a,b,C is the inverse image under t↦(x,y)=({at},{bt}) of two congruent triangles. The lower one is x=h+u,y=h+v, u,v≥0, u+v≤L=1−3h; the upper is its central reflection. On the embedded one-dimensional torus the exact cross-section label is b x−a y∈Z. Bézout proves that each point satisfying this condition has a unique t mod1; along any lifted segment in the triangle x and y increase at speeds a,b.

Put z=(b−a)h. The duration of the segment with label j∈Z is the triangular hat
 f(j)= (L+(j−z)/a)/C for z−aL≤j≤z,
       (L−(j−z)/b)/C for z≤j≤z+bL,
       0 otherwise.
The total safe measure is 2Σ_j f(j). Its continuous integral is L²/2. Its derivative jumps at z−aL,z,z+bL are respectively 1/(aC), −1/(ab),1/(bC). Summing the Fourier series, or the elementary arithmetic progression sums on the two sides of the hat, gives the exact Bernoulli correction
 M_h(a,b)=L² − B2({z−aL})/(aC) + B2({z})/(ab) − B2({z+bL})/(bC),
 where B2(u)=u²−u+1/6 and {·} is fractional part. For the Fourier proof, the m-th nonzero Fourier coefficient of f is −Σ_x jump_x exp(−2πim x)/(4π²m²), and Σ_(m≠0) exp(2πim u)/(4π²m²)=B2({u})/2. The series is absolutely summable, including all knot ties.

## Exact 1/4 specialization
L=1/4, z=(b−a)/4. B2 on quarter residues multiplied by 48 is (8,−1,−4,−1). Hence:

* If a is even and b odd (or swap them), then
 M=1/16+1/(16bC) when a≡0 mod4,
 M=1/16−3/(16bC) when a≡2 mod4.
* If both are odd with a≡b mod4, M=1/16+3/(16ab).
* If both are odd with a≠b mod4, M=1/16−1/(16ab).

The unique zero for distinct positive coprime a,b is {1,2}. Indeed in the even 2 mod4 case the product bC has minimum 3 at (a,b)=(2,1), then next smallest 7 at (6,1), while all b≥3 give bC≥15. All other cases have measure >0. The exact sharp positive minimum among every primitive sum triple is 1/28, attained uniquely by {a,b}={1,6}, i.e. (1,6,7). The opposite-residue odd pair has ab≥3 and M≥1/24, and the positive-correction cases are >1/16. This completely solves the additive-return branch named by the source, not the unrestricted n=4 positive measure gap for triples without an additive relation.

Exact rational endpoint sweep for all 236 coprime 1≤a≤24, a<b≤28 independently matched the formula at h=1/4. No external analytic estimate or unverified finite-to-infinite transition is used.
