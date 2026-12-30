
function test(p){
const mod=x=>(x%p+p)%p, inv=x=>{x=mod(x);for(let i=1;i<p;i++)if(mod(x*i)===1)return i;throw Error("zero")};
let roots=[...Array(p).keys()].filter(x=>!mod(x*x*x+6*x*x+3*x-1));if(roots.length!==3)return null;
const det=A=>mod(A[0][0]*(A[1][1]*A[2][2]-A[1][2]*A[2][1])-A[0][1]*(A[1][0]*A[2][2]-A[1][2]*A[2][0])+A[0][2]*(A[1][0]*A[2][1]-A[1][1]*A[2][0]));
const transpose=A=>A[0].map((_,j)=>A.map(r=>r[j])), mm=(A,B)=>A.map(r=>transpose(B).map(c=>mod(r.reduce((s,x,i)=>s+x*c[i],0))));
const cof=A=>A.map((r,i)=>r.map((_,j)=>{let a=[0,1,2].filter(k=>k!==i),b=[0,1,2].filter(k=>k!==j);return mod((-1)**(i+j)*(A[a[0]][b[0]]*A[a[1]][b[1]]-A[a[0]][b[1]]*A[a[1]][b[0]]))}));
const inverse=A=>transpose(cof(A)).map(r=>r.map(x=>mod(x*inv(det(A)))));
let t=roots.map(x=>mod(-2*x));const V=t.map((x,i)=>t.map((_,j)=>i===j?x:1)),O=i=>Array.from({length:3},(_,j)=>Array.from({length:3},(_,k)=>j!==k&&j!==i&&k!==i?1:0));
try{
const M=[0,1,2].map(i=>mm(transpose(V),mm(O(i),V)));
const D=V.map((r,j)=>r.map((_,i)=>mod(M[i][j][j]*inv(2)))),Q=inverse(D);
const B=V.map((r,j)=>r.map((_,i)=>M[i][(j+1)%3][(j+2)%3]));
const Bq=mm(B,Q);
const Qm=Q.map(r=>r.map((x,i)=>r.map((_,j)=>i===j?x:0)));
const G=Bq.map((r,i)=>r.map((x,j)=>r.map((_,k)=>j===k?x:j!==i&&k!==i?1:0)));
const mons=d=>{let a=[];for(let i=0;i<=d;i++)for(let j=0;j<=d-i;j++)a.push([i,j,d-i-j]);return a};
const poly=A=>{let c={};for(let i=0;i<3;i++)for(let j=0;j<3;j++){let m=[0,0,0];m[i]++;m[j]++;c[m.join("")]=mod((c[m.join("")]||0)+A[i][j])}return c};
const rank=A=>{A=A.map(r=>r.map(mod));let r=0;for(let c=0;c<A[0].length&&r<A.length;c++){let k=A.findIndex((x,i)=>i>=r&&x[c]);if(k<0)continue;[A[r],A[k]]=[A[k],A[r]];let v=inv(A[r][c]);A[r]=A[r].map(x=>mod(x*v));for(let i=r+1;i<A.length;i++){v=A[i][c];A[i]=A[i].map((x,j)=>mod(x-v*A[r][j]))}r++}return r};
const mac=A=>rank(A.flatMap(f=>mons(2).map(m=>{let rr={};for(let [k,v] of Object.entries(f)){let t=k.split("").map((x,i)=>+x+m[i]).join("");rr[t]=mod((rr[t]||0)+v)}return mons(4).map(k=>rr[k.join("")]||0)})));
const combine=(A,B,t)=>A.map((r,i)=>r.map((x,j)=>mod(x+t*B[i][j])));
function disc(A,B){let c0=det(A),c3=det(B),u=mod(det(combine(A,B,1))-c0-c3),v=mod(det(combine(A,B,-1))-c0+c3),c2=mod((u+v)*inv(2)),c1=mod(u-c2);return mod(c2*c2*c1*c1-4*c3*c1*c1*c1-4*c2*c2*c2*c0-27*c3*c3*c0*c0+18*c3*c2*c1*c0)}
let gp=G.map(poly),qp=Qm.map(poly),pairs=[[0,1],[0,2],[1,2]],cross=pairs.flatMap(([i,j])=>qp.map(q=>mac([gp[i],gp[j],q])));
const result={p,roots,t,detV:det(V),cofV:cof(V),detD:det(D),B,rankB:rank(B),cofB:cof(B),detQ:Qm.map(det),detG:G.map(det),pairDiscs:pairs.map(([i,j])=>disc(G[i],G[j])),triple:mac(gp),cross};
if(result.detV&&result.cofV.flat().every(Boolean)&&V.flat().every(Boolean)&&B.flat().every(Boolean)&&result.cofB.flat().every(Boolean)&&result.rankB===2&&result.detQ.every(Boolean)&&result.detG.every(Boolean)&&result.pairDiscs.every(Boolean)&&result.triple===15&&cross.every(x=>x===15))return result;
}catch(e){}return null
}
for(let p=5;p<500;p+=2){if([...Array(Math.floor(Math.sqrt(p))-1)].some((_,i)=>p%(i+2)==0))continue;let r=test(p);if(r){console.log(r);break}}
