# Walsh mass does not make a one-way transition at order thirteen

[Opus March 12 S62b](https://github.com/eliottcassidy2000/math/commit/fe6bba0ce285bda449a882088d854264c12cca28) reports that degree-four Walsh energy jumps from about 15.9% at order 11 to 81.6% at 13, and suggests a phase transition. The proposed permanent dominance does not follow. A composite next scale, order 15, already returns to quadratic majority, **but quadratic maximization still fails to select the true maximum**. This decouples Walsh variance concentration from extremal fidelity.

Use the full labelled circulant cube with m=(n−1)/2 signs choosing ±s for each s=1,…,m. Write W(U)=Σ_x H(x)(−1)^(U·x) for the unnormalized integral Walsh transform. The following are exact sums of W(U)² by degree; constant terms are omitted.

| n | degree 2 | degree 4 | degree 6 | full maximum H | best actual H among quadratic maximizers |
|---:|---:|---:|---:|---:|---:|
| 7 | 2352 | 0 | 0 | 189 | 189 |
| 11 | 379843200 | 71593280 | 0 | 95095 | 95095 |
| 13 | 185202865536 | 819461358144 | 0 | 3711175 | 3704857 |
| 15 | 12470213795328000 | 7202238566860800 | 58079031321600 | 198464295 | 197728485 |

Thus the quadratic fraction of nonconstant energy is exactly the quotient of the degree-2 entry by the sum of the three columns; it is 63.2026% at 15, versus 18.4343% at 13. Yet at 15 every quadratic maximizer loses at least **735,810** actual Hamiltonian paths. At 13 the corresponding loss is 6,318. The quadratic envelope here is maximized exactly over the sign cube, not via SDP, and there is no claim about order-15 tournaments outside the circulant cube.

## Calculation and two reasons to retain the residue

On each cube use ordinary endpoint/subset DP for H. Apply the integer butterfly to the whole bank. Conway-style reversal here requires no averaging: complementing all m signs is taking the converse, hence all odd-degree rows vanish exactly. To compare the actual target with a quadratic comparator, set all Walsh entries above degree two to zero, and butterfly again. The result is 2^m times the quadratic value at each cube point. Maximizing this numerator avoids tolerances and allows every tied maximizer in the comparison.

```javascript
const h=(n,S)=>{const L=2**n,dp=new Float64Array(n*L),A=Array.from({length:n},(_,i)=>S.reduce((s,a)=>s|1<<((i+a)%n),0));for(let i=0;i<n;i++)dp[n*(1<<i)+i]=1;for(let mask=1;mask<L;mask++)for(let w=mask;w;w&=w-1){const v=31-Math.clz32(w&-w),e=dp[n*mask+v];if(e)for(let u=A[v]&~mask;u;u&=u-1){const b=u&-u,k=31-Math.clz32(b);dp[n*(mask|b)+k]+=e;}}return dp.slice(n*(L-1)).reduce((a,b)=>a+b,0);};
const deg=i=>i.toString(2).replace(/0/g,"").length;
function fw(a) {
  for(let b=1;b<a.length;b*=2) for(let i=0;i<a.length;i++) if(!(i&b)){
    const x=a[i],y=a[i|b];a[i]=x+y;a[i|b]=x-y;
  }
  return a;
}
for(const n of [7,11,13,15]){
  const m=(n-1)/2,N=1<<m;
  const H=Array.from({length:N},(_,b)=>h(n,Array.from({length:m},(_,i)=>
    b>>i&1?i+1:n-i-1)));
  const W=fw(H.slice()), E=Array(m+1).fill(0n);
  W.forEach((v,i)=>E[deg(i)]+=BigInt(v)*BigInt(v));
  const Q=fw(W.map((v,i)=>deg(i)<=2?v:0)), q=Math.max(...Q);
  console.log(n,E,Math.max(...H),Math.max(...H.filter((_,i)=>Q[i]===q)));
}
```

The exact integers fit Float64 here: the path DP is bounded by 15!, and the two butterflies at these orders are bounded by 128² times the maximum computed H. Energy uses BigInt. S62's Hessian modes, S60's score-energy frontier, and S58's higher-pack reversal are three independent archive routes to the same distinction: a dominant projected statistic need not preserve the winner.