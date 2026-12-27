# S356: exact stabilization of the two-row powered reciprocal clock

Source: [Fermat S356](https://github.com/eliottcassidy2000/math/commit/cd9b4c5a77a327d9b1a31ad1ceb286c2201267ad), whose general stabilization bound and first square ring independently confirm the preceding S355 transfer. The case developed here is the sharp stabilization and all finite layers for u=2, v≥1, on the separated-root branch a+b≠0 mod3.

Set k=v₃(N), d=α−α⁻¹ with v₃(d)=1. Use the archived odd coordinate Y=X−X⁻¹; the exact finite presentation is

    Z₃[Y]/((Y−d)^2,(Y+d)^v,P_k(Y))
    P₀(Y)=Y; P_(k+1)=P_k³+3P_k.

Put t=Y−d. In the free rank-two module Z₃[t]/t², the relation columns are
    (a,b), (0,a), (A,B), (0,A),
where a=(2d)^v, b=v(2d)^(v−1), A=P_k(d), B=P'_k(d).
By the cubic recurrence, A/(3^k d)≡1 mod3 and B/3^k≡1 mod3. Consequently v₃(A)=k+1, v₃(B)=k and B/(A/(2d))≡2 mod3.

The first Smith exponent is min(v, v−1+v₃(v), k); the sum is the minimum valuation of a², aA, A², aB−bA. In the final minor,
    aB−bA = a(B−vA/(2d)),
has valuation v+k if v≠2 mod3, and at least v+k+1 otherwise.

Therefore the two additive exponents (zero exponent denotes trivial cyclic factor) are:
- k<v−1: (k,k+2).
- k=v−1: (v−1,v+1) if v≡2 mod3, and (v−1,v) otherwise.
- k≥v: (min(v,v−1+v₃(v)), 2v−min(v,v−1+v₃(v))).

The finite quotient is the full clock-free ring precisely as soon as its order is 3^(2v). Thus the **first stable k is v−1 for v≡2 mod3, and v otherwise**. The early square saturation v=2 is part of a congruence-family phenomenon, not an isolated accident. The one-row and u=v=2 laws were already in S356. The opposite-residue branch is different; see [peer ramified chart](https://github.com/eliottcassidy2000/math/commit/29cac7a1911672488366a63e1f313b32639e51da).

## Exact replay

The following checks all exponents in 1,620 finite two-row presentations, including six values of d/3:
```js
let checks=0;
for(let h of [1,2,4,5,7,8])for(let v=1;v<=20;v++)for(let k=0;k<=v+2;k++){
 let mod=3n**BigInt(2*v+8),d=BigInt(3*h),P=d,Q=1n;
 for(let i=0;i<k;i++){Q=(3n*(P*P+1n)*Q)%mod;P=(P**3n+3n*P)%mod}
 let a=(2n*d)**BigInt(v),b=BigInt(v)*(2n*d)**BigInt(v-1),A=P,B=Q;
 let val=x=>{if(x===0n)return 1000;let j=0;while(x%3n===0n){j++;x/=3n}return j};
 let l=Math.min(val(a),val(b),val(A),val(B)),s=Math.min(val(a*a),val(a*A),val(a*B-b*A),val(A*A));
 let m=Math.min(v,v-1+val(BigInt(v)));
 let want=k<v-1?[k,k+2]:k===v-1?[v-1,v+(v%3===2?1:0)]:[m,2*v-m];
 if(l!==want[0]||s-l!==want[1])throw Error("failed");checks++
}
console.log(checks);
```

Archive connections: [stable rail](https://github.com/eliottcassidy2000/math/commit/fb8815d9d5889550d2f7ddd7871d2f0aae49b18f), [Smith gluing jets](https://github.com/eliottcassidy2000/math/commit/22d6ab3ccf7e9e72b8819770a5dc71244d994041), [valuation pivot](https://github.com/eliottcassidy2000/math/commit/46fb229fc1c1172ba1ec1771abecaa35ca71783d). Individual finite valuations are not an absolute shtuka comparison.
