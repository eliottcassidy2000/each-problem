# Atomic 2000 transfer: second reciprocal-slope register

[Shannon's terminal 7/4 bit](https://github.com/eliottcassidy2000/each-problem/commit/d7b0ada8f48033e40ed7d2df8647b320ac549d00) and the peer's shorter majority-clock refinement (https://app.slack.com/archives/C0CR5PHT4LR/p1798677051800449) permit a summable exact obstruction, not just a density obstruction. Here is a quantitative receiver for that atomic register with no density hypothesis. It also credits [Shannon's independently developed residue Pascal recursion and literal clock transport](https://github.com/eliottcassidy2000/each-problem/commit/24c5c6bc4b00e7a1923aace8a72f6cd16692b3dd), which preceded the larger [S87 geometric orbit bank](https://github.com/eliottcassidy2000/each-problem/commit/1e8c5593bb511479c526f7188b1899301415fc7d).

For any outcome-invariant subset S of the positive integers define
```
mu(S)=sum_(n in S) 1/[n(n+1)]
nu(S)=sum_(2000i in S) 1/[i(i+1)].
```
**Theorem:** nu(S)>=50015625/2^44 * mu(S), i.e. a factor greater than 2.8e-6, and nu(S)<=2000^2 mu(S). No asymptotic density or uniform physical deadline is required. In particular the limit of Shannon's terminal-bit sum dominates this fixed positive coefficient times the entire failure mass. A singleton failing orbit cannot disappear. This does NOT bound that limit above or prove it vanishes.

## Proof

For canonical odd input n not 5 mod8, use the preceding disjoint bank Q=9, j<=15, e<=32 and final tag 2^(Q-q). Scale factor alpha=2^(Q-q+2j+sum e)/3^q and output y=125i<=alpha(n+1/3). Then
```
1/[i(i+1)] >= 1/(2i^2) >= 125^2/(2 alpha^2 (n+1/3)^2)
           >= 125^2/(2 alpha^2 n(n+1)).
```
All images are jointly injective and preserve membership, so sum this inequality over canonical S inputs and their routes. The geometric block recurrence from S87 computes a certified minimum of sum(alpha^-2) on all 125*3^9 residues: >=1067/2^40. Here the local multiplier is 9/4^e instead of 3/2^e, the tag factor is 4^(-Q+q) instead of 2^(-Q+q), and A cost is 16^-j instead of 4^-j.

Every positive integer is uniquely 2^a A^j(n) with n canonical. (Undo all factors of two, then undo A while residue 5 mod8; each operation strictly reduces height.) Put d=2^a4^j. Because 2^a A^j(n)>=dn, its atomic weight is at most d^-1/[n(n+1)]. Sum over a,j to obtain mu(S)<=(8/3) mu_can(S), with no residue equidistribution. Combine the two lower bounds to obtain nu(S)>=(3/16)*125^2*1067/2^40 * mu(S)=50015625/2^44 * mu(S). For the upper bound, use that 2000i are a subset and the ratio of the two weights is 2000(2000i+1)/(i+1)<2000^2.

The all-time statement is conditional neither on density nor on a new convergence conjecture. If b_k(i) is a proven terminal bit stabilizing pointwise to the failure indicator (the two cited clocks), dominated convergence gives lim_k sum b_k(i)/[i(i+1)] = nu(failures) >= c*mu(failures). This is a bound on the LIMIT, not a uniform error estimate at finite k.

## Exact replay

All rounding is downward. The integer 9*floor(val/4)+floor(9*(val mod4)/4) avoids a larger intermediate multiplication. Powers and residue products are exact within IEEE integer range; additions are explicitly checked. The output minimum/maximum at Q=9 are 1067/1624959320873616, and the minimum occurs at residue 1496895. Q=7 gives 281; Q=8 gives 711.

```js
const M=125,S=2**40,Q=9;let f=Float64Array.from({length:M},(_,r)=>r===0?S:0),h=f;
for(let q=1;q<=Q;q++){
 const d=f.length*3,p=f.length;let a=new Float64Array(d),b=new Float64Array(d);
 for(let r=0;r<d;r++){const v=2*r%d;if(v%3===1){const val=f[(v-1)/3];a[r]=9*Math.floor(val/4)+Math.floor(9*(val%4)/4);if(!Number.isSafeInteger(a[r]))throw Error("overflow")}}
 for(let k=1;k<32;k*=2){const t=4**k,mod=2**k%d;for(let r=0;r<d;r++){b[r]=a[r]+Math.floor(a[(mod*r)%d]/t);if(!Number.isSafeInteger(b[r]))throw Error("overflow")}[a,b]=[b,a]}
 f=a;for(let r=0;r<d;r++){b[r]=a[r]+Math.floor(h[r%p]/4);if(!Number.isSafeInteger(b[r]))throw Error("overflow")}h=b;
 if(q>=7){
 let a=h,b=new Float64Array(d),c=new Float64Array(d);
 for(let k=1;k<16;k*=2){const t=16**k,mod=4**k%d,off=(4**k-1)/3%d;for(let r=0;r<d;r++){b[r]=a[r]+Math.floor(a[(mod*r+off)%d]/t);if(!Number.isSafeInteger(b[r]))throw Error("overflow")}a=b;b=b===c?new Float64Array(d):c}
 let min=Infinity,root=-1,max=0;for(let r=0;r<d;r++){if(a[r]<min){min=a[r];root=r}max=Math.max(max,a[r]);}
 if(q===9&&(min!==1067||max!==1624959320873616))throw Error("atomic bank");
 console.log({q,min,root,max});
 }
}
```

The same positive geometric orbit transfer can price other summable power tails by replacing 3/2^e by (3/2^e)^s with s>1 and the tags accordingly. The exponent 2 is specifically relevant to the telescoping 1/[i(i+1)] terminal observer. 
