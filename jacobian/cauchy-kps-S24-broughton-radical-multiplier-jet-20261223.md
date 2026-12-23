# KPS Nov11 S24: exact radical and multiplier classification in the Broughton nonnegative-weight chart

Source: [S24 Stein modules](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s24_stein_modules_keller_20261111/README.md), HYP-9668(E'). Priority correction: the next historical session [S25](https://github.com/eliottcassidy2000/math/commit/920a6b615b312a08adbeb24588f2334bc577be9d) already refuted the rank-one Mathieu claim via an Euler field. We recover that known obstruction independently and extend it to an exact nullcone/radical classification in an entire polynomial chart. This does not solve JC(2).

## 1. Full monomial receiver

For k>=2, W=x+x^k y, let M=Im(∂_x-W_x)+Im(∂_y-W_y) on C[x,y]. Write L_k(x^a y^b) for the normalized quotient functional.
The exact formula is
```
L_k(x^a y^b) = (-1)^(a+kb) (k-1)! b! / (k(b+1)-1-a)!,
    if a <= k(b+1)-1, else 0.
```
Indeed the two operator identities require
```
L_k(x^(a+k)y^b)=b L_k(x^a y^(b-1)),
L_k(x^a y^b)=(a-k(b+1)) L_k(x^(a-1)y^b)  (a>=1).
```
These reduce every class to [1]: for b>=1 first reduce [x^k y^b] in the second identity and compare it with b[y^(b-1)] in the first, using the nonzero coefficient at b>=1. The displayed formula also satisfies the x-operator identity at a=0, namely L_k(y^b)+k L_k(x^(k-1)y^(b+1))=0, and both identities at boundary indices. Its value at 1 is 1, so the quotient is exactly rank one and M=ker L_k.
With t=x^k y, this reads L_k(x^j t^b)=(-1)^j (k-1)! b!/(k-1-j)! for j<=k-1 and zero for j>=k. Thus
L_k(W^m)=m! sum_(0<=j<=min(m,k-1))(-1)^j binom(k-1,j)=0 for m>=k-1;
L_k(x^(k-1)W^m)=(-1)^(k-1)(k-1)!m!, nonzero. Taking W^(k-1) gives a literal witness to failure even under the all-positive-powers definition. For k=2 this recovers S25's known [W^m]=0 and [x W^m]=-m![1].

## 2. Exact large-power radical in C[x,t], t=x²y

Now k=2. Set I_k(x) aside and restrict to the genuine subring A=C[x,t] inside C[x,y], the nonnegative weight a-2b sector (this is not all of C[x,y]). Every element has a unique expansion
f=P(t)+x Q(t)+x² R(x,t).
Let F on C[t] be F(t^b)=b!, equivalently the convergent integral over t>=0 with density e^(-t). Then
```
L_2(f^m) = F(P^m)-m F(P^(m-1) Q).
```
We claim exactly the following radical:
- P=0 (arbitrary Q,R); OR
- P is nonconstant, P(0)=0, and Q=P'.
Both give eventual vanishing. First, f^m is divisible by x² for m>=2. Second, integration by parts gives L_2(f^m)=P(0)^m=0 for every m>=1.

Necessity: if P is a nonzero constant, the expression equals P^(m-1)(P-m F(Q)), which cannot vanish for all sufficiently large m. If P is nonconstant, put U=Q-P'. Then L_2(f^m)=P(0)^m-m F(P^(m-1)U). For U !=0, the next lemma gives a superexponential nonzero second term, so eventual vanishing is impossible. Hence U=0, and P(0)=0.

### Factorial-asymptotic lemma, including complex coefficients

Let P=a t^d+c t^(d-1)+... with d>=1,a!=0, and U=b t^r+... with b!=0. As n→∞,
```
F(P^n U) ~ a^n b (dn+r)! exp(c/(da)).
```
Use the gamma probability density t^N e^-t/N! with N=dn+r. On t>=εN the ratios P(t)/(a t^d), U(t)/(b t^r) are uniformly 1+O(1/t), and t/N→1 in probability (mean N+1 and variance N+1). Thus the integrand after normalization converges in probability to exp(c/(da)), and is uniformly bounded on that region. On t<εN, choose K independent of n with |P(t)/a|<=(t+K)^d and |U(t)/b|<=(t+K)^r for all t>=0. The normalized absolute tail is bounded by e^K times the gamma lower-tail probability at εN+K, which tends to zero for any 0<ε<1. This proves the claimed nonzero asymptotic without positivity of the polynomial coefficients or p-adic specialization. The factorial dominates every fixed exponential.

## 3. Exact surviving multiplier algebra

For any nonzero radical f of the second kind (P nonconstant, P(0)=0,Q=P'), write g=A(t)+x B(t)+x² C(x,t) in the same chart. Then
```
L_2(g f^m) = F((A'-B)P^m)
```
for every m>=1, by integration by parts with boundary A(0)P(0)^m=0. The factorial-asymptotic lemma shows that this eventually vanishes iff B=A'. For radical f of the first kind (P=0), every g in this chart is safe.

Hence every weight-zero radical with nonzero P has the SAME exact safe multiplier subalgebra: the Taylor-jet chart g=A(t+x) mod x². Its quotient by x²C[x,t] is C[t]. Radical elements of the second kind are exactly jets of polynomials vanishing at t=0; those of the first kind form xC[x,t]. This union, not a single ideal, explains why codimension-one M and nonzero [1] do not imply Mathieu. The forbidden multiplier is x, since A=0,B=1. The classification is stronger than the S25 single witness, but says nothing yet about Laurent/negative-weight terms in the full polynomial ring.

## 4. Verification and structural bridges

14,994 exact rational monomial operator checks at k=2..8, a=0..50,b=0..20; 518 exact binomial-power and marked-power checks at k=2..8,m=k-1..40; 1,984 exact integer Taylor-jet identities using P=a t+b t²+c t³ with coefficients -2..2 (nonzero P) and m=1..8. All formulas also have the all-order proofs above.
The [old S24 rank-one question](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/hypotheses/HYP-9668-gaussian-ladder-for-keller-pairs-between-gmc2-and-jc2.md), [archived factorial floor detection](https://github.com/eliottcassidy2000/math/blob/6a260a51019e7e752b9c2d384da2309929dd863f/01-canon/theorems/THM-1790-the-emp-floor-detection-depth-at-least-degree-plus-one.md), and S267's homogeneous Gaussian sector meet the signed endpoint cancellation of S249. Peer Hadamard's [integral ghost budget](https://github.com/eliottcassidy2000/each-problem/commit/c0d3a0aba30c1bdb0cc90ae03506055664721024) has the same structural distinction: retaining a truncated jet can preserve all continuation information in a stated sector, but one lost coordinate can change the global answer. Here the entire nonnegative-weight sector is controlled by two jet coefficients; negative-weight coordinates remain unrestricted. No Jacobian or universal Mathieu claim.
