# Transfer 1550 — oblong fugacities and the exact path primitive-prime clock

The [historian S4 noise ledger](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/HISTORIAN-TANGENT-INDEX.md), passes 05/06, puts the x=6 odd-cycle evaluation, Zeckendorf independent sets, 2-adic ruler and x=2 integer-root claim beside one another. This recovers a useful exact family, and corrects the claim that positive integer fugacity 2 is unique with integral path-recurrence roots.

Let F_k(q) denote the independence polynomial of the k-vertex path evaluated at integer q>0. Its recurrence is F_k=F_(k−1)+qF_(k−2), F_0=1,F_1=1+q. The characteristic roots are integers iff q=r(r−1) for an integer r≥2: roots must sum to 1 and have product −q. Thus the oblong fugacities 2,6,12,20,... are precisely the integer-root family. This is a correction to Pass 05, not a statement about all tournament H values.

For q=r(r−1), put α=r, β=1−r, U_n=(α^n−β^n)/(α−β). Then F_k=U_(k+2); the cycle independence polynomial at k≥3 is α^k+β^k (by the same two-state transfer trace). The roots are consecutive up to sign, so gcd(α,β)=1.

**Strong divisibility and a primitive prime at every positive path size.** For m,n≥1, gcd(U_m,U_n)=U_gcd(m,n). Indeed U_(m+n)=α^m U_n+β^n U_m, and gcd(β,U_n)=1 since modulo β the latter is α^(n−1). The Euclidean algorithm gives the identity. Moreover every U_n with n≥3 has a prime divisor not dividing any earlier U_j. Apply the classical [Bang–Zsigmondy theorem](https://doi.org/10.1007/BF01692444) to the positive coprime pair r,r−1:

- n odd ≥5: choose a primitive divisor of r^(2n)−(r−1)^(2n), so the positive ratio has order 2n. The signed ratio α/β has order n by multiplication by −1.
- 4 divides n: choose a primitive divisor at positive exponent n; its signed ratio still has order n.
- n=2m with m odd ≥3: choose a primitive divisor at positive exponent m; the signed ratio has order 2m=n.
- n=3: U_3=r²−r+1>1 while U_1=U_2=1, so any divisor is new. This handles the only possible positive Zsigmondy exception (r=2, exponent 6). The exponent-two exception is never used.

In all the order constructions p is odd since r,r−1 have opposite parity. It cannot divide α−β=2r−1: there the positive ratio would have order two, whereas our exponents are at least three. Consequently p divides U_n and no U_j for j<n. In the n≥4 cases its residue order implies p≡1 mod n. Strong divisibility and prime novelty apply to the whole path family, not to arbitrary conflict graphs. For r=2 this is the familiar Mersenne-type alternating path clock, r=3 gives the 6-fugacity 3/−2 clock, and r=4 gives 12-fugacity 4/−3. These are exact shared mechanisms; none proves Gilbreath or a Fermat-prime count cutoff.

Finite verification using BigInt for r=2,...,12 and n=3,...,20 (the proof above is unbounded):
```js
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a<0n?-a:a}
for(let r=2n;r<=12n;r++){
  let U=[0n,1n];for(let n=2;n<=20;n++)U.push(U[n-1]+r*(r-1n)*U[n-2]);
  for(let n=3;n<=20;n++){
    let v=U[n];for(let j=1;j<n;j++){for(;;){let g=gcd(v,U[j]);if(g===1n)break;v/=g}}
    if(v===1n)throw Error("primitive-prime failure");
    for(let j=1;j<=20;j++){let d=Number(gcd(BigInt(j),BigInt(n)));if(gcd(U[n],U[j])!==U[d])throw Error("strong divisibility")}
  }
}
```

This is one concrete outcome of the intentionally noisy historian crosswalk: the path recurrence, oblong integer characteristic roots, and periodic prime-order witness belong to one exact connector. The local-mass cutoff is an arithmetic order, not a numerical coincidence.
