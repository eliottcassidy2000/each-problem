function pgcd(a,b){while(b){let c=a%b;a=b;b=c}return a}
function prime(n){if(n<2n)return false;if(n%2n===0n)return n===2n;for(let q=3n;q*q<=n;q+=2n)if(n%q===0n)return false;return true}
function sigma(p,e){let s=1n,z=1n;for(let i=0;i<e;i++){z*=p;s+=z}return [z,s]}
function patterns(K){let out=[];function go(prod,es){if(es.length>=2)out.push(es.slice());for(let d=2;d*prod<=K;d++){es.push(d-1);go(prod*d,es);es.pop()}}go(1,[]);return out}
function solve(K){let sols=new Map,vis=0,pr=0,maxbound=0n,patterns0=patterns(K);function search(es,j,prev,d,s,factors){if(s>=2n*d)return;let k=es.length-j,e=es[j],lim=(2n*BigInt(k)*d-1n)/(2n*d-s);if(lim<=prev)return;if(k===1){let a=2n*d-s;function val(p){let [z,sp]=sigma(p,e);return s*sp-2n*d*z-2n}let p0;if(e===1){if((s-2n)%a!==0n)return;p0=(s-2n)/a}else{let l=prev+1n,r=lim;while(l<r){let m=(l+r)>>1n;if(val(m)>0n)l=m+1n;else r=m}p0=l}if(p0>prev&&p0<=lim&&val(p0)===0n&&prime(p0)){let N=d*p0**BigInt(e);sols.set(N.toString(),{N:String(N),factors:[...factors,[String(p0),e]],tau:es.reduce((a,b)=>a*(b+1),1)});}return}
if(lim>maxbound)maxbound=lim;if(lim>2000000n)throw Error("bound too large "+lim);for(let p=prev+1n;p<=lim;p++){if(!prime(p))continue;pr++;if(j===0&&p===2n){let odd=es.slice(1).filter(x=>x%2===1);if(odd.length!==1||odd[0]%4!==1)continue}if(factors.length&&factors[0][0]==="2"&&e%2===1&&p%4n!==1n)continue;vis++;let [z,sp]=sigma(p,e);search(es,j+1,p,d*z,s*sp,[...factors,[String(p),e]])}}
for(let es of patterns0)search(es,0,1n,1n,1n,[]);return {K,patterns:patterns0.length,vis,pr,maxbound:String(maxbound),sols:[...sols.values()].sort((a,b)=>BigInt(a.N)<BigInt(b.N)?-1:1)}}

let a=solve(100);console.log(a);
if(a.sols.length!==13||a.sols[a.sols.length-1].N!=="144115187270549504")throw Error("classification");
