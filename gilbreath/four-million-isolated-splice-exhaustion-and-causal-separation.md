# Exact four-million isolated-splice exhaustion and a causal separation lemma

This independently checks the last surviving depth-161 relaxed witness of Cauchy's four-million guard scan, using local difference propagation instead of the full offset automaton. See [source scanner](https://github.com/eliottcassidy2000/each-problem/commit/c948023323b4530b3631b44ea93a68a4a7a00ed1) and [top-layer theorem](https://github.com/eliottcassidy2000/each-problem/commit/c38bc4f2054169c329fd69e2284ea24bda5af873).

Use the first 2^22 half-gaps of primes starting at 3, with zero-based indices. Change adjacent gaps (a,b) to (u,a+b-u), preserving each parity and ceil(log2) bucket. Guards are 3, 5, 7, 11, 13, 17, 23, 29, 31, 47, 53, 97, 131, 157, 401, 827. The sole changed physical prime must avoid every guard (except equality with the prime itself).

**Exhaustive result:** 1,958,970 bucket/parity balanced alternatives; 330,717 pass the guards; among these EXACTLY ONE retains a nonzero difference from the true row at depth 161, at index 2219861. It is Cauchy's (2219890,2219891): (9,16)→(15,10), displaced prime 36271883=463·78341. Its actual apex is zero and modified apex two. All others have already become identical to the actual tape. Therefore a single added guard is necessary and sufficient for **all isolated adjacent splices**, with precisely two choices 463 or 78341; 463 is the minimum possible added prime. This does not by itself certify all cumulative-displacement tapes.

## A stronger separability criterion

For one isolated splice at gap i,i+1, write D_i(k) for indices at which its row-k differs from the actual row. Then D_i(k+1) is contained in D_i(k) union (D_i(k)-1), by direct locality. Once empty, it stays empty. Each D_i(k) is contained in [i-k,i+1], intersected with the actual finite row.

Let t_i be the last nonempty difference depth for the isolated edit (or K if it survives through target depth K). Combine any collection of edits at distinct positions, with disjoint edited gap pairs. If for every pair i<j either j-i>K+1 or j-i>min(t_i,t_j)+2, their actual perturbed row equals the pointwise single-edit differences on disjoint supports up through K. Proof: induct on row. For an interaction a pair of predecessor differences must feed the same child. At child depth k this requires j-k<=i+1 and both isolated supports still nonempty at depth k-1, hence k>=j-i-1 and k-1<=min(t_i,t_j). The two inequalities in the criterion rule this out. Every child then sees at most one isolated edit and agrees exactly with the corresponding isolated computation (or the original). One can improve the sufficient condition by checking absence of adjacency of the actual support sets rather than their bounding cones. Thus after adding 463, even many simultaneous isolated splices are safe at depth 161 whenever their pairwise live difference cones never meet. This does not assume additive absolute differences across an actual interaction. A genuinely new failure must involve a nonadjacent cumulative displacement, or an interacting pair of isolated edits.

## Exact terminal top-layer chart

The unique surviving depth-161 cone starts at physical prime 36271289, ends at 36274181. The altered cone has maximum 8 at rows 142–147, 7 at 148, 6 at 149–151, 4 at 152–157, 3 at 158, 2 at 159–161. At depth 159 its full local word is (0,2,2), actual (0,0,0). The maximum-layer Pascal rule gives (2,0) then (2). There is no mystery scalar residual once the actual marked cone is fixed. The maximum sequence refers to this finite cone only, not the full panel.

## Reproducible JavaScript (no dependencies)

The algorithm computes actual rows in blocks with K-site halos. It propagates each edited adjacent pair through a shrinking difference interval, trimming unchanged ends at each depth. The difference interval can grow by at most one site per row. Arrays have enough space for that growth. A disjoint block halo retains every required true predecessor. All shifted sites also independently checked composite by the sieve. Complete histogram of last live depths below.

```js
const N=4194304,K=161,maxP=72000000;
const sieve=new Uint8Array((maxP>>1)+1);
for(let p=3;p*p<=maxP;p+=2)if(!sieve[p>>1])
 for(let j=p*p;j<=maxP;j+=2*p)sieve[j>>1]=1;
const P=new Int32Array(N+1),X=new Uint8Array(N);let n=0;
for(let p=3;p<=maxP&&n<=N;p+=2)if(!sieve[p>>1]){
 P[n]=p;if(n)X[n-1]=(p-P[n-1])/2;n++;
}
if(n!==N+1||P[N]!==71378621)throw Error("sieve");
const G=[3,5,7,11,13,17,23,29,31,47,53,97,131,157,401,827],hist=Array(K+1).fill(0),bad=[];
let raw=0,pre=0,vis=0;
const top=v=>v===1?1:2**Math.ceil(Math.log2(v));
for(let start=0;start<N-1;start+=16384){
 const end=Math.min(N-1,start+16384),L=Math.max(0,start-K),R=Math.min(N,end+K+2);
 const rows=[X.slice(L,R)];
 for(let k=1;k<=K;k++){const a=rows[k-1],b=new Uint8Array(a.length-1);
  for(let i=0;i<b.length;i++)b[i]=Math.abs(a[i]-a[i+1]);rows.push(b);}
 const tmp=new Uint8Array(K+3),tmp2=new Uint8Array(K+3);
 for(let i=start;i<end;i++){
  const a=X[i],b=X[i+1],ta=top(a),tb=top(b);
  for(let u=(ta>>1)+1;u<=ta;u++){
   if(u===a||(u-a)%2)continue;const v=a+b-u;
   if(v<((tb>>1)+1)||v>tb)continue;
   raw++;const p=P[i+1]+2*(u-a);
   if(!sieve[p>>1])throw Error("displaced prime");
   if(G.some(g=>p!==g&&p%g===0))continue;pre++;
   let cur=tmp,nxt=tmp2;cur[0]=u;cur[1]=v;let lo=i-L,hi=lo+1,life=0;
   for(let k=1;k<=K;k++){
    const old=rows[k-1],neu=rows[k],low=Math.max(0,lo-1),high=Math.min(hi,neu.length-1);
    let nl=high+1,nh=low-1;
    for(let j=low;j<=high;j++){
     const x=j>=lo&&j<=hi?cur[j-lo]:old[j],y=j+1>=lo&&j+1<=hi?cur[j+1-lo]:old[j+1];
     const z=Math.abs(x-y);nxt[j-low]=z;vis++;
     if(z!==neu[j]){nl=Math.min(nl,j);nh=j;}
    }
    if(nh<nl)break;
    if(nl>low)nxt.copyWithin(0,nl-low,nh-low+1);
    [cur,nxt]=[nxt,cur];lo=nl;hi=nh;life=k;
    if(k===K)bad.push([i,a,b,u,v,p,lo+L,hi+L]);
   }
   hist[life]++;
  }
 }
}
if(raw!==1958970||pre!==330717||vis!==72856295||JSON.stringify(bad)!=="[[2219890,9,16,15,10,36271883,2219861,2219861]]")throw Error("census");
console.log({raw,pre,vis,bad,hist});
```

Full last-live-depth histogram (zero rows omitted; depth161 is right-censored):
```
[[0,203],[1,32],[2,380],[3,270],[4,709],[5,1189],[6,2763],[7,4081],[8,6228],[9,8446],[10,11070],[11,12787],[12,14303],[13,15613],[14,15723],[15,16149],[16,15011],[17,15288],[18,13478],[19,14030],[20,11167],[21,12222],[22,9477],[23,10930],[24,7580],[25,9092],[26,6590],[27,8306],[28,5368],[29,6680],[30,4325],[31,6316],[32,3361],[33,4946],[34,2991],[35,4912],[36,2524],[37,3640],[38,2219],[39,3809],[40,1636],[41,2749],[42,1598],[43,2856],[44,1311],[45,2061],[46,1115],[47,2207],[48,902],[49,1585],[50,853],[51,1752],[52,683],[53,1261],[54,620],[55,1284],[56,487],[57,935],[58,461],[59,1026],[60,328],[61,626],[62,316],[63,761],[64,272],[65,545],[66,251],[67,658],[68,185],[69,367],[70,197],[71,524],[72,177],[73,343],[74,150],[75,347],[76,102],[77,211],[78,93],[79,320],[80,81],[81,198],[82,74],[83,201],[84,80],[85,149],[86,55],[87,153],[88,59],[89,108],[90,57],[91,108],[92,42],[93,79],[94,33],[95,74],[96,33],[97,75],[98,29],[99,60],[100,12],[101,34],[102,23],[103,60],[104,13],[105,32],[106,7],[107,40],[108,10],[109,39],[110,7],[111,32],[112,6],[113,20],[114,7],[115,21],[116,8],[117,14],[118,10],[119,20],[120,6],[121,10],[122,9],[123,19],[124,1],[125,14],[126,1],[127,16],[128,2],[129,13],[130,3],[131,9],[132,1],[133,8],[134,5],[135,9],[136,4],[137,7],[138,1],[139,3],[140,3],[141,2],[142,1],[143,4],[145,4],[147,4],[149,6],[150,1],[151,1],[152,1],[153,3],[155,3],[157,6],[159,7],[160,3],[161,1]]
```

Scope: exact finite sieve and causal isolated-splice theorem; no uniform bound on the actual prime array or proof of Gilbreath.
