# Cyclic septic trace cubic: exact quintic line-carrier norm and 129th-power gate

This follows the independent [sparse collision proof](seven-sparse-polar-collision-and-exceptional-parameter-obstruction.md), and the trace Klein forms independently obtained by [Gauss](https://github.com/eliottcassidy2000/each-problem/commit/c43e3e5a4af95a371e2cd6d9170a614ad1c78927). It addresses a different carrier from the point-sextic tangent gate, which fails every primitive parameter on these smooth cubics. [Lagrange](https://github.com/eliottcassidy2000/each-problem/commit/ddfdc94df9cad4b8442a9480fabab2b65ccf1407) separately has successful exceptional point parameters in nonbalanced forms and actual rational points in the conductor-29 six shift forms. We obtain an exact arithmetic obstruction even after switching to conjugate lines, with no claim of global insolubility.

## 1. Complete degree-five line carrier

Let E/Q be cyclic degree 7, generator σ, F(z)=Tr(z²σ(z)). Choose any primitive α; write x_i=σ^iα, f(t)=Π(t−x_i). In conjugate coordinates F=Σ_i z_i²z_(i+1). Fix j∈{2,3,4,5}; the coordinate lines L_i=span(e_i,e_(i+j)) lie on F=0. A rational polynomial vector U(t) of degree at most five whose value at x_i lies on L_i is determined over the closure by its values. Indeed coordinate ℓ is supported at just the two roots x_ℓ and x_(ℓ−j). Because a degree≤6 Lagrange interpolant lies in degree≤5 iff its leading coefficient is zero, *all* such vectors are exactly

    U_ℓ(t)=v_ℓ [f(t)/(t−x_ℓ) − f(t)/(t−x_(ℓ−j))]
          =v_ℓ (x_ℓ−x_(ℓ−j)) f(t)/[(t−x_ℓ)(t−x_(ℓ−j))],

where v_ℓ=σ^ℓv for v∈E. The conjugation rule ensures coefficients descend to the rational vector space underlying E. A nonzero tuple has v≠0, hence every v_ℓ≠0. All coordinate polynomials have degree exactly five, with nonzero leading coefficient. Each is a nonzero multiple of the product of the other five linear root factors. At x_i two coordinates are nonzero, so there is no common root, including infinity.

## 2. A necessary and sufficient tangent test

At x_i the two nonzero entries are z_i=v_i f'(x_i), z_(i+j)=−v_(i+j)f'(x_i). Because the two axes are nonadjacent, the only nonzero gradient entries of F at that point are its derivatives in coordinates i+1 and i+j+1, equal respectively to those two squared entries. (The mixed derivative terms 2z_ℓ z_(ℓ+1) vanish.) Consequently f² divides F(U(t)) iff for every i

    v_i² v_(i+1) C_i + v_(i+j)² v_(i+j+1) C'_i = 0,

where the derivative common factor f'(x_i)^3 is nonzero and

    C_i = (x_(i+1)−x_(i+1−j)) /
          [(x_i−x_(i+1))(x_i−x_(i+1−j))],
    C'_i= (x_(i+j+1)−x_(i+1)) /
          [(x_i−x_(i+j+1))(x_i−x_(i+1))].

All indices are modulo seven. None of these denominators or numerators vanishes. Let a=−C'_0/C_0 ∈ E*. Equivalently

    a = (x_1−x_(1+j))(x_0−x_(1−j)) /
        [(x_1−x_(1−j))(x_0−x_(1+j))].

Writing u=v/σ^j(v), the complete native tangent system reduces to

    u² σ(u)=a,   N_E/Q(u)=1.

Use P_h=N(α−σ^hα). Taking products of the C ratios, whose shifted numerators agree, gives

    N(a)=−P_(1−j)/P_(1+j).

Thus the necessary norm equation is P_(1+j)=−P_(1−j). Check P_(−h)=−P_h since degree is odd.

There is an exact second condition. Set

    B = a^64 σ(a)^−32 σ²(a)^16 σ³(a)^−8
        σ⁴(a)^4 σ⁵(a)^−2 σ⁶(a).

Then the system is solvable iff N(a)=1 and B has a 129th root in E. Indeed the group-algebra identity

    (2+σ)(64−32σ+16σ²−8σ³+4σ⁴−2σ⁵+σ⁶)=129

gives necessity. Conversely if u^129=B, then (u²σ(u)/a)^129=1 by the same identity. A cyclic odd-degree number field is totally real, so its only 129th root of unity is 1. Hence u²σ(u)=a. Taking norms gives N(u)^3=N(a)=1, so N(u)=1. Cyclic Hilbert 90 for the generator σ^j gives v/σ^j(v)=u; concretely solve the linear native equation v−uσ^j(v)=0, and take a nonzero vector. This is a complete, exact criterion for the degree-five tangent line carrier, not just a necessary condition. All operations are fixed-degree field arithmetic; testing a 129th root is factoring a degree-129 polynomial over the supplied fixed degree-seven field, by effective bounded arithmetic.

If the gate passes, F(U) has degree at most 15 and f² (degree14) divides it. Homogenization leaves a binary linear residual, including infinity, or the pullback is identically zero. The absence of basepoints proved above lets either case give an actual rational point. The projected vector U is rational in the original rational coordinates. This is a PR witness converter conditional on the supplied successful α, not a bound for finding such α.

## 3. Norm-one is not enough: exact physical counterexample

Take the same conductor-29 field as in the trace Klein example. Let ζ be a primitive 29th root, H={1,12,17,28}, η_i=Σ_(h∈H) ζ^(2^i h), and α=η_0. The Gaussian periods are distinct, since a difference between two period sums cannot be a nonzero multiple of the cyclotomic polynomial Φ29 (its coefficient sum is zero, but the difference polynomial has a nonzero coefficient). Thus α is primitive. Its exact norm values are

    P1=−493, P2=−29, P3=29.

At j=3, P4=−29=−P_−2, so the norm condition holds. Nevertheless B is not a 129th power. Reduce modulo the split prime 22447, using ζ→2821 of order29. The seven periods and a conjugates are

    x=[14726,11793,5554,5521,13853,5063,10830],
    a=[5345,16020,10196,13870,4142,9557,8212].

All entries and relevant differences are units at this prime. The above product B is 15398, with

    B^((22447−1)/129)=7365≠1 mod 22447.

If a root in E existed it would be a unit here (since B is a unit) and this would contradict the exact finite-field multiplicative group power test. Thus the norm-one equation alone cannot force a rational witness even in this fully native, smooth and rationally soluble example; the degree-five tangent carrier for this primitive α and j=3 genuinely fails.

For completeness the ambient cubic has an actual rational point z=η_1−η_6. Its z²σ(z) has constant Fourier coefficient zero and η coefficients [−4,−1,8,−5,4,2,−4]. Each η has trace −1, and the coefficients sum to zero. Thus F(z)=0, independently of the line carrier.

## 4. Exact elementary replay

~~~js
const assert=x=>{if(!x)throw Error("failed")};
let H=[1,12,17,28],S=[];
for(let i=0,g=1;i<7;i++,g=2*g%29)S.push(H.map(h=>g*h%29));
function conv(a,b){let c=Array(29).fill(0n);for(let i=0;i<29;i++)for(let j=0;j<29;j++)c[(i+j)%29]+=a[i]*b[j];return c}
function period(i){let a=Array(29).fill(0n);for(let h of S[i%7])a[h]=1n;return a}
const dif=(a,b)=>a.map((x,i)=>x-b[i]);
let norms=[];
for(let h=1;h<=3;h++){
 let c=Array(29).fill(0n);c[0]=1n;
 for(let i=0;i<7;i++)c=conv(c,dif(period(i),period(i+h)));
 assert(c.slice(1).every(x=>x===c[1]));
 norms.push(String(c[0]-c[1]));
}
assert(norms.join()==="-493,-29,29");
let z=dif(period(1),period(6)),sz=dif(period(2),period(0)),q=conv(conv(z,z),sz);
assert(q[0]===0n && q.reduce((s,x)=>s+x,0n)===0n);
assert(S.map(C=>String(q[C[0]])).join()==="-4,-1,8,-5,4,2,-4");
const p=22447, root=2821;
for(let d=2;d*d<=p;d++)assert(p%d!==0);
function pow(a,e){if(e<0){a=pow(a,p-2);e=-e}let v=1;while(e){if(e&1)v=v*a%p;a=a*a%p;e=Math.floor(e/2)}return v}
assert(root!==1&&pow(root,29)===1);
let x=S.map(C=>C.reduce((s,h)=>(s+pow(root,h))%p,0));
assert(new Set(x).size===7&&x.join()==="14726,11793,5554,5521,13853,5063,10830");
let mod=a=>(a%p+p)%p;
let A=x.map((_,i)=>mod(mod((x[(i+1)%7]-x[(i+4)%7])*(x[i]-x[(i+5)%7]))*
 pow(mod((x[(i+1)%7]-x[(i+5)%7])*(x[i]-x[(i+4)%7])),p-2)));
assert(A.join()==="5345,16020,10196,13870,4142,9557,8212");
assert(A.reduce((u,v)=>u*v%p,1)===1);
let B=[64,-32,16,-8,4,-2,1].reduce((v,e,i)=>v*pow(A[i],e)%p,1);
assert(B===15398&&pow(B,(p-1)/129)===7365);
~~~

The remaining question is not whether this specific parameter passes (it does not). A universally successful line-carrier parameter in arbitrary cyclic septic fields would need both the norm balance and this independent multiplicative image constraint, or a different descent geometry would be needed.
