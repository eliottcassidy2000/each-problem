// Node/V8; exact integer replay.
const mod=(x,m)=>(x%m+m)%m, code=(a,b)=>mod(a,8)+8*mod(b,4);
const mul=(x,y)=>code((x%8)*(y%8)+2*(x>>3)*(y>>3),(x%8)*(y>>3)+(x>>3)*(y%8));
const sq4=new Set([0,1,2,11]),sq5=new Set([1,19]),is4=x=>sq4.has((x%4)+4*(x>>3));
const reps=[1,3,5,7,9,11,25,27];
const seen=new Set();for(const c of reps)for(const z of sq5)seen.add(mul(c,z));if(seen.size!==16)throw Error('classes');
function formula(c,r,nu){
 let z=0;
 if(r<=2){
 const K=2**(2-r);
 for(let a=0;a<4;a++)for(let b=0;b<2;b++){
 const beta=code(a*a+2*b*b-K*(c%8),2*a*b-K*(c>>3));
 if(is4(beta))z+=nu===0?1:beta%2?nu%2?(sq5.has(beta)?1:-1):1:0;
 }
 return z*2**(1+nu+r);
 }
 for(let beta=0;beta<32;beta++){
 if(!is4(beta))continue;
 const k=2**(r-2);
 if(!sq5.has(code(c%8+k*(beta%8),(c>>3)+k*(beta>>3))))continue;
 z+=nu===0?1:beta%2?nu%2?(sq5.has(beta)?1:-1):1:0;
 }
 return z*2**(4+nu);
}
let checks=0;
for(const c of reps)for(let r=0;r<=6;r++)for(let nu=0;nu<=3;nu++){
const exp=4+nu+2*r,period=Math.min(exp,Math.max(5,2*r+3)),A=2**Math.ceil(period/2),B=2**Math.floor(period/2),K=2**r;let s=[0,0],u=1;for(let i=0;i<r;i++)u=mul(u,code(3,-2));
for(let a=0;a<A;a++)for(let b=0;b<B;b++){
const x=a*a+2*b*b-4*(c%8),y=2*a*b-4*(c>>3);if(x%K||y%K)continue;
const beta=code(x/K,y/K);for(let j=0;j<2;j++){let t=j?mul(beta,u):beta;if(is4(t))s[j]+=nu===0?1:t%2?nu%2?(sq5.has(t)?1:-1):1:0;checks++}
}
for(let j=0;j<2;j++)if(s[j]*2**(exp-period)!==formula(c,r,nu))throw Error(JSON.stringify({c,r,nu,s,expect:formula(c,r,nu),exp,period}));
}
for(const c of reps)for(let m=0;m<=30;m++){let S=0;for(let r=0;2*r<=m;r++)S+=2**r*formula(c,r,m-2*r);if(S!==((m%2)?-(2**(m+3)):2**(m+4)))throw Error('diagonal '+c+' '+m);checks++}
console.log({checks});
