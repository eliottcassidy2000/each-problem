# Circular skip bounds for unions of sets

The [linear Hunter skip hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/e8277eb36284d3b3fd7987f2c9fdaed9e42204db) admits a cyclic improvement that needs only tiny atom masks at seven sites.

For n≥2 events, put their labels in a cyclic order and fix a cutoff 1≤b<n. At a point of multiplicity k≥1, list the k circular gaps between successive occupied indices (for k=1 the sole gap is n). Let L be the number of gaps larger than b. Among occupied labels the graph joining pairs at circular distance at most b has exactly max(1,L) components: every kept consecutive gap gives an edge, and any short chord can be replaced by consecutive occupied gaps along its short arc. The pointwise correction to 1−sum of set probabilities is therefore k−max(1,L) at occupied points and zero at empty points. It is at most the exact multiplicity excess k−1, with deficit (L−1)_+. This is at least the linear skip correction for every cut of the same cyclic order. It is exact on every mask once b≥floor(n/2), since two long gaps would then exceed the circumference in total.

## Exact random-order deficit

Condition on a fixed labeled membership mask of size k≥1 and choose a uniform cyclic order. Root at any one of its occupied labels. The k unoccupied gap lengths are a uniform weak composition of n−k into k parts: for each such composition, the occupied labels can be permuted in (k−1)! ways and the unoccupied labels in (n−k)! ways. L counts parts at least b. For any j prescribed parts the probability all are at least b is binom(n−jb−1,k−1)/binom(n−1,k−1), using zero for impossible compositions. Inclusion–exclusion for at least one long gap gives the exact mean loss
```
sum_{j=2..k} (-1)^j binom(k,j) binom(n-jb-1,k-1)/binom(n-1,k-1).
```
Sum against the actual multiplicity distribution to get a guaranteed average and hence an attainable bound. For example at n=7,b=2 this is Pr(k=2)/3+Pr(k=3)/5. No independence of the events is assumed.

## Seven sites, lag two

Two long gaps require at least three steps each, so only the pair atoms at distance 3 and the triple atoms at gaps (1,3,3) can contribute a deficit. All larger masks are exact. Thus evaluate a cyclic order by just fourteen named atom masses (seven pairs, seven triples), and minimize over the 360 unoriented cyclic orders.

For seven distinct speeds in [1,13] with circular danger radius 1/14, the optimal cyclic lag-two bound is exact on **481 of 1,716** sets. The smallest bound in this bank is 24,799/140,140 at (1,5,7,8,9,11,13). A strict gain against the **best** linear lag-two bound occurs already on (1,2,3,4,7,8,9): the cycle (1,2,3,4,9,8,7) gives the exact uncovered mass 605/1764, while the best line gives 1201/3528, a loss of 18/7056. The numeric results are a finite census, not an unrestricted runner theorem.

### Replay

```js
function gcd(a,b){return b?gcd(b,a%b):a}
function atoms(V){const D=14*V.reduce((m,v)=>m*v/gcd(m,v),1),E=new Set([0,D]);for(const v of V)for(let j=0;j<v;j++)for(const s of [-1,1]){const z=D/(14*v)*(14*j+s);E.add((z+D)%D);}const p=[...E].sort((a,b)=>a-b),w=new Int32Array(128);for(let i=1;i<p.length;i++){const m=p[i]+p[i-1];let k=0;for(let j=0;j<7;j++){const z=(m*V[j])%(2*D);if(7*Math.min(z,2*D-z)<=D)k|=1<<j;}w[k]+=p[i]-p[i-1];}return {D,w};}
const A=[0,1,2,3,4,5,6],perm=a=>a.length?a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];
const cyc=perm(A.slice(1)).filter(p=>p[0]<p.at(-1)).map(p=>[0,...p]);
const cards=cyc.map(c=>c.flatMap((v,i)=>[(1<<v)|(1<<c[(i+3)%7]),(1<<v)|(1<<c[(i+1)%7])|(1<<c[(i+4)%7])]));
function cycleLoss(w){return Math.min(...cards.map(r=>r.reduce((t,z)=>t+w[z],0)));}
let exact=0,seen=0,worst=null;
for(let mask=0;mask<8192;mask++){
 const V=Array.from({length:13},(_,i)=>i+1).filter((v,i)=>mask>>i&1);
 if(V.length!==7)continue;seen++;
 const {D,w}=atoms(V),loss=cycleLoss(w);exact+=+(loss===0);
 const num=w[0]-loss;
 if(!worst||num*worst.D<worst.num*D)worst={num,D,V};
}
if(seen!==1716||exact!==481||worst.num*140140!==24799*worst.D)throw Error("bank");
const {D,w}=atoms([1,2,3,4,7,8,9]);let line=Infinity;
for(const p of perm(A).filter(p=>p[0]<p.at(-1))){
 let loss=0;
 for(let m=1;m<128;m++)if(w[m]){
  let last=-1;for(let i=0;i<7;i++)if(m>>p[i]&1){
   if(last>=0&&i-last>2)loss+=w[m];last=i;
  }
 }
 line=Math.min(line,loss);
}
if(D!==7056||w[0]!==2420||cycleLoss(w)!==0||line!==18)throw Error("strict example");
```

Three archive comparisons:
- [Positioned seven-wall Hunter](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/01-canon/theorems/THM-1237-positioned-seven-wall-hunter-transfer.md#L18-L37) keeps interval penalties separate from whole-period pair mass. The circular ordering here is of event *labels*, independent of the time measure used.
- [Seven-wall overlap debt](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/05-knowledge/hypotheses/HYP-7678-seven-wall-fano-overlap-debt.md#L11-L33) distinguishes overlap from actual covering. The remaining cyclic deficit is a mass of specified pair and triple atoms, not a sum of raw overlaps.
- [Circular tooth spacings](https://github.com/eliottcassidy2000/math/blob/b381367bf6ad262b5d0e6ec7574db1e7452df0c6/01-canon/theorems/THM-1183-continuum-ceiling-six-order-path-reduction.md#L14-L37) use actual circular gaps in the time variable; our gaps instead encode occupied labels and have a separate composition law.
