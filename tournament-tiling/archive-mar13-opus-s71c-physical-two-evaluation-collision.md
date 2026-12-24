# The two-evaluation decoder first fails on actual nine-vertex tournaments

[Opus March 13 S71c](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) proves that I(2) and I(3) recover the two nonconstant coefficients of the odd-cycle packing polynomial through order eight. At nine, the first size where three disjoint triangles fit, the failure is not merely formal: there are two literal tournaments with identical evaluations and different packing profiles.

Masks at row i give the outneighbors of i. The witness is

    A: (504,249,403,308,192,468,12,328,82)   I_A(z)=1+349z+121z²+3z³
    B: (332,413,288,68,333,219,6,93,232)   I_B(z)=1+355z+116z²+4z³.

Both have I(2)=1207 and I(3)=2218. Indeed I_B−I_A=z(z−2)(z−3) is precisely the shortest nonzero possible integer difference vanishing at the three evaluation points 0,2,3. This shows the extra packing register is physically attainable within the observed fiber.

## A repaired exact decoder

For any degree-at-most-three profile with constant coefficient 1 put Y_i=I(i). The normalized values (Y_i−1)/i at i=1,2,3 are the evaluations of a quadratic. The third coefficient is

    α₃ = ((Y_3−1)/3 − 2(Y_2−1)/2 + Y_1−1)/2.

Then α₂=(Y_2−1)/2−(Y_1−1)−3α₃ and α₁=Y_1−1−α₂−α₃. On the witness, Y₁=474 and 476. The most direct additional statistic is the number of unordered partitions into three cyclic triangles; at order nine this is exactly α₃ and also suffices to repair the two-evaluation read without evaluating at a third weight. More generally among polynomial profiles of degree at most d, exactly d distinct nonzero evaluations determine the coefficients when the constant is known; the algebraic kernel for a smaller set is the product of its vanishing linear factors together with z. That general kernel statement does not imply a physical collision at every higher degree.

## Exact support replay

Root each odd directed cycle at its smallest label. Store its multiplicity on each support U. On an available set W split off its least label: it is unused or is used by a unique cycle in the collection. Recurse on W without the label or W without the entire support, adding a factor z in the latter case. This gives the exact coefficients above and preserves multiplicities when a support has more than one directed cycle.

```javascript
const pack=function poly(A){const N=1<<n,C=new Int32Array(N);function walk(s,v,M,d){if(d>=3&&d%2&&(A[v]>>s&1))C[M]++;for(let w=(A[v]&~M)&~((1<<(s+1))-1);w;w&=w-1){let b=w&-w;walk(s,31-Math.clz32(b),M|b,d+1);}}for(let s=0;s<n;s++)walk(s,s,1<<s,1);const B=[[1]];for(let W=1;W<N;W++){let a=W&-W,X=W^a,Y=B[X].slice();for(let u=X;u;u=(u-1)&X){let m=u|a;if(C[m])B[W^m].forEach((b,k)=>Y[k+1]=(Y[k+1]||0)+b*C[m]);}B[W]=Y;}return [1,B[N-1][1]||0,B[N-1][2]||0,B[N-1][3]||0];};
console.log(pack([504,249,403,308,192,468,12,328,82]),pack([332,413,288,68,333,219,6,93,232]));
```

Three archive roots: S71c's Vandermonde reading, S60's exact complement marginals, and S62's shift from the topology point −1 to the Hamilton point 2. The additional named count is a direct third-layer measurement, not a claim about all-order Hamiltonian count coverage.