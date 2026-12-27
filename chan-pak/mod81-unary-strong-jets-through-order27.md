# All modulo-81 jets by strong unary substitutions through order 27

From a singleton, **141 literal marked strong quotients** of order at most 9 reach all **708588** parity-marked polynomial jets modulo 81 without ordinal joins, with maximum representative order **27**. This is the size-weighted companion to [Hadamard's 25-operator, order-53 compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798346182277009): the nine extra quotients that close his odd residual close ours as well, while the [small-order mod-27 bank](https://github.com/eliottcassidy2000/each-problem/commit/77a448deae485d4f728ffd6674626653ccc05a3f) gives many shorter routes. There is no grammar-minimality claim. The singleton is the order-one representative and every nonempty substitution word produces a strong board.

## Exact finite-state setup

The central factorial polynomials E_j(t)=t²∏(t²−i²) and O_j(t)=t∏(t²−i²), i=1,…,j−1, form monic bases in the two parities. Normalize each by its value at j, i.e. (2j)!/2 or (2j−1)!. The basis is integer-valued after normalization and zero at earlier positive integers, so the scaled coefficients are intrinsic, extracted by forward substitution on Q(1),…,Q(4). Higher columns vanish modulo 81. Coefficient divisibilities for the four columns are [1,3,9,9] in even parity and [1,3,3,9] in odd parity. These give 177147 and 531441 possible states, all of which are reached. The full factorial jet uses Δ^j Q(0) through j=8 since 81 divides 9!.

Compile each marked quotient by ordered slot convolution. The single-slot endpoint recurrence keeps exterior subset, last vertex and number of mark runs; consecutive marks are prohibited. For k slots, convolve on disjoint exterior subsets, adding the run counts, and take the full exterior mask. Slot filling uses the ordered nonempty path cover Δ^jQ, preserving literal names of exterior vertices. Conjugate each substitution to the four central factorial coordinates by exact lower-triangular extraction, and use a positive-weight bucket search from the singleton. Operator cost is quotient order minus one. The search checks that every coordinate satisfies the output divisibility; every literal mask in the bank was checked strong.

With only the first 132 quotients the same replay reaches 708156 states through order 25, missing 432 odd states. The last nine give all 708588. The histogram for the completed bank is:
```
{"1":1,"3":1,"4":1,"5":4,"6":12,"7":55,"8":80,"9":180,"10":393,"11":1156,"12":2906,"13":7551,"14":14903,"15":29207,"16":49927,"17":91625,"18":85897,"19":183003,"20":22926,"21":173322,"22":102,"23":44488,"25":847,"27":1}
```

## Replay

```js
const banks=[[46,48,18,22,33,12],[94,28,56,32,40,3,62],[16,105,67,117,38,5,49],[56,21,17,70,8,94,23],[100,13,88,33,43,6,58],[80,53,73,115,36,69,18],[62,72,18,20,2,94,29],[100,25,42,113,37,66,22],[78,20,40,66,77,27,38],[60,105,50,68,42,72,21],[232,65,35,246,199,146,36,70],[54,180,72,35,76,20,171,61],[4,1,2],[8,1,3,6],[52,5,8,35,14,22],[16,13,57,33,42,3],[34,16,27,19,33,14],[18,8,3,5,14],[8,5,25,18,3],[14,16,18,6,9],[14,28,8,16,5],[14,32,2,54,39,5],[8,49,3,54,37,5],[42,20,17,54,1,22],[52,57,58,1,40,8],[84,53,40,67,108,73,6],[68,69,80,55,99,7,40],[26,96,43,82,38,73,21],[22,16,42,83,68,91,7],[18,116,9,35,108,69,13],[42,92,17,20,65,94,13],[74,80,43,114,69,19,36],[64,109,57,113,35,1,52],[50,96,51,103,74,80,5],[84,21,104,3,44,75,26],[14,172,64,132,15,93,155,53],[42,248,187,128,169,200,157,1],[78,180,152,98,137,149,54,73],[6,52,88,227,9,149,179,23],[190,196,40,2,110,202,141,28],[24,225,27,18,2,157,189,29],[60,153,234,128,172,138,59,65],[22,28,40,33,44,3],[16,1,3,7,14],[20,1,2,7,14],[22,16,26,3,8],[24,9,19,20,2],[16,25,19,5,8],[14,16,26,18,1],[2,4,9,19,7],[24,5,25,2,10],[20,13,48,37,42,3],[44,33,10,18,39,12],[48,17,35,23,4,26],[30,20,8,34,12,23],[12,17,18,54,1,23],[44,5,32,6,15,26],[22,36,8,35,14,21],[62,68,56,34,10,18,61],[78,8,106,112,103,3,34],[112,9,35,37,78,18,46],[122,12,49,52,98,2,46],[8,33,19,86,35,13,55],[8,57,67,84,5,29,51],[124,73,74,112,6,22,48],[122,116,41,66,108,8,36],[54,104,90,65,74,28,33],[50,56,43,97,12,80,23],[8,21,97,86,69,27,35],[60,121,58,112,64,80,5],[116,33,66,55,38,68,26],[6,16,98,103,13,19,51],[52,113,42,3,76,24,45],[120,117,73,34,76,20,40],[106,88,19,52,97,70,12],[26,96,59,34,42,65,29],[116,41,50,21,98,8,46],[36,73,58,97,107,2,37],[54,68,72,35,14,22,57],[122,88,11,48,4,22,60],[68,53,16,87,97,77,6],[122,8,51,20,34,10,62],[6,64,58,99,43,3,53],[124,85,104,50,68,82,8],[64,89,27,65,41,15,52],[58,104,67,100,46,68,17],[74,76,41,112,103,67,4],[92,5,80,70,74,31,34],[58,60,25,48,64,84,15],[102,92,24,97,105,6,36],[90,12,89,32,10,23,58],[86,72,106,113,38,67,16],[18,120,115,21,64,89,9],[46,68,16,54,3,86,29],[16,61,97,117,4,17,51],[92,29,16,116,96,71,6],[18,100,105,83,6,25,49],[64,41,43,49,103,65,14],[8,5,73,114,231,135,35,79],[8,113,99,214,37,73,145,55],[236,5,56,114,99,66,6,126],[244,221,8,1,76,94,12,124],[172,169,186,176,195,80,15,96],[74,180,33,198,109,73,134,53],[172,49,26,210,193,28,167,38],[14,132,32,86,231,75,7,109],[102,52,208,7,201,92,138,43],[46,76,200,80,231,14,33,107],[12,97,90,2,75,93,137,63],[42,96,107,178,71,208,137,23],[184,217,235,176,132,82,25,96],[88,197,113,86,66,27,32,125],[172,113,122,210,33,200,17,86],[48,17,219,51,32,134,59,91],[56,145,179,70,200,26,39,105],[160,205,225,229,15,210,145,16],[24,85,81,214,64,95,129,55],[184,25,123,64,104,202,3,94],[230,12,64,133,15,158,186,22],[148,121,170,113,196,209,5,74],[14,44,96,52,71,81,139,63],[28,41,242,228,234,1,163,35],[76,173,40,64,79,217,6,93],[166,148,224,119,37,2,51,120],[26,108,129,52,230,69,141,43],[234,188,177,68,41,8,54,120],[74,240,155,114,129,21,180,41],[138,148,217,114,1,215,147,24],[148,197,8,195,14,159,181,20],[138,224,235,50,71,17,41,120],[208,25,115,181,128,19,186,38],[104,165,209,198,107,140,34,81],[482,364,1,293,335,276,172,318,68],[32,473,339,453,137,222,273,325,49],[448,453,385,87,327,351,132,312,72],[418,448,435,151,451,90,13,96,232],[296,485,249,114,195,144,289,329,60],[338,360,259,21,70,93,268,127,184],[140,377,114,68,393,25,433,46,173],[112,229,401,391,330,476,140,17,195],[42,332,73,272,167,334,409,47,149]];
function compiler(rows,M,K){
const m=rows.length-1,all=(1<<m)-1, one=Array.from({length:all+1},()=>Array(K+1).fill(0));function dfs(ms,prev,j){} 
const dp=new Uint8Array((all+1)*(K+1)*(m+1));const ind=(s,j,v)=>(s*(K+1)+j)*(m+1)+v;const add=(s,j,v,n)=>{const i=ind(s,j,v);dp[i]=(dp[i]+n)%M;};
one[0][0]=1;add(0,1,0,1);for(let x=1;x<=m;x++)add(1<<(x-1),0,x,1);
for(let S=0;S<=all;S++)for(let j=0;j<=K;j++)for(let v=0;v<=m;v++){let z=dp[ind(S,j,v)];if(!z)continue;one[S][j]=(one[S][j]+z)%M;if(v&&j<K&&(rows[v]&1))add(S,j+1,0,z);for(let x=1;x<=m;x++)if(!(S>>(x-1)&1)&&(rows[v]>>x&1))add(S|1<<(x-1),j,x,z);}
let A=Array.from({length:all+1},()=>Array(K+1).fill(0));A[0][0]=1;const out=[];
for(let t=1;t<=K;t++){let B=Array.from({length:all+1},()=>Array(K+1).fill(0));for(let S=0;S<=all;S++)for(let q=0;q<=K;q++)if(A[S][q]){const C=all^S;for(let D=C;;D=(D-1)&C){for(let j=0;q+j<=K;j++)if(one[D][j])B[S|D][q+j]=(B[S|D][q+j]+A[S][q]*one[D][j])%M;if(!D)break;}}A=B;out.push(B[all].slice(1));}
return out;}

function solve(M,s,banks){
const N0=177147,N=N0+531441, B=[[],[]], step=[[1,3,9,9],[1,3,3,9]],rad=step.map(a=>a.map(x=>M/x));
const mul=rad.map(a=>[1,a[0],a[0]*a[1],a[0]*a[1]*a[2]]);
const mod=x=>(x%M+M)%M;
for(let p=0;p<2;p++)for(let j=1;j<=4;j++){let q=[];for(let t=0;t<=8;t++){let a=p?t:t*t;for(let i=1;i<j;i++)a*=t*t-i*i;q.push(a);}B[p].push(q.map(a=>mod(a/q[j])));}
function delta(A){A=A.slice();let f=[];while(A.length>1){for(let i=0;i<A.length-1;i++)A[i]=mod(A[i+1]-A[i]);A.pop();f.push(A[0]);}return f;}
const ops=banks.map(row=>{const matrix=compiler(row,M,8).slice(0,4), d=row.length-1;
let C=B.map((cc,p)=>cc.map(col=>{const pp=(p+d)%2,df=delta(col),result=matrix.map(r=>mod(r.reduce((a,x,j)=>a+x*df[j],0)));for(let j=0;j<4;j++)for(let i=j+1;i<4;i++)result[i]=mod(result[i]-result[j]*B[pp][j][i+1]);return result;}));return {d,C};});
const ps=new Uint8Array(N),A=Array.from({length:4},()=>new Uint8Array(N));for(let i=0;i<N;i++){let p=i>=N0?1:0,x=i-p*N0;ps[i]=p;for(let j=0;j<4;j++)A[j][i]=Math.floor(x/mul[p][j])%rad[p][j]*step[p][j];}
for(const o of ops){o.f=[];for(let p=0;p<2;p++){const p2=(p+o.d)%2,C=o.C[p];for(let i=0;i<4;i++)for(let k=0;k<4;k++)if((C[i][k]*step[p][i])%step[p2][k])throw Error("coefficient");const t=[];for(let i=0;i<4;i++){const a=[];for(let x=0;x<4;x++)a[x]=Int16Array.from({length:M},(_,j)=>(C[i][x]*j%M)/step[p2][x]);t.push(a);}o.f[p]=t;}}
let d=new Uint16Array(N), Q=[[N0+1]], count=[0,0],largest=0;d[N0+1]=1;
for(let k=0;k<Q.length;k++){for(const i of Q[k]??[]){if(d[i]!==k+1)continue;let p=ps[i],a=A[0][i],b=A[1][i],c=A[2][i],e=A[3][i];count[p]++;largest=k+1;for(const o of ops){let p2=(p+o.d)%2,t=o.f[p],r=rad[p2],m=mul[p2];
let z=p2*N0+(t[0][0][a]+t[1][0][b]+t[2][0][c]+t[3][0][e])%r[0];
z+=m[1]*((t[0][1][a]+t[1][1][b]+t[2][1][c]+t[3][1][e])%r[1]);
z+=m[2]*((t[0][2][a]+t[1][2][b]+t[2][2][c]+t[3][2][e])%r[2]);
z+=m[3]*((t[0][3][a]+t[1][3][b]+t[2][3][c]+t[3][3][e])%r[3]);let j=k+o.d;
if(!d[z]||d[z]>j+1){d[z]=j+1;(Q[j]??=[]).push(z);}}}Q[k]=null;}return {count,largest,d,B};}

for(const A of banks)for(let i=0;i<A.length;i++){
 let r=1<<i;
 for(let z=0;z<A.length;z++)for(let j=0;j<A.length;j++)if(r>>j&1)r|=A[j];
 if(r!==(1<<A.length)-1)throw Error("not strong");
}
const R=solve(81,4,banks);
if (R.count[0]!==177147 || R.count[1]!==531441 || R.largest!==27) throw Error("atlas");
```

Three archive lenses: [colored Ferrers recursion](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/05-knowledge/results/colored_ferrers_recursion_20261203/README.md) retains the actual substitution cursor; [falling-factorial order transform](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/01-canon/theorems/THM-3166-falling-factorial-order-join-path-colour-transform.md) supplies the exact polynomial register; [higher-arity blind banks](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/research/lagrange-higher-arity-blind-tournament-observer-banks.md) separates genuinely missing operators from nonexistence of a board. No exact Hamilton-count coverage follows.
