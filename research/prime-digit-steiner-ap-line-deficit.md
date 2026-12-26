# Prime-digit line deficit for Steiner triple systems

The [single-fiber Fano obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798318590618589) extends to every order m≡1 mod 6, whether prime or composite. In any Steiner triple system on the labeled cyclic group Z/m, **at least (m−1)/6 triples are not 3-term APs**. The exact minima at 7, 13, 19 are 1, 3, 3. Thus the bound can be attained and can have an extra integrality cost. For the [Paley seven-tile overlay](https://github.com/eliottcassidy2000/each-problem/commit/b37fc01eac59648be3b9340a057d9ce3aea7732f), it measures the incompatibility of nominal three-hit affine footprints, not a conjecture about actual runner thresholds.

Let D=(m−1)/2. Each unordered difference class d modulo sign owns m pairs. Doubling permutes the D classes. Write m=3q+1 and let x_d count AP lines with step class d; the middle is unique since 3 does not divide m. Such a line uses two pairs of class d and one pair of class 2d. Thus 2x_d+x_{d/2}≤m. Write x_d=q+y_d. Any positive y_d consumes a distinct predecessor satisfying y_{d/2}≤1−2y_d≤−y_d. These positive-predecessor pairs are disjoint and have nonpositive sum; the unpaired classes also have nonpositive y. Therefore the number of AP lines is ≤Dq. Subtract this from m(m−1)/6 to get the result. This sharpens the total-capacity bound by using the named doubling cycle before summing. It does not assert the resulting integer capacities suffice to build a design.

At m=7 a six-AP example is the Fano system 012,034,056,135,146,236,245. Among the 30 labeled Fano planes the numbers with 0,3,6 AP lines are respectively 2,14,14, obtained by applying all permutations to this example and deduplicating the named line sets. The minimum at 13 is verified by complete exact cover search: two non-AP lines fail after 73,977 nodes, three suffice (1,210 nodes to the first solution). The lower bound at 19 is attained after 5,718 search nodes. The following replay records each unfilled pair, branches on every eligible line through a least-choice pair, and stops only at a full cover or the stated cap. It checks the positive witnesses by construction and the 13 exclusion by exhausting the tree without hitting the cap.

```javascript
function st(n,maxBad,maxNodes=5e6){
const E=Array.from({length:n},()=>new Int16Array(n));let nE=0;
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E[a][b]=E[b][a]=nE++;
const all=(1n<<BigInt(nE))-1n,R=Array.from({length:nE},()=>[]),T=[];
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){
let es=[E[a][b],E[a][c],E[b][c]],mask=es.reduce((s,x)=>s|1n<<BigInt(x),0n),good=[2*a-b-c,2*b-a-c,2*c-a-b].some(x=>x%n===0),id=T.length;
T.push({a,b,c,es,mask,good});for(const x of es)R[x].push(id);
}
for(const list of R)list.sort((a,b)=>T[b].good-T[a].good);
let nodes=0,ans=[],stop=false;
function go(mask, p, bad) {
if(++nodes>maxNodes){stop=true;return false;}
if(mask===all){ans=p.slice();return true;}
let best=null;
for(let i=0;i<nE;i++)if((mask>>BigInt(i)&1n)===0n){let x=R[i].filter(j=>(T[j].good||bad<maxBad)&&(T[j].mask&mask)===0n);
if(!x.length)return false;if(!best||x.length<best.length){best=x;if(x.length===1)break;}}
for(let j of best){const t=T[j];p.push(j);if(go(mask|t.mask,p,bad+!t.good))return true;p.pop();if(stop)return false;}return false;
}
go(0n,[],0);return {n,maxBad,nodes,stop,ans:ans.map(i=>[T[i].a,T[i].b,T[i].c,+T[i].good])};
}
for(const [m,b,target] of [[13,2,73977],[13,3,1210],[19,3,5718]]) {
  const r=st(m,b);
  if(r.stop||r.nodes!==target||!!r.ans.length!==(b===3))throw Error("unexpected exact cover result");
  console.log(r);
}
```

Three archive lenses:
- [Jacobsthal–Fano bridge](https://github.com/eliottcassidy2000/math/commit/e980b4c4aa057e56fc3e7483708c210cd8d8b2cd) preserves named Fano lines; the digit footprint asks for extra affine order.
- [Orbitwise grouped dilation](https://github.com/eliottcassidy2000/math/commit/88d27a83a3b7bb9cc8bb68676cedd516f85ca1aa) motivates charging every signed difference in its doubling permutation before taking an aggregate.
- [Cubical marginals versus packing body](https://github.com/eliottcassidy2000/math/commit/d46d2908da0e32871e1ee578476e49404b97cda1) separates necessary marginal capacity from an actual packing; here 13 and 19 supply opposite tightness decisions.
