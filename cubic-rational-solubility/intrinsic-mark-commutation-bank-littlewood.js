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
let zz=[];for(let i=0;i<15;i++)for(let j=i+1;j<15;j++)for(let k=j+1;k<15;k++)if(!T(nodes[i],nodes[j],nodes[k]))zz.push([i,j,k]);if(P===167&&JSON.stringify(zz)!=='[[6,8,11]]')throw Error('polar bank');let hs=[];for(let mask=0;mask<1<<15;mask++){let b=nodes.map((_,i)=>i).filter(i=>mask>>i&1);if(b.length===8&&rr(b.map(i=>nodes[i])).rank===5){hs.push({b,mask})}}
function kern(A){A=A.map(x=>x.slice());let r=0,piv=[];for(let j=0;j<A[0].length;j++){let i=A.findIndex((x,i)=>i>=r&&x[j]);if(i<0)continue;[A[r],A[i]]=[A[i],A[r]];A[r]=A[r].map(x=>mod(x*inv(A[r][j])));for(let i=0;i<A.length;i++)if(i!=r&&A[i][j])A[i]=add(A[i],A[r],-A[i][j]);piv.push(j);r++;}let free=[...Array(A[0].length).keys()].filter(j=>!piv.includes(j));return {free,basis:free.map(j=>{let x=Array(A[0].length).fill(0);x[j]=1;piv.forEach((k,i)=>x[k]=mod(-A[i][j]));return x})}}
const I3=[[1,0,0],[0,1,0],[0,0,1]],M=(a,b)=>a.map(r=>b[0].map((_,j)=>mod(r.reduce((s,x,i)=>s+x*b[i][j],0)))),iv=A=>{let res=rr(A.map((r,i)=>r.concat(I3[i])));if(res.A.some((x,i)=>x.slice(0,3).some((v,j)=>v!==I3[i][j])))throw Error("singular");return res.A.map(x=>x.slice(3))},diff=(a,b)=>a.map((x,i)=>add(x,b[i],-1)),nz=a=>a.flat().filter(x=>x).length,quad=([a,b,c,x,y,z])=>[[a,div(x,2),div(y,2)],[div(x,2),b,div(z,2)],[div(y,2),div(z,2),c]],row=([a,b,c])=>[a*a,b*b,c*c,a*b,a*c,b*c].map(mod);
let tris=[];
for(let i=0;i<hs.length;i++)for(let j=i+1;j<hs.length;j++)for(let k=j+1;k<hs.length;k++){
let mask=hs[i].mask|hs[j].mask|hs[k].mask,cc=nodes.map((_,i)=>i).filter(i=>!(mask>>i&1));if(cc.length!==3||(hs[i].mask&hs[j].mask&hs[k].mask))continue;
let tri=cc.map(i=>nodes[i]),mu=T(...tri);if(!mu){tris.push({cc,skip:"polar zero"});continue}
let U=tri.map((_,i)=>E.map(e=>div(T(tri[(i+1)%3],tri[(i+2)%3],e),mu))),W=kern(U),proj=nodes.map(x=>{let z=x.slice();for(let i=0;i<3;i++)z=add(z,tri[i],-dot(U[i],x));return W.free.map(j=>z[j])});
let PM=[i,j,k].map(h=>kern(hs[h].b.map(n=>row(proj[n]))).basis);if(PM.some(x=>x.length!==1)){tris.push({cc,skip:"not conic",dims:PM.map(x=>x.length)});continue}
PM=PM.map(x=>quad(x[0]));let QM=tri.map(t=>W.basis.map(x=>W.basis.map(y=>T(t,x,y))));
let cp;try{cp=PM.map((_,i)=>{let A=M(iv(PM[(i+1)%3]),PM[(i+2)%3]);return QM.map(Q=>{let B=M(iv(PM[(i+1)%3]),Q);return nz(diff(M(A,B),M(B,A)))})})}catch(e){tris.push({cc,skip:"singular conic"});continue}
tris.push({cc,comm:cp,zeros:cp.map(x=>x.filter(v=>!v).length)});
}

if(tris.length!==35)throw Error("card count");
if(tris.some(x=>x.skip&&x.skip!=="polar zero"))throw Error("unexpected card degeneration");
let candidate=tris.filter(x=>x.skip||x.zeros.some(v=>v));
console.log({P,max,n:tris.length,candidate,counts:tris.reduce((s,x)=>{let k=x.skip||x.zeros.join();s[k]=(s[k]||0)+1;return s},{})});
if(P===167&&(JSON.stringify(candidate.map(x=>x.cc))!==JSON.stringify([[0,1,2],[6,8,11]])))throw Error("incorrect 167 candidate list");
if(P===193&&(JSON.stringify(candidate.map(x=>x.cc))!==JSON.stringify([[0,1,2],[2,7,10],[2,8,9]])))throw Error("incorrect 193 candidate list");
return {nodes,pairs};

}
let a=run(167);let b=run(193);

function liftPolar(){
const p=167,P=p*p,m=x=>((x%P)+P)%P,inv=x=>{let a=m(x),b=P,s=1,t=0;while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];[s,t]=[t,s-q*t]}if(a!=1)throw Error("zero");return m(s)},div=(a,b)=>m(a*inv(b)),add=(a,b,k=1)=>a.map((x,i)=>m(x+k*b[i]));
function vals(u,v,z){let d=inv(3),p1=m(u*u-v*v+2*d*z*z),p2=m(u*u-2*v*v+2*z*z),q1=m(u*u-5*v*v-8*v*z-10*d*z*z),q2=m(2*u*u-v*v+2*u*z+5*d*z*z),q3=m(u*u-2*d*v*v+2*d*z*z),p3=m(q2-3*m(-2*u+2*v+4*d*z)**2),g=m(p1*(u-3*v-3*z)-v*(v+z)*(u+z));return {p:[p1,p2,p3],q:[q1,q2,q3],g}}
function lift(u,v,i){let j=(i+1)%3,k=(i+2)%3;for(let a=0;a<p;a++)for(let b=0;b<p;b++){let pp=vals(u+p*a,v+p*b,1).p;if(!pp[j]&&!pp[k])return [u+p*a,v+p*b]}throw Error("not lifted")}
let coords=[[166,69,0],[4,63,1],[46,70,2]].map(x=>lift(...x));
let pts=coords.map(([u,v])=>{let {q,g}=vals(u,v,1);return [...q.map(t=>div(-g,2*t)),u,v,1]});
function F([a,b,c,u,v,z]){let {q,g}=vals(u,v,z);return m(div(16,3)*m(a*b*c)+a*q[0]+b*q[1]+c*q[2]+g)}
let [a,b,c]=pts,T=m(F(add(add(a,b),c))-F(add(a,b))-F(add(a,c))-F(add(b,c))+F(a)+F(b)+F(c));if(T!==12859)throw Error("unexpected lift");console.log({coords,pts,T})
}
liftPolar();
