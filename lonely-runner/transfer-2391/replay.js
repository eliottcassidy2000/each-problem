const text=x=>console.log(JSON.stringify(x)),store=()=>{};
const gcd=(a,b)=>b?gcd(b,a%b):a, mod=(a,b)=>(a%b+b)%b, norm=(a,b)=>{let g=gcd(Math.abs(a),b);return [a/g,b/g]},cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],key=x=>x[0]+"/"+x[1],add=(a,b)=>norm(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,[-b[0],b[1]]);
function direct(q,k){let n=k-1,cnt=Array.from({length:q},()=>new Int16Array(q)),pos=new Int16Array(k),missing=new Int16Array(q),starts=Array(q).fill(null),pieces=Array.from({length:q},()=>[]);
for(let a=0;a<q;a++){for(let e=0;e<=n;e++)cnt[a][e*a%q]++;for(let s=0;s<q;s++)if(!cnt[a][s])missing[a]++;if(missing[a])starts[a]=norm(a,q)}
let a=0,b=1,c=1,d=n,events=0;while(c<d){let nn=c,dd=d,was=Array.from(missing,m=>!!m);
for(let e=d;e<=n;e+=d){let old=pos[e];pos[e]=(old+1)%q;for(let j=0;j<q;j++){let s=(e*j+old)%q,t=(s+1)%q;if(--cnt[j][s]===0)missing[j]++;if(cnt[j][t]++===0)missing[j]--}}
for(let j=0;j<q;j++)if(was[j]!==!!missing[j]){let x=norm(j*dd+nn,q*dd);if(was[j]){pieces[j].push([starts[j],x]);starts[j]=null}else starts[j]=x}
let z=Math.floor((n+b)/d),nextc=z*c-a,nextd=z*d-b;a=c;b=d;c=nextc;d=nextd;events++}
for(let j=0;j<q;j++)if(starts[j])pieces[j].push([starts[j],norm(j+1,q)]);
let all=[];for(let arr of pieces)for(let p of arr){if(all.length&&!cmp(all.at(-1)[1],p[0]))all.at(-1)[1]=p[1];else all.push(p)}return {all,events}}
function formula(q,k){let n=k-1,all=[];for(let d=1;d<q;d++)for(let b=0;b<d;b++)if(gcd(b,d)===1){let K=r=>n-mod(n-r,d),r=0;while(mod(b*r,d)!==d-1)r++;let plus=norm(q-d,q*d*K(r)),g=q-d-1,minus=[0,1];if(g>0){let t=1;while(mod(d*t,q)!==g)t++;let J=Math.floor(d*t/q),r=0;while(mod(-b*r,d)!==J)r++;minus=norm(g,q*d*K(r))}
let center=[b,d],L=sub(center,minus),R=add(center,plus);if(cmp(L,[0,1])<0){all.push([[0,1],R],[add(L,[1,1]),[1,1]])}else all.push([L,R])}
all.sort((u,v)=>cmp(u[0],v[0]));let res=[];for(let p of all){if(res.length&&cmp(res.at(-1)[1],p[0])>=0){if(cmp(p[1],res.at(-1)[1])>0)res.at(-1)[1]=p[1]}else res.push(p)}return res}
let stats=[],checks=0;for(let q of [3,5,7,11,13]){let lastBad=0,firstGood=0,ev=0,to=4*q*q;for(let k=q;k<=to;k++){let d=direct(q,k),f=formula(q,k);ev+=d.events;checks++;if(JSON.stringify(d.all)!==JSON.stringify(f))lastBad=k;else if(!firstGood)firstGood=k}
stats.push({q,lastBad,firstGood,to,events:ev});text(stats.at(-1))}
store("s10apStats",{stats,checks});
if(stats.some(x=>x.firstGood!==Math.floor(x.q*x.q/4)+1||x.lastBad!==(x.q===3?0:x.firstGood-1)))throw Error('unexpected threshold');