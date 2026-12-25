# Opus S154: exact order-seven OCR and denominator prime provenance

Source rotation index 884 raw 885, opus:2026-03-22:S154, [actual source and output](https://github.com/eliottcassidy2000/math/commit/e1f37e05f29fcb7ef3789e1cec79077dbc1d5852). The archive independently computed n=5,6 and asks for n=7, while speculating that finite exceptional Lie primes distinguish the observed denominators. The literal statistic is the centered proportion OCR=Var(E[H|sorted score])/Var(H).

**Exact n=7:** 2,097,152 labeled boards, 456 isomorphism classes, 59 score classes. Sum H=165150720, sum H²=16386048000. Var(H)=206325/128=3²·5²·7·131/2⁷. The independent exact orbit-weighted calculation gives
```
OCR(7)=2157601171380589308259 / 2251942069593500275200
within-score Var = 1981158862471130305761 / 29338278362134151168
```
The denominator of OCR factors as
  2^9 ·3·5²·11·17·19·41·43·53·89·109·131·139.
In particular 7 and 13 disappear at this order, while eight previously unseen primes (17,41,43,53,89,109,131,139) enter relative to n≤6. The exceptional-Lie hierarchy is not a theorem about this denominator. Paley tournaments have order ≡3 mod4, so the regular five-tournament is not a Paley tournament, and the directed triangle has automorphism order 3 not 6; neither error changes these OCR calculations.

## General prime localization

For any n let N=2^binom(n,2), and for each sorted-score class s let C_s its labeled count, S_s=sum H, Q_s=sum H². Then
  W = within-score variance = (1/N) sum_s (Q_s−S_s²/C_s).
  V = Var(H) = (N sum_s Q_s−(sum_s S_s)²)/N².
Therefore V is always dyadic (not just n≤6). For odd p, every denominator factor of W comes from some C_s, and every denominator factor of OCR=1−W/V comes either from a score-class count or from the numerator of V. More precisely if d=max_s v_p(C_s), then p^d N W is p-integral; for d>0 its residue mod p is
  −sum_{s:v_p(C_s)=d} S_s²/(C_s/p^d) (mod p).
A nonzero residue certifies an exact order-d pole. If it vanishes, repeat after the cancellation. This is a named class-size and moment mechanism, not a geometric-level identification. The n=7 within denominator is
  2^16·11·17·19·41·43·53·89·109·139,
and its numerator is divisible by 3 and 7 exactly once, not 5 or 131. Thus 131's pole arises entirely from total variance, with no score-class count divisible by 131; 7 cancels exactly. This cleanly separates the two prime sources. The regular seven-tournament group contributes to the 11 pole along with two score classes; 19,41,53,89,139 each have a unique order-one pole class.

## Exact replay

Enumerate one representative per relabeling orbit by marking all images under the 5040 permutations; multiply H sums by the actual orbit size, not by a constant factor. H uses standard subset-endpoint path DP. All sums and fractions are exact:
```js
function run(n){let es=[],idx=Array.from({length:n},()=>Array(n).fill(-1));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i][j]=idx[j][i]=es.length;es.push([i,j])}
let m=es.length,N=2**m,maps=[];function per(a,r){if(!r.length){let base=0,p=[];es.forEach(([i,j])=>{let b=1<<idx[a[i]][a[j]];p.push(b);if(a[i]>a[j])base^=b});maps.push([base,p]);return}for(let i=0;i<r.length;i++)per([...a,r[i]],r.filter((_,j)=>j!==i))}per([],Array.from({length:n},(_,i)=>i));
let seen=new Uint8Array(N),g=new Map(),classes=0,sum=0n,sum2=0n;
for(let a=0;a<N;a++)if(!seen[a]){let size=0;for(let [base,p] of maps){let b=base;for(let k=0;k<m;k++)if(a>>k&1)b^=p[k];if(!seen[b]){seen[b]=1;size++}}classes++;
let adj=Array(n).fill(0);for(let k=0;k<m;k++){let [u,v]=es[k];if(a>>k&1)adj[u]|=1<<v;else adj[v]|=1<<u}
let sc=adj.map(x=>x.toString(2).replace(/0/g,"").length).sort((a,b)=>a-b).join(",");
let dp=new Uint32Array((1<<n)*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
for(let s=1;s<1<<n;s++)for(let i=0;i<n;i++)if(dp[s*n+i])for(let j=0;j<n;j++)if(!(s>>j&1)&&(adj[i]>>j&1))dp[(s|1<<j)*n+j]+=dp[s*n+i];
let H=0;for(let i=0;i<n;i++)H+=dp[((1<<n)-1)*n+i];let v=g.get(sc)||[0n,0n,0n];v[0]+=BigInt(size);v[1]+=BigInt(size)*BigInt(H);v[2]+=BigInt(size)*BigInt(H)**2n;g.set(sc,v);sum+=BigInt(size)*BigInt(H);sum2+=BigInt(size)*BigInt(H)**2n}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}function f(a,b){let d=gcd(a,b);return[a/d,b/d]}function add(a,b){return f(a[0]*b[1]+a[1]*b[0],a[1]*b[1])}
let W=[0n,1n];for(let [c,h,h2] of g.values())W=add(W,f(c*h2-h*h,c*BigInt(N)));
let V=f(sum2*BigInt(N)-sum*sum,BigInt(N)**2n),R=f(W[0]*V[1],W[1]*V[0]),O=add([1n,1n],[-R[0],R[1]]);
return {classes,groups:g.size,sum:String(sum),sum2:String(sum2),O:O.map(String),W:W.map(String),V:V.map(String)}}
let a=run(7);if(a.classes!==456||a.groups!==59||a.O.join('/')!=='2157601171380589308259/2251942069593500275200'||a.W.join('/')!=='1981158862471130305761/29338278362134151168')throw Error('census');console.log(a)
```
No claimed prime classification at all n, nor a theorem about classical modular forms. This is a mathematically exact replacement of the archive's prime echo: the newly appearing 131 is a global variance zero modulo p, while 139 is a named score-class pole.
