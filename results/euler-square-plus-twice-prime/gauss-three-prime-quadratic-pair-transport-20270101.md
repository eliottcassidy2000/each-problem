# Pairwise quadratic-indicator bank on {3,p,q}: exact flow test and sharp candidate bound

Follow-up to the Euler seminar's universal first-order reflected bank, Parmenides's full pairwise residue windows, and Heraclitus's two-site witness matching. Define a universal bank as a nonnegative probability distribution on positive odd integers a<=A satisfying for every pair of distinct primes among {3,p,q}, and every N mod that pair, the exact CRT joint law for the indicators a²==N modulo each prime. Equivalently the two square signatures have the same pair marginal as independent uniform residues. This is uniform in N (the bank does not depend on N), but retains only square signatures, not the lost independent signs. All physical roots must of course fit in the positive candidate range of the particular Euler input.

## Theorem (lower bound):
For primes 3<p<q, A>=(p+2)q. This is strictly stronger than the naive largest-pair modulus pq bound.

Proof: condition on q|a; its mass is 1/q. Pairwise exactness at q,p says that t=a/q, an odd positive integer, has square signature mod p with probabilities 1/p at zero, 2/p at each nonzero square. Pairwise exactness at q,3 says Pr[3|t | q|a]=1/3. If A<(p+2)q, then every such t is at most p (the next odd after p is p+2). The zero signature mod p forces t=p to be present. The positive odd integers 1,3,...,p constitute exactly one representative for every sign class in Z/p. Thus their conditional weights are forced. If p=6k+1, the divisible-by-three representatives are the k numbers 3,9,...,6k-3, all nonzero mod p, and the forced probability is 2k/p=1/3-1/(3p). If p=6k+5, there are k+1, and the forced probability is (2k+2)/p=1/3+1/(3p). Both contradict 1/3. This argument works for arbitrary real nonnegative weights, no rational-coefficient premise. Symmetrically A>=(q+2)p, which is weaker for p<q.

## Exact pairwise feasibility as a capacitated transport
Scale all masses by 3pq. Let R,C be square classes modulo p,q, with multiplicity functions rho_p,rho_q equal to 1 at zero or 2 at a nonzero square. For each cell (r,c), the p,q pair marginal prescribes total T_rc=3 rho_p(r)rho_q(c). The actual root window determines the subset of the two marks b=1[3 does NOT divide a] available in this cell. Let x_rc be the part of T_rc assigned b=0. Then:
- if neither mark is available, impossible;
- if only b=0 is available, x_rc=T_rc;
- if only b=1 is available, x_rc=0;
- otherwise 0<=x_rc<=T_rc.
The remaining pairwise margins are exactly row sums q rho_p(r) and column sums p rho_q(c). This is a bounded-capacity transportation problem. Subtract the forced lower bounds and send the row supplies into column demands along the cell edges with capacities upper-minus-lower. Integral max-flow gives a complete YES/NO, with integral scaled weights whenever ANY real weights are feasible. Choose one actual odd root for each available cell/mark and give it the returned mass. The complement cells b=1 automatically have correct pair margins. This is an exact positive-weight bank compiler, not just rank of an observer matrix.

## Exact finite result and new conjecture
For all 78 pairs of distinct primes p<q chosen from {5,7,11,13,17,19,23,29,31,37,41,43,47}, the exact flow at A=(p+2)q succeeds. Thus the lower bound is attained on this whole finite bank, and motivates the explicit conjecture that it is always attained. No proof of surjectivity of the general flow has been supplied.

For {3,5,7} the optimum A=49, much less than the maximum odd root 1+(2+4+6)+(2*4+2*6+4*6)=57 obtainable by folding the optimal full-residue three-pair product. (Without folding the maximum is 113.) One positive integer-weight realization, total 105, is
```
a: 1 5 7 11 13 15 17 19 21 23 25 27 33 35 39 45 49
w:12 6 6  3  8  6 12 12  5  2  5  4 10  3  9  1  1
```
The lower-bound obstruction already appears on the slice q|a; it cannot be rescued by independent CRT sign freedom at the other sites. For comparison {3,5,11} and {3,7,11} attain 77 and 99 respectively.

## Executed integer flow replay
```js
function solve(p,q,A){
 let R=[...new Set(Array.from({length:p},(_,i)=>i*i%p))].sort((a,b)=>a-b),C=[...new Set(Array.from({length:q},(_,i)=>i*i%q))].sort((a,b)=>a-b),rp=R.map(s=>s===0?1:2),rq=C.map(s=>s===0?1:2);
 let slots=Array.from({length:R.length},()=>Array.from({length:C.length},()=>[0,0]));
 for(let a=1;a<=A;a+=2){let i=R.indexOf(a*a%p),j=C.indexOf(a*a%q),b=a%3===0?0:1;if(!slots[i][j][b])slots[i][j][b]=a}
 let rr=rp.map(x=>q*x),cc=rq.map(x=>p*x),low=Array.from({length:R.length},()=>Array(C.length).fill(0)),hi=Array.from({length:R.length},()=>Array(C.length).fill(0));
 for(let i=0;i<R.length;i++)for(let j=0;j<C.length;j++){let [u,v]=slots[i][j],T=3*rp[i]*rq[j];if(!u&&!v)return {ok:false,why:["missing pair",R[i],C[j]]};if(!v){low[i][j]=T;rr[i]-=T;cc[j]-=T;}if(u)hi[i][j]=T;}
 if(rr.some(x=>x<0)||cc.some(x=>x<0))return {ok:false,why:["forced overflow",rr,cc]};
 let nr=R.length,nc=C.length,n=nr+nc+2,S=n-2,T=n-1,cap=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<nr;i++){cap[S][i]=rr[i];for(let j=0;j<nc;j++)cap[i][nr+j]=hi[i][j]-low[i][j]}for(let j=0;j<nc;j++)cap[nr+j][T]=cc[j];let initial=cap.map(r=>r.slice()),flow=0,reach;
 while(true){let prev=Array(n).fill(-1),queue=[S];prev[S]=S;for(let k=0;k<queue.length&&prev[T]<0;k++){let u=queue[k];for(let v=0;v<n;v++)if(prev[v]<0&&cap[u][v]>0){prev[v]=u;queue.push(v)}}if(prev[T]<0){reach=queue;break}let add=1e9;for(let v=T;v!==S;v=prev[v])add=Math.min(add,cap[prev[v]][v]);for(let v=T;v!==S;v=prev[v]){cap[prev[v]][v]-=add;cap[v][prev[v]]+=add}flow+=add}
 let required=rr.reduce((x,y)=>x+y,0);if(flow!==required)return{ok:false,why:["mincut",flow,required,reach],R,C,rr,cc,initial:initial.map(r=>r.slice()),slots};
 let weights={};for(let i=0;i<nr;i++)for(let j=0;j<nc;j++){let t=low[i][j]+initial[i][nr+j]-cap[i][nr+j],v=3*rp[i]*rq[j]-t;if(t)weights[slots[i][j][0]]=t;if(v)weights[slots[i][j][1]]=v;}
 return {ok:true,weights,R,C}
}
const primes=[5,7,11,13,17,19,23,29,31,37,41,43,47];
let checks=0;
for(let i=0;i<primes.length;i++)for(let j=i+1;j<primes.length;j++){
 let p=primes[i],q=primes[j],A=(p+2)*q,r=solve(p,q,A);
 if(!r.ok)throw Error('bank failed');
 // Check every actual pair signature rather than only trusting the flow counter.
 for(let [s,t] of [[3,p],[3,q],[p,q]]){
  let target={},actual={};
  for(let a=0;a<s*t;a++){let k=(a*a%s)+','+(a*a%t);target[k]=(target[k]||0)+(3*p*q)/(s*t)}
  for(let [a,w] of Object.entries(r.weights)){let k=(a*a%s)+','+(a*a%t);actual[k]=(actual[k]||0)+w}
  for(let [k,v] of Object.entries(target))if(actual[k]!==v)throw Error('weight mismatch')
 }
 checks++;
}
console.log(checks,solve(5,7,49));
```
The integer flow calculation and lower-bound examples were run directly for the 78 pairs. The explicit marginal check above is included for reproducibility. This establishes only pairwise distribution, not a prime exit or the Euler conjecture.

Three archive lenses: [integer coimage](https://github.com/eliottcassidy2000/math/commit/f28d01d5cfee1140ab8e3a75453c9e9018528a21), [conductor pairing](https://github.com/eliottcassidy2000/math/commit/34297d0703d35cc1ea018e8b386e85e219db4846), [marked intersection diagonal](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5). The quotient is a two-color marginal transport, so a missing named sign choice becomes a literal capacity obstruction, not an independence assumption.
