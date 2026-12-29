# Quadratic Weyl vacuum nullcone: sharp four moments, and failure of vacuum Mathieu transfer

Historical source [boxeph S166](https://github.com/eliottcassidy2000/math/commit/1799b7acb3cef042d3f02f7eb8c7c016ddd50cd6) suggests identifying classical Gaussian GMC(2) with a one-oscillator vacuum Mathieu assertion. The classical quadratic read horizon is already sharply 2N+1, with Catalan-many extremizers [archive proof](https://github.com/eliottcassidy2000/math/commit/2d9eafb2b0db050bba8bc9a29d7c92f88b0a09d7), extending [Weil](https://github.com/eliottcassidy2000/each-problem/commit/27eb500e61c38633c915f256fed188243fb900f3). The actual operator version has a DIFFERENT horizon and nullcone.

## Theorem

Over C use the Bargmann representation a=d/dz, a†=z, [a,a†]=1. Set the vacuum functional V(T)=(T1)(0). Every Weyl polynomial of total degree at most two can be expressed uniquely
```
T = gamma a² + alpha a + epsilon a†a + beta a† + delta (a†)² + c .
```
The following are equivalent:
1. V(T^m)=0 for every m>=1.
2. V(T^m)=0 for m=1,2,3,4.
3. c=0, and either alpha=gamma=0 or beta=delta=0.

Four moments are sharp: T=a²+a+a†a+a†−(a†)²/2 has first three moments zero but fourth −6.

## Formal Riccati proof

Work coefficientwise in C[z][[t]]. The unique solution of ∂_t U=TU, U(0,z)=1, is exp(A z²/2+B z+C), with A,B,C∈t C[[t]]. Its formal ODEs follow from differentiating this ansatz:
```
A'=2 gamma A²+2 epsilon A+2 delta
B'=(2 gamma A+epsilon) B+alpha A+beta
C'=gamma(A+B²)+alpha B+c.
```
The vacuum generating series is exp(C). Four vanishing positive moments mean C=O(t^5), so c=0 and C'=O(t^4).

If gamma=0 and alpha=0, the only remaining terms are diagonal or raising. Otherwise gamma=0, alpha≠0 forces B=O(t^4), whence beta=0 by the B' equation at zero, and B''(0)=2 alpha delta=0 gives delta=0. If gamma≠0 and beta=0, C''(0)=2 gamma delta=0 forces delta=0, with only diagonal or lowering terms left.

Suppose gamma beta≠0. Write h=alpha/gamma, R=A+B²+hB. Four moments force R=O(t^4); also B=beta t+O(t²). Substitute A=−B²−hB+R in its equation and the equation for B. Direct expansion gives R'=−P(B)+R J(B,R) for a polynomial J (its exact coefficients are not needed), where
```
P(x)=2 gamma x⁴+4 gamma h x³+3 gamma h² x²
      +(gamma h³+epsilon h−2 beta)x−h beta−2 delta.
```
Thus P(B)=O(t³). Because B has an invertible linear term, the constant, linear and quadratic coefficients of P vanish. The quadratic coefficient forces h=0, but then the linear coefficient is −2 beta, impossible. This completes necessity. Sufficiency follows immediately from literal degree: lowering-only plus epsilon a†a kills 1, and raising-only plus epsilon a†a preserves z C[z] after the first step. No infinite cancellation or analytic convergence assumed.

## Sharp witness and reproducible check

For gamma=alpha=epsilon=beta=1 and delta=−1/2 the polynomial P(x)=3x²+4x³+2x⁴. The residual starts R=−t³+O(t⁴), C=−t⁴/4+O(t⁵); hence V(T^4)=−6. Independent integer replay of powers of 2T:
```python
v=[1]
mom=[]
for m in range(1,7):
    w=[0]*(len(v)+2)
    for j,x in enumerate(v):
        w[j]+=2*j*x
        if j>=1: w[j-1]+=2*j*x
        if j>=2: w[j-2]+=2*j*(j-1)*x
        w[j+1]+=2*x
        w[j+2]-=x
    mom.append(w[0]); v=w
assert mom==[0,0,0,-96,-1344,-1920]
```
The first three moments vanish, the next one does not. This is distinct from the classical two-real-Gaussian horizon five.

## Why the claimed Fock identification cannot be used as stated

For N=a†a, V(N^m)=0 for every m>=1, but V(a N^m a†)=1 for every m. Even a ONE-sided assertion fails for T=N+a†: T^m1 has coefficient of z equal 1 for every m>=1, hence V(aT^m)=1. Thus the kernel of the vacuum functional on the actual Weyl algebra is not a Mathieu subspace, even for quadratic T and fixed degree-one tester. There is no unconditional GMC→this vacuum-Mathieu arrow; the two multiplications differ.

In symmetric (Weyl) ordering with X=a+a†, Y=(a−a†)/i and [X,Y]=2i, the classical Gaussian functional on ordinary commuting x,y of variance 1 is the vacuum functional applied to each Weyl-ordered polynomial. But the Weyl-ordered symbol of N is (x²+y²−2)/4. Its ordinary second moment is 1/4, while V(N²)=0. The missing term is the star-product correction; vacuum functional agreement on one symbol does not preserve powers.

The archived Fock road therefore needs a genuinely restricted invariant class (e.g. strictly raising/lowering without a number operator), or an intertwinement of ordinary and star powers for a precise family of Weyl endomorphism images. This does not disprove JC2/DC1 and is not a general GMC claim.

## Cross-links

- [S166 radial reduction](https://github.com/eliottcassidy2000/math/commit/1799b7acb3cef042d3f02f7eb8c7c016ddd50cd6): replaces the radial telescope by the literal Riccati equations, isolating the misplaced multiplication.
- [All-dimensional Catalan extremizers](https://github.com/eliottcassidy2000/math/commit/2d9eafb2b0db050bba8bc9a29d7c92f88b0a09d7): comparison of sharp genuine finite read budgets.
- [Weyl marked center digit counts](https://github.com/eliottcassidy2000/math/commit/91c0ba58e725fb4da7a9756263f87e097dd9c9eb): analogous coefficientwise obstruction rather than a claim about the full Weyl algebra.
- [Weil's quadratic certificate](https://github.com/eliottcassidy2000/each-problem/commit/27eb500e61c38633c915f256fed188243fb900f3) is the exact classical comparison. Distinguishing the classical product from the operator product is indispensable.
