# Odd-departure numerator clock: exact finite dyadic fibres and critical entropy

25 Dec 2026. Read pinned Plasma [index_of_notation.tex L1–300](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/appendices/index_of_notation.tex#L1-L300), including its distinct clock R(x)=3x+2^ν₂(x), time ℓ_j(x)=ν₂(R^j x) of the next odd departure, shortcut T, parity counts, and density/mark/entropy notation. Here is an independent exact finite read on R, not a deduction about convergence. It complements the recent inverse-duration tilted class discussion by measuring physical dyadic information on the *forward numerator clock*, not the ternary inverse-gap residue.

Define R(0)=0 modulo any power2, extend ν₂ on residues by ∞ at zero, and set R_m(x)=3x+2^ν₂(x) mod 2^m for nonzero residues. It is well-defined: if two integers agree mod2^m, either their valuations agree below m or both terms reduce to zero. Each nonzero residue strictly increases its valuation until zero.

**Exact fibre theorem.** On Z/2^m and j≥0, an output z of valuation r<m has exactly binom(r,j) preimages under R_m^j, whereas zero has Σ_(i=0)^min(j,m) binom(m,i) preimages. Out-of-range binomial coefficients are zero.

Proof: for any positive integer x, if r is the time of its (j+1)st odd departure under T (counting the first as departure at time r=ν₂(x)), then R^j(x)=2^r T^r(x). This follows recursively because an odd departure from y is T(y)=(3y+1)/2, and each following halving moves the removed power of2 into the valuation of the lifted numerator. If the full m-bit shortcut parity word contains at most j odd departures, the lifted output is zero mod2^m. Conversely a nonzero output of valuation r means exactly j odd departures in the first r parity bits and an odd at r.

For any prefix word of length r and j odd departures, its start is one residue class mod2^r (the elementary parity-vector bijection: at the next bit the old affine map has odd coefficient after removing the fixed 2^r, so either next parity selects exactly one lift). Writing the start as a+2^r t, the corresponding T^r(x)=T^r(a)+3^j t, where t ranges over Z/2^(m−r); a=0 can be represented by a positive lift if desired. Multiplication by 3^j is invertible mod2^(m−r). Hence exactly one of these start residues maps to the prescribed odd quotient z/2^r. This proves the binomial fibre including all words, not a heuristic gap law. Zero's count follows by the same parity bijection at m bits.

## Entropy of the literal output

For uniform X mod2^m, write Q=ν₂(R_m^j(X)) capped at m. Then
    Pr(Q=r)=2^(−r−1) binom(r,j), 0≤r<m,
    Pr(Q=m)=2^(−m)Σ_(i≤j)binom(m,i).
Conditional on r<m the output is uniform among its 2^(m−r−1) residues. Thus in bits
    H(R_m^j(X))=H(Q)+E[(m−Q−1) 1{Q<m}].
This is exact. It equals the information about the uniform input that survives the lifted R clock; it is not an independence/restart premise on selected actual positive Collatz survivors.

Let j=floor(m/2+s√m) for fixed real s. The uncapped valuation R_time is the index of success j+1 among independent fair bits, distributed as sum of j+1 independent positive geometric(1/2) gaps minus1. Its mean is 2j+1 and variance 2(j+1); Q=min(R_time,m). The central limit theorem and bounded normalized second moments imply uniform integrability of (m−R_time)_+/√m. Since H(Q)≤log₂(m+1)=o(√m), the exact formula gives the critical entropy law
    H(R_m^j(X))/√m → φ(2s)−2s Φ(−2s),
where φ,Φ are standard normal density and distribution function. The formula follows by integrating the positive part of a normal of mean −2s and unit variance. For fixed α<1/2, j=floor(αm), it also gives H/m→1−2α, by the law of large numbers and boundedness of the residual length; for α≥1/2 H/m→0. The sublinear transitional information at α=1/2 is precisely √m/√(2π).

## Exact replay
```js
function C(n,k){if(k<0||k>n)return 0;let x=1;for(let i=1;i<=k;i++)x=x*(n-i+1)/i;return x}
function v(x){if(x===0)return Infinity;let r=0;while(x%2===0){x/=2;r++}return r}
let checks=0;
for(let m=1;m<=12;m++){let M=1<<m,arr=Array.from({length:M},(_,i)=>i);
 for(let j=0;j<=m;j++){let f=Array(M).fill(0);for(let x of arr)f[x]++;
 if(f[0]!==Array.from({length:j+1},(_,i)=>C(m,i)).reduce((a,b)=>a+b,0))throw Error("zero fibre");
 for(let x=1;x<M;x++){if(f[x]!==C(v(x),j))throw Error("named fibre");checks++}
 arr=arr.map(x=>x===0?0:(3*x+2**v(x))%M)
 }}
```

Three archive mechanisms: [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [phase-halving tower](https://github.com/eliottcassidy2000/math/commit/5cd5533964f2c3d1761875138cd6007cf3b65162), and [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354). The finite map and entropy are exact; neither implies descent of T on a fixed integer. Next contiguous source index_of_notation.tex L301.