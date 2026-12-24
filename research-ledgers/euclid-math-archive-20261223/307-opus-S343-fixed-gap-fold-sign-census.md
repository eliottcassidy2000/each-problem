# Pass 307 — two-fold identity yields a primitive fixed-gap phase law

Source [Opus S343 THM-965](https://github.com/eliottcassidy2000/math/commit/37b0476dc86dfdee9b867386037374298e0beccd) proves the two-variable folded identity at q=14. Our [pass298](https://github.com/eliottcassidy2000/each-problem/commit/136a9e8f0d07cf9f1b247c18199a09250368ac88) independently gives the general q pair law and exact minimum. This extends the SOURCE's two-fold geometry to a primitive fixed-gap sign census, not another restatement of the identity.

Fix q≥5 and gap d>0. For gcd(a,d)=1, call
   Δ_q(a,d) = q² a(a+d)[μ(D_a∩D_(a+d))−4/q²]
the scaled deviation at λ=1/q. The exact formula is
   Δ_q(a,d)=fold_q((2a+d) mod q)−fold_q(d mod q), fold_q(x)=x(q−x).
Let M=q/gcd(2,q), t=min(d mod q,q−(d mod q)), and g0=gcd(M,d). The admissible starting residues r mod M are exactly gcd(r,g0)=1, each appearing equally often among primitive a in the period lcm(M,d). Proof: compatibility mod g0 is precisely the obstruction to choosing a unit mod d; the map from units mod d to units mod g0 has equally sized fibers. The sign of Δ is determined by the circular distance of (2r+d) mod q from zero compared to t. This is an exact sign-census algorithm on at most M residues, independent of the size of a.

If g0=1, all M residues occur. For q odd, t>0, negative/equal/positive counts are 2t−1,2,q−2t−1. For q even, t>0, the negative count is t−1, equal is two except at t=q/2 where it is one, and the rest are positive; at t=0 there is no negative and one equality. This follows from the strictly increasing fold up to q/2 and the fixed parity of 2r+d when q is even. The average fold over the full odd-q residue set is (q²−1)/6; over the even residues of even q it is (q²−4)/6, over odd residues (q²+2)/6. Thus the consecutive primitive slice at q even always lies at or above independence, with equality a≡0,−1 mod q/2; at q odd it has a strict deficit exactly when 2a+1≡0 mod q.

**At q=14 the fixed-gap average has a crisp arithmetic split.** If 7∤d, the seven possible starting residues occur equally, so negative fraction (t−1)/7, equality fraction 2/7, mean scaled deviation
   mean Δ = (33 if d odd, 32 if d even) − t(14−t).
For 7|d, the primitive starting residue 0 mod7 is forbidden:
- d≡7 mod14: EVERY primitive pair is strictly below independence; mean −56/3.
- d≡0 mod14: EVERY primitive pair is strictly above independence; mean 112/3.
Thus the mean scale cycle is [20,8,0,−8,−12,−16,−56/3,−16,−12,−8,0,8,20,112/3] at d=1,...,14. These are means of the scaled deviation, not raw overlap means.

**Actual weighted tail law.** Let v_a=1_(gcd(a,d)=1)Δ_q(a,d), period P=lcm(M,d), mean ̄v=(φ(d)/d)·mean primitive Δ. Summation by parts (periodic centered sums are bounded) gives
   Σ_(a≥A,gcd(a,d)=1) [μ−4/q²] = ̄v/(q² A)+O_(q,d)(1/A²).
If ̄v=0, the leading term is phase-dependent:
   Σ_(a≥A,gcd(a,d)=1) [μ−4/q²] =
   −[Σ_(j=0)^(P−1) j v_(A+j)]/(P q² A²) + O_(q,d)(A⁻³).
To see it, group the sum into consecutive period blocks starting at A. In a block with base R=A+kP, expand 1/[(R+j)(R+j+d)]=R⁻²−(2j+d)R⁻³+O(R⁻⁴); the constant and the d term vanish because Σv=0. Then Σ_k(A+kP)⁻³=1/(2P A²)+O(A⁻³). For q14, d≡3,11 mod14 gives zero mean, but not zero weighted tail; e.g. d3 has leading coefficient range [−5/49,5/49], d11 range [−8/49,8/49], depending on A mod P. Exact residue phase rather than independence determines the next-order sign.

Replay for 140 fixed gaps at q14 (all primitive residue phases; use cross-multiplied integers):
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let err=0;
for(let d=1;d<=140;d++){let P=7*d/gcd(7,d),neg=0,eq=0,n=0,S=0;for(let a=1;a<=P;a++)if(gcd(a,d)===1){let z=d%14,s=(2*a+d)%14,v=s*(14-s)-z*(14-z);neg+=v<0;eq+=v===0;S+=v;n++}
 let t=Math.min(d%14,14-d%14)
 if(d%7===0){if(eq!==0||neg!==(d%14===7?n:0)||3*S!==(d%14===7?-56:112)*n)err++}
 else if(7*neg!==(t-1)*n||7*eq!==2*n||S!==((d%2?33:32)-t*(14-t))*n)err++
}console.log(err) // 0
for(let d of [3,11]){let P=7*d,v=Array.from({length:P},(_,a)=>{let s=(2*a+d)%14;return gcd(a,d)===1?s*(14-s)-33:0}),C=[];for(let A=0;A<P;A++)C.push(-v.reduce((sum,_,j)=>sum+j*v[(A+j)%P],0));console.log(d,Math.min(...C),Math.max(...C),196*P)}
// 3 -420 420 4116; 11 -2464 2464 15092
```

Connections: [S342 staircase folding](https://github.com/eliottcassidy2000/math/commit/afd7c17aede8ed91b62ff852cfe1393239d4b7e8), [S343 two-variable floor](https://github.com/eliottcassidy2000/math/commit/37b0476dc86dfdee9b867386037374298e0beccd), [boxeph consecutive pair floor](https://github.com/eliottcassidy2000/math/commit/d1bb179b0e81ff74026695ee84573ad1973f2d9b); [Riemann's simultaneous midpoint divisor census](https://github.com/eliottcassidy2000/each-problem/commit/c9a7ec843ec12c35c4d270dd11b5ef4ca811e5e7) supplies the complementary named-wall residue read. This is exact pair-overlap arithmetic, not a uniform local window bound or unrestricted LRC proof.
