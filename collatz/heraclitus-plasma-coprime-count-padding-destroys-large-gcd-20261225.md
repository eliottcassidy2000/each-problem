# Plasma primitive cycle moments: a short padding cannot repair coprime counts for free

The final part of [cycles.tex L951–1250](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p05_non_reaching_orbits/cycles.tex#L951-L1250) gives primitive periodic-exchange words with huge G=gcd(N,D) and subexponential reduced denominator, but explicitly leaves the coprime length/weight moment growth open. This route tests a natural repair of those examples. It is not a solution of the coprime-count moment problem.

Let positive-return word w have length n, weight k, N(w)=N, D(w)=X−Y>0 with X=2^n,Y=3^k; write its reduced return P/q=N/D. Append any nonempty block v of length a, weight b, N(v)=N_v and D(v)=X_v−Y_v. Reclosing wv gives D'=XX_v−YY_v and N'=Y_v N+X N_v, so
    q N' ≡ X(qN_v−D(v)P) mod D'.
Since D' is odd, X is a unit modulo it. Put C=qN_v−D(v)P. Then the exact identity is
    gcd(qN',D')=gcd(C,D').
In particular G' = gcd(N',D') divides C, and if gcd(q,D')=1, then G'=gcd(C,D'). The arithmetic identity also holds for a block with negative D(v); the return positivity issue only concerns the full word.

The exceptional C=0 means the appended block fixes the original same rational point. A rational fixed point of a binary affine block with odd denominator has its prescribed parity word (successively reduce the affine cycle equation modulo the needed powers of two, or use the source's basic parity bijection). Hence w and v follow the same deterministic orbit starting at P/q. If both lengths are positive they are multiples of the same least period and their weights are the corresponding multiples. The concatenation then has gcd(length,weight)>1 (at least the sum of the two positive repetition numbers). Thus when the aim is a padded word with coprime length/weight, C is necessarily nonzero.

If the original word has q=exp(o(n)) and its marked height P/q=exp(o(n)), and a=o(n), then
    G'≤|C|≤q|N_v|+P|D(v)|=exp(o(n)),
since every binary block of length a has numerator ≤a·6^a and |D(v)|≤2^a+3^a. This is the opposite regime from G=2^(n-o(n)). In particular appending a single zero gives C=−P; appending a single one gives C=q+P. This is exact for every w, not just repeated copies.

Application to the source periodic-exchange large-G examples: their base length L=o(n), their reduced denominator is exp(o(n)), and even every cyclic phase has subexponential height. Indeed each exchanged block has the same contraction Y_0/X_0<1. The maximum M of values at block boundaries obeys M≤(Y_0/X_0)M+max(N(W_i))/X_0; hence M≤max N(W_i)/(X_0−Y_0)≤L6^L. Within a block of L places the shortcut map grows by at most a further factor 3^L on height plus one. Thus P/q is exp(o(n)) at every cyclic cut; the padding result applies to inserting a sublinear block at ANY rotation, including at a near-critical phase. Producing coprime-count large-G examples requires a more substantial reorganization than this single surgery. If the resulting n,k are at critical weight, it gives no general upper bound for all words outside the padding model.

## Integer replay
```js
let gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function dat(n,mask){let N=0n,k=0n;for(let i=0;i<n;i++)if(mask>>i&1){N=3n*N+2n**BigInt(i);k++}return [N,2n**BigInt(n)-3n**k,3n**k,2n**BigInt(n)]}
let tests=0,zero=0,eq=0,coprimeZero=0;
for(let n=1;n<=11;n++)for(let x=1;x<1<<n;x++){
 let [N,D,Y,X]=dat(n,x);if(D<=0n)continue;let g=gcd(N,D),P=N/g,q=D/g;
 for(let a=1;a<=4;a++)for(let v=0;v<1<<a;v++){
  let [Nv,Dv,Yv,Xv]=dat(a,v),D2=X*Xv-Y*Yv,N2=Yv*N+X*Nv;if(D2<=0n)continue;
  let G=gcd(N2,D2),C=q*Nv-Dv*P;
  if(gcd(q*N2,D2)!==gcd(C,D2)||C%G)throw Error("identity");tests++;
  if(C===0n){zero++;let k=0;for(let z=x;z;z&=z-1)k++;for(let z=v;z;z&=z-1)k++;
   if(gcd(BigInt(n+a),BigInt(k))===1n)coprimeZero++}
  if(gcd(q,D2)===1n){if(G!==gcd(C,D2))throw Error("eq");eq++}
 }
}
if(tests!==88860||zero!==45||eq!==80166||coprimeZero!==0)throw Error("census");
```
88,860 exact panels; 45 exceptional C=0, none coprime; 80,166 coprime denominator equality cases.

Three roots: [one-letter reclosure spectrum](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/05-knowledge/results/session101_denominator_connections_20261029/spectra/PERIODIC_CANCELLATION_SPECTRA.md) distinguishes reclosure from native iteration; [marked periodic content rates](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/05-knowledge/results/session114_continuation_symmetry_20261030/collatz/PERIODIC_CONTENT_RATES.md) retains the entry prefix; Hadamard's [automatic periodic-source sharp height](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/hadamard-collatz-automatic-periodic-sources-six-state-pairgraph-sharp-height.md) separates physical height from symbolic period. This proof concerns precisely the single-block padding barrier, not an unrestricted Collatz proof.
