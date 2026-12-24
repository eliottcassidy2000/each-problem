# Pass 305 — rigorous ratio-envelope Hunter floor and a positive-width window bank

Source [Opus S341, THM-964](https://github.com/eliottcassidy2000/math/commit/b88b886cb0d2a7c7bc700d693d2b1519fc88076b). The claimed floor 547/6006 is not established by its listed arithmetic: its script checks reduced minima only in a finite box and only four heuristic ratio allocations; also 13^(1/6)>3/2, not ≤3/2. The script's final 0.116883 differs from the theorem's 0.091076. We give a rigorous stronger floor with a certified infinite tail, not a counterexample to the numerical claim.

Let seven distinct positive speeds x1<...<x7 have x7/x1≤13. Let U be their common safe set at λ=1/14. Then
   μ(U) ≥ 748018/7219485 = 0.1036109916... .
Proof: Hunter along the sorted path gives μ(U)≥Σ_{i=1}^6 overlap(x_i,x_{i+1}) since individual bad masses sum to one. Reduce each pair by gcd to coprime a<b. [Pass298 exact law](https://github.com/eliottcassidy2000/each-problem/commit/136a9e8f0d07cf9f1b247c18199a09250368ac88) reads overlap=[F((a+b)/14)−F((b−a)/14)]/(ab), with F(x)=x²+{x}(1−{x}). Thus overlap≥1/49−1/(4ab). For ab>10000 this is greater than base B=39951/1960000. For ab≤10000 enumerate all reduced pairs of ratio ≤13. Sort by the exact ratio and retain decreasing records below B. A rigorous lower envelope for every ratio now has just 16 steps (including the artificial starting step). The six ratio values have product≤13, so enumerate all sorted 6-multisets of record thresholds with product≤13. For any actual six ratios, rounding DOWN to these record thresholds preserves feasibility of the product constraint, and lower-bounds every edge. The exact minimum among 17,713 eligible multisets is the claimed floor, at threshold multiset {43/41,15/13,9/5,9/5,9/5,9/5}. It is a relaxation: no assertion that those six independent pair ratios are a minimizing physical seven-board.

Exact replay:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
function Q(a,b=1n){let g=gcd(a,b);return[a/g,b/g]}
function cmp(a,b){return a[0]*b[1]-b[0]*a[1]}
function mul(a,b){return Q(a[0]*b[0],a[1]*b[1])}
function add(a,b){return Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
let T=10000,rec=[{r:Q(1n),v:Q(4n*BigInt(T)-49n,196n*BigInt(T)),ab:[0,0]}],arr=[]
for(let a=1;a*a<=T;a++)for(let b=a+1;b<=Math.min(13*a,Math.floor(T/a));b++){
 if(gcd(BigInt(a),BigInt(b))!==1n)continue;
 let F=x=>x*x+(x%14)*(14-x%14);
 arr.push({r:Q(BigInt(b),BigInt(a)),v:Q(BigInt(F(a+b)-F(b-a)),BigInt(196*a*b)),ab:[a,b]})
}
arr.sort((a,b)=>Number(cmp(a.r,b.r)))
for(let p of arr)if(cmp(p.v,rec[rec.length-1].v)<0)rec.push(p)
let best=null,sol=[],leaves=0;
function visit(j,k,R,S,A){if(!k){leaves++;if(!best||cmp(S,best)<0){best=S;sol=[A]}else if(cmp(S,best)===0n)sol.push(A);return}
 for(let i=j;i<rec.length;i++){let nr=mul(R,rec[i].r);if(cmp(nr,Q(13n))>0)break;visit(i,k-1,nr,add(S,rec[i].v),[...A,i])}}
visit(0,6,Q(1n),Q(0n),[]);console.log(arr.length,rec.length,leaves,best,sol)
```
Output 7803 reduced pairs, 16 records, 17713 leaves, [748018n,7219485n], [[2,6,11,11,11,11]]. Independent T=100000 improves baseline to 399951/19600000 and adds 11 record steps; 77966 pairs, 532810 allocations, same bound and minimizing thresholds.

**Positional quantitative conversion.** Set α=748018/7219485. For a window of any fixed length L>0, the random position X uniform on the circle gives Z(X)=μ(U live inside [X,X+L])/L∈[0,1], E Z=μ(U)≥α by Fubini (use periodic lift for L>1). Thus fraction of windows having safe mass ≥α L/2 is at least α/(2−α)=374009/6845476≈0.05463594: if this fraction is p then E Z≤α/2·(1−p)+p. In each such actual window the safe width is at least αL/[2(1+Σ_w ceil(wL+1/7))] by the exact clipped component bound. This is a positive-width bank, not merely a positive-measure live-position claim. The [pass304 exact seven-wall collapse](https://github.com/eliottcassidy2000/each-problem/commit/19dbfcf044a1e17999831b61ae395165a5682328) shows why it cannot be made a uniform all-position statement. A predecessor condition might select only thin windows; a bound on the intersection of its actual live-position bank with this good fraction is still needed for global glue.

Archive lenses: [S341 original Hunter-sawtooth](https://github.com/eliottcassidy2000/math/commit/b88b886cb0d2a7c7bc700d693d2b1519fc88076b), [boxeph full-period pair law](https://github.com/eliottcassidy2000/math/commit/d1bb179b0e81ff74026695ee84573ad1973f2d9b), [S340 close-pair positional pigeonhole](https://github.com/eliottcassidy2000/math/commit/76633e417cdaece9bcbe6bcf99b135f1c027d962). Peer [pair-only radix obstruction](https://github.com/eliottcassidy2000/each-problem/commit/4e49db5e31479a0fb1129345ca387439313e1731) distinguishes physical windows from numerical marginals. This is a seven-comparable-runner bound and a window selection certificate, not unrestricted LRC or a verified Lean extension.
