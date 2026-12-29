# Transfer 930 / S422: the entire first-cancellation root spectrum of equally spaced trinomials

Source: [S422, THM-1705](https://github.com/eliottcassidy2000/math/commit/3b810ca734f7718a872e06816421778414ddf503). Read the literal broadcast. Its positive common-ray observation is correct for a support admitting a balanced representation. Its proposed uniform k-1-level test was explicitly still a general target, not justified by a dimension count. The immediately following [S423](https://github.com/eliottcassidy2000/math/commit/b436291201fa1aba092c9fb1c745e4cbe5cbb02f) **already refutes** the cyclotomic first-cancellation conjecture, including the example {-3,1,5}. Credit that refutation, not a novel claim here. This transfer gives a uniform spectral description and limiting root law for the equally spaced family, and an all-size exact two-level test on one genuine tunable subfamily.

## 1. The maximal coherent-phase chart

For a finite charge set A⊂Z with both signs, write c_a=r_a exp(i theta_a), r_a>0. A sufficient condition for every attainable CT(F^m) to be a nonzero constant times exp(i m phi) is theta_a=phi+a psi mod 2pi. This is the common-ray locus after rotating the variable, not merely the common ray of coefficients.

It is exactly the locus on which all coefficient products belonging to any fixed balanced representation level have the same phase. Indeed any integer vector l satisfying sum l_a=sum a l_a=0 is a difference of two nonnegative balanced vectors of equal degree: add sufficiently many copies of a strictly positive integer balanced vector (which exists because both signs occur). Thus coherence forces exp(i sum l_a theta_a)=1 for the entire kernel of the integer two-row matrix [1;a]. By Smith normal form, its annihilator in the coefficient-phase torus is the image of the transpose torus map, precisely the stated affine phase condition. Conversely the displayed phases make every balanced product coherent immediately. This is a characterization of exact coherence, not of the whole nonvanishing locus. A single-sector approximate version: after such a gauge, if all individual phase errors lie within an interval of width less than pi/m, every balanced degree-m product lies inside an open halfplane, hence no CT cancellation is possible.

## 2. First cancellation is a Jacobi matrix, not a cyclotomic set

Consider the support (-r, m-r, 2m-r) with 1<=r<m, gcd(r,m)=1. After a nonzero complex scale and a nonzero variable scale, normalize the two endpoints to one:

    F(z) = z^(-r) (1+b z^m+z^(2m)).

Balanced degrees are multiples of m, and level m is attainable. The first CT is

    Q_r(b) = [w^r](1+b w+w²)^m
           = sum_j binom(m,j) binom(m-j,r-2j) b^(r-2j).

Replace b=iB, and define P_j(B)=i^(-j) [w^j](1+iB w+w²)^m = [t^j](1+B t-t²)^m. Differentiating the generating polynomial gives the exact recurrence (P_0=1, P_1=mB):

    j P_j = (m-j+1) B P_(j-1) - (2m-j+2) P_(j-2).

For j<=m the leading coefficient is binom(m,j)>0. Monic normalization gives

    p_j = B p_(j-1) - a_j² p_(j-2),
    a_j²=(2m-j+2)(j-1)/((m-j+1)(m-j+2)), 2<=j<=m.

Thus p_r is the characteristic polynomial of a real symmetric tridiagonal r-by-r matrix, diagonal zero and off-diagonal a_2,...,a_r, all positive. Its eigenvalues are simple: the first coordinate determines all other eigenvector coordinates by the recurrence and no eigenvector has first coordinate zero. They alternate under sign, and successive sizes interlace strictly. Hence ALL normalized first-cancellation b-roots are simple and purely imaginary, with a zero only when r is odd. The only possible nonzero roots of unity are +i and -i; at most one of the floor(r/2) nonzero pairs can be cyclotomic. In particular at r>=4 there is at least one genuinely noncyclotomic pair, no matter how large the charge gaps are. The gauge leaves the |b| value unchanged up to the harmless sign ambiguity.

The root spectrum is a named finite matrix rather than a dimension heuristic. This construction concerns only AP trinomials and their first level; it does not show the m and 2m polynomials are coprime for every charge pattern.

## 3. An explicit limiting cancellation-radius density

Let r/m -> lambda with 0<lambda<1, and let mu_m be the empirical law of B=-i b across the r roots (including zero when present). Write a(t)=sqrt(t(2-t))/(1-t), 0<=t<=lambda. The off-diagonals converge uniformly to a(j/m) on this range, with uniform boundedness. For each fixed l the normalized trace of the 2l-th matrix power is a sum of return walks on the line of length 2l. Away from O(l) ends, there are binom(2l,l) walks and every step weight differs uniformly by o(1) from the starting a(t). Odd traces vanish. Riemann sums give

    lim int B^(2l) d mu_m = binom(2l,l) /lambda * int_0^lambda a(t)^(2l) dt.

This is the law obtained by averaging the arcsine probability laws on [-2a(t),2a(t)] for uniformly chosen t∈[0,lambda]. All supports are uniformly bounded and polynomials are dense among continuous functions there, so the moment identity proves weak convergence. Evaluating the density integral by u=1-t yields

    f_lambda(B) = sqrt(4-(4+B²)(1-lambda)²)/(pi lambda (4+B²)),
    |B|<=2 sqrt((1-lambda)^(-2)-1),

and zero outside. In particular the limiting second moment is 2lambda/(1-lambda). The largest |B| converges to the positive endpoint: upper bound by the maximum row sum, lower bound by a block whose length tends to infinity but is o(m) near j=r, using a sine-vector Rayleigh quotient for nearly constant positive off-diagonals.

Even when r/m->1, in particular the coprime diagonal r=m-1, the empirical measure converges to the **Cauchy density 2/(pi(4+B²))**. Truncate to j<=floor((1-epsilon)m), apply the compact law at 1-epsilon, and use Cauchy interlacing: distribution functions of the truncated and full matrices differ by at most O(epsilon)+o(1). Let epsilon->0, where the displayed densities converge pointwise to the Cauchy density of total mass one. This is a limiting measure of cancellation amplitudes, not of tournament spectra or of the inverse Jacobian map. It shows why a unit-circle-only description misses almost the entire family.

## 4. Exact two-level closure for the r=3 rail

For fixed r=3, all m>=4 coprime to 3:

    CT(F^m) = binom(m,3) b³ + m(m-1)b.
    CT(F^m)=0, b!=0 iff b²=-6/(m-2).

This gives two nonunit tunings except m=8 (where b=±i). At a tuned point the next coefficient is

    CT(F^(2m)) = [w^6](1+bw+w²)^(2m)
        = 2m(m-1)(2m-1)(23m²-47m+20)/(15(m-2)²) > 0.

Proof: from the four possible j=0,1,2,3 terms substitute b²=-6/(m-2) and simplify. For m>=4 the quadratic is positive. This is a genuine exact all-m two-level certificate on that rail, with actual amplitude, not just the archive's finite S423 resultant table. At m=4 it recovers the already-recorded b²=-3 example (the next CT is 1008).

## 5. Exact finite replay

All 1,829 coefficient recurrences m=2..60, 1<=r<=m, and 38 eligible m for the second-level formula checked in exact arithmetic:

```python
from math import comb,gcd
from fractions import Fraction as F
for m in range(2,61):
 P0={0:1};P1={1:m}
 for r in range(1,m+1):
  if r==1:P=P1
  else:
   P={}
   for e,v in P1.items():P[e+1]=P.get(e+1,0)+(m-r+1)*v
   for e,v in P0.items():P[e]=P.get(e,0)-(2*m-r+2)*v
   assert all(v%r==0 for v in P.values())
   P={e:v//r for e,v in P.items()}
   P0,P1=P1,P
  assert P=={r-2*j:(-1)**j*comb(m,j)*comb(m-j,r-2*j) for j in range(r//2+1)}
 if m>=4 and gcd(m,3)==1:
  b2=F(-6,m-2)
  ct=sum(comb(2*m,j)*comb(2*m-j,6-2*j)*b2**(3-j) for j in range(4))
  assert ct==F(2*m*(m-1)*(2*m-1)*(23*m*m-47*m+20),15*(m-2)**2)>0
```

## Archive and seminar cross-links

- [S423's off-circle refutation](https://github.com/eliottcassidy2000/math/commit/b436291201fa1aba092c9fb1c745e4cbe5cbb02f) is the direct predecessor: replaces unweighted cyclotomy with actual multinomials. The Jacobi matrix now describes all of the first-level AP roots and makes the noncyclotomic split uniform.
- [Klein's radial-degree detection jump](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033) warns that a finite support-specific lemma must not be extrapolated to unbounded Gaussian radial degree.
- [S67e coherent spectral amplification](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3) likewise separates a literal local matrix spectrum from nonlinear tournament-count amplification. The first-moment Jacobi spectrum controls tunings exactly, not the entire infinite moment sequence.
- [Shannon's Paley head/socle refinement](https://github.com/eliottcassidy2000/each-problem/commit/918dd436115f06d470c7772344667a7c91a1699f) is a useful contrasting finite spectral register: retaining the ordered module structure goes beyond the histogram. Here an especially worthwhile next test is the exact spectral relation of the m and 2m Jacobi truncations, to settle more than the r=3 two-level rail. Neither the archive's unrestricted k-1 bound nor general Gaussian moment vanishing is asserted from the new result.
