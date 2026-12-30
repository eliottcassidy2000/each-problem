# S347 transfer: prime-power toral nullcone and exact finite Cartier compiler

Transfer 726. Historical [Klein S347 / THM-1550](https://github.com/eliottcassidy2000/math/commit/187fcda5bc19f5fcdf871f1643212f2a92b935f4) gives the characteristic-zero small-root-product criterion and retracts a floating convergence test. In the actual characteristic-zero theorem, a two-sided Laurent polynomial cannot be null in all moments ([Duistermaat–van der Kallen](https://webspace.science.uu.nl/~kalle101/powers.pdf)); the earlier [finite exterior determinant](https://github.com/eliottcassidy2000/each-problem/commit/9d8566e6fb4ba287344e69fc5e86a5d089ad3047) gives an explicit one-variable cutoff. Here the new question is genuinely different: which integral Laurent polynomials have every positive CT moment divisible by a prescribed prime power p^h? The previous [Riemann field-characteristic Cartier decision](https://github.com/eliottcassidy2000/each-problem/commit/201b6d56f4a9174010040ee2870708d305784dfd) treats h=1; the following lifts it to all h and arbitrary Laurent rank, including mixed balance rays with cancellation.

## 1. The integral Wiener–Hopf ghost correction

Over any commutative coefficient ring A one can uniquely factor 1−tP(u)=C(t)B_−(t,u)B_+(t,u) in one Laurent variable, with factors equal to 1 at t=0, C scalar, all nonconstant t-coefficients of B_− strictly negative in u, and those of B_+ strictly positive. Construct one t-order at a time: subtract the already determined product coefficient and divide its residual Laurent polynomial into the negative, zero, positive parts. This uses no division by positive integers. Taking the logarithmic derivative t d/dt, with formal inverses, gives

−Σ_{m≥1} CT(P^m)t^m = t C'(t)/C(t).

Indeed the two other logarithmic derivatives have strictly signed supports and zero CT. Over characteristic zero C=ct/U(t), where U is the product of the small roots and c is its nonzero leading coefficient. Thus A(t)=C(t)^−1 is the integral normalized small-root-product observer, defined without selecting roots.

Now over Z/p^h every positive CT is zero **iff** t A'(t)=0, **iff**

[t^n] A(t) ≡0 mod p^(max(0,h−v_p(n))) for each n≥1.

In characteristic p the observer can be any series in t^p compatible with its source; constancy is not forced. For example P=u^-1+u^(p^h−1), U satisfies U=t(1+U^(p^h)), and A=U/t=1+U^(p^h). Modulo p this is nonconstant with first new term at t^(p^h), but all CT moments are multiples of p^h by the two-term carry rule. The first admissible moment p^h is exactly p^h, not divisible by p^(h+1). This is a literal lost Witt digit, not an analytic convergence artefact.

In the previous source's rescaled-root calculation, the absolute branch at ε^k transforms by ζ^(k+1); the relative branch quotient by its own leading root transforms by ζ^k. The normalized product is invariant under ε→ζε, hence only multiples of M survive in its relative coefficients. This precision distinguishes the absolute root and relative observer.

## 2. Finite cutoff modulo p^h for arbitrary Laurent rank

Let P have finite integral Laurent support with Newton polytope B in R^d. If 0 lies outside B, powers have zero CT trivially. If 0 lies in a proper face, restrict the polynomial to the smallest face containing 0; an exposing form shows that every zero exponent sum lies entirely in that face. Work in the relative lattice so 0 lies in relint B. Define

s=p^(h−1), Q=P^s mod p^h,
D=| relint(sB) ∩ Z^d |.

Then either all positive CT moments vanish mod p^h, **or a witness exists at 1≤n<p^(hD)**. More importantly an exact module-closure algorithm decides this using a module with D monomial sites and composition length hD; the cutoff is a consequence rather than a recommended brute force enumeration. For h=1 it specializes to the field-characteristic result.

Proof. Frobenius and lifting give P(u)^(p^h) ≡ P(u^p)^(p^(h−1)) mod p^h, or Q(u)^p=Q(u^p) in the coefficient ring Z/p^h. This follows by raising P^p≡P(u^p) mod p repeatedly to p-th powers, with each step raising the divisibility by at least one. Define the linear Cartier operator C₀(Σa_j u^j)=Σa_(pj)u^j, keeping the coefficients unchanged (the exponent index is a multi-index). It satisfies C₀(R S(u^p))=C₀(R) S(u). For each p-ary digit z, T_z(R)=C₀(R Q^z).

Write n=r+s m, 0≤r<s. Start with R=P^r and read the base-p digits of m from least to most significant. Each step uses
CT(R Q^(z+pm')) = CT(T_z(R) Q^m')
exactly modulo p^h. Final CT is the desired moment. When r>0, P^r is supported inside relint(sB) by strict scaling toward 0. When r=0, 1 is also inside. Each T_z preserves the D-site module V: an exponent x in relint(sB) plus z exponents in sB, divided by p, remains inside relint(sB) by convexity with the remaining p−1−z copies of 0. Cartier retains integer exponents only.

Construct W₀ from the seeds P^r (1≤r<s) and T_z(1) for 1≤z<p, as Z/p^h-linear span. The latter handle the positive m with r=0; leading zero low digits can be removed since T₀(1)=1. Then W_{j+1}=W_j+Σ_z T_z(W_j). All actual positive inputs occur among these states. Every seed and every state word corresponds to some actual positive input exponent (or a linear combination of such states). The finite ring module V has length hD and its zero-CT submodule (the zero-coordinate functional) has length h(D−1). If W₀=0, the decision is immediate. Otherwise each strict inclusion increases composition length by at least one; once stationary, all further states stay there. If all CT tests through depth j=h(D−1) vanish, W_j fits in length h(D−1) and must have stabilized. Inputs used by then are <p^(h−1+h(D−1)+1)=p^(hD) (the additional digit accounts for seeds T_z(1)). Thus all positive CT moments vanish. Contrapositive proves the cutoff.

Use exact finite submodules via Smith normal form on integer lifts together with p^h times the unit basis, or enumerative finite module closure. The arithmetic is primitive recursive in the supplied integer polynomial, p and h. The state dimension grows with scaled polytope, so this is not a polynomial-in-log(p^h) claim.

## 3. Replay and limits

11,200 exact comparisons of digit evaluation against direct polynomial convolution, 20 pseudo-random small Laurent inputs per (p,h) and 80 positive indices each:

```js
const rng=(function(){let s=0x88ccc;return n=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s%n}})();
function conv(a,b,q){let c=new Map;for(let [i,x] of a)for(let[j,y]of b){let v=((c.get(i+j)||0)+x*y)%q;if(v)c.set(i+j,v);else c.delete(i+j)}return c}
function pow(a,n,q){let o=new Map([[0,1]]);for(let i=0;i<n;i++)o=conv(o,a,q);return o}
function read(P,p,h,n){let q=p**h,s=p**(h-1),Q=pow(P,s,q),x=pow(P,n%s,q);n=Math.floor(n/s);let powers=Array.from({length:p},(_,i)=>pow(Q,i,q));while(n){let v=conv(x,powers[n%p],q);x=new Map([...v].filter(([i])=>i%p===0).map(([i,a])=>[i/p,a]));n=Math.floor(n/p)}return x.get(0)||0}
let tests=0;for(let [p,h]of [[2,1],[2,2],[2,3],[3,1],[3,2],[5,1],[5,2]]){let q=p**h;for(let trial=0;trial<20;trial++){let P=new Map;for(let i=-1-rng(2);i<=1+rng(2);i++){let c=rng(q);if(c)P.set(i,c)}let X=new Map([[0,1]]);for(let n=1;n<=80;n++){X=conv(X,P,q);if((X.get(0)||0)!==read(P,p,h,n))throw Error("bad");tests++}}}
console.log({tests}); // 11200
```

The theorem uses exact module lengths, not the statistical replay. In contrast with the [unique-balance-ray valuation graph](https://github.com/eliottcassidy2000/each-problem/commit/fe625e04dc05e26012427f2dc0afcf7f356ac8e6), the present compiler keeps coefficients of the polynomial state and handles cancellations among distinct balance patterns. It returns a decision at each prescribed p^h, not a uniform exact-minimum valuation bound without an outer stopping condition; nor does it imply all moments vanish over Q from one finite prime-power modulus. It is not a general Gaussian, rational cubic or Collatz proof.

## Crosswalk
- [Witt simultaneous nonlinear carry register](https://github.com/eliottcassidy2000/abstract-structures/commit/d6effd0ec45a4c1ba85f68b8e548091255bd7a6c): p-ary multiplication is restored by carrying extra precision, not by treating composition alone as Frobenius.
- [Pascal fixed-path decoder](https://github.com/eliottcassidy2000/math/commit/406255edee44809dfa038c2a3db4865a6f66ff30): the named state dimension controls the finite stopping proof instead of the length of a path alone.
- [Reflected cycle torsion](https://github.com/eliottcassidy2000/math/commit/2deeb61d59c9b5924b7855ba961948a3087d94da): integral composition length matters when a characteristic-zero rank read hides torsion.
- [Cauchy's marked offset compiler and Euler's length-bank extension](https://github.com/eliottcassidy2000/each-problem/commit/81ad0a073d4fe3686b946149d37103bc3d983bc1): different orbit lengths require different offset states; similarly each modulus height here changes the actual scaled support before Cartier reduction. These are precise finite-state analogies, not an equality of the counting problems.
