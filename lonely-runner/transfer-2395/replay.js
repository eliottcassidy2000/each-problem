const text=x=>console.log(JSON.stringify(x)),store=()=>{};
{
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,mod=(a,b)=>(a%b+b)%b,gB=(a,b)=>b?gB(b,a%b):a, norm=(n,d)=>{let g=gB(n<0n?-n:n,d);return [n/g,d/g]},str=x=>x[0]+"/"+x[1],cmp=(a,b)=>a[0]*b[1]>b[0]*a[1]?1:a[0]*b[1]<b[0]*a[1]?-1:0;
function base(B){let D=7*B.slice(1).reduce(lcm,1), grid=new Set([0,D]);for(let e of B)if(e)for(let j=1;j<7*e;j++)grid.add(j*D/(7*e));let bp=[...grid].sort((a,b)=>a-b),rows=[];for(let i=0;i<bp.length-1;i++){let l=bp[i],r=bp[i+1],v=l+r,mask=0;for(let e of B)mask|=1<<Math.floor(7*mod(e*v,2*D)/(2*D));rows.push([l,r,127^mask])}return{D,rows}}
function fast(A){let Q=7*A.reduce(lcm,1),grid=new Set([0,Q]);for(let e of A)for(let j=1;j<7*e;j++)grid.add(j*Q/(7*e));let bp=[...grid].sort((a,b)=>a-b),rows=[];for(let i=0;i<bp.length-1;i++){let l=bp[i],r=bp[i+1],v=l+r,mask=0;for(let e of A)mask|=1<<Math.floor(7*mod(e*v,2*Q)/(2*Q));rows.push([l,r,mask])}let cache=new Map;return{Q,profile(missing){if(cache.has(missing))return cache.get(missing);let sum=0,pre=[0];for(let [l,r,mask]of rows){if((missing&mask)===missing)sum+=r-l;pre.push(sum)}let lo=0,hi=0;for(let i=0;i<bp.length;i++){let v=pre[i]*Q-bp[i]*sum;lo=Math.min(lo,v);hi=Math.max(hi,v)}let o={sum,osc:hi-lo,G(r,D){let x=r*Q;let i=0,j=bp.length-1;while(i+1<j){let m=(i+j)>>1;if(bp[m]*D<=x)i=m;else j=m}let num=pre[i]*D+((missing&rows[i][2])===missing?x-bp[i]*D:0);return num-r*sum }};cache.set(missing,o);return o}}}
let caps={8:[2243n,5880n],9:[1979n,4004n],10:[55n,91n],11:[66n,91n],12:[6n,7n],13:[1n,1n]},res=[],totChecks=0,totRows=0;
function compiled(B,A){let b=base(B),f=fast(A),D=b.D,Q=f.Q,phi=0,osc=0,terms=[],prev=0;for(let [l,r,m]of b.rows){let v=f.profile(m);phi+=(r-l)*v.sum;osc+=v.osc;if(prev!==m&&l>0)terms.push([l,prev,m]);prev=m}return{D,Q,phi:norm(BigInt(phi),BigInt(D*Q)),osc,terms,actual(d){let z=0;for(let [x,L,R]of terms){let t=mod(d*x,D);z+=f.profile(L).G(t,D)-f.profile(R).G(t,D)}return norm(BigInt(phi)*BigInt(d)+BigInt(z),BigInt(D*Q)*BigInt(d))}}}
function raw(E){let pts=new Map([["0",[0,1]],["1",[1,1]]]);for(let e of E)if(e)for(let j=1;j<7*e;j++){let g=gcd(j,7*e);pts.set(j/g+"/"+e*7/g,[j/g,e*7/g])}let bp=[...pts.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]),D=bp.reduce((a,v)=>a/gB(a,BigInt(v[1]))*BigInt(v[1]),1n),s=0n;for(let i=0;i<bp.length-1;i++){let [a,b]=bp[i],[c,d]=bp[i+1],x=a*d+c*b,y=2*b*d,mask=0;for(let e of E)mask|=1<<Math.floor(7*mod(e*x,y)/y);if(mask===127)s+=D/BigInt(d)*BigInt(c)-D/BigInt(b)*BigInt(a)}return norm(s,D)}
for(let k=8;k<=13;k++){let B=Array.from({length:k-2},(_,i)=>i),top=[0n,1n],winner=null,checks=0,cutmax=0,rows=0, ties=[];
 // first find the best among ray starts, or frozen limits
 let banks=[];for(let q=1;q<=14;q++)for(let p=q+1;20*p<=43*q;p++)if(gcd(q,p)===1){let s=compiled(B,[q,p]),d0=Math.floor(14/q)+1;let v=s.actual(d0);if(cmp(v,s.phi)===0&&s.terms.length===0){}if(cmp(v,top)>0){top=v;winner=[q,p,d0];ties=[winner]}if(cmp(s.phi,top)>0){top=s.phi;winner=[q,p,0];ties=[winner]}banks.push({q,p,s,d0});rows++;}
 for(let {q,p,s,d0} of banks){let cap=caps[k],tail=norm(cap[0]*s.phi[1]-cap[1]*s.phi[0],cap[1]*s.phi[1]);if(tail[0]<=0n)throw Error("frozen cap");let d=d0;for(;;d++){let margin=norm(top[0]*s.phi[1]-s.phi[0]*top[1],top[1]*s.phi[1]);if(margin[0]>0n&&BigInt(d)*BigInt(s.Q*s.Q)*margin[0]>BigInt(s.osc)*margin[1])break;let v=s.actual(d);if(cmp(v,cap)>=0)throw Error("cap");if(cmp(v,top)>0){top=v;winner=[q,p,d];ties=[winner]}else if(cmp(v,top)===0&& !ties.some(x=>x.join()===[q,p,d].join()))ties.push([q,p,d]);checks++;if(d>100000)throw Error("cutoff")}
 cutmax=Math.max(cutmax,d);
 let test=s.actual(d0+2),test2=raw(B.concat([q*(d0+2),p*(d0+2)]));if(cmp(test,test2))throw Error("literal mismatch "+q+","+p+","+d0+" "+str(test)+" "+str(test2))}
 if(winner[2]>0&&cmp(raw(B.concat([winner[0]*winner[2],winner[1]*winner[2]])),top))throw Error('winner mismatch');
 res.push({k,top:str(top),winner,ties,checks,rows,cutmax});totChecks+=checks;totRows+=rows;text(res.at(-1))}
text({totChecks,totRows});store("s13bresult",{res,totChecks,totRows});
}
{
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,mod=(a,b)=>(a%b+b)%b,gB=(a,b)=>b?gB(b,a%b):a, norm=(n,d)=>{let g=gB(n<0n?-n:n,d);return [n/g,d/g]},str=x=>x[0]+"/"+x[1],cmp=(a,b)=>a[0]*b[1]>b[0]*a[1]?1:a[0]*b[1]<b[0]*a[1]?-1:0;
function base(B){let D=7*B.slice(1).reduce(lcm,1), grid=new Set([0,D]);for(let e of B)if(e)for(let j=1;j<7*e;j++)grid.add(j*D/(7*e));let bp=[...grid].sort((a,b)=>a-b),rows=[];for(let i=0;i<bp.length-1;i++){let l=bp[i],r=bp[i+1],v=l+r,mask=0;for(let e of B)mask|=1<<Math.floor(7*mod(e*v,2*D)/(2*D));rows.push([l,r,127^mask])}return{D,rows}}
function fast(A){let Q=7*A.reduce(lcm,1),grid=new Set([0,Q]);for(let e of A)for(let j=1;j<7*e;j++)grid.add(j*Q/(7*e));let bp=[...grid].sort((a,b)=>a-b),rows=[];for(let i=0;i<bp.length-1;i++){let l=bp[i],r=bp[i+1],v=l+r,mask=0;for(let e of A)mask|=1<<Math.floor(7*mod(e*v,2*Q)/(2*Q));rows.push([l,r,mask])}let cache=new Map;return{Q,profile(missing){if(cache.has(missing))return cache.get(missing);let sum=0,pre=[0];for(let [l,r,mask]of rows){if((missing&mask)===missing)sum+=r-l;pre.push(sum)}let lo=0,hi=0;for(let i=0;i<bp.length;i++){let v=pre[i]*Q-bp[i]*sum;lo=Math.min(lo,v);hi=Math.max(hi,v)}let o={sum,osc:hi-lo,G(r,D){let x=r*Q;let i=0,j=bp.length-1;while(i+1<j){let m=(i+j)>>1;if(bp[m]*D<=x)i=m;else j=m}let num=pre[i]*D+((missing&rows[i][2])===missing?x-bp[i]*D:0);return num-r*sum }};cache.set(missing,o);return o}}}
let caps={8:[2243n,5880n],9:[1979n,4004n],10:[55n,91n],11:[66n,91n],12:[6n,7n],13:[1n,1n]},res=[],totChecks=0,totRows=0;
function compiled(B,A){let b=base(B),f=fast(A),D=b.D,Q=f.Q,phi=0,osc=0,terms=[],prev=0;for(let [l,r,m]of b.rows){let v=f.profile(m);phi+=(r-l)*v.sum;osc+=v.osc;if(prev!==m&&l>0)terms.push([l,prev,m]);prev=m}return{D,Q,phi:norm(BigInt(phi),BigInt(D*Q)),osc,terms,actual(d){let z=0;for(let [x,L,R]of terms){let t=mod(d*x,D);z+=f.profile(L).G(t,D)-f.profile(R).G(t,D)}return norm(BigInt(phi)*BigInt(d)+BigInt(z),BigInt(D*Q)*BigInt(d))}}}
function raw(E){let pts=new Map([["0",[0,1]],["1",[1,1]]]);for(let e of E)if(e)for(let j=1;j<7*e;j++){let g=gcd(j,7*e);pts.set(j/g+"/"+e*7/g,[j/g,e*7/g])}let bp=[...pts.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]),D=bp.reduce((a,v)=>a/gB(a,BigInt(v[1]))*BigInt(v[1]),1n),s=0n;for(let i=0;i<bp.length-1;i++){let [a,b]=bp[i],[c,d]=bp[i+1],x=a*d+c*b,y=2*b*d,mask=0;for(let e of E)mask|=1<<Math.floor(7*mod(e*x,y)/y);if(mask===127)s+=D/BigInt(d)*BigInt(c)-D/BigInt(b)*BigInt(a)}return norm(s,D)}
let q=2,p=3,Banks=Array.from({length:14},(_,i)=>i+1),out=[];
for(let k=8;k<=13;k++){let top=[0n,1n],winner=null,ties=[],rows=0,checks=0,cutmax=0;let bks=[];
for(let mask=0;mask<(1<<14);mask++){let B=[0,...Banks.filter(i=>mask>>(i-1)&1)];if(B.length!==k-2)continue;let s=compiled(B,[q,p]),d0=8,v=s.actual(d0);if(cmp(v,top)>0){top=v;winner={B,d:d0};ties=[winner]}if(cmp(s.phi,top)>0){top=s.phi;winner={B,d:0};ties=[winner]}bks.push({B,s});rows++}
for(let {B,s}of bks){let d=8;for(;;d++){let margin=norm(top[0]*s.phi[1]-s.phi[0]*top[1],top[1]*s.phi[1]);if(margin[0]>0n&&BigInt(d)*BigInt(s.Q*s.Q)*margin[0]>BigInt(s.osc)*margin[1])break;let v=s.actual(d);if(cmp(v,top)>0){top=v;winner={B,d};ties=[winner]}else if(cmp(v,top)===0&&!ties.some(x=>x.B.join()===B.join()&&x.d===d))ties.push({B,d});checks++;if(d>100000)throw Error("cutoff")}cutmax=Math.max(cutmax,d)}
if(winner.d&&cmp(raw(winner.B.concat([2*winner.d,3*winner.d])),top))throw Error('winner');out.push({k,top:str(top),winner,ties,rows,checks,cutmax});text(out.at(-1))}
store("s13b23",out);
}
{
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const gcdB=(a,b)=>b?gcdB(b,a%b):a,norm=(n,d)=>{let g=gcdB(n<0n?-n:n,d);return [n/g,d/g]},str=x=>x[0]+"/"+x[1],cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
const mod=(a,b)=>(a%b+b)%b;
const D=7*Array.from({length:14},(_,i)=>i+1).reduce(lcm,1),Z=2*D,sector=Z/7,Fden=BigInt(2*D*D);
let grid=new Set([0,D]);for(let e=1;e<=14;e++){let step=D/(7*e);for(let t=step;t<D;t+=step)grid.add(t)}
let bp=[...grid].sort((a,b)=>a-b);
function seam(B,A){
 let phi=0,terms=new Map(),segments=0;
 function push(a,j,t,c){let key=a+","+j+","+t;terms.set(key,(terms.get(key)||0)+c)}
 for(let ci=0;ci<bp.length-1;ci++){let u=bp[ci],v=bp[ci+1],x=u+v,base=0;for(let b of B)base|=1<<Math.floor(mod(b*x,Z)/sector);
 let ev=[];for(let a of A)for(let j=0;j<7;j++)ev.push({a,j,y:mod(j*sector-a*x,Z)});
 ev.sort((x,y)=>x.y-y.y);ev.push({a:0,j:0,y:Z});
 if(ev[0].y!==0)throw Error("anchor");
 for(let z=0;z<ev.length-1;z++){let L=ev[z],R=ev[z+1];if(R.y===L.y)continue;let y=L.y+R.y,mask=base;
 for(let a of A)mask|=1<<Math.floor(mod(2*a*x+y,2*Z)/(2*sector));
 if(mask!==127)continue;
 phi+=(v-u)*(R.y-L.y);segments++;
 push(R.a,R.j,v,1);push(R.a,R.j,u,-1);push(L.a,L.j,v,-1);push(L.a,L.j,u,1);
 }}
 let rows=[...terms].filter(([_,c])=>c).map(([key,c])=>[...key.split(",").map(Number),c]),L1=rows.reduce((s,x)=>s+Math.abs(x[3]),0);
 for(let a of A)if(rows.filter(x=>x[0]===a).reduce((s,x)=>s+x[3],0)!==0)throw Error("not balanced");
 if(phi<0||BigInt(phi)>Fden)throw Error("measure");
 function actual(M){
 let coeff=new Map(A.map(a=>[a,0n]));
 for(let [a,j,t,c] of rows){let r=mod((M+a)*t-j*(D/7),D);coeff.set(a,coeff.get(a)+BigInt(c)*BigInt(r)*BigInt(r-D))}
 let N=BigInt(phi),den=1n;
 for(let [a,c]of coeff){if(!c)continue;
 let m=BigInt(M+a);N=N*m+c*den;den*=m;let g=gcdB(N<0n?-N:N,den);N/=g;den/=g}
 return norm(N,Fden*den)
 }
 return {phi:norm(BigInt(phi),Fden),L1,segments,terms:rows.length,actual};
}
function direct(E){let dots=new Map([["0/1",[0,1]],["1/1",[1,1]]]);for(let e of E)if(e)for(let j=1;j<7*e;j++){let g=gcd(j,7*e),a=j/g,b=7*e/g;dots.set(a+"/"+b,[a,b])}let pts=[...dots.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]);let den=pts.reduce((L,[a,b])=>L/gcdB(L,BigInt(b))*BigInt(b),1n),mass=0n;for(let i=0;i<pts.length-1;i++){let [a,b]=pts[i],[c,d]=pts[i+1],X=a*d+c*b,Y=2*b*d,mask=0;for(let e of E)mask|=1<<Math.floor(7*mod(e*X,Y)/Y);if(mask===127)mass+=den/BigInt(d)*BigInt(c)-den/BigInt(b)*BigInt(a)}return norm(mass,den)}
let ans=[];for(let k=8;k<=13;k++){let B=Array.from({length:k-2},(_,i)=>i),num=0n;for(let i=0;i<bp.length-1;i++){let x=bp[i]+bp[i+1],m=0;for(let b of B)m|=1<<Math.floor(7*mod(b*x,Z)/Z);let t=7-m.toString(2).replace(/0/g,'').length;num+=BigInt(bp[i+1]-bp[i])*BigInt([49,13,2,0,0,0,0][t]);}let iid=norm(num,49n*BigInt(D)),coh=seam(B,[0,1]).phi;let diff=norm(coh[0]*iid[1]-iid[0]*coh[1],coh[1]*iid[1]);ans.push({k,iid:str(iid),coh:str(coh),diff:str(diff)});}text(ans);
}