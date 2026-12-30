# Seven marked four-colour copies: remaining five count charts eliminated

This is a continuation of the existing exact 16-row shape compression posted in Slack (2026-12-30 20:46 UTC). It uses its five certified necessary count patterns. Symbols in each chart column give the extras e=counts−3. All required ordered unequal pairs must appear at least once.

## Per-colour trace lower bounds

For colour c, let R_c be the number of same-colour column-pair coincidences, summed across physical rows. Since binom(j,2)≥j−1 on nonnegative integers j, R_c≥sum_i(count_i(c))−16. Replace the scalar trace floor 48 by these four individual floors, preserving each named colour in the dynamic program.

The same extras-matrix search (all nonnegative integer 4×4 E of total 4) yields these exact bounds:

| chart | max column Gram | min row Gram |
|---|---:|---:|
|0022 0112 1012 1102 1102 1120 1120|504|520|
|0022 0112 1021 1102 1102 1120 1120|520|520|
|0112 0112 1012 1012 1102 1120 1120|489|521|
|0112 0112 1012 1012 1201 1210 1210|505|521|
|0112 0112 1012 1102 2011 2110 2110|505|521|

Thus only the second chart survives. Its scalar Gram slack was already zero, enforcing each pair of distinct rows to agree in exactly 1 or 2 positions. Its named colour trace floor sums to 48, and equality must hold in the total trace: if the total trace exceeds 48, at least one row has colour multiplicities not (2,2,2,1). For this chart the scalar trace knapsack maximum at trace ≥49 is 512, strictly below the required column norm 520 (see additional replay below). Hence every row contains all four colours, each occurring once or twice.

Each zero extra fixes a low count three for its colour. Such occurrences cannot match that colour in any other column, since all three appearances must witness the three unequal symbols. In the remaining chart colours 0 and 1 each have two low columns, with total 26 occurrences each. In 16 rows with multiplicities 1 or 2 they each occur singly exactly six times, all six already accounted for by the low columns. Consequently a row with a singleton 0 or 1 must place it in one of the corresponding low columns.

Enumerate all 4^7 rows under these restrictions; exactly 208 survive. The agreement graph connects rows agreeing in 1 or 2 positions. Exact branch-and-bound clique number is 11, not 16. The chart is impossible.

## Reproduction
```js
let patterns=["0022 0112 1012 1102 1102 1120 1120","0022 0112 1021 1102 1102 1120 1120","0112 0112 1012 1012 1102 1120 1120","0112 0112 1012 1012 1201 1210 1210","0112 0112 1012 1102 2011 2110 2110"];
let E=new Map(),ar=new Uint8Array(16);
function gen(j,left){if(j===15){ar[j]=left;let a=[0,0,0,0],b=[0,0,0,0],d=[0,0,0,0],s=0;
for(let k=0;k<16;k++){a[k>>2]+=ar[k];b[k%4]+=ar[k];s+=ar[k]**2;if(k%5===0)d[k/5]=ar[k]}
let key=a.join("")+" "+b.join(""),m=E.get(key)??new Map();E.set(key,m);
let dk=d.join(""),v=s-2*d.reduce((a,b)=>a+b,0);m.set(dk,Math.max(v,m.get(dk)??-Infinity));return}
for(let v=0;v<=left;v++){ar[j]=v;gen(j+1,left-v)}}gen(0,4);
for(let pp of patterns){let p=pp.split(" "),tr=[0,1,2,3].map(c=>p.reduce((a,x)=>a+Number(x[c])+3,0)-16),S=p.reduce((a,x)=>a+[...x].reduce((s,c)=>s+Number(c)**2,0),0);
let B=tr.map(v=>v+1),mul=[1,B[0],B[0]*B[1],B[0]*B[1]*B[2]],target=tr.reduce((a,v,i)=>a+v*mul[i],0);
let dp=new Int16Array(target+1).fill(-30000);dp[0]=0;
for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){let opts=[...E.get(p[i]+" "+p[j])].map(([a,b])=>[[...a].map(Number),b]);let next=new Int16Array(target+1).fill(-30000);
for(let k=0;k<=target;k++){if(dp[k]<-10000)continue;let v=mul.map((m,i)=>Math.floor(k/m)%B[i]);for(let [d,w] of opts){let q=v.reduce((a,x,i)=>a+Math.min(tr[i],x+d[i])*mul[i],0);next[q]=Math.max(next[q],dp[k]+w)}}dp=next}
console.log(pp,574-2.5*S+2*dp[target],542-S/2);
if(pp===patterns[1]){
let scalar=new Int16Array(85).fill(-30000);scalar[0]=0;
for(let i=0;i<7;i++)for(let j=i+1;j<7;j++){let next=new Int16Array(85).fill(-30000);for(let k=0;k<85;k++)if(scalar[k]>-10000)for(let [d,w] of E.get(p[i]+" "+p[j])){let q=k+[...d].reduce((a,b)=>a+Number(b),0);next[q]=Math.max(next[q],scalar[k]+w)}scalar=next}
console.log("trace≥49",574-2.5*S+2*Math.max(...scalar.slice(49)));
}}
let p=patterns[1].split(" ").map(s=>[...s].map(Number)),rows=[];
for(let n=0;n<4**7;n++){let row=[],c=[0,0,0,0];for(let i=0;i<7;i++){let x=(n>>(2*i))&3;row.push(x);c[x]++}
if(c.some(v=>v<1||v>2))continue;
if(row.every((a,i)=>(p[i][a]!==0||c[a]===1)&&!(a<=1&&c[a]===1&&p[i][a]!==0)))rows.push(row.join(""))}
let n=rows.length,adj=rows.map((r,i)=>{let a=0n;for(let j=0;j<n;j++)if(i!==j){let m=0;for(let k=0;k<7;k++)if(r[k]===rows[j][k])m++;if(m===1||m===2)a|=1n<<BigInt(j)}return a});
let bits=rows.map((_,i)=>1n<<BigInt(i)),id=new Map(bits.map((b,i)=>[b,i])),best=0,nodes=0;
function dfs(P,k){nodes++;best=Math.max(best,k);let order=[],colors=[],left=P,c=0;
while(left){c++;let avail=left;while(avail){let b=avail&-avail,j=id.get(b);order.push(j);colors.push(c);left^=b;avail&=~(b|adj[j])}}
for(let i=order.length-1;i>=0;i--){if(k+colors[i]<=best)return;let j=order[i],b=bits[j];if(P&b){dfs(P&adj[j],k+1);P^=b}}}
dfs((1n<<BigInt(n))-1n,0);console.log({n,best,nodes});
```
The proof uses the peer's five-chart completeness and does not independently re-enumerate all count charts. It proves the remaining chart exclusion, not the unrestricted four-colour Erdős problem.
