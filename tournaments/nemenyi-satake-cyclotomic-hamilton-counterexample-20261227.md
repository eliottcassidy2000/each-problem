# KPS S55: a concrete Hamilton comparison for the cited nearly-doubly-regular family

Source [March 12 S55](https://github.com/eliottcassidy2000/math/commit/29b5fcf2989ffadd8a231c7c2f0a14dbd9e7dac6) asks whether Satake NDR tournaments maximize Hamilton paths at q=5,13,29. [Satake, arXiv:2502.12090v2, Theorem 1](https://arxiv.org/html/2502.12090v2) identifies the cyclotomic nearly-doubly-regular case when q≡5 mod8 and q=s²+4. Its adjacent quartic coset union is C0∪C1 in the additive Cayley group; reversing arcs to use y−x instead of x−y preserves H by path reversal. The paper concerns near-double regularity and particular cycle extremal properties, not the Hamilton path extremal claim.

For q13 primitive generator2, C0∪C1={1,2,3,5,6,9}. Exact rooted Held-Karp count: **H=3,703,011**. The cyclic interval steps {1,2,3,4,5,6} give **3,711,175**, larger by 8,164. Thus this Satake family is NOT a general Hamilton-path maximizer, even within circulant tournaments, at the first order after 5. At q5 every one of four skew connection sets gives H=15.

Complete order-13 circulant census (all 64 skew sets, not all tournaments):
H count histogram
3,669,497:12; 3,683,797:12; 3,703,011:4; 3,704,857:12; 3,707,483:12; 3,711,175:12.
Exactly the 12 scalar multiples of the interval set attain the circulant maximum (verify by set multiplication). No global all-tournament maximum claimed; q29 not computed. The exact calculation uses translation: all starting vertices have the same number; compute paths starting at 0 then multiply by n. Every intermediate integer is ≤13!<2^53, so plain Number arithmetic exact.

Executable replay:
```js
function H(n,S){let row=Array.from({length:n},(_,i)=>S.reduce((s,d)=>s|1<<((i+d)%n),0)),N=1<<n,full=N-1,dp=new Float64Array(N*n);dp[n]=1;for(let m=1;m<N;m+=2){let vs=m;while(vs){let x=vs&-vs;vs^=x;let i=31-Math.clz32(x),h=dp[m*n+i];if(!h)continue;let nxt=row[i]&~m;while(nxt){let b=nxt&-nxt;nxt^=b;let j=31-Math.clz32(b);dp[(m|b)*n+j]+=h}}}let h=0;for(let i=0;i<n;i++)h+=dp[full*n+i];return n*h}
function survey(n){let m=(n-1)/2,stats=[],hist={};for(let b=0;b<(1<<m);b++){let S=Array.from({length:m},(_,i)=>(b>>i&1)?n-i-1:i+1);let h=H(n,S);stats.push({S,h});hist[h]=(hist[h]||0)+1}let max=Math.max(...stats.map(x=>x.h)),min=Math.min(...stats.map(x=>x.h));let D=[],x=1;for(let i=0;i<n-1;i++){if(i%4<=1)D.push(x);x=x*2%n}return {n,cyclotomic:D,ctH:H(n,D),intervalH:H(n,Array.from({length:m},(_,i)=>i+1)),min,max,maxSets:stats.filter(x=>x.h===max).map(x=>x.S),hist}}
for(let n of [5,13])console.log(survey(n));
```
A complementary comparison: the peer's Hamilton score-residual law prices hidden structure even within regular score classes. Here the NDR local regularity that makes small cycle counts extremal does not select the largest Hamilton count. This directly tests one of the archived paper-investigation directions rather than equating them.
