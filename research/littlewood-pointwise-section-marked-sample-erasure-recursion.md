# Exact sampling, erasure and error budgets for all-power pointwise section codes

Source: [all prime-power pointwise section count](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_all_prime_power_pointwise_section_count/README.md). The exact first-entry law and all-period count are inherited. The new part is a *named sample rank recursion* and exact distance/error budget, including arbitrary erasure locations.

Fix length P=p^k, prime p and 0<=s<=P. Reduced sequences in ker(Delta^s) on the P-cycle form C(P,s). The source's admissible pointwise sections over Z/p^e, at any degree d, are the unique lifts of C(P,s) with f(0)=0, with P the largest fresh period admitted and s=min(P,d+1-(e-1)phi(P)). Section lifts preserve equality of individual symbols, hence every rank/count and Hamming distance below transfers, without assuming section additivity.

## Named sample rank (all p, all depths)

Take any subset S of addresses {0,...,P-1}. Let R(P,s,S) be rank of restriction on C(P,s), and put N=P/p, s=aN+b, 0<=b<N (allow a=p at s=P). Group the observed addresses by their lower residue x modulo N, with multiplicities l_x. Then exactly

R(P,s,S) = sum_x min(a,l_x) + R(N,b, {x:l_x>a}).

Use base R(P,0,S)=R(P,s,empty)=0, R(1,1,{0})=1. This is a recursive threshold across the p-adic address tree, not an entropy estimate or a generic-position rank. Higher observations in an already full fiber may check consistency but do not increase rank.

Proof. The Newton functions binom(n,j) mod p, 0<=j<s, are a basis (their first s evaluations are unit triangular, and Delta lowers degree by one). Lucas at n=x+Ny, j=uN+v gives the product binom(y,u)binom(x,v). Thus
f(x+yN)=sum_(u<a) h_u(x) binom(y,u) + g(x) binom(y,a),
where each h_u is completely free on the N lower addresses and g belongs to C(N,b). If b=0 omit g (also a=p case). Fix the high coefficient at x; evaluation on l_x distinct y addresses of the lower-degree polynomial is rank min(a,l_x), by Vandermonde over F_p (binomial basis invertible in degrees<p). If l_x>a, its high coefficient is uniquely detected modulo those lower-degree evaluations, since all a+1 columns are linearly independent on at least a+1 points. If l_x<=a the lower-degree coefficients span every observed pattern, and g contributes no new rank. Sum the low ranks over fibers and then the high rank of g on the detected lower addresses. This proves the recursion.

With the anchor f(0)=0, append address zero to S: the number of attainable observed patterns is p^(R(P,s,S union {0})-1), for s>=1; every consistent pattern has exactly p^(s-R(P,s,S union {0})) lifts. Inconsistent patterns have zero. Can check consistency recursively by extracting the high coefficient in the fibers with l_x>a and checking their local polynomial residuals. To count exact-period P completions, subtract the lower period completion bank with observations collapsed modulo N (zero if contradictory values share one residue). At the first period-P entry the lower period bank is completely saturated, as in the source. This accounts for marked positions, not just the unmarked all-period count.

The optimal noiseless bank has s-1 non-anchor probes (trivial lower bound by rank; consecutive positions 1..s-1 attain it). Many sparse banks also attain it, exactly when the displayed recursion reaches s including the anchor.

## Exact minimum distance

For C(P,s), let D(P,s) be the minimum Hamming weight of a nonzero word; D(P,0)=infinity, D(1,1)=1. With the same a,b:
D(P,s)=min( p-a+1 if a>=1, (p-a)D(N,b) if b>=1 ),
omitting unavailable branches. For s>=2 this is also the minimum distance of the anchored bank.

Indeed a word with g=0 is independently polynomial of degree <=a-1 in each fiber. Its nonzero fiber has at least p-a+1 nonzero positions, with equality using exactly a-1 distinct roots; one such fiber can be isolated. If g!=0, every active lower site has a degree-a polynomial and at least p-a nonzero symbols. Choose a minimum support g, choose a distinct roots for each active fiber's polynomial with prescribed leading coefficient, zero the other fibers, attaining the second bound. Both constructions use legitimate Newton basis coefficients. The unanchored minimum is strictly less than P for s>=2, since the linear Newton word has zeros, and shift-invariance lets any minimum word put a zero at address zero. Differences of lifted words are evaluated by Hamming distance, which equals the reduced distance even for nonlinear sections. Thus the anchored result follows.

Equivalently the code is the repeated-root cyclic ideal (X-1)^(P-s) and the minimum can be written min_(P-s<=j<P) product over base-p digits (j_i+1), a direct expansion by Lucas; the recursion above gives an intrinsic proof without factoring the whole cyclic ideal.

Any <=D-1 erased sites are recoverable, but some D erasures are ambiguous even given the anchor. The sharp arbitrary misleading-symbol budget is floor((D-1)/2); with u errors and v erasures one needs 2u+v<D. When the inequality fails, partition a minimum support between erased coordinates and opposite errors to obtain a collision. At s=1 the anchored bank is the singleton zero and no probes are needed. At P=27, s=10..17 (fresh period entry at s=10), D=3; at s=18..26 D=2; at saturation s=27 D=1. In particular more admissible degrees *reduce* worst-case protection, although the absolute local modulus can be arbitrarily large. At p=2, P>=4, fresh period entry s=P/2+1 has D=2, so one arbitrary wrong bit already defeats uniqueness even in an arbitrarily high denominator section.

## Exact checks

```js
function rankRec(p,P,s,S){
 if(!s||!S.length)return 0;if(P===1)return 1;
 const N=P/p,a=Math.floor(s/N),b=s%N,c=Array(N).fill(0);
 for(const i of S)c[i%N]++;
 return c.reduce((t,x)=>t+Math.min(a,x),0)+rankRec(p,N,b,c.flatMap((l,x)=>l>a?[x]:[]));
}
function dist(p,P,s){
 if(s===0)return Infinity;if(P===1)return 1;
 let N=P/p,a=Math.floor(s/N),b=s%N;
 return Math.min(a?p-a+1:Infinity,b?(p-a)*dist(p,N,b):Infinity);
}
function rankMat(p,P,s,S){
 let pas=Array.from({length:P},()=>Array(P).fill(0));
 for(let i=0;i<P;i++){pas[i][0]=1;for(let j=1;j<=i;j++)pas[i][j]=(pas[i-1][j-1]+pas[i-1][j])%p}
 let M=S.map(i=>pas[i].slice(0,s)),r=0;
 for(let j=0;j<s&&r<M.length;j++){
  let i=M.findIndex((row,k)=>k>=r&&row[j]);if(i<0)continue;
  [M[i],M[r]]=[M[r],M[i]];let iv=1;while(iv*M[r][j]%p!==1)iv++;
  for(let k=r+1;k<M.length;k++){let a=M[k][j]*iv%p;
   for(let l=j;l<s;l++)M[k][l]=(M[k][l]-a*M[r][l]+p*p)%p}
  r++;
 }return r;
}
let checks=0,words=0;
for(const [p,P] of [[2,8],[3,9],[5,5]])
 for(let s=0;s<=P;s++)for(let m=0;m<2**P;m++){
  let S=Array.from({length:P},(_,i)=>i).filter(i=>(m>>i)&1);
  if(rankRec(p,P,s,S)!==rankMat(p,P,s,S))throw Error("rank");checks++;
 }
for(const [p,P] of [[2,16],[3,9],[5,5]]){
 let mins=Array(P+1).fill(Infinity),anch=Array(P+1).fill(Infinity);
 for(let i=1;i<p**P;i++){
  let v=[],z=i;for(let j=0;j<P;j++){v.push(z%p);z=Math.floor(z/p)}
  let w=v.filter(Boolean).length,isA=v[0]===0,d=0;
  while(v.some(Boolean)){v=v.map((x,j)=>(v[(j+1)%P]-x+p)%p);d++}
  mins[d]=Math.min(mins[d],w);if(isA)anch[d]=Math.min(anch[d],w);words++;
 }
 for(let s=1;s<=P;s++){
  mins[s]=Math.min(mins[s],mins[s-1]);anch[s]=Math.min(anch[s],anch[s-1]);
  if(mins[s]!==dist(p,P,s)||s>=2&&anch[s]!==mins[s])throw Error("dist");
 }
}
console.log(checks,words); // 7616, 88341
```

Three archive lenses: Lucas/Catalan local residue chart, Pisano ramified attachment, 997 fresh ternary digit. Hadamard's phase-shifted Mazur/Rule30 clock Smith law (286342c7d5ea822a99341fffa0cb51b42121d9cc) retains boundary-connected components before adding rank; here we similarly preserve the entire named residue-fiber tree before declaring observable rank. His one-wrong-count Rule30 budget (1be5887b6ef95075d0926ef1c2280fa32704a35c) tests a different finite quotient; do not confuse with the exact periodic pointwise code. No claim of a pi approximation or Gilbreath proof.
