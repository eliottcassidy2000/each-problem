const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,pc=x=>{let c=0;for(;x;x&=x-1)c++;return c};
const D=7*Array.from({length:14},(_,i)=>i+1).reduce(lcm,1),Y=2*D/7,T=D*Y,N=1<<14;
let grid=new Set([0,D]);for(let e=1;e<=14;e++){let step=D/(7*e);for(let t=step;t<D;t+=step)grid.add(t)}
let bp=[...grid].sort((a,b)=>a-b),q=Array.from({length:N},()=>new Float64Array(8)),pop=Array.from({length:N},(_,i)=>pc(i)+1);
let masks=Array.from({length:N},(_,i)=>i).filter(i=>pop[i]>=7&&pop[i]<=12);
let loops=0;
for(let z=0;z<bp.length-1;z++){
 let a=bp[z],b=bp[z+1],mid=a+b,weight=b-a;
 let sec=Array.from({length:15},(_,e)=>Math.floor((e*mid%(2*D))/Y)),events=Array.from({length:14},(_,i)=>{let e=i+1,phase=e*mid%(2*D);return {e,t:(sec[e]+1)*Y-phase}}).sort((a,b)=>a.t-b.t);
 let counts=new Int8Array(7);
 for(let mask of masks){counts.fill(0);counts[0]=1;let hit=1;for(let x=mask;x;x&=x-1){let e=32-Math.clz32(x&-x);if(counts[sec[e]]++===0)hit++}
 let prev=0;for(let {e,t} of events){if(!(mask&(1<<(e-1))))continue;q[mask][hit]+=weight*(t-prev);prev=t;let s=sec[e],ns=(s+1)%7;if(--counts[s]===0)hit--;if(counts[ns]++===0)hit++}q[mask][hit]+=weight*(Y-prev);loops++}
}
function rat(n,d){let g=gcd(n,d);return n/g+"/"+d/g}
let caps={8:[2243,5880],9:[1979,4004],10:[55,91],11:[66,91],12:[6,7],13:[1,1]};
let stats=Array.from({length:14},()=>Array.from({length:13},()=>({count:0,max:-1,viol:0,A:[]})));
for(let mask of masks){let r=pop[mask];if(q[mask].reduce((a,b)=>a+b,0)!==T)throw Error("mass");for(let k=Math.max(8,r+1);k<=13;k++){let m=7-(k-r),v=7*q[mask][7];if(m<=0)v=7*T;else for(let s=m;s<=6;s++)v+=(s-m+1)*q[mask][s];let st=stats[k][r];st.count++;if(v>st.max){st.max=v;st.A=[0,...Array.from({length:14},(_,i)=>i+1).filter(e=>mask&(1<<(e-1)))];st.q=q[mask].map(x=>x/T)}if(BigInt(v)*BigInt(caps[k][1])>=BigInt(7*T)*BigInt(caps[k][0]))st.viol++;}}
let result=stats.slice(8).map((arr,i)=>({k:i+8,rows:arr.map((s,r)=>({r,count:s.count,max:s.max<0?null:rat(s.max,7*T),A:s.A,viol:s.viol})).filter(x=>x.count)}));if(loops!==5736640)throw Error('far shape count');
if(process.argv.includes("--expected")){for(let mask of masks)console.log(mask+" "+(q[mask][6]+7*q[mask][7]));}else{
console.log(JSON.stringify({D,Y,T,loops,result}));
{
const D=2522520,Z=2*D,Y=Z/7;
let old=q,shapes=[[0,1,2,3,4,5,6],[0,1,2,3,4,5,6,7],[0,1,2,3,4,5,6,7,8],[0,1,2,3,4,5,6,7,8,9],[0,2,3,4,5,6,7,8,9,10,12],[0,2,3,4,5,6,8],[0,2,3,4,5,6,7,8,9,10,12,14]];
let grid=new Set([0,D]);for(let e=1;e<=14;e++){let step=D/(7*e);for(let t=step;t<D;t+=step)grid.add(t)}
let bp=[...grid].sort((a,b)=>a-b),checks=0;
function at(A,den,x){let yGrid=new Set([0,den]);for(let a of A)for(let j=0;j<7;j++){let p=(j*den/7-a*x)%den;if(p<0)p+=den;yGrid.add(p)}
 let y=[...yGrid].sort((a,b)=>a-b),q=Array(8).fill(0);for(let i=0;i<y.length-1;i++){let mask=0,d=2*den,u=y[i]+y[i+1];for(let a of A){let v=(2*a*x+u)%d;mask|=1<<Math.floor(7*v/d)}let s=0;for(let m=mask;m;m&=m-1)s++;q[s]+=y[i+1]-y[i]}return q}
for(let A of shapes){let m=0;for(let a of A)if(a)m|=1<<(a-1);let sum=Array(8).fill(0);for(let i=0;i<bp.length-1;i++){let a=bp[i],b=bp[i+1],q=at(A,Z,a+b),q1=at(A,4*D,3*a+b),q3=at(A,4*D,a+3*b);for(let j=0;j<8;j++){if(q1[j]+q3[j]!==4*q[j])throw Error("affine check "+JSON.stringify({A,a,b,j}));sum[j]+=(b-a)*q[j]}checks++}
 for(let j=0;j<8;j++)if(sum[j]!==7*old[m][j])throw Error("full-circle mismatch");
}
if(checks!==3136)throw Error("direct check count");console.log(JSON.stringify({shapes:shapes.length,checks}));
}
}