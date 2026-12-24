# Zero-Regiment seam: exact low-reserve exit and a local density below 2/25

Transfer 263, 2026-12-24. Source: [the true-seam audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-23_zero_regiment_projected_collatz_true_seams/README.md). This extends its genuine Syracuse descent certificates, not the modified descent map or its unproved odd-descent premise.

Let S(n)=oddpart(3n+1), n=2^(m+1)q-1, q odd positive, m>=1, a=3^m q. On the source's bad seam write a-1=2^v z, v>=2 and z odd. The first cooled value is u=3*2^(v-1)z+1. Each true exact quartering replaces 3^r*2^e*z+1 by 3^(r+1)*2^(e-2)*z+1 when e>=3.

**Low-reserve theorem.** For v=2j+1 (j>=1), j-1 exact quarters reach 4*3^j z+1, and the next true step is oddpart(Az+B), A=3^(j+1), B=1. For v=2j+2 (j>=0), j quarters reach 2*3^(j+1)z+1; one true step is 3^(j+2)z+2 (odd), and the next is oddpart(Az+B), A=3^(j+3), B=7. Thus both reserve parities have an exact affine exit, but the even reserve incurs a different additive cost.

The original root is n=(2^(m+1+v)z+2^(m+1)-3^m)/3^m. For any ell>=1, enforce

* z = -B/A mod 2^ell,
* z = -1/2^v mod 3^m.

Both inverse operations are legitimate. Let z0 be the least positive simultaneous CRT solution (ignoring the further filter q not divisible by 3). All z satisfying the congruences have actual exit valuation >=ell, so their true exit is <=(Az+B)/2^ell. Define J=2^ell*2^(m+1+v)-3^m A and K=3^m B-2^ell*(2^(m+1)-3^m). If J>0 and J*z0>K then the entire residue class has a genuine smaller forward iterate. Such ell exists because z0 must grow unbounded with ell: if bounded, some positive z would satisfy Az+B=0, impossible. For sufficiently large ell, J>0 and K/J is bounded, so the test succeeds.

For the high reserve use the source's gate with j minimal satisfying J_h=2^(m+2+2j)-3^(m+1+j)>0 and J_h*q0>K_h=2^(2j+2)-3^(j+1), where q0 is the inverse of 3^m modulo 2^(2j+1). Put V=2j+1. This discharges all v>=V. Then test every exact v from 2 through V-1 with the new low-reserve criterion.

**Density calculation.** Among odd positive roots, half are immediately contractive and a quarter have the good common-future seam. A third of the remaining quarter has q divisible by 3, hence n=2 mod 3 and the smaller odd preimage (2n-1)/3. Thus the remaining local candidate density before high/low tests is 1/6. For fixed m the proportion is 2^(-m-1); among odd q the exact v profile has density 2^(-v), and z runs over odd residues at every higher dyadic precision. The q not divisible by 3 restriction has independent factor 2/3 by CRT. Therefore a high-reserve band has odd-root density 1/(3*2^(m+V-1)), and a low-reserve class with exit valuation at least ell has density 1/(3*2^(m+v+ell-1)). These classes are pairwise disjoint and disjoint from the first three gates. In particular m=1,v=2 needs ell=3; m=2,v=2,3,4 needs ell=3,1,3 respectively.

The following exact integer replay takes only m<=20. It gives upper density 72518045332988641792135/906694364710971881029632 = 0.07998069487958637... < 2/25 of odd starts, or <1/25 of all positive integers. The bound is an outer density of possible vertex-minimal counterexample *profiles* under these local gates, not a claim about the density of divergent orbits.

```js
function inv(a,m){let b=m,u=1n,v=0n;while(b){let q=a/b;[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}if(a!==1n)throw Error();return (u%m+m)%m}
const P=(a,b)=>a**BigInt(b);let exps=[],rows=[];
for(let m=1;m<=20;m++){
 let j=1,J,K,q0,V;
 for(;;j++){V=2*j+1;J=P(2n,m+2+2*j)-P(3n,m+1+j);K=P(2n,2*j+2)-P(3n,j+1);q0=inv(P(3n,m),P(2n,V));if(J>0n&&J*q0>K)break}
 exps.push(m+V-1);
 for(let v=2;v<V;v++){
  let t=Math.floor((v-1)/2),A,B;if(v%2){A=P(3n,t+1);B=1n}else{A=P(3n,t+3);B=7n}
  let ell=1,three=P(3n,m),twoV=P(2n,v),zmod3=(-inv(twoV,three)%three+three)%three;
  for(;;ell++){let two=P(2n,ell),u=(-B*inv(A,two)%two+two)%two;let z=u+two*(((zmod3-u)*inv(two,three)%three+three)%three);if(z===0n)z+=two*three;
   let J=two*P(2n,m+1+v)-three*A,K=three*B-two*(P(2n,m+1)-three);
   if(J>0n&&J*z>K){rows.push([m,v,ell]);break}
  }
  exps.push(m+v+ell-1)
 }
}
let K=Math.max(...exps),num=(1n<<BigInt(K-1))-exps.reduce((a,b)=>a+(1n<<BigInt(K-b)),0n),den=3n*(1n<<BigInt(K));if(num*25n>=den*2n)throw Error("bound");
console.log(String(num),String(den));
```

Connections: [affine endpoint content](https://github.com/eliottcassidy2000/math/commit/77aed30fb60819b4adf7a1e2b8207d2ab4d8e189), [first crossing bias](https://github.com/eliottcassidy2000/math/commit/b5856050379c343303db3e4bea32074ac1c44af8), [mod-three curvature reset](https://github.com/eliottcassidy2000/math/commit/78c6574c3ebef14b66fc7a925d1a17be9b1e1db9). The [closed variable-spine graph](https://github.com/eliottcassidy2000/each-problem/commit/9379c4e7cdc78a366ede8cbb785abba730fdb4f7) has a named finite gap register; this construction instead certifies dyadic/ternary residue classes via actual forward exits. Neither gives global convergence. The next physical hurdle is a uniform repair for the complementary residue classes without assuming that the projected map's smaller value shares the true trajectory.
