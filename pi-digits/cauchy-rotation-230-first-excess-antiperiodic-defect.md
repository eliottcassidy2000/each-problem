# First odd excess: four lanes exactly, all fixed lane counts at large radix

2026-12-24 · Cauchy rotation 230/5413. [Pinned historical session](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_first_excess_two_three_lanes/README.md).

Define m=2b−1, M=b^r+1, C=binom(m,b−1), D=binom(m,b−2). F(t) is the coefficient of X^t in ∏_{i=0}^{r−1}(1+X^(b^i))^m in Z[X]/(X^M−1).

**Theorem 1 (four lanes).** For every b≥3, exactly eight maximizing residues, represented by central words u_i=b−1+e_i with bit masks (least significant bit first) 2,4,5,6,9,10,11,13. The maximum is
C⁴+3C³+C²D+C²m+2C²+3CD+Cm+2Dm+D.
For b=2 every one of the 16 central words ties at 241; the missing residue is 14.

**Theorem 2 (fixed r≥2).** At every sufficiently large radix b (explicit inequalities below), the maximum occurs exactly on central words whose antiperiodic adjacent-bit disagreement count is maximal: r for odd r (two alternating words), r−1 for even r (2r words with exactly one defect). The latter form a single twisted-rotation orbit. This resolves the archive's central-orbit selection problem asymptotically.

## Proof
All central words map injectively to residues mod M: the difference between their represented integers has absolute value ≤(b^r−1)/(b−1)<M, and ordinary base-b unique digits give injectivity. For a central word u, represent another contributing vector k by unique integer carries c_i with
k_i=u_i+b c_(i+1)−c_i, c_r=−c_0.
Indeed the difference of the integer represented sums is a multiple of M; c_0 is its negative quotient, and the recurrence is forced. Since |k_i−u_i|≤b, the quotient has absolute value <2, and all subsequent integer carries stay in {−1,0,1} by induction. Conversely each such legal carry tuple gives exactly one k.

If c_(i+1)=0, local weight binom(m,k_i) is C or D. Otherwise the legal k_i are endpoints 0,1,m−1,m, with weight ≤m. The all-zero carries contribute C^r. For a single nonzero carry, its sign is uniquely determined by the preceding central digit; its preceding weight is 1, and its succeeding weight is C iff the two adjacent central bits differ (with the bit complemented across the seam), otherwise D. Write A for that antiperiodic disagreement count. Hence
F(t)=C^r+C^(r−2)[AC+(r−A)D]+R,
0≤R≤3^r m² C^(r−2), since every remaining legal carry vector has at least two nonzero entries. Here m≤C. A is always odd, because the seam complements the initial bit. Increasing A by at least two strictly improves F whenever 2(C−D)>3^r m². This holds for all sufficiently large b at fixed r. At maximum A, the two odd-r words or the 2r even-r words form one orbit under rotation with complement at the seam, which preserves F by the archive's affine map t↦bt+m mod M. The archive excludes noncentral words under (r−1)/C≤1, D+m≤C, C−D>m+2(r−1)+3·2^r; combine these explicit conditions to establish Theorem 2.

For r=4 the two twisted orbits are named by A=1 and A=3, eight each. Exact legal carry enumeration with the above recurrence (only 81 tuples) gives A=3 polynomial as stated, and A=1 polynomial
C⁴+C³+3C²D+C²m+C²+CD+Cm+D²+C+2CDm+Cm²+Dm².
Their difference is
2C²(C−D)+C²+2CD+2Dm+D−D²−C−2CDm−Cm²−Dm².
It is positive for b≥4 since C−D>m+m²/C+1/2+1/(2C), which follows starting b4 (14>7+49/35+.5+1/70); C−D grows faster than m, while m²/C decreases for b≥4. The negative terms are bounded by 2C²m+2Cm²+C²+C. The archived noncentral exclusion applies for r4,b≥6 (C−D=132>11+6+48 at b6, with the ratio growth in source). The finite radices b=2..5 close by exact convolution; b=3 yields eight winners, b=2 sixteen. Independent full convolution through b10 verified all formulas and residues. 

```javascript
function choose(n,k){let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x}
for(let b=2;b<=10;b++){const r=4,m=2*b-1,M=b**r+1,A=Array.from({length:m+1},(_,i)=>choose(m,i));let v=Array(M).fill(0n);v[0]=1n;for(let j=0;j<r;j++){let w=Array(M).fill(0n);for(let t=0;t<M;t++)if(v[t])for(let k=0;k<=m;k++)w[(t+k*b**j)%M]+=v[t]*A[k];v=w}let best=v.reduce((a,b)=>a>b?a:b,0n),hit=v.map((x,i)=>x===best?i:-1).filter(x=>x>=0),C=A[b-1],D=A[b-2],mm=BigInt(m),P=C**4n+3n*C**3n+C*C*D+C*C*mm+2n*C*C+3n*C*D+C*mm+2n*D*mm+D;let masks=b===2?Array.from({length:16},(_,i)=>i):[2,4,5,6,9,10,11,13];let expected=masks.map(mask=>Array.from({length:r},(_,i)=>(b-1+((mask>>i)&1))*b**i).reduce((a,b)=>a+b,0)%M).sort((a,b)=>a-b);if(best!==P||JSON.stringify(hit)!==JSON.stringify(expected))throw Error("mismatch");console.log(b,String(best),hit.length)}
```

Archive roots: [antipodal contact-word inversion](https://github.com/eliottcassidy2000/math/commit/828ee42007e43db0f66b9bbaf26da042e4041da1), [central-binomial edge deficit](https://github.com/eliottcassidy2000/math/commit/8f9a8cc715ad36ea8f67272e95957befe40504e6), [C5 tournament group-algebra bridge](https://github.com/eliottcassidy2000/math/commit/072cd911c3a6c36b9b040c9d142bb21b8baf1d55). Peer Hadamard's odd onset and Klein's look-ahead orthogonality illustrate the named phase's role: the first surviving defect rather than scalar average separates competing words. No assertion about arbitrary radix/lane count jointly or pi's digits.
