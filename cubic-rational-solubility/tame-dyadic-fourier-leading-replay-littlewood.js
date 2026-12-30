
function run(f,poly){
let Q=1<<f,M=Array.from({length:Q},(_,a)=>Array.from({length:Q},(_,b)=>{let z=0,x=a,y=b;while(y){if(y&1)z^=x;y>>=1;x<<=1;if(x&Q)x^=poly;}return z;})),mul=(a,b)=>M[a][b],pow=(a,n)=>{let r=1;while(n){if(n&1)r=mul(r,a);a=mul(a,a);n>>=1}return r},inv=a=>{if(!a)throw Error("zero");return pow(a,Q-2)},omega=[...Array(Q).keys()].find(a=>a>1&&pow(a,3)===1),mod3=i=>(i%3+3)%3;
const E=i=>[1,pow(omega,mod3(i)),pow(omega,mod3(2*i))],dot=(a,b)=>a.reduce((s,x,i)=>s^mul(x,b[i]),0),add=(a,b)=>a.map((x,i)=>x^b[i]),scale=(a,k)=>a.map(x=>mul(x,k)),outer=(a,b)=>a.map(x=>b.map(y=>mul(x,y))),madd=(A,B)=>A.map((r,i)=>add(r,B[i])),mv=(A,v)=>A.map(r=>dot(r,v)),tr=A=>A[0].map((_,i)=>A.map(r=>r[i])),P=v=>add(v,scale(E(0),dot(E(0),v))),Qf=(q,u)=>mul(q[0],mul(u[1],u[2]))^mul(q[1],mul(u[0],u[2]))^mul(q[2],mul(u[0],u[1])),eq=(a,b)=>a.every((x,i)=>x===b[i]);
let matrices=0,checked=0;
for(let d=0;d<3;d++)for(let i=1;i<=2;i++){let j=mod3(i+d);if(!j)continue;let inactive=3-i;
for(let w=1;w<Q;w++)for(let w0=0;w0<Q;w0++)for(let wbad=0;wbad<Q;wbad++){
 if(mod3(inactive+d)!==0&&wbad)continue;
 let W=madd(outer(scale(E(j),w),E(-i)),outer(scale(E(d),w0),E(0)));
 if(wbad)W=madd(W,outer(scale(E(inactive+d),wbad),E(-inactive)));
 let D1=tr(W).map((row,k)=>row.map((x,l)=>x^dot(E(0),row)));
 if(!eq(P(mv(D1,E(-j))),scale(E(-i),w))||P(mv(D1,E(j))).some(x=>x))throw Error("projected D pivot");
 let s=mod3(-i),z=E(s),U=[0,1,2].map(l=>{let a=(l+1)%3,b=(l+2)%3;return W.map(row=>row[a]^row[b])});
 matrices++;
 for(let gamma=1;gamma<Q;gamma++){
   let d0=inv(pow(gamma,3)),u=mul(w,inv(d0)),q=scale(E(j),u),corr=dot(z,U.map(v=>Qf(q,v)));
   let expected=mul(pow(w,3),inv(d0));
   if(corr!==expected)throw Error("leading error");
   let xlead=scale(E(s-d),gamma),trace=mul(dot(xlead,q),d0),u0=mul(gamma,w);
   if(trace!==u0)throw Error("trace coeff");
   let constant=1^corr,fn=y=>pow(y,3)^mul(u0,y)^constant,df=y=>pow(y,2)^u0;
   if(constant!==(1^pow(u0,3)))throw Error("constant coeff");
   let y=u0^1;if(df(y)===0)y=0;
   if(fn(y)!==0||df(y)===0)throw Error("simple root");
   let normScale=mul(w,pow(gamma,2));
   if(pow(normScale,3)!==mul(corr,inv(d0)))throw Error("m<n cube class");
   checked++;
 }
}}
console.log({Q,primitiveCubeRoot:omega,matrices,checked});
}
run(2,0b111);run(4,0b10011);
