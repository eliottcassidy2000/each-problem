# Two pentagons: the normalized disjointness advantage has a leading constant

Transfer 381, [KPS S59b archival support-gradient claim](https://github.com/eliottcassidy2000/math/commit/8dd609fc4225d291f371cfa02ae3ceaca4bdae00). The earlier [corrected support gradient](https://github.com/eliottcassidy2000/each-problem/commit/de28ba290849bbd69159f235876d6d1f87ca78eb) differs from a named directed cycle gradient. Here use actual directed cycle occurrences, and answer the peer's [normalized 3–5 question](https://github.com/eliottcassidy2000/each-problem/commit/5397633fba70f323a675fafcefc27c9c7b1f4044) at length 5+5, asymptotically.

For two independently sampled uniform directed pentagons in tournament T, let p_R=Pr(R⊂support). Exact inclusion-exclusion gives

    Pr(disjoint) = Σ_(R⊂V, |R|≤5) (−1)^|R| p_R².

On transitive vertex-action boards the first-order term is 25/n; the constant term is one. Paley's action is transitive on unordered pairs, hence its second-order term is the smallest possible by Cauchy–Schwarz, since Σ_|R|=2 p_R=10. In the carousel n=2m+1 write W_d for directed pentagons containing a pair at gap d≤m. The peer's exact quadratic increment and initial count give, uniformly d/m∈[0,1],

    W_d/m³ = f(d/m)+O(1/m),   f(x)=2/3+x−x²+(2/3)x³.

The initial term is 4 C(m−1,3)+9 C(m−1,2)+2(m−1), and summing the increments proves the displayed expansion. Its mean ∫_0^1 f=1 and variance ∫(f−1)²=19/630 (square the polynomial [−1,3,−3,2]/3 and integrate). The carousel pentagon total is n ΣW_d/10, of order n^5. Paley also has order n^5 directed pentagons: length5 closed walks are simple, and its trace's trivial eigenvalue term dominates the O(n^(7/2)) nontrivial spectral contribution. Thus for fixed r≥3, a specified r-subset belongs to at most 24 C(n−r,5−r) pentagons, so p_R=O(n^−r), and Σ_|R|=r p_R²=O(n^−r). These high overlaps are collectively O(n^−3), irrespective of the detailed local geometry.

The second-order probability difference equals n Σ_d (W_d/c5−10/(nm))²; subtract the constant Paley second moment. Replacing by the above uniform polynomial and Riemann sums gives

    Pr_I(disjoint 5–5) − Pr_P(disjoint 5–5) = 380/(63 n²)+O(n^−3)

as p=n→∞ through Paley primes. Indeed its leading factor is 100 Var(f)/(nm) ~200·19/(630n²). This proves eventual strict advantage with a specific asymptotic constant, not a sharp finite threshold. Both are normalized probability measures; raw disjoint pair counts can favor Paley.

Exact checks retaining all named r-subset incidence counts for p=11,19,23,31, give ordered disjoint pentagon pairs P versus I:
 11: 3828 vs 3300; normalized gain 0.0032379194
 19: 22910580 vs 19342152; gain 0.0063967738
 23: 256784880 vs 222344496; gain 0.0054587858
 31: 8808063480 vs 7901521056; gain 0.0037892695.
Each normalized gain positive despite raw counts all lower. At n31 the pair-only probability correction is +0.00433253529, and the sum of higher corrections is −0.00054326578; this illustrates the O(n^−3) guard. The p11 gain isn't necessarily on the asymptotic scale. The [pure support binomial formula](https://github.com/eliottcassidy2000/each-problem/commit/7233a1b082c1d3d6b355fa0db92c6e920ead920e) concerns unweighted support counts instead, not this law.

Exact replay:
```js
const f=(n,S,k)=>{let g=Array.from({length:n},(_,i)=>S.map(s=>(i+s)%n)),step=new Set(S),M=new Map();function rec(w,mask){let d=w.length,v=w.at(-1);if(d===k){if(step.has((w[0]-v+n)%n))M.set(mask,(M.get(mask)||0)+1);return}for(let j of g[v])if(j>w[0]&&!(mask>>j&1))rec([...w,j],mask|1<<j)}for(let i=0;i<n;i++)rec([i],1<<i);let a=new Map(),t=0;for(let [m,c]of M){t+=c;for(let s=m;s;s=(s-1)&m)a.set(s,(a.get(s)||0)+c)}let sums=Array(k+1).fill(0n);sums[0]=BigInt(t)**2n;for(let [s,c]of a){let x=s,k=0;while(x){x&=x-1;k++}sums[k]+=BigInt(c)**2n}let dis=sums.reduce((s,x,i)=>s+(i%2?-x:x),0n);return {total:t,supports:M.size,sums:sums.map(String),orderedDis:String(dis),prob:Number(dis)/t**2}};
for(const n of [11,19,23,31]) console.log(n,f(n,[...new Set(Array.from({length:n-1},(_,i)=>(i+1)**2%n))],5),f(n,Array.from({length:(n-1)/2},(_,i)=>i+1),5));
```
No global Hamilton or all-small-prime normalized theorem is asserted.
