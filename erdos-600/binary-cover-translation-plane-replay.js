/* Exact binary two-translation replay. Affine-polar coordinate conventions follow the ternary notes.
 * Run with Node.js. There are no external dependencies. */
const text=console.log;
const memory=new Map();const store=(k,v)=>memory.set(k,v),load=k=>memory.get(k);

const id=Array.from({length:81},(_,i)=>i), mod=x=>(x%3+3)%3,V=id.map(i=>[0,1,2,3].map(j=>Math.floor(i/3**j)%3)), idx=x=>x.reduce((s,y,j)=>s+mod(y)*3**j,0),sub=(i,j)=>idx(V[i].map((v,k)=>v-V[j][k])),add=(i,j)=>idx(V[i].map((v,k)=>v+V[j][k])),Q=([a,b,c,d])=>mod(a*b+c*c+d*d);
const adj=(i,j)=>i!==j&&Q(V[sub(i,j)])===0;
const plus=([a,b],[c,d])=>[((~(a|b))&c)|(a&(~(c|d)))|(b&d),((~(a|b))&d)|(b&(~(c|d)))|(a&c)];
const neg=([a,b])=>[b,a]; const zero=[0n,0n];
function makePivot(){const p=new Map; const push=row=>{let z=row;while(z[0]||z[1]){let u=z[0]|z[1], b=u&(-u), w=p.get(b);if(z[1]&b)z=neg(z);if(w) z=plus(z,neg(w));else{p.set(b,z);return true;}}return false;};return {p,push};}
const U=id.filter(x=>x!==0&&Q(V[x])===0&&x<sub(0,x));
const Z=id.filter(x=>Q(V[x])!==0&&x<sub(0,x));
const dirs=U.map((u,i)=>({u,i,leading:V[u].findIndex(t=>t),v:V[u]}));
const exps=V, degree=e=>e.reduce((a,b)=>a+b,0);
const evalM=(p,e)=>mod(p.reduce((res,v,i)=>res*v**e[i],1));
const routes=Z.map(w=>U.flatMap(u=>[u,sub(0,u)]).filter(z=>adj(z,w)));
function setup(D){
 const vars=dirs.flatMap(d=>exps.filter(e=>e[d.leading]<=1&&degree(e)<=D).map(e=>({id:d.i,e,degree:degree(e)}))).sort((a,b)=>a.degree-b.degree);
 const bv=vars.map((_,i)=>1n<<BigInt(i));
 const vv=dirs.map(d=>vars.map((x,i)=>x.id===d.i?i:-1).filter(i=>i>=0));
 const lookup=new Map;for(const d of dirs){lookup.set(d.u,[d,1]);lookup.set(sub(0,d.u),[d,2]);}
 const er=id.map(()=>[]);for(const x of id)for(const y of id)if(adj(x,y)){const [d,s]=lookup.get(sub(y,x));const z=s===1?V[x]:V[y],t=mod(z[d.leading]*d.v[d.leading]);const vals=z.map((j,i)=>i===d.leading?t:mod(j-t*d.v[i]));let a=0n,b=0n;for(const j of vv[d.i]){const q=mod(s*evalM(vals,vars[j].e));if(q===1)a|=bv[j];if(q===2)b|=bv[j];}er[x][y]=[a,b];}
 const lin=makePivot();
 for(let g=0;g<Z.length;g++)for(const x of id){const y=add(x,Z[g]);let row=zero;for(const a of routes[g]){const z=add(x,a);row=plus(row,plus(er[x][z],er[z][y]));}lin.push(row);}
 const free=bv.map((b,i)=>lin.p.has(b)?-1:i).filter(i=>i>=0);
 const mono=exps.filter(e=>degree(e)===D+1);
 const deriv=(d,e,em)=>{
   const i=d.leading;
   // (t+1)^exponent derivative at top degree is the original directional derivative.
   // coefficient of t^e[i] transverse e[j] in the derivative after x_i=t*v_i and x_j=y_j+t*v_j.
   // evaluate on the three-point affine coordinate grid and interpolate instead.
   const vals=id.map(z=>{const w=V[z],x=idx(w.map((a,j)=>j===i?w[i]*d.v[i]:a+w[i]*d.v[j]));return mod(evalM(V[add(x,d.u)],em)-evalM(V[x],em));});
   let ans=0;
   for(const z of id){
     let v=vals[z];for(let j=0;j<4;j++){const a=V[z][j],p=e[j];v*=p===0?(a===0?1:0):p===1?(a===1?2:a===2?1:0):(a===0?2:a===1?2:2);}
     ans+=v;
   }
   return mod(ans);
 };
 const hi=free.filter(i=>vars[i].degree===D), gauge=makePivot();
 const gaugeRows=[];
 for(const em of mono){let p=0n,q=0n;hi.forEach((i,j)=>{const {id,e}=vars[i],v=deriv(dirs[id],e,em);if(v===1)p|=1n<<BigInt(j);if(v===2)q|=1n<<BigInt(j);});gauge.push([p,q]);gaugeRows.push([p,q]);}
 const gRank=gauge.p.size, selected=[];
 for(let n=0;n<hi.length;n++)if(gauge.push([1n<<BigInt(n),0n]))selected.push(hi[n]);
 const chart=selected.map(sel=>{const v=vars.map(()=>0);v[sel]=1;for(let i=vars.length-1;i>=0;i--){const row=lin.p.get(bv[i]);if(!row)continue;let acc=0;for(let j=i+1;j<vars.length;j++)if(v[j])acc+=v[j]*((row[0]&bv[j])?1:(row[1]&bv[j])?2:0);v[i]=mod(-acc);}
 let a=0n,b=0n;v.forEach((f,i)=>{if(f===1)a|=bv[i];if(f===2)b|=bv[i];});return [a,b];});
 const ev=(x,y,c)=>{const [a,b]=er[x][y];let r=(a&c[0])|(b&c[1]),s=(a&c[1])|(b&c[0]);let q=0;while(r){r&=r-1n;q++;}while(s){s&=s-1n;q+=2;}return mod(q);};
 const tables=routes.map((rr,g)=>id.map(x=>rr.map(t=>chart.map(c=>mod(ev(x,add(x,t),c)+ev(add(x,t),add(x,Z[g]),c))))));
 return {D,variables:vars.length,rank:lin.p.size,hi:hi.length,gRank,selected,tables,highItems:hi.map(i=>vars[i]),gaugeRows,highIDs:hi,charts:chart.map(c=>id.map(x=>id.map(y=>adj(x,y)?ev(x,y,c):0)))};
}



{

const rm=x=>idx(V[x].map(y=>-y)),mul=(i,a)=>idx(V[i].map(y=>a*y)),key=(u,v)=>{const s=[];for(let a=0;a<3;a++)for(let b=0;b<3;b++)s.push(add(mul(u,a),mul(v,b)));return s.sort((x,y)=>x-y).join(",")};
const map=new Map,orth=(x,y)=>mod(Q(V[add(x,y)])-Q(V[x])-Q(V[y]));
for(let u=1;u<81;u++)for(let v=u+1;v<81;v++)if(v!==rm(u))map.set(key(u,v),[u,v]);
const left=new Set(map.keys()),rep=[];
for(const k of map.keys())if(left.has(k)){
 const [u,v]=map.get(k),q=[k],seen=new Set(q);
 for(let i=0;i<q.length;i++)for(const r of Z){const [a,b]=map.get(q[i]),x=idx(V[a].map((t,j)=>t-orth(a,r)*Q(V[r])*V[r][j])),y=idx(V[b].map((t,j)=>t-orth(b,r)*Q(V[r])*V[r][j])),s=key(x,y);if(!seen.has(s)){q.push(s);seen.add(s);}}
 q.forEach(x=>left.delete(x));rep.push({u,v,count:q.length,singular:k.split(",").slice(1).filter(x=>Q(V[Number(x)])===0).length/2});
}
text(rep);store("bin2reps",rep);

}
{

const reps=load("bin2reps"), mul=(i,a)=>idx(V[i].map(y=>a*y)),dot=(x,y)=>mod(x.reduce((s,a,i)=>s+a*y[i],0));
const n2=Array.from({length:9},(_,i)=>[i%3,Math.floor(i/3)]),aa=(i,j)=>mod(n2[i][0]+n2[j][0])+3*mod(n2[i][1]+n2[j][1]);
const W=[];
for(const {u,v,count} of reps){
 const ns=id.filter(i=>i&&dot(V[i],V[u])===0&&dot(V[i],V[v])===0),a=ns[0],b=ns.find(i=>i!==a&&i!==sub(0,a));
 const q=id.map(i=>dot(V[i],V[a])+3*dot(V[i],V[b]));let n=0;
 const mask=U.map(u=>{const e=q[u],can=Array(9).fill(0n);if(!e)return can;
 for(let i=0;i<9;i++)if(i<aa(i,e)&&i<aa(aa(i,e),e)){const j=aa(i,e),k=aa(j,e);const a=1n<<BigInt(n++),b=1n<<BigInt(n++);can[i]=a;can[j]=b;can[k]=a^b;}return can;});
 const cat=new Map(U.flatMap((u,i)=>[[u,[i,0]],[sub(0,u),[i,1]]]));
 const edge=(u,s)=>{const [i,neg]=cat.get(u);return mask[i][neg?aa(s,q[u]):s];};
 const tree=new Map,seen=new Set([0]),B=[0];for(let i=0;i<B.length;i++)for(const u of U){const s=aa(B[i],q[u]);if(!seen.has(s)){B.push(s);seen.add(s);let m=edge(u,B[i]);while(m){const k=m&-m;if(tree.has(k))m^=tree.get(k);else{tree.set(k,m);break;}}}}
 if(tree.size!==8)throw Error("bad quotient rank");
 const piv=Array.from({length:n},(_,i)=>1n<<BigInt(i)).filter(b=>!tree.has(b)),red=m=>{for(const [a,b] of [...tree].sort((e,f)=>e[0]<f[0]?-1:1))if(m&a)m^=b;return m;};
 const canon=m=>piv.reduce((z,p,i)=>m&p?z|(1n<<BigInt(i)):z,0n);
 const forms=Z.flatMap((w,h)=>n2.map((_,s)=>routes[h].map(u=>canon(red(edge(u,s)^edge(sub(w,u),aa(s,q[u])))))));
 const distinct=new Map(forms.map(r=>[[...r].sort().join(),r]));const constraint=[...distinct.values()];
 const k=piv.length;W.push({u,v,count,k,forms:constraint.map(r=>r.map(x=>x.toString()))});text([u,v,count,k,forms.length,constraint.length]);
}
store("bin2raw",W);

}
{

const data=load("bin2raw");
const pc=i=>{let c=0;while(i){i&=i-1;c++;}return c;},par=i=>pc(i)&1;
const good=Array.from({length:64},(_,i)=>i).filter(i=>pc(i)%3===0);
const tab=Array.from({length:64},(_,i)=>good.reduce((z,j,t)=>par(i&j)?z|(1<<t):z,0)),all=(1<<good.length)-1;
const results=[];
for(const p of data){
 const n=p.k, forms=p.forms.map(r=>r.map(BigInt)),b=Array.from({length:n},(_,i)=>1n<<BigInt(i));
 const basis=Array(n).fill(0n),v=new Uint8Array(n),now=[];
 let nodes=0,maxd=0,sol=null,cutoff=false,zeroCount=0,prop=0;const cap=50000;
 function red(x,c){for(let i=n-1;i>=0;i--)if(basis[i]&&(x&b[i])){x^=basis[i];c^=v[i];}return [x,c];}
 function add(x,c){[x,c]=red(x,c);if(!x)return c?-1:0;let i=n-1;while(!(x&b[i]))i--;basis[i]=x;v[i]=c;now.push(i);return 1;}
 function rollback(n){while(now.length>n)basis[now.pop()]=0n;}
 function pc32(n){n=n-((n>>>1)&0x55555555);n=(n&0x33333333)+((n>>>2)&0x33333333);return ((n+(n>>>4)&0x0F0F0F0F)*0x01010101)>>>24;}
 function local(r){
  const M=[],Y=[];let mask=all;
  for(let i=0;i<6;i++){
   let [x,c]=red(r[i],0),s=1<<i;
   for(let j=0;j<M.length;j++)if(x&(M[j]&-M[j])){x^=M[j];c^=Y[j][0];s^=Y[j][1];}
   if(x){let k=M.length;let h=x&-x;while(k>0&&h<(M[k-1]&-M[k-1]))k--;M.splice(k,0,x);Y.splice(k,0,[c,s]);}
   else{mask&=c?tab[s]:all^tab[s];if(!mask)return null;}
  }
  return [M.length,mask];
 }
 function lin(r,s){let x=0n;for(let i=0;i<6;i++)if((s>>i)&1)x^=r[i];return x;}
 function inferred(r,mask,rank){
  // At most six independent affine relations can hold on the allowed local bit strings.
  const d=pc32(mask);if(d>2**(rank-1))return 0;
  let count=0;
  for(let s=1;s<64;s++){const h=mask&tab[s];if(h&&h!==mask)continue;const z=add(lin(r,s),+(h===mask));if(z<0)return -1;count+=z;}
  return count;
 }
 function decode(){
  let x=0n;for(let i=0;i<n;i++)if(basis[i]){let z=basis[i]^b[i],t=v[i];while(z){const q=z&-z;z^=q;if(x&q)t^=1;}if(t)x|=b[i];}
  if(x!==0n)return x;
  for(let i=0;i<n;i++)if(!basis[i]){x=b[i];for(let j=i+1;j<n;j++)if(basis[j]){let z=basis[j]^b[j],t=v[j];while(z){const q=z&-z;z^=q;if(x&q)t^=1;}if(t)x|=b[j];}return x;}
  return 0n;
 }
 function dfs(depth){
  if(++nodes>cap){cutoff=true;return;}
  maxd=Math.max(maxd,depth);
  const cp=now.length;let best;
  while(true){best=null;let change=false;
   for(const r of forms){const g=local(r);if(!g){rollback(cp);return;}const [rank,mask]=g;
    const k=pc32(mask);if(k===2**rank)continue;
    const pc=inferred(r,mask,rank);if(pc<0){rollback(cp);return;}
    if(pc){prop+=pc;change=true;}
    if(!best||k*best.den<best.k*2**rank)best={r,mask,k,den:2**rank};
   }
   if(!change)break;
  }
  if(!best){const x=decode();if(x)sol=x;else zeroCount++;rollback(cp);return;}
  // Branch on the surviving six-bit tuples.
  const ck=now.length;
  for(let i=0;i<good.length;i++)if((best.mask>>i)&1){
   let ok=true;for(let j=0;j<6;j++)if(add(best.r[j],(good[i]>>j)&1)<0){ok=false;break;}
   if(ok)dfs(depth+1);rollback(ck);if(sol||cutoff)break;
  }
  rollback(cp);
 }
 dfs(0);
 if(sol){for(const f of forms){let z=0;for(let a of f){let k=a&sol,v=0;while(k){k&=k-1n;v^=1;}z+=v;}if(z%3)throw Error("bad solution");}}
 const x={u:p.u,v:p.v,n,nodes,maxd,zeroCount,prop,sol:sol?.toString()??null,cutoff};text(x);results.push(x);
}
store("bin2result",results);

}
if(load('bin2result').some(x=>x.cutoff||x.sol!==null||x.zeroCount!==1))throw Error('unsettled plane orbit');
