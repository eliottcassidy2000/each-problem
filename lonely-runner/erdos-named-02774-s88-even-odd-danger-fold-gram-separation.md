# S88: the actual involution separates even danger and odd signed phase

Source [mac-mini S88, July 1](https://github.com/eliottcassidy2000/math/blob/30f63f2f5e5eb4075fba3512d163d72ea22e8c24/00-navigation/SESSION-LOG.md). The archived analogy between the danger Gram and involutory +/- eigenspaces needs a literal odd observable: each usual Boolean danger bit is itself EVEN under time reflection, and no odd sector is present in its Gram. We recover the missing sign and prove a sharp separation.

For 0<r<1/2 let d_v(t)=1[||vt||<r] and o_v(t)=1[0<{vt}<r]−1[1−r<{vt}<1]. Endpoints do not affect the following Lebesgue integrals. Under reflection t→1−t, d_v is even and o_v odd. Thus ∫d_v o_w=0 for all v,w. Write a=v/gcd(v,w), b=w/gcd(v,w) and L(x)=B_2({x})={x}²−{x}+1/6.

## Exact even and odd Gram profiles

    ∫d_v d_w − 4r² = [L((a−b)r)−L((a+b)r)]/(ab).
    ∫o_v o_w = [2L(0)−2L(ar)−2L(br)+L((a−b)r)+L((a+b)r)]/(ab).

Proof: the nonzero Fourier coefficient of the even interval indicator at integer k is sin(2πkr)/(πk); its signed counterpart has coefficient (1−cos(2πkr))/(π i k). Only frequencies k=bℓ in v and k=aℓ in w pair. Parseval and the absolutely convergent identity Σ_{ℓ≥1} cos(2πℓx)/ℓ² = π² L(x) give both formulas by product-to-sum. The odd term is a sum of nonnegative factors

    (2/(π² ab)) Σ_{ℓ≥1} [(1−cos(2πarℓ))(1−cos(2πbrℓ))]/ℓ².

In particular it is strictly positive iff neither ar nor br is an integer: when neither is integral the ℓ=1 term is strictly positive, and otherwise every term vanishes. And the even centered Gram is zero iff 2ar or 2br is integral, since B_2 fractional values coincide exactly at equal or complementary fractions.

These give an exact parity-sector gap: at r=1/q with q odd, even independence implies odd orthogonality. When q is even, even independence can hide a strictly positive odd sign pairing: one reduced speed lies in the half-integral class modulo q and neither is divisible by q. If ar has fractional part 1/2, the odd overlap simplifies to

    ∫o_v o_w = 2 ||br||/(ab).

In particular a=q/2 and b≤q/2 coprime gives ∫o_v o_w=4r²=∫d_v d_w. Every simultaneous danger occurrence agrees in side, up to null boundaries, although the two unmarked danger bits are independent. This is a literal marked analogue of the archive's parity-versus-partner clocks.

## Exact Gram cospectrality defeated by the odd sector

The [S87 covering-histogram pair](https://github.com/eliottcassidy2000/each-problem/commit/621d600f5fd557ae087a8a4480371b096092bdc9) S={3,5,10,20}, T={1,10,15,20} has same maximum clearance 1/3 and divisibility profile through q=5. At r=1/4 it also has the same full danger-count histogram (12,62,98,50,18)/240 and its two EVEN Gram matrices agree up to a simultaneous row-column permutation:

    240 G_D(S) = [[120,56,60,60],[56,120,60,60],[60,60,120,60],[60,60,60,120]]
    240 G_D(T) = [[120,60,56,60],[60,120,60,60],[56,60,120,60],[60,60,60,120]].

The ODD matrices differ:

    240 G_O(S) = [[120,8,4,0],[8,120,60,0],[4,60,120,60],[0,0,60,120]]
    240 G_O(T) = [[120,12,8,0],[12,120,20,60],[8,20,120,0],[0,60,0,120]].

The squared traces are 72160/240² and 66016/240², distinct. Hence even the full unmarked danger histogram and the literal even Gram (up to names) do not recover the odd Gram spectrum. At r=1/5 the original S87 pair already separates by even spectrum; this change of threshold is essential and is not a new tight LRC construction.

### Exact replay

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
let cases=0,evenOnly=0,both=0,positive=0;
for(let q=3;q<=20;q++)for(let a=1;a<=15;a++)for(let b=a+1;b<=15;b++){
 if(gcd(a,b)!==1)continue;
 const L=q*a*b;let dd=0,oo=0,cross=0;
 function v(s,j){let u=s*(2*j+1)%(2*L);return q*u<2*L?1:q*(2*L-u)<2*L?-1:0}
 for(let j=0;j<L;j++){let z=v(a,j),w=v(b,j);dd+=Math.abs(z*w);oo+=z*w;cross+=Math.abs(z)*w}
 function B(k){k=((k%q)+q)%q;return 6*k*k-6*k*q+q*q}
 const ed=B(a-b)-B(a+b),od=2*B(0)-2*B(a)-2*B(b)+B(a-b)+B(a+b),den=6*q*q*a*b;
 if((dd*q*q-4*L)*den!==ed*L*q*q||oo*den!==od*L||cross!==0)throw Error("Fourier check");
 if(ed===0){if(od===0)both++;else evenOnly++}if(od>0)positive++;cases++;
}
console.log({cases,evenOnly,both,positive});
// 1278 checks; even-only independent 129, both independent 187, positive odd 1091.
function matrix(s){const L=240,D=Array.from({length:4},()=>Array(4).fill(0)),O=Array.from({length:4},()=>Array(4).fill(0)),hist=Array(5).fill(0);for(let j=0;j<L;j++){let x=s.map(v=>{let k=v*(2*j+1)%(2*L);return 4*k<2*L?1:4*(2*L-k)<2*L?-1:0});hist[x.filter(Boolean).length]++;for(let a=0;a<4;a++)for(let b=0;b<4;b++){D[a][b]+=Math.abs(x[a]*x[b]);O[a][b]+=x[a]*x[b]}}return{hist,D,O,trO2:O.flat().reduce((r,x)=>r+x*x,0)}}
console.log(matrix([3,5,10,20]),matrix([1,10,15,20]));
```

The parity sector of the reflection is now an exact functional decomposition rather than an identification of unrelated involutions. No inference is made from this to an unrestricted LRC lower bound or a bijection between time-reflection witnesses and self-converse tournaments.
