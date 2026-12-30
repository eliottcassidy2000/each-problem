
let gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function mk(a,d=1n){a=a.map(BigInt);d=BigInt(d);if(d<0n){d=-d;a=a.map(x=>-x)}let g=a.reduce(gcd,d);return {a:a.map(x=>x/g),d:d/g}}
let r=(a,b=1n)=>mk([a,0n,0n,0n],b),zero=x=>x.a.every(t=>t===0n),A=(x,y)=>mk(x.a.map((a,i)=>a*y.d+y.a[i]*x.d),x.d*y.d),neg=x=>mk(x.a.map(a=>-a),x.d),S=(x,y)=>A(x,neg(y)),M=(x,y)=>{let c=[0n,0n,0n,0n];for(let i=0;i<4;i++)for(let j=0;j<4;j++)c[i^j]+=x.a[i]*y.a[j]*(i&j&1?2n:1n)*(i&j&2?3n:1n);return mk(c,x.d*y.d)},C=(x,a,b=1n)=>M(x,r(a,b));
function I(x){let g=mk(x.a.map((t,i)=>i&1?-t:t),x.d),h=mk(x.a.map((t,i)=>i&2?-t:t),x.d),j=mk(x.a.map((t,i)=>i==1||i==2?-t:t),x.d),n=M(M(g,h),j),d=M(n,x);if(!d.a[0]||d.a.slice(1).some(t=>t))throw Error("bad inverse");return C(n,d.d,d.a[0])}
let V=(x,y)=>M(x,I(y)),sum=x=>x.reduce(A,r(0)),prod=x=>x.reduce(M,r(1)),dot=(a,b)=>sum(a.map((x,i)=>M(x,b[i]))),add=(a,b)=>a.map((x,i)=>A(x,b[i])),eq=(a,b)=>zero(S(a,b));
let H=[[-2,-2,-2,-2,6,6],[-6,-3,-2,-6,9,6],[1,-7,-2,-2,9,6]].map(h=>h.map(x=>r(x))),sq=x=>M(x,x),L=(terms)=>sum(terms.map(([x,c])=>C(x,c)));
function vals(u,v,z){let u2=sq(u),v2=sq(v),z2=sq(z),uz=M(u,z),vz=M(v,z),p1=sum([u2,neg(v2),C(z2,2,3)]),q1=sum([u2,C(v2,-5),C(vz,-8),C(z2,-10,3)]),q2=sum([C(u2,2),neg(v2),C(uz,2),C(z2,5,3)]),q3=sum([u2,C(v2,-2,3),C(z2,2,3)]),g=S(M(p1,L([[u,1],[v,-3],[z,-3]])),prod([v,A(v,z),A(u,z)]));return [q1,q2,q3,g]}
function F(x){let [a,b,c,u,v,z]=x,[q1,q2,q3,g]=vals(u,v,z);return sum([C(prod([a,b,c]),16,3),M(a,q1),M(b,q2),M(c,q3),g])}
function D(x){return S(F(x),C(prod(H.map(h=>dot(h,x))),2,9))}
function T(f,a,b,c){return C(sum([f(add(add(a,b),c)),neg(f(add(a,b))),neg(f(add(a,c))),neg(f(add(b,c))),f(a),f(b),f(c)]),1,6)}
function point(s,t){let u=mk([0n,0n,0n,BigInt(s)],3n),v=mk([0n,0n,2n*BigInt(t),0n],3n),z=r(1),[q1,q2,q3,g]=vals(u,v,z);return [q1,q2,q3].map(q=>V(C(g,-1,2),q)).concat([u,v,z])}
let [a,b,c]=[[1,1],[1,-1],[-1,1]].map(x=>point(...x)),nodes=[a,b,c],mu=C(T(D,a,b,c),6),E=[...Array(6)].map((_,i)=>[...Array(6)].map((_,j)=>r(+(i==j))));if(zero(mu))throw Error("mu zero");
let pol=f=>E.map((e,i)=>E.map((e2,j)=>E.map((e3,k)=>T(f,e,e2,e3))));
let d=[[b,c],[a,c],[a,b]].map(([a,b])=>E.map(x=>V(C(T(D,a,b,x),6),mu)));
let R=nodes.map((a,i)=>E.map((e,j)=>E.map((f,k)=>S(C(A(M(d[(i+1)%3][j],d[(i+2)%3][k]),M(d[(i+1)%3][k],d[(i+2)%3][j])),1,2),V(C(T(D,a,e,f),3),mu)))));
let rank1=R.every(R=>!zero(R[0][0])&&R.every((row,i)=>row.every((val,j)=>eq(M(val,R[0][0]),M(R[i][0],R[0][j])))));
if(!rank1)throw Error("R rank");
let Ls=R.map(R=>R[0].map(t=>V(t,R[0][0]))),P=x=>sum([V(D(x),mu),neg(prod(d.map(t=>dot(t,x)))),...R.map((R,i)=>M(dot(d[i],x),M(R[0][0],sq(dot(Ls[i],x))))) ]),P0=P(E[0]);
let identity=eq(sq(P0),C(prod(R.map(R=>R[0][0])),4));
let diff=x=>S(P(x),M(P0,prod(Ls.map(l=>dot(l,x)))));let checks=0;
for(let i=0;i<6;i++)for(let j=i;j<6;j++)for(let k=j;k<6;k++){if(!zero(T(diff,E[i],E[j],E[k])))throw Error("cubic identity");checks++}
let W=d.concat(Ls).map(x=>x.slice()),det=r(1);for(let k=0;k<6;k++){let i=W.findIndex((x,i)=>i>=k&&!zero(x[k]));if(i<0)throw Error("rank");if(i!=k){[W[i],W[k]]=[W[k],W[i]];det=neg(det)}let p=W[k][k];det=M(det,p);for(let j=k+1;j<6;j++){let t=V(W[j][k],p);W[j]=W[j].map((x,i)=>S(x,M(t,W[k][i])))}}
let ser=x=>({a:x.a.map(String),d:String(x.d)});
console.log({rank1,identity,checks,det:ser(det),mu:ser(mu),P0:ser(P0),R00:R.map(R=>ser(R[0][0]))}); 

function mons(d){let m=[];for(let i=0;i<=d;i++)for(let j=0;j<=d-i;j++)m.push([i,j,d-i-j]);return m}
function pform(d,terms){return mons(d).map(e=>terms[e.join("")]||r(0))}
function pmul(a,d,b,e){let m=mons(d+e),c=m.map(()=>r(0));mons(d).forEach((x,i)=>mons(e).forEach((y,j)=>{let k=m.findIndex(z=>z.every((v,h)=>v==x[h]+y[h]));c[k]=A(c[k],M(a[i],b[j]))}));return c}
let padd=(a,b)=>a.map((x,i)=>A(x,b[i])),pscale=(a,x)=>a.map(y=>M(x,y));
let p1=pform(2,{"200":r(1),"020":r(-1),"002":r(2,3)}),p2=pform(2,{"200":r(1),"020":r(-2),"002":r(2)}),q1=pform(2,{"200":r(1),"020":r(-5),"011":r(-8),"002":r(-10,3)}),q2=pform(2,{"200":r(2),"020":r(-1),"101":r(2),"002":r(5,3)}),q3=pform(2,{"200":r(1),"020":r(-2,3),"002":r(2,3)}),l=pform(1,{"100":r(-2),"010":r(2),"001":r(4,3)}),p3=padd(q2,pscale(pmul(l,1,l,1),r(-3))),g=padd(pmul(p1,2,pform(1,{"100":r(1),"010":r(-3),"001":r(-3)}),1),pscale(pmul(pform(1,{"010":r(1)}),1,pmul(pform(1,{"010":r(1),"001":r(1)}),1,pform(1,{"100":r(1),"001":r(1)}),1),2),r(-1)));
let qs=[q1,q2,q3],ps=[p1,p2,p3],pp=qs=>pmul(pmul(qs[0],2,qs[1],2),4,qs[2],2);
if(!padd(pmul(g,3,g,3),pscale(padd(pp(ps),pscale(pp(qs),r(3))),r(1,4))).every(zero))throw Error("disc identity");
function rk(W){W=W.map(x=>x.slice());let i=0;for(let k=0;k<W[0].length;k++){let j=W.findIndex((x,j)=>j>=i&&!zero(x[k]));if(j<0)continue;[W[i],W[j]]=[W[j],W[i]];for(let h=i+1;h<W.length;h++){let t=V(W[h][k],W[i][k]);W[h]=W[h].map((x,j)=>S(x,M(t,W[i][j])))}i++}return i}
let hs=[];for(let i=0;i<3;i++){let ideal=ps.filter((_,j)=>j!=i).flatMap(q=>mons(2).map((_,j)=>pmul(q,2,mons(2).map((_,k)=>r(+(k==j))),2)));let base=rk(ideal),rows=[];for(let j=0;j<3;j++){let h=H[j],hx=qs.map((_,k)=>pscale(pmul(qs[(k+1)%3],2,qs[(k+2)%3],2),C(h[k],3,8))).reduce(padd),hy=pmul(g,3,pform(1,{"100":h[3],"010":h[4],"001":h[5]}),1),row=padd(hx,hy);rows.push(rk(ideal.concat([row]))-base)}hs.push(rows)}
console.log({discIdentity:true,contactNormalRankIncreases:hs});
