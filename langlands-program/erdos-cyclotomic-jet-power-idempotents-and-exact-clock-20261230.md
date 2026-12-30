# Cyclotomic jet power operators: exact idempotent atlas and principal-unit clock

Inputs: [muaddiberrant M0002 actual manuscript](https://github.com/muaddiberrant/math/blob/751ff9bbb098aeb6866fcf6d207427de4ccf09f4/preprints/smith-forms-and-frobenius-lifts-for-cyclotomic-jets-2026-12-28/build/main.tex), especially sections 2–5 (local intersection rings, binomial minors, power maps). The linked [Weissman compact-induction roadmap](https://github.com/MartyWeissman/compact-induction-theorem/blob/b6864af6d2e85b08da536c91810216cee663d4c4/CI-history.md), v82–101, separates the abstract central-idempotent system from the actual support on V, and floating from purification. I read the roadmap; the draft PDF was not accessible via the web reader. This is an independent finite integral operator theorem inspired by that distinction, NOT verification of the compact-induction argument.

## 1. Main finite theorem

For squarefree N>1 and common thickness n>=1 let M=M_n(N) be the cokernel of the cyclotomic Chinese remainder map from the source. Its power endomorphisms psi_m obey psi_m psi_l=psi_ml. The source proves the power map's image is isomorphic to M_n(N/gcd(N,m)), and its local q-primary additive group is
```
H_(q,n)=Z_q[X]/((X^(N/q)-1)^n, Phi_q(X^(N/q))^n).
```
Let u=X^(N/q)-1 and T=X/(1+u)^(1/(N/q)). Then T^(N/q)=1 and
H_(q,n)=Z_q[C_(N/q)] ⊗ R,
where R=Z_q[u]/(u^n, Phi_q(1+u)^n). This coordinate choice is the source's tensor decomposition before its further y change.

For q not dividing m, psi_m on this local presentation is exactly substitution T↦T^m, u↦(1+u)^m−1. Indeed the difference map uses the two complementary products of cyclotomic factors with q absent/present; both components are preserved under pullback since q∤m, and their difference commutes with the substitution. The T relation follows from uniqueness of the (N/q)-th root near 1 because N/q is a q-adic unit. For q|m the source power-map theorem gives psi_m=0 on H_(q,n).

Define t_q(n) by the order of 1+u in the finite ring R, namely q^(t_q(n)). Precise clock calculation below. For q∤m, the jet map on R is a ring automorphism: modulo q it is a substitution with invertible linear term on a truncated polynomial ring; Nakayama gives surjectivity of the endomorphism of the finite q-primary ring, hence bijective. Therefore
```
psi_m^2=psi_m on H_(q,n)
 iff  m²≡m mod (N/q)  and  m≡1 mod q^(t_q(n)).
```
Necessity for the group-ring factor from distinct basis monomials T^m and T^(m²) over nonzero R; for the jet factor from invertibility, so an idempotent must be identity. The identity on R is equivalent to (1+u)^(m−1)=1. Sufficiency is immediate.

For every prime p|N choose positive m_p by CRT such that m_p≡0 mod p and m_p≡1 mod q^max(1,t_q(n)) for every other q|N. Set P_p=psi_(m_p). They are commuting integral idempotents. On the p-primary component P_p=0. On any q-primary component with q≠p, P_p projects the C_p group-ring factor by augmentation followed by insertion of its identity; every other group-ring factor and the actual jet factor are fixed. Importantly it is **not** identity on the whole q-primary module: the prime digit p has been collapsed.

For S⊆{prime divisors of N} form the commuting-operator Boolean projector
```
e_S = product_(p in S) (1-P_p) * product_(p notin S) P_p.
```
The e_S are pairwise orthogonal and sum to identity. On H_(q,n), e_S=0 unless q∈S. When q∈S, its image is R^(⊕phi(prod_(p∈S\{q})p)): for each p∈S except q choose the free rank p−1 kernel of the augmentation in Z_q[C_p], and for p∉S its rank-one identity submodule. In particular **each nonempty S contributes a nonzero summand on the actual cokernel**, and e_empty=0. The restriction of the Boolean decomposition to the q-primary component has exactly 2^(omega(N)−1) nonzero packets, with their literal integral jet modules and multiplicities. This is canonical as joint eigenspaces of the P_p; no semisimplicity assumption on the q-primary jet ring is needed.

There are exactly 2^omega(N) distinct idempotents among the single monoid power maps psi_m. Indeed an idempotent is determined by the subset of primes dividing m: for each surviving q its group-factor mask is determined by the above idempotent residue condition modulo the other primes, using squarefreeness, and its jet is identity. Each mask is realized by CRT as for the P_p. Distinct masks differ on a nonzero q-primary factor (zero versus nonzero). The generated Boolean algebra of projectors is richer: its nonempty atoms are the e_S, hence exactly 2^(2^omega(N)−1) joint-summand masks. The counting is in the endomorphism ring under composition and orthogonal sums, not a statement about multiplication-idempotents in the intrinsic local intersection ring.

## 2. Exact clock without searching gigantic powers

For n=1, u=0 so t_q=0. For n>=2 write F(u)=Phi_q(1+u)^n as a polynomial mod u^n, constant q^n. In Q_q[u]/u^n, the element g represents zero in R exactly when all coefficients of g/F are q-adically integral; this follows by uniqueness of division by the invertible constant term over Q_q and integral truncation.

For m=q^t, the coefficient of u in ((1+u)^m−1)/F is q^(t−n), so any possible exponent has t>=n. Conversely for t>=n put Z=q^t log(1+u) in this truncated rational polynomial ring. Every coefficient of Z is divisible by q since t−floor(log_q(n−1))>=1. Then
```
((1+u)^(q^t)−1)/F = q^t (log(1+u)/F) · ((exp Z−1)/Z).
```
The last factor is an integral unit: its constant is 1, and each term Z^j/(j+1)! is integral because v_q((j+1)!)<=j. Its inverse is integral too. Hence the **exact** integer clock is
```
t_q(n) = max_(1<=j<n) -v_q([u^j] log(1+u)/Phi_q(1+u)^n).
```
The j=1 term already equals n, so there is no missing lower constraint. This also proves 1+u has q-power order; coefficients are finite rational numbers. Compute them by triangular recurrence of length n using the coefficients of the cyclotomic power. This avoids constructing the enormous exponent q^t or enumerating units. There is a convenient a priori bound: source's block presentation has inverse coefficients q^(-n-j) binom(n+j−1,j). Thus the additive exponent of R is q^E with
```
E=max_(0<=j<ceil(n/(q−1))) (n+j−v_q(binomial(n+j−1,j))).
```
Indeed multiplication by q^E must clear every coefficient of that inverse, and the longest residue-class block determines the maximum. It follows t_q(n)<=E+floor(log_q(n−1)) by binomial expansion or by the log identity. Additive exponent and unit clock are different: at (q,n)=(2,5) the additive E=8 while the unit clock t=5; at (3,10), E=14 and t=12. Neither can be replaced by just an ambient component count.

## 3. Replay and interpretation

The exact control below independently obtains t by direct binomial division for 100 cases q in {2,3,5,7}, n<=25, and checks the logarithmic formula (rational valuations using integer numerator/denominator reduction). All arithmetic in these small cases is exact. Cases (2,5),(3,10) in particular exhibit the mismatch. On the smallest prime example q=2,n=1 the intrinsic Frobenius of R is identity but the source's psi_2 kills its cokernel, reinforcing the distinction between intrinsic local operations and the original power pullbacks. The log-clock formula concerns the latter for prime-to-q exponents, not the Frobenius-lift threshold from the source.

```js
function gcd(a,b){if(a<0n)a=-a;while(b){let r=a%b;a=b;b=r}return a}
function rat(a,b){let g=gcd(a,b);return [a/g,b/g]}
function sub(x,y){return rat(x[0]*y[1]-y[0]*x[1],x[1]*y[1])}
function mul(x,y){return rat(x[0]*y,x[1])}
function vp(x,p){if(x===0n)return 1e9;let v=0;while(x%p===0n){x/=p;v++}return v}
function bin(N,k){let x=1n;for(let i=1;i<=k;i++) x=x*(N-BigInt(i-1))/BigInt(i);return x}
function poly(a,b,n){let c=Array(n).fill(0n);for(let i=0;i<a.length&&i<n;i++)for(let j=0;j<b.length&&i+j<n;j++)c[i+j]+=a[i]*b[j];return c}
for(const q of [2,3,5,7])for(let n=1;n<=25;n++){
 let p=BigInt(q),f=[1n],g=Array.from({length:Math.min(q,n)},(_,j)=>bin(p,j+1));
 for(let i=0;i<n;i++)f=poly(f,g,n);
 let h=[],t=0;
 for(let j=0;j<n;j++){
   let z=j===0?[0n,1n]:[j%2?1n:-1n,BigInt(j)];
   for(let i=1;i<=j;i++)z=sub(z,mul(h[j-i],f[i]));
   h.push(rat(z[0],z[1]*f[0]));
   if(h[j][0]!==0n)t=Math.max(t,vp(h[j][1],p)-vp(h[j][0],p));
 }
 function good(s){let c=[],N=p**BigInt(s);for(let j=0;j<n;j++){
   let z=j===0?0n:bin(N,j);for(let k=1;k<=j;k++)z-=f[k]*c[j-k];
   if(z%f[0]!==0n)return false;c.push(z/f[0]);
 }return true}
 if(!good(t)||(t>0&&good(t-1)))throw Error(q+","+n);
}
```

Three earlier mathematical links: [basis-free partition norm defect](https://github.com/eliottcassidy2000/each-problem/commit/a16803b6d3dfb50e31c8df65b5f1001d517a16c2) distinguishes the named primitive lift from loss of height; [difference-set coverage versus homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be) distinguishes scalar coverage from the actual named structure; [integral norm versus quotient](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09) keeps invariant and coinvariant directions separate. Gauss's [actual finite-place norm valuation](https://github.com/eliottcassidy2000/each-problem/commit/25f7beefee69a04cad2ca1631f2916f2946b2446) is the complementary marked arithmetic register. The analogy to Weissman's draft is the *explicit actual-support idempotent decomposition* after choosing a target representation/module, not a derivation of compact induction or proof of categorical local Langlands.
