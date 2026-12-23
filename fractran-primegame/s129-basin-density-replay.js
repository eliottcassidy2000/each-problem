const p=[2,3,5,7,11,13,17,19,23,29],f=[[17,91],[78,85],[19,51],[23,38],[29,33],[77,29],[95,23],[77,19],[1,17],[11,13],[13,11],[15,2],[1,7],[55,1]];
const fac=n=>p.map(q=>{let e=0;while(n%q===0){n/=q;e++}return e});
const del=f.map(([a,b])=>fac(a).map((e,i)=>e-fac(b)[i])),req=f.map(([a,b])=>fac(b).flatMap((e,i)=>e?[i]:[]));
const box=()=>p.map(()=>[0,-1]);
function constrain(X,i,l,u){let Z=X[i],ll=Math.max(l,Z[0]),uu=u<0?Z[1]:Z[1]<0?u:Math.min(u,Z[1]);if(uu>=0&&uu<ll)return null;let Y=X.slice();Y[i]=[ll,uu];return Y}
function inter(X,Y){let Z=[];for(let i=0;i<p.length;i++){let [a,b]=X[i],[c,d]=Y[i],l=Math.max(a,c),u=b<0?d:d<0?b:Math.min(b,d);if(u>=0&&u<l)return null;Z.push([l,u])}return Z}
function disabled(X,qs){let Y=X,ans=[];for(let i of qs){if(!Y)break;let Z=constrain(Y,i,0,0);if(Z)ans.push(Z);Y=constrain(Y,i,1,-1)}return ans}
const guards=[];let rem=[box()];for(let qs of req){let g=[];for(let X of rem){let Y=X;for(let i of qs)if(Y)Y=constrain(Y,i,1,-1);if(Y)g.push(Y)}guards.push(g);rem=rem.flatMap(X=>disabled(X,qs))}
function shift(X,d){let Y=[];for(let i=0;i<p.length;i++){let l=Math.max(0,X[i][0]-d[i]),u=X[i][1]<0?-1:X[i][1]-d[i];if(X[i][1]>=0&&(u<l))return null;Y.push([l,u])}return Y}
function pre(A){let out=[];for(let X of A)for(let j=0;j<del.length;j++){let Y=shift(X,del[j]);if(Y)for(let G of guards[j]){let Z=inter(Y,G);if(Z)out.push(Z)}}return merge(out)}
function merge(A){for(let i=0;i<p.length;i++){let map=new Map;for(let X of A){let key=X.map((z,j)=>j===i?'*':z.join(',')).join(';');let L=map.get(key);if(!L){L=[];map.set(key,L)}L.push(X)}let out=[];for(let L of map.values()){L.sort((a,b)=>a[i][0]-b[i][0]);let X=L[0].slice();for(let Y of L.slice(1)){if(X[i][1]<0||Y[i][0]<=X[i][1]+1){X[i]=[X[i][0],X[i][1]<0||Y[i][1]<0?-1:Math.max(X[i][1],Y[i][1])]}else{out.push(X);X=Y.slice()}}out.push(X)}A=out}return A}
function family2(){return [11,13].map(b=>fac(b).map((e,i)=>[e,[2,5,11].includes(p[i])?-1:e]))}
function family6(){return [4301,17765,16302,9867,8671,23023].flatMap(b=>{let X=fac(b).map((e,i)=>[e,[2,11,13,19,23].includes(p[i])?-1:e]);return [constrain(X,0,X[0][0],X[0][0]),constrain(constrain(X,0,X[0][0]+1,-1),7,X[7][0],X[7][0])]})}
function gcd(a,b){while(b){let c=a%b;a=b;b=c}return a}
function dens(A){let M=p.map((q,i)=>A.reduce((m,X)=>Math.max(m,X[i][1]<0?X[i][0]:X[i][1]+1),0));let D=p.reduce((d,q,i)=>d*BigInt(q)**BigInt(M[i]),1n),N=0n;for(let X of A){let n=1n;for(let i=0;i<p.length;i++){let q=BigInt(p[i]),[l,u]=X[i];n*=q**BigInt(M[i]-l)-(u<0?0n:q**BigInt(M[i]-u-1))}N+=n}let g=gcd(N,D);return [N/g,D/g]}
function approx([a,b]){return Number(a*1000000000000n/b)/1e12}

let A=family2(),B=family6(),rows=[];for(let t=0;t<=14;t++){let da=dens(A),db=dens(B);rows.push({t,a:A.length,b:B.length,da:da.map(String),db:db.map(String)});if(t<14){A=pre(A);B=pre(B)}}console.log(JSON.stringify(rows,null,2));
let N=2n,seen=new Set(),front=[],scale=10n**15n,summ=0n;
function add(X,arr){let key=X.toString();if(!seen.has(key)){seen.add(key);arr.push(X);summ+=scale/X}}
function step(N){for(let [a,b] of f)if(N%BigInt(b)===0n)return N*BigInt(a)/BigInt(b)}
for(let t=0;t<=10000;t++){add(N,front);N=step(N)}
for(let t=1;t<=31;t++){let next=[];for(let Y of front)for(let [a,b] of f){if((Y*BigInt(b))%BigInt(a)!==0n)continue;let X=Y*BigInt(b)/BigInt(a);if(step(X)===Y)add(X,next)}front=next}
let num=p.reduce((a,q)=>a*BigInt(q-1),1n)*summ,den=p.reduce((a,q)=>a*BigInt(q),1n)*scale;
if(seen.size!==271814||summ!==3180813498853713n||2n*num<=den)throw Error("certificate");
let g=gcd(num,den);console.log({size:seen.size,scaled:String(summ),lower:[String(num/g),String(den/g)]});
