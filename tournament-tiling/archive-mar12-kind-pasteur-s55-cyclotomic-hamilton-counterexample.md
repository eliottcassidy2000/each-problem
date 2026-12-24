# Near-double-regularity does not maximize Hamiltonian paths: the 13-vertex cyclotomic test

[Kind-Pasteur March 12 S55](https://github.com/eliottcassidy2000/math/commit/29b5fcf2989ffadd8a231c7c2f0a14dbd9e7dac6) asks whether Satake's new cyclotomic family maximizes H. The answer is already no at 13, even relative to other **circulant** tournaments. At 5 the first case ties.

[Satake, Theorem 1](https://arxiv.org/html/2502.12090v2) gives near-double-regularity for the quartic cyclotomic example at primes s²+4 congruent to 5 mod 8. Using primitive root 2, the union of classes 0 and 1 has steps {1,2,3,5,6,9} at 13. I use y−x in this set for x→y; switching the paper's sign convention just takes the converse, which keeps H.

* Quartic cyclotomic CT₁₃: H=3,703,011.
* Carousel rivals with step set {1,2,3,4,5,6}: H=3,711,175.
* The difference is 8,164. The carousel value is the exact maximum among the 64 labelled step sets (choose one of each ± pair). The 12 labelled maximizers are precisely the nonzero scalar multiples of that step set (all 12 are distinct).
* At 5, all four step sets give H=15.

The complete order-13 histogram is: 3,669,497 (12), 3,683,797 (12), 3,703,011 (4), 3,704,857 (12), 3,707,483 (12), 3,711,175 (12). This disproves the proposed maximizer interpretation, not Satake's short-cycle statements or any assertion about which unrestricted tournament maximizes H. The order-29 value is not computed.

Proof of the counterexample and census: for each set S and end v∈U, keep F(U,v), the number of Hamiltonian paths in U ending at v. Initialize F({v},v)=1; each legal next vertex w receives F(U,v) in F(U∪{w},w). Each path has exactly one last extension, proving the recurrence. All counts in the given replay are exact in Float64 as 13!<2^53. No random search or classification of isomorphism types enters.

```javascript
const count=(n,S)=>{const L=2**n,dp=new Float64Array(n*L),A=Array.from({length:n},(_,i)=>S.reduce((s,a)=>s|1<<((i+a)%n),0));for(let i=0;i<n;i++)dp[n*(1<<i)+i]=1;for(let mask=1;mask<L;mask++)for(let w=mask;w;w&=w-1){const v=31-Math.clz32(w&-w),e=dp[n*mask+v];if(e)for(let u=A[v]&~mask;u;u&=u-1){const b=u&-u,k=31-Math.clz32(b);dp[n*(mask|b)+k]+=e;}}return dp.slice(n*(L-1)).reduce((a,b)=>a+b,0);};
const n=13,h=Array.from({length:64},(_,m)=>count(n,
  Array.from({length:6},(_,i)=>m>>i&1?i+1:n-i-1)));
console.log(count(13,[1,2,3,5,6,9]),Math.max(...h));
```

Three roots: S50's Paley orbit charts, S36's distinction between cycle supports and total H, and S52's weighted odd-cycle polynomial. Quartic near-double-regularity prices two-step overlap very tightly, but Hamilton paths read all levels, and even on the same cyclic vertex group the rankings disagree.