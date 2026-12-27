# Frobenius on raw tame-order lifts: a wild coset and an affine obstruction

The [source audit](https://github.com/eliottcassidy2000/absolute-shtuka/commit/945b0dfdff8a8886098a64a6fd654c82c21ea10c) identifies exact tame lifts above one cyclic character value with a single conjugacy class under the wild kernel. The [cyclic-image return law](https://github.com/eliottcassidy2000/each-problem/commit/a8335b78b63e0868db58359547669c95b82942ac) counts the resulting classes but does not supply the permutation of raw lifts. The missing raw datum can be expressed as a wild homogeneous-space return. When the wild kernel is abelian it is an affine operator, with a lift-dependent translation.

## General homogeneous-space return

Let I be finite inertia, θ its tame residue character, and P=ker θ the wild p-group. Fix an image point y of order c prime to p and an exact-order-c lift σ∈I. Write H=C_P(σ). The tame lifts over y are P/H by uH↦uσu^(-1), by the normal-Hall conjugacy argument in the source audit. Choose an actual Frobenius lift g and let F=Ad(g)|_P. If s is the period of y under residue Frobenius, g^sσg^(-s)=bσb^(-1) for some b∈P, unique modulo right H. The return is
```
uH ↦ F^s(u)bH.
```
It is well-defined because F^s(H)=bHb^(-1). Its t-th iterate uses b_t=F^(s(t−1))(b)···F^s(b)b. Thus its fixed point count is
```
#{u∈P : u^(-1) F^(st)(u) b_t ∈ H} / |H|.
```
This can be inverted to the exact cycle histogram by ordinary Möbius inversion on t. A raw return orbit of length t gives a raw-lift Frobenius cycle of length st above the named image orbit. Neither C_e nor the size |P:H| specifies the transporter b or the restricted F action.

## Abelian wild kernel and change of lift

Suppose P is abelian and use additive notation. Let ρ=Ad(σ)|_P. The elements wσ of exact order c are precisely those with (I+ρ+···+ρ^(c−1))w=0. Since c is invertible on P, division of this norm by c projects onto P^ρ; its kernel is U=(I−ρ)P (the image lies in the kernel, and their sizes are equal). Thus the coset P/H can be identified canonically relative to σ with U.

Write g^sσg^(-s)=βσ, β∈U. The raw return in this chart is w↦F^s w+β on U; F^s commutes with ρ because β acts trivially on the abelian P. For its t-th iterate put β_t=Σ_(j=0..t−1)F^(sj)β. The fixed point count is |ker(F^(st)−I)| if −β_t lies in im(F^(st)−I) on U, and zero otherwise. In an elementary abelian kernel this is an ordinary finite-field rank and augmented-rank test.

Changing the chosen tame basepoint from σ to w₀σ changes β by (F^s−I)w₀, so the class in U/(F^s−I)U is independent of that basepoint. The class vanishes exactly when at least one raw lift has the quotient period s. Changing the *Frobenius representative* from g to a g with a∈P is different: it leaves F unchanged but shifts β by
```
(I−ρ)(I+F+···+F^(s−1))a .
```
Indeed (a g)^s=(a+F(a)+···+F^(s−1)(a))g^s. Consequently some such representative has a period-s raw lift exactly when β belongs to the sum (F^s−I)U+(I−ρ)(I+···+F^(s−1))P. All such representatives have one exactly when β∈(F^s−I)U and the entire second summand is contained there. This keeps changes of tame basepoint distinct from changes of Frobenius lift.

A finite group illustration is I=C₇⋊C₃, with σ acting on C₇ by multiplication by 2, in I×C₂ with the C₂ generator g serving as a central residue representative (on C₃ its action agrees with Q=7). The quotient point y of order 3 is fixed, and all seven raw tame lifts are fixed by g. The representative 1·g, where 1 denotes a nonzero wild translation, has the same residue action but acts by w→w−1, a single 7-cycle. This is a group-theoretic example, not a claim of a local-field realization.

Archive links: [Frobenius point repair versus infinitesimal descent](https://github.com/eliottcassidy2000/math/commit/89e5bf5cda44ca5e08faaf8d2ae08a639b70872f) distinguishes a quotient point from extra descent data; [K4 translation torsors](https://github.com/eliottcassidy2000/math/commit/fe262801cb445bf19af2319f0b24a3a42b16aa85) motivates keeping a basepoint change separate from the affine action; [two-mark congruence descent](https://github.com/eliottcassidy2000/math/commit/254475d665ac13aca7bd723be110567a93ed7cb4) gives a different named compatibility test. This is an explicit additional invariant beyond the source's tame uniformizer conclusion; it does not locate an actual downstream Lean use of it or establish a global shtuka.

```js
const M=(x,p)=>(x%p+p)%p;
const assert=x=>{if(!x)throw Error('certificate')};
function mm(A,B,p){return A.map(a=>[0,1].map(j=>M(a[0]*B[0][j]+a[1]*B[1][j],p)));}
function mv(A,x,p){return A.map(a=>M(a[0]*x[0]+a[1]*x[1],p));}
function sum(a,b,p){return a.map((x,i)=>M(x+b[i],p));}
const I=[[1,0],[0,1]];
let tests=0;
for(const p of [2,3,5,7,11]){
 for(let t=0;t<180;t++){
  let a=t%p,b=Math.floor(t/p)%p,c=(t*13+7)%p,d=(t*5+1)%p;
  if(!M(a*d-b*c,p))continue;
  const A=[[a,b],[c,d]],B=[(t*11+1)%p,(t*17+3)%p];let Ar=I,v=[0,0];
  const X=Array.from({length:p*p},(_,i)=>[i%p,Math.floor(i/p)]),Y=X.slice();
  for(let r=1;r<=12;r++){
   Ar=mm(A,Ar,p);v=sum(mv(A,v,p),B,p);
   for(let i=0;i<X.length;i++){
    Y[i]=sum(mv(A,Y[i],p),B,p);
    assert(Y[i].join()===sum(mv(Ar,X[i],p),v,p).join());tests++;
   }
   const Z=Ar.map((l,i)=>l.map((x,j)=>M(x-I[i][j],p)));
   const im=new Set(X.map(x=>mv(Z,x,p).join()));
   const expect=im.has(v.map(x=>M(-x,p)).join())?X.length/im.size:0;
   assert(expect===Y.reduce((n,x,j)=>n+(x.join()===X[j].join()),0));
  }
 }
}
// Same residue Frobenius represented by a central lift or by a P translate.
for(let u=0;u<7;u++){
 const q1=u,q2=M(u+1-2,7);
 assert(q1===u&&q2!==u);
}
console.log({tests});
```
