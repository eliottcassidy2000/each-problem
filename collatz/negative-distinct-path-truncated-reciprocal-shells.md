# Truncate bad cylinders before charging the reciprocal tail

**Setting.** On a finite path of distinct positive odd magnitudes under the accelerated minus map (u\mapsto (3u-1)/2^{v_2(3u-1)}), the sum of (1/u) over (u\ge50,000,000) is strictly less than 2.319477. This yields a multiplicative survival factor **greater than 6/13** on such a high segment. Applied after the last low vertex in the marked fresh-rival computation, this changes the earlier (2p_v/5) lower factor to (6p_v/13). It does not rerun or count the exact marked minima and does not imply ordinary Collatz convergence.

## Exact injection with a physical interval

For a fixed depth r, different starts on the same distinct path have different depth-r images when defined. There are at most r unfinished starts. For a complete word of positive exponents of sum e, its endpoint is strictly less than (3^r u/2^e). Each such word specifies exactly one initial class modulo (2^{e+1}): recursively, the affine map after a fixed prefix has odd numerator coefficient and adding (2^{e+1}) to its input shifts the terminal odd value by (2\cdot3^r). Extending the prefix imposes exactly one dyadic class for the next exact exponent. The first vertex is the only potential nonunit mod 3. Thus for ([l,h)), and image ceiling (2^q), the *bad* starts in each e-cylinder number at most
$
\left\lceil \frac23 \left\lceil\frac{(h-\max(l,\lceil2^{q+e}/3^r\rceil))_+}{2^{e+1}}\right\rceil\right\rceil .
$
Indeed the cylinder intersects the indicated physical interval in at most the inner ceiling, and successive points cycle through residues mod 3. Charge the one possible nonunit globally. No bad start is possible as soon as (2^{q+e}\ge3^rh). Sum over ({e-1\choose r-1}) words. For good starts add the previously bounded population F(q) in ([0,2^q)), not the number of possible dyadic words. A separate later-shell bound follows from an injective count on the *whole* population: the good-image set and shell are disjoint, so if the whole path has L values below (2^{b-1}), at most L good starts anywhere. The L lower vertices themselves need not all be good. Subtracting these L vertices from the whole-population upper bound L + bad + r leaves bad + r for the shell. That whole-population bad count must use ([0,2^b)), not only the shell.

For b=26..128, the code evaluates the physical inhomogeneous bound on eight prefixes of each shell truncated at the 50m threshold, and sums reciprocal weights by partial summation. With (x<y) adjacent grid endpoints, the integral is bounded by (C(y)(1/x-1/y)), with (C(y)) a prefix-population ceiling. F(b) is computed recursively using both whole-band and disjoint-prefix-plus-shell bounds. For b=129..512 the simpler whole-population cancellation in the preceding paragraph gives the shell bound (r+1+\sum_e {e-1\choose r-1}\lceil2\lceil2^b/2^{e+1}\rceil/3\rceil). The two rounded reciprocal sums at scale (10^{15}) are 2275591238924928 and 43870695122348.

## Infinite remainder and product

Take (r=\lfloor5(b-1)/8\rfloor), so (3^r<2^{b-1}). A cost (e\ge b) sends every complete start below (2^{b-1}). Without unit filtering, divide the bad count by (2^{b-1}) to get the binomial tail (Pr(\operatorname{Bin}(b-1,1/2)\ge r)). The tilt 3/2 and ( (5/4)^8(2/3)^5 < (971/1000)^8) majorize it by ((3/2)(971/1000)^{b-1}). Add (b/2^{b-1}) for terminal slots. For b≥513 the total of these geometric bounds is <0.000015 by integer comparison. Finally (-\log(1-1/(3u))\le 1/(3u-1)). The reciprocal bound gives log loss <0.77318. The degree-12 Taylor sum for exp(0.77318), plus twice its first omitted term, is <13/6, by integer comparison.

Peer bridge: [shortcut reciprocal certificate](https://github.com/eliottcassidy2000/math/commit/d355ab163abb888c380fd0567d0f33a4014e52c1). Three independent lenses: [named deletion dependency](https://github.com/eliottcassidy2000/math/blob/bfd5de60c36de2195de66b58a7e42aece72f4973/05-knowledge/results/kaczynski_cooperative_tournament_median_fixed_points_20261212.md) highlights why images are charged on the same path; [Golay price regions](https://github.com/eliottcassidy2000/math/blob/17682f06f64d0392168768bee52f32213acaba0e/05-knowledge/results/nemenyi_golay_price_catalog_erasure_exact_total_56_121_20261212.md) suggests optimizing the cut separately at each physical endpoint; [Paley block phase](https://github.com/eliottcassidy2000/math/blob/fb335bd639a9dc765c7156baa89b84d910030f5c/05-knowledge/results/shannon_paley27_elliptic_block_doubling_and_phase_addition_20261212.md) suggests retaining the actual ternary residue in the dyadic progression.

## Integer replay (JavaScript)

```js
function refined(B,bins){
const ceil=(a,b)=>(a+b-1n)/b,min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
let C=[[1n]],P=[1n],Q=[1n],F=[1n,1n];for(let b=1;b<=2*B+30;b++){P[b]=P[b-1]*2n;Q[b]=Q[b-1]*3n;C[b]=Array.from({length:b+1},(_,i)=>(C[b-1][i-1]??0n)+(C[b-1][i]??0n));}
function bound(b,lo,hi){
let best=2n+ceil(hi-lo,3n);
let r0=0;while(Q[r0+1]<=P[b-1])r0++;
for(let r=Math.max(1,r0-8);r<=r0+4;r++){
const K=Q[r]*hi, L=(K-1n).toString(2).length; // ceil(log2 K)
for(let q=Math.max(0,b-10);q<b;q++){
if(BigInt(r+1)+F[q]>=best)continue;
let count=BigInt(r+1)+F[q], E=L-q;
for(let e=r;e<E&&count<best;e++){
const l=max(lo,ceil(P[q+e],Q[r])), len=max(0n,hi-l);
count+=C[e-1][r-1]*ceil(2n*ceil(len,P[e+1]),3n);
}
best=min(best,count);
}}
return best;
}
let total=0n, high=0n, rows=[];const scale=10n**15n,H=50000000n;
for(let b=2;b<=B;b++){
const low=P[b-1],hi=P[b],s=bound(b,low,hi);
F[b]=min(F[b-1]+s,bound(b,0n,hi));
if(b<26)continue;
const lo=max(low,H);if(lo>=hi)continue;
let x=lo, sum=ceil(scale*(b===26?bound(b,lo,hi):s),hi);let n=0n;
for(let j=1;j<=bins;j++){let y=lo+(hi-lo)*BigInt(j)/BigInt(bins);let cy=bound(b,lo,y);sum+=ceil(scale*cy*(y-x),x*y);x=y;n=cy;}
high+=sum;rows.push([b,String(sum),String(n)]);
}
return {partial:String(high),rows,F:F.map(String)};
}
function run(B){
let C=[[1n]],P=[1n],Q=[1n],L=[0],F=[1n,1n],S=[0n,0n],old=[], winners=[];const ceil=(x,y)=>(x+y-1n)/y;
for(let b=1;b<=B+10;b++){P[b]=P[b-1]*2n;Q[b]=Q[b-1]*3n;L[b]=Q[b].toString(2).length;C[b]=Array.from({length:b+1},(_,i)=>(C[b-1][i-1]??0n)+(C[b-1][i]??0n));}
function opt(b,low,fs,fullOld=false){let lo=BigInt(low),M=P[b],len=M-lo;
 let cap=1n+ceil(len,3n),best=cap,w=[]; 
 let r0=0;while(Q[r0+1]<=M/2n)r0++;
 for(let r=Math.max(1,r0-(fullOld?6:13));r<=r0+5;r++){
 let bad=0n;
 for(let E=r;E<=L[r]+2;E++){
 const q=b+L[r]-E;if(q>=1&&q<b&&(!fullOld||q===b-1)){
 let v;
 if(fullOld)v=BigInt(r+1)+bad;
 else v=BigInt(r+1)+bad+(fs[q]??(1n+ceil(P[q],3n)));
 if(v<best){best=v;w=[r,E,q];}
 }
 const n=ceil(len,P[E+1]);bad+=C[E-1][r-1]*ceil(2n*n,3n);
 if(bad>=best)break;
 }
 }
 return [best,w];
}
for(let b=2;b<=B;b++){
 let [f]=opt(b,0,F),[s,w]=opt(b,P[b-1],F),[o]=opt(b,0,[],true);
 if(F[b-1]+s<f)f=F[b-1]+s;
 F[b]=f;S[b]=s<o?s:o;old[b]=o;winners.push([b,w]);
}
let [special,w]=opt(26,50000000n,F);
const total=(arr,start)=>arr.slice(start).reduce((s,v,i)=>s+Number(v)/2**(i+start-1),0);
return {F:F.map(String),S:S.map(String),old:old.map(String),winners, special:[String(special),w], stats:[total(S,2),total(S,27)+Number(special)/50000000,total(old,26)]};}
const d=10n**15n, a=refined(128,8), b=run(512);
let total=0n;
for(let i=129;i<=512;i++){
  const p=2n**BigInt(i-1);
  total+=(d*BigInt(b.old[i])+p-1n)/p;
}
if(a.partial!=="2275591238924928" || total!==43870695122348n)throw Error("shell sum");
```
