{
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),lcm=(a,b)=>a/gcd(a,b)*b,frac=(a,b)=>{let g=gcd(a,b);return a/g+"/"+b/g},pop=x=>{x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24};
const W=24,N=1<<W,ALL=N-1,D=7*Array.from({length:W},(_,i)=>i+1).reduce(lcm,1),T=2*D,A=new Float64Array(N);
let bp=new Set([0,D]);for(let e=1;e<=W;e++)for(let j=1;j<7*e;j++)bp.add(j*D/(7*e));let q=[...bp].sort((a,b)=>a-b);
for(let i=0;i<q.length-1;i++){let l=q[i],r=q[i+1],x=l+r,w=r-l,m=Array(7).fill(0);for(let e=1;e<=W;e++)m[Math.floor(7*(e*x%T)/T)]|=1<<(e-1);let u=new Int32Array(64);for(let j=1;j<64;j++){let s=j&-j;u[j]=u[j^s]|m[32-Math.clz32(s)]}for(let j=0;j<64;j++)A[ALL^u[j]]+=(pop(j)&1?-w:w)}
for(let j=0;j<W;j++){let t=1<<j;for(let l=0;l<N;l+=2*t)for(let u=l;u<l+t;u++)A[u]+=A[u+t]}
const chart=[];for(let a=0;a<=W-14;a++){let m=0;for(let i=a;i<=a+14;i++)m|=1<<i;chart.push(m)}for(let p of [2,3,5,7,11,13,17,19,23])for(let a=0;a<p;a++){let m=0;for(let i=a;i<=W;i+=p)m|=1<<i;chart.push(m)}
function bits(m){let E=[0];while(m){let s=m&-m;E.push(32-Math.clz32(s));m^=s}return E}
function depth(M,k){let b=0;for(let x of chart){let p=pop(x&M);if(p>b)b=p;}return k-b}
function slow(E){let k=E.length,b=0;for(let m=1;m<(1<<k);m++){if(pop(m)<=b)continue;let s=E.filter((_,i)=>m&(1<<i)),g=s.reduce((a,x)=>gcd(a,x-s[0]),0);if(g===0||s.at(-1)-s[0]<=14*g)b=s.length}return k-b}
function direct(E){let d=7*E.slice(1).reduce(lcm,1),b=new Set([0,d]);for(let e of E.slice(1))for(let j=1;j<7*e;j++)b.add(j*d/(7*e));let p=[...b].sort((a,b)=>a-b),v=0;for(let i=0;i<p.length-1;i++){let x=p[i]+p[i+1],m=1;for(let e of E.slice(1))m|=1<<Math.floor(7*(e*x%(2*d))/(2*d));if(m===127)v+=p[i+1]-p[i]}return v*(D/d)}
const Q={10:[1229,2744],11:[65599,123480],12:[14873,24696]},CAP={10:[55,91],11:[66,91],12:[6,7]},out={};let checks=0,seed=52;
for(let m=0;m<N;m++){let k=pop(m)+1;if(k<10||k>12)continue;let d=depth((m<<1)|1,k);if(d<2)continue;let w=32-Math.clz32(m),v=A[m];for(let W0 of [18,20,22,24])if(w<=W0){let o=out[k+"/"+W0]??={n:0,over:0,bin:{}};let b=o.bin[d]??={n:0,over:0,max:-1};o.n++;b.n++;if(v*Q[k][1]>D*Q[k][0]){o.over++;b.over++}if(v*CAP[k][1]>=D*CAP[k][0])throw Error("cap");if(v>b.max){b.max=v;b.E=bits(m)}}seed=(Math.imul(seed,1664525)+1013904223)>>>0;if(seed%6191===0){let E=bits(m);if(slow(E)!==d||direct(E)!==v)throw Error("direct");checks++}}
for(let o of Object.values(out))for(let b of Object.values(o.bin)){b.ratio=frac(b.max,D)}console.log(JSON.stringify({D,cells:q.length-1,charts:chart.length,checks,out}));
}
{
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),lcm=(a,b)=>a/gcd(a,b)*b,frac=(a,b)=>{let g=gcd(a,b);return a/g+"/"+b/g};function direct(E){let d=7*E.slice(1).reduce(lcm,1),b=new Set([0,d]);for(let e of E.slice(1))for(let j=1;j<7*e;j++)b.add(j*d/(7*e));let p=[...b].sort((a,b)=>a-b),v=0;for(let i=0;i<p.length-1;i++){let x=p[i]+p[i+1],m=1;for(let e of E.slice(1))m|=1<<Math.floor(7*(e*x%(2*d))/(2*d));if(m===127)v+=p[i+1]-p[i]}return [v,d]}
let out={};for(let m=0;m<4096;m++){let E=[0];for(let i=0;i<12;i++)if(m&(1<<i))E.push(2*i+1);let k=E.length;if(k<10||k>12||E.at(-1)<=14||E.reduce(gcd)!==1)continue;let ok=E.every((_,j)=>{let s=E.filter((_,i)=>i!==j);return s.at(-1)-s[0]>14*s.reduce(gcd)});if(!ok)continue;let [v,d]=direct(E);for(let w of [18,20,22,24])if(E.at(-1)<=w){let r=out[k+"/"+w]??={n:0,v:0,d:1};r.n++;if(BigInt(v)*BigInt(r.d)>BigInt(r.v)*BigInt(d)){r.v=v;r.d=d;r.E=E}}}for(let r of Object.values(out))r.max=frac(r.v,r.d);console.log(JSON.stringify(out));
}
