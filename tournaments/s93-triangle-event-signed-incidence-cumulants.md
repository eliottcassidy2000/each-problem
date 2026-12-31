# S93: exact signed triangle incidence and fourth cumulant

The manifest closing SHA 72a1b97e3d9c9694710f0dcdcfab4105da4f4454 returned GitHub 422 despite search indexing. The actual computation and output in that same session are available at [S93 computation](https://github.com/eliottcassidy2000/math/commit/76205dad35bd24948b70d5401e0efef7cb4ad521), and [checkpoint](https://github.com/eliottcassidy2000/math/commit/267d96595d24f2f1b8d198ec38cde8d03cc324fd) names the closing SHA. This disposition uses the actual same-session source, not a new session or claim of reading the inaccessible commit.

The archived 1/3 relative Hamilton variance guess and 0.27 information-rate extrapolation are not asymptotic truths. Here is an exact theorem for the 1/4 triangle event probability, with joint signed dependency and fourth cumulant, not a claim about H itself.

## All-order signed incidence law

Let A be k selected distinct unordered triples of named sites. Requesting a directed cyclic orientation on triple i<j<l forces the signs on ij,jl,il to equal (+,+,−) times one free triple sign. Form the bipartite incidence graph of triples and e distinct physical edges; the 3k incidences have those prescribed signs. Let c be its component count and b=3k−(k+e)+c=2k−e+c its circuit rank. Then
```
Pr(all requested triples cyclic) =
  0 if any incidence cycle has negative sign product,
  2^(c−e)=4^(-k)2^b otherwise.
```
Proof: choose one sign per connected component and propagate along the incidences. The assignments are consistent iff each cycle product is positive, then exactly 2^c assignments out of 2^e fair edge-sign possibilities satisfy the event. Repeated event copies coalesce without changing probability. This is exact joint information; an unsigned overlap histogram loses the consistency sign.

For any pair of triples, events are independent even if they share an edge. For three distinct triples, an incidence cycle is possible precisely for three faces of a tetrahedron (all pairwise shares distinct); the cycle is negative, since all three radial edges at their common vertex would have to be pairwise opposite. All other three-triple incidence graphs are forests. This is the first nonzero joint dependency.

## Exact cumulants

For X the total cyclic-triple count in a uniform labelled tournament,
```
E X=binom(n,3)/4,
Var X=3 binom(n,3)/16,
kappa_3=3 binom(n,3)/32−3 binom(n,4)/8,
kappa_4=−3 binom(n,3)/128−27 binom(n,4)/32+45 binom(n,5)/32.
```
Mean and variance follow from pair independence. Third cumulant: individual Bernoulli gives 3/32; a repeated pair with a distinct event contributes zero; the 24 ordered triples of three distinct faces of each tetrahedron contribute −1/64 each.

For the fourth, use the joint cumulant partition formula with the exact incidence event law above. A shared-edge-disconnected tuple has cumulant zero by independence. A connected tuple of r triples uses at most r+2 sites: each additional triple joined by a shared edge adds at most one new site. Thus the all-order fourth cumulant is a finite support-type table on v=3,4,5,6. Sum over all multisets of four triples covering the named v-site support, multiplying by their ordering multinomial. Exact table:
```
v  covering multisets  nonzero cumulants   weighted sum
3      1                   1              -3/128
4     31                  13              -27/32
5    550                  15               45/32
6   5070                   0                0
```
Each v-support occurs binom(n,v) times, yielding the displayed result for every n. Direct enumeration of all tournaments through order6 confirms these moments independently. No Gaussian or independence approximation.

```js
function partitions(n){let out=[];function go(i,a){if(i===n){out.push(a.map(b=>b.slice()));return}for(let j=0;j<a.length;j++){a[j].push(i);go(i+1,a);a[j].pop()}a.push([i]);go(i+1,a);a.pop()}go(0,[]);return out}
const SCALE=2**20;let expected=[-24576,-884736,1474560,0];
for(let v=3;v<=6;v++){let T=[];for(let i=0;i<v;i++)for(let j=i+1;j<v;j++)for(let k=j+1;k<v;k++)T.push([i,j,k]);const code=t=>(1<<t[0])|(1<<t[1])|(1<<t[2]);
function ev(ts){let E=new Map(),A=Array.from({length:ts.length},()=>[]),edges=0;for(let j=0;j<ts.length;j++){let [x,y,z]=T[ts[j]];for(let [a,b,s] of [[x,y,1],[y,z,1],[x,z,-1]]){let h=a*v+b,prev=E.get(h);if(prev){A[j].push([prev[0],s*prev[1]]);A[prev[0]].push([j,s*prev[1]])}else{E.set(h,[j,s]);edges++}}}let color=Array(ts.length).fill(0),c=0;for(let j=0;j<ts.length;j++)if(!color[j]){c++;color[j]=1;let q=[j];for(let k=0;k<q.length;k++)for(let [l,s] of A[q[k]]){let w=color[q[k]]*s;if(color[l]&&color[l]!==w)return 0;if(!color[l]){color[l]=w;q.push(l)}}}return 2**(c-edges)}
let sum=0,counts=0,nonzero=0,parts=partitions(4);function rec(a,i){if(a.length===4){if(a.reduce((m,t)=>m|code(T[t]),0)!==(1<<v)-1)return;let kappa=0;for(let p of parts){let z=p.reduce((z,b)=>z*ev(b.map(i=>a[i])),1),sgn=p.length%2===1?1:-1,f=1;for(let j=1;j<p.length;j++)f*=j;kappa+=sgn*f*z}let mult=24,freq={};for(let x of a)freq[x]=(freq[x]||0)+1;for(let k of Object.values(freq))for(let j=1;j<=k;j++)mult/=j;counts++;if(kappa)nonzero++;let z=SCALE*kappa*mult;if(!Number.isSafeInteger(z))throw Error("scale");sum+=z;return}for(let j=i;j<T.length;j++)rec([...a,j],j)}rec([],0);if(sum!==expected[v-3])throw Error("cumulant");console.log(v,counts,nonzero,sum)}
```

All probabilities have bounded binary denominators in this finite bank; exact integer scaling is checked. The older rational entropy claims can also be corrected directly: H<=n! implies entropy H(H)<=log2(n!+1), so entropy per edge tends to zero, not 27/100. The ordinary series of max H has radius zero because max>=n!/2^(n−1), and so cannot be a rational function analytic at zero. No use of the conjectural maximum.

The signed incidence law is a finite algebraic counterpart to the [pentagon tree collapse screenshots](https://app.slack.com/archives/C0CR5PHT4LR/p1798679960188469): contraction of a forest preserves independent labels, while a signed closed relation can force inconsistency. This does not identify geometric tile topology with tournament cycle spaces unless their actual gluing and labels are kept.
