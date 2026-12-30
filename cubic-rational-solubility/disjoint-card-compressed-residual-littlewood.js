function run(P){
const mod=x=>((x%P)+P)%P,inv=x=>{for(let i=1;i<P;i++)if(mod(i*x)==1)return i;throw Error("zero")},div=(a,b)=>mod(a*inv(b)),add=(a,b,k=1)=>a.map((x,i)=>mod(x+k*b[i])),dot=(a,b)=>mod(a.reduce((s,x,i)=>s+x*b[i],0));
function rr(A){A=A.map(x=>x.slice());let r=0;for(let j=0;j<A[0].length;j++){let i=A.findIndex((x,i)=>i>=r&&x[j]);if(i<0)continue;[A[r],A[i]]=[A[i],A[r]];A[r]=A[r].map(x=>mod(x*inv(A[r][j])));for(let i=0;i<A.length;i++)if(i!=r&&A[i][j])A[i]=add(A[i],A[r],-A[i][j]);r++;}return {A,rank:r}}
function vals(u,v,z){let d=inv(3),p1=mod(u*u-v*v+2*d*z*z),p2=mod(u*u-2*v*v+2*z*z),q1=mod(u*u-5*v*v-8*v*z-10*d*z*z),q2=mod(2*u*u-v*v+2*u*z+5*d*z*z),q3=mod(u*u-2*d*v*v+2*d*z*z),p3=mod(q2-3*mod(-2*u+2*v+4*d*z)**2),g=mod(p1*(u-3*v-3*z)-v*(v+z)*(u+z));return {p:[p1,p2,p3],q:[q1,q2,q3],g}}
const pairs=[[],[],[]];for(let u=0;u<P;u++)for(let v=0;v<P;v++){let {p,q,g}=vals(u,v,1);for(let i=0;i<3;i++)if(!p[(i+1)%3]&&!p[(i+2)%3]){if(!g||q.some(x=>!x))throw Error("non-torus contact");pairs[i].push([u,v])}}
if(pairs.some(x=>x.length!=4))throw Error("not four projected intersections");
let js=[];for(let i=0;i<3;i++)for(let [u,v] of pairs[i]){let D=[vals(u+1,v,1).p.map((x,j)=>div(x-vals(u-1,v,1).p[j],2)),vals(u,v+1,1).p.map((x,j)=>div(x-vals(u,v-1,1).p[j],2))],j=(i+1)%3,k=(i+2)%3;js.push(mod(D[0][j]*D[1][k]-D[0][k]*D[1][j]))}
if(js.some(x=>!x))throw Error("nontransverse intersection");
let nodes=[...[...Array(3)].map((_,i)=>[...Array(6)].map((_,j)=>+(i==j))),...pairs.flatMap(A=>A.map(([u,v])=>{let {q,g}=vals(u,v,1),x=q.map(t=>div(-g,2*t));return [...x,u,v,1]}))];
function F([a,b,c,u,v,z]){let {q,g}=vals(u,v,z);return mod(div(16,3)*mod(a*b*c)+a*q[0]+b*q[1]+c*q[2]+g)}
const E=[...Array(6)].map((_,i)=>[...Array(6)].map((_,j)=>+(i==j)));
let hessRanks=nodes.map(x=>{let j=x.findIndex(t=>t),e=E.filter((_,k)=>k!==j),H=e.map(a=>e.map(b=>div(F(add(add(x,a),b))-F(add(add(x,a),b,-1))-F(add(add(x,a,-1),b))+F(add(add(x,a,-1),b,-1)),4)));return rr(H).rank});if(hessRanks.some(x=>x!==5))throw Error("node not ordinary");
function mons(d){let r=[];for(let i=0;i<=d;i++)for(let j=0;j<=d-i;j++)r.push([i,j,d-i-j]);return r}
function pol(d,terms){return mons(d).map(e=>mod(terms[e.join("")]||0))}
function mul(a,d,b,e){let r=Array(mons(d+e).length).fill(0),m=mons(d+e);mons(d).forEach((x,i)=>mons(e).forEach((y,j)=>{let k=m.findIndex(z=>z.every((v,h)=>v==x[h]+y[h]));r[k]=mod(r[k]+a[i]*b[j]);}));return r}
let d=inv(3),p1=pol(2,{"200":1,"020":-1,"002":2*d}),p2=pol(2,{"200":1,"020":-2,"002":2}),q1=pol(2,{"200":1,"020":-5,"011":-8,"002":-10*d}),q2=pol(2,{"200":2,"020":-1,"101":2,"002":5*d}),q3=pol(2,{"200":1,"020":-2*d,"002":2*d}),l=pol(1,{"100":-2,"010":2,"001":4*d}),p3=add(q2,mul(l,1,l,1),-3);
function mac(L){return rr(L.flatMap(q=>mons(2).map((_,i)=>mul(q,2,mons(2).map((_,j)=>+(i==j)),2)))).rank}
let p=[p1,p2,p3],q=[q1,q2,q3],res=q.map((_,i)=>p.map(t=>mac([q[(i+1)%3],q[(i+2)%3],t])));if(res.flat().some(x=>x!==15)||mac(p)!=15)throw Error("basepoint");
let max=Array(7).fill(0);function basisAdd(B,v){v=v.slice();for(let [j,u] of B)if(v[j])v=add(v,u,-v[j]);let j=v.findIndex(x=>x);if(j<0)return B;let k=inv(v[j]);return B.concat([[j,v.map(x=>mod(k*x))]])}
function dfs(i,B,k){if(i===15){max[B.length]=Math.max(max[B.length],k);return}dfs(i+1,B,k);dfs(i+1,basisAdd(B,nodes[i]),k+1)}
dfs(0,[],0);for(let r=1;r<6;r++)if(max[r]+max[6-r]>=15)throw Error("reduction guard");
function T(a,b,c){return mod(F(add(add(a,b),c))-F(add(a,b))-F(add(a,c))-F(add(b,c))+F(a)+F(b)+F(c))}
let zz=[];for(let i=0;i<15;i++)for(let j=i+1;j<15;j++)for(let k=j+1;k<15;k++)if(!T(nodes[i],nodes[j],nodes[k]))zz.push([i,j,k]);if(P===167&&JSON.stringify(zz)!=='[[6,8,11]]')throw Error('polar bank');
function det(A){A=A.map(x=>x.slice());let r=0,d=1;for(let j=0;j<A.length;j++){let i=A.findIndex((x,i)=>i>=r&&x[j]);if(i<0)return 0;if(i!==r){[A[r],A[i]]=[A[i],A[r]];d=mod(-d)}let k=A[r][j];d=mod(d*k);A[r]=A[r].map(x=>mod(x*inv(k)));for(let h=r+1;h<A.length;h++)if(A[h][j])A[h]=add(A[h],A[r],-A[h][j]);r++}return d}
function choose(A,k){let out=[];function rec(i,B){if(B.length===k){out.push(B);return;}for(let j=i;j<=A.length-(k-B.length);j++)rec(j+1,B.concat(A[j]));}rec(0,[]);return out}
let hs=[],L=1,ninvalid=0;
for(let b of choose([...Array(15).keys()],8)){
 let chosen=null;for(let s of choose(b,6)){let v=det(s.map(i=>nodes[i]));if(v){chosen={s,v};break}}
 if(chosen){L=mod(L*chosen.v);ninvalid++}
 else {if(rr(b.map(i=>nodes[i])).rank!==5)throw Error("rank lower than five");hs.push({b,mask:b.reduce((s,i)=>s|(1<<i),0)})}
}
if(ninvalid!==6420||hs.length!==15||!L)throw Error("invalid rank bank");
let out=[];
for(let i=0;i<hs.length;i++)for(let j=i+1;j<hs.length;j++)for(let k=j+1;k<hs.length;k++){
let mask=hs[i].mask|hs[j].mask|hs[k].mask,cc=nodes.map((_,i)=>i).filter(i=>!(mask>>i&1));if(cc.length!==3||(hs[i].mask&hs[j].mask&hs[k].mask)||cc.some(x=>x<3))continue;
let B=[[j,k],[i,k],[i,j]].map(([h,h2])=>nodes.map((_,i)=>i).filter(i=>((hs[h].mask&hs[h2].mask)>>i&1)));let A=cc.map(i=>nodes[i]),mu=T(...A);if(!mu)throw Error("mu");
let checks=B.map(block=>A.map((a,i)=>{let vals=block.map((n,t)=>{let c=det(A.concat(block.filter((_,s)=>s!==t).map(i=>nodes[i])));return mod(c*c*mod(T(a,A[(i+1)%3],nodes[n])*T(a,A[(i+2)%3],nodes[n])))});let w=null;for(let t=0;t<4;t++)for(let u=t+1;u<4;u++)if(!w&&vals[t]!==vals[u])w={t,u,value:mod(vals[t]-vals[u])};if(!w)throw Error("equal register");return w;}));let g=checks.map(row=>mod(row.reduce((s,x)=>mod(s*x.value),1)));out.push({cc,B,checks,g});
}
let e16at0=out.reduce((s,x)=>mod(s*x.g[0]),1);if(out.length!==16||!e16at0)throw Error("bad disjoint gate");console.log({P,ninvalid,L,ndisjoint:out.length,e16at0,Le16:mod(L*e16at0),out:out.map(x=>({cc:x.cc,B:x.B,g:x.g}))});
}
run(193);
