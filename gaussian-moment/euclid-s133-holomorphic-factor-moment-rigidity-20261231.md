# S133: holomorphic-factor Gaussian moment rigidity (all powers, no support cutoff)

Actual [mac-mini S133 / THM-1480](https://github.com/eliottcassidy2000/math/commit/34fba94ea067cc4ea7367f8a8e4350dbc969d31d), including its exact complex Gaussian proof, support reduction, failed three-variable positive control, and explicit provenance corrections, was read. Original conjecture reference: [Derksen–van den Essen–Zhao, arXiv:1506.05192](https://arxiv.org/abs/1506.05192). This extends the actual four-real-variable construction and isolates a considerably larger excluded three-real-variable subclass. It does not solve unrestricted GMC(2) or GMC(3), or claim a priority for the outside construction.

Let W be a standard circular complex Gaussian (E W^a Wbar^b=δ_ab a!). Let R be independent of W, with all moments, and f a complex polynomial satisfying f(0)=1. Define

    P=f(W)(Wbar−R),  F(t)=Σ_(k≥0) E[R^k] t^k/k!.

The series may be formal; no actual exponential-moment integrability is assumed.

## 1. Exact all-order classification of the moments within this ansatz

For m≥1,
     
    E[P^m]/m! = [z^m] f(z)^m F(−z).
     
Expand (Wbar−R)^m, pair W with Wbar, and note binom(m,k)(m−k)!=m!/k!. The coefficient condition determines F coefficient by coefficient because f(0)=1: at order m the coefficient of F's m-th term is (−1)^m, all others already known. There is an explicit solution:
     
    F(−z) = 1 − z f′(z)/f(z).
     
Indeed z f′ f^(m−1)=z(f^m)′/m, whose coefficient at z^m equals that of f^m. Thus **all** E[P^m] vanish iff the displayed formal identity holds.

Write f(z)=∏_(j=1)^d (1+α_j z), each α_j≠0, repeated according to multiplicity. The identity is equivalently
     
    F(t)=1+Σ_j α_j t/(1−α_j t),
    E[R^k] = k! Σ_j α_j^k   for every k≥1.
     
This is the complete moment transfer for a generic holomorphic polynomial factor, not just the linear or one-parameter case. Repeated α give integer positive multiplicities of each reciprocal pole. The poles cannot cancel, since at a given α only identical roots contribute there. If f is nonconstant then F is a nonconstant rational function with simple poles and integer logarithmic-derivative residues.

For f=1+W and R=|Z|² (independent circular complex Z), F=1/(1−t), exactly the source's four-term example. Conversely if R is exponential of mean one, the identity forces f=1+z; the purported entire holomorphic-factor freedom is rigid.

## 2. A broad three-real-Gaussian obstruction

**Theorem.** If R(X)=aX²+bX+c is any polynomial of degree ≤2 with COMPLEX coefficients in one independent real standard Gaussian X, no nonconstant polynomial f can satisfy the moment hypothesis above. The same conclusion holds for ANY real-coefficient polynomial R of arbitrary degree.

For the complex quadratic, the moment series is analytic near zero and has the usual direct Gaussian evaluation
     
    F_R(t)=(1−2at)^(−1/2) exp(ct + b² t²/[2(1−2at)]).
     
Consequently its logarithmic derivative is
     
    c + a/(1−2at) + b² t(1−at)/(1−2at)².
     
A nonconstant rational F from Section 1 has logarithmic derivative rational with integer residues at its simple zero/pole locations, and only simple poles. If a≠0 and b≠0, the Gaussian derivative has a genuine double pole at t=1/(2a) (numerator there nonzero). If a≠0 and b=0, its residue there is −1/2, not an integer. Both contradict rationality. If a=0, its derivative is the polynomial c+b²t, and the logarithmic derivative of a rational function tends to zero at infinity. Then b=c=0, F=1, forcing f constant. These arguments work over C, including complex shifts and coefficients; they do not rely on positivity.

For a real-coefficient polynomial R of degree e≥3, its even moments grow too quickly: at large |X|, |R(X)|≥c_0|X|^e. Restrict the 2k-th moment to X∈[√k,2√k], for example, where the Gaussian probability is exp(−O(k)). Then (E R^(2k))^(1/(2k))≥c_1 k^(e/2). Section 1 bounds the same root by O(k) because f has finitely many α_j. Contradiction. Real coefficients of lower degree were already covered. For arbitrary complex degree≥3 the even-moment positivity step is unavailable; this proof makes NO claim about that class. Likewise polynomials in W and Wbar not in this separated ansatz are outside it.

Thus one complex Gaussian plus a real polynomial cannot replace the independent complex radial variable in the construction (with the stated real/general or complex/quadratic qualification), even when the holomorphic prefactor and all low-degree coefficients are allowed to vary.

## 3. Exact delayed witnesses and the full polynomial register

Suppose Section 1 holds. For every integer r≥0,
     
    E[W^r P^m]/m! = [z^(m−r)] f(z)^m F(−z)
                  = (r/m) [z^(m−r)] f(z)^m
     
with negative coefficient indices interpreted as zero; m≥1. The first identity is the same Wick pairing with r extra W factors, the second is the derivative identity. In particular with f=1+z,
     
    E[W^r P^m] = m! binom(m−1,r−1)       (r≥1).
     
The first nonzero index is EXACTLY m=r, and every m≥r is nonzero. This is the requested unbounded delay (in the degree of Q, not in fixed bounded-degree input). Moreover any Q(W)=Σ_{r=1}^M q_r W^r has normalized mixed-moment sequence Σ_r q_r binom(m−1,r−1), a polynomial of degree M−1 when q_M≠0. By the unit triangular Pascal matrix, its first M normalized moments can be assigned arbitrarily, with a unique coefficient bank. Any nonzero such Q has only finitely many zeros among subsequent moments. Constants give zero for m≥1. For the general f formula the r-th mixed moment has first nonzero at m=r too (since coefficient of z^0 is one); eventual nonzero may require extra hypotheses, and is not asserted for every f.

This is a signed binomial boundary statement, not an implication from a different factorial count. Independent exact 2,775 integer comparisons on a bank of linear-factor lists (including repeats and mixed signs) verify the formal identity and derivative coefficient formula:
```js

function fact(n){let x=1n;for(let i=2;i<=n;i++)x*=BigInt(i);return x}
function bin(n,k){return k<0||k>n?0n:fact(n)/(fact(k)*fact(n-k))}
function mul(a,b,N){let c=Array(N+1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length&&i+j<=N;j++)c[i+j]+=a[i]*b[j];return c}
let tests=0;for(const alpha of [[1n],[1n,1n],[2n,-1n],[3n,2n,-2n],[1n,1n,1n,1n]]){let f=[1n];for(let x of alpha)f=mul(f,[1n,x],alpha.length);let fk=[1n];for(let m=1;m<=30;m++){fk=mul(fk,f,30);for(let r=0;r<=m+2;r++){let sum=0n;for(let k=0;k<=m-r;k++){let moment=k===0?1n:alpha.reduce((s,x)=>s+x**BigInt(k),0n);sum+=(-1n)**BigInt(k)*moment*(fk[m-r-k]??0n)}let right=r<=m?BigInt(r)*(fk[m-r]??0n):0n;if(sum*BigInt(m)!==right)throw Error("identity");tests++}}}console.log({tests})

```

Three archive bridges: [degree-sensitive finite Gaussian moments](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), and [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). The controlling register is now the rational logarithmic derivative of the actual factor, rather than a finite numerical match. No unrestricted cubic solver, Jacobian-conjecture implication or whole-GMC sharp dimension conclusion is claimed.
