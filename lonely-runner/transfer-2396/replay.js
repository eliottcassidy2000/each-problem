const text=x=>console.log(JSON.stringify(x)),store=()=>{};
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,D=7*Array.from({length:14},(_,i)=>i+1).reduce(lcm,1),N=1<<14,pop=new Uint8Array(N),mask=new Uint8Array(N),h=new Float64Array(N*64),z=new Float64Array(N*64);for(let s=1;s<N;s++)pop[s]=pop[s>>1]+(s&1);let P=new Set([0,D]);for(let e=1;e<=14;e++)for(let j=1;j<7*e;j++)P.add(j*D/(7*e));let bp=[...P].sort((a,b)=>a-b);
for(let i=0;i<bp.length-1;i++){let u=bp[i],v=bp[i+1],x=u+v,m=Array.from({length:14},(_,j)=>1<<Math.floor((j+1)*x/(2*D/7))%7);mask[0]=1;for(let s=1;s<N;s++){let b=s&-s;mask[s]=mask[s^b]|m[31-Math.clz32(b)];h[s*64+((127^mask[s])>>1)]+=v-u}}
z.set(h);for(let s=1;s<N;s++)if(s&1&&pop[s]<=5)for(let bit=1;bit<64;bit*=2)for(let m=0;m<64;m++)if(m&bit)z[s*64+m]+=z[s*64+(m^bit)];
let groups=Array.from({length:15},()=>[]),cgroups=Array.from({length:6},()=>[]);for(let s=1;s<N;s++){groups[pop[s]].push(s);if(s&1&&pop[s]<=5)cgroups[pop[s]].push(s)}
let E=m=>Array.from({length:14},(_,j)=>j+1).filter(e=>m>>(e-1)&1),frac=(a,b)=>{let g=gcd(a,b);return a/g+"/"+b/g},out=[],checks=0;
for(let k=8;k<=13;k++){let best=0,bestR=0,bestB=0,bestC=0,rows=[];for(let r=1;r<=5;r++){let vbest=0,bB=0,bC=0,count=0;
for(let b of groups[k-r-1]){let inds=[];for(let m=0;m<64;m++)if(h[b*64+m])inds.push(m);for(let c of cgroups[r]){let v=0;for(let m of inds)v+=h[b*64+m]*z[c*64+(63^m)];if(v>vbest){vbest=v;bB=b;bC=c}count++}}
rows.push({r,top:frac(vbest,D*D),B:[0,...E(bB)],C:E(bC),count});checks+=count;if(vbest>best){best=vbest;bestR=r;bestB=bB;bestC=bC}}
out.push({k,top:frac(best,D*D),r:bestR,B:[0,...E(bestB)],C:E(bestC),rows});text(out.at(-1))}
text({checks,D,cells:bp.length-1});store("s14merge",{out,checks,D,cells:bp.length-1});