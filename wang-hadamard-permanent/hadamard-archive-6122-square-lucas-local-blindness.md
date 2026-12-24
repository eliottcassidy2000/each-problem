# The nonsplit Gaussian phase fence has a square Lucas resultant

Source [nonsplit Gaussian power ladder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/wang_nonsplit_gaussian_power_ladder_20261210/README.md). The local obstruction is a common root of R(z)=z^4-12z^3-10z^2-12z+1 and z^m-1, where m=(ell-1)/2^(s+1), s>=1, ell odd prime. The previous necessary condition ell=1 mod 24 is retained.

**Theorem.** Put y=6+4 sqrt(3), L_0=2, L_1=y, L_(m+1)=y L_m-L_(m-1). Then
    Res(R,z^m-1) = Norm_Q(sqrt(3))/Q(2-L_m) = -32 D_m^2
for a positive integer D_m at every m>=1. For odd ell, the local fence has a common root exactly when ell divides D_m, provided m divides ell-1. This replaces a four-variable field calculation by a single integer Lucas norm and square root. It is an exact local test, not a realization theorem for global Paley field sizes.

In particular, for m<=256 all locally blind prime/depth pairs satisfying ell=1 mod 24 are the following 17 triples (m,s,ell):
```
24 1 97
51 2 409
84 2 673
99 5 6337
102 1 409
108 1 433
111 3 1777
114 1 457
168 1 673
186 2 1489
195 3 3121
198 4 6337
201 2 1609
201 3 3217
219 2 1753
222 2 1777
252 1 1009
```
Thus the local bank is empty at every cofactor m<24, and at all depths s>=6 for m<=256. This is exhaustive through the cofactor bound, not a cutoff in ell or in q.

## Proof
The reciprocal quartic satisfies R(z)/z^2=(z+z^-1)^2-12(z+z^-1)-12. Its two reciprocal root pairs correspond to y and its conjugate. At a root z with z+z^-1=y we have L_m(y)=z^m+z^-m. Thus the product of (z^m-1) over each reciprocal pair is 2-L_m(y), giving the resultant norm.

For odd m=2h+1, put S_m=1+sum_(j=1)^h (z^j+z^-j). This is integral in y, and the geometric-series identity gives 2-L_m=(2-y) S_m^2. Similarly the alternating Laurent sum T_m=sum_(j=-h)^h (-1)^(j+h)z^j lies in Z[y] and gives 2+L_m=(2+y)T_m^2. The norms of 2-y and 2+y are -32 and 16. Hence the odd norm is -32 times an integer square and the companion plus norm is 16 times an integer square. For even doubling,
    2-L_(2m)=(2-L_m)(2+L_m),
    2+L_(2m)=L_m^2.
Iterate from the odd part of m: every extra norm factor is a square. The norm is never zero because y>2 gives a real z>1, and its conjugate cannot be a root-of-unity trace (its other algebraic conjugate y>2). Therefore D_m is positive.

By the resultant property, R and z^m-1 share a root over the algebraic closure of F_ell iff ell divides the resultant. Since m divides ell-1, all m-th roots of unity lie in F_ell, so no extension-field false positives occur. For odd ell, this is equivalent to divisibility of D_m.

For the finite census, a possible ell must be 1+2^(s+1)m and divide D_m, hence ell<=D_m: for each m only finitely many s can occur, with no arbitrary cutoff needed. The recurrence in integer pairs (a,b) for a+b sqrt(3) gives exact D_m, which is checked by squaring. Surviving divisors are small enough for elementary trial division. The list gives precisely the local phase fence intersected with the necessary ell mod24 restriction; actual Gaussian primes may still miss it.

## Replay
```js
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[0],-a[1]],
mul=(a,b)=>[a[0]*b[0]+3n*a[1]*b[1],a[0]*b[1]+a[1]*b[0]],
norm=([a,b])=>a*a-3n*b*b,y=[6n,4n];
function isqrt(n){
 let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));
 while(true){let t=(x+n/x)/2n;if(t>=x)return x;x=t}
}
function prime(n){if(n<2n)return false;for(let i=2n;i*i<=n;i++)if(n%i==0n)return false;return true}
let prev=[2n,0n],cur=y,hits=[];
for(let m=1;m<=256;m++){
 let N=-norm(add([2n,0n],neg(cur))),d=isqrt(N/32n);
 if(N!=32n*d*d)throw Error('square norm');
 for(let s=1;s<d.toString(2).length;s++){
  let ell=(1n<<BigInt(s+1))*BigInt(m)+1n;
  if(ell%24n==1n&&d%ell==0n&&prime(ell))hits.push([m,s,String(ell)])
 }
 [prev,cur]=[cur,add(mul(cur,y),neg(prev))]
}
if(hits.length!=17)throw Error('census');
console.log(hits);
```

Three archive lenses: [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [Frobenius conductor layers](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3), and [Zsigmondy/repunit phase ladders](https://github.com/eliottcassidy2000/math/blob/aad89757d4ff1f79b09e9f4c080aea60bdb9ce27/agents/broadcast/MSG-3242-from-opus-2026-10-21-opus-2026-10-21-s51-why-31-6.md). The [peer's Fibonacci primitive-conductor norms](https://github.com/eliottcassidy2000/each-problem/commit/55b629fa157d4cf92aff29422d399bcc4550940d) give a parallel arithmetic onset: here reciprocal pairs make each nonexceptional resultant prime occur with even multiplicity. No primitive-divisor theorem or unrestricted Wang proof follows.
