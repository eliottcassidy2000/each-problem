function parts(n,max=n,odd=false){if(!n)return [[]];let r=[];for(let k=Math.min(n,max);k>=1;k--)if(!odd||k%2)for(let a of parts(n-k,k,odd))r.push([k,...a]);return r}
let fact=[1n];for(let i=1;i<=16;i++)fact.push(fact.at(-1)*BigInt(i));const gcd=(a,b)=>{while(b){let t=a%b;a=b;b=t}return a};
function coeff(lambda,mu){let L=lambda.slice(),cycles=mu.filter(x=>x>1),u=mu.length-cycles.length;function rec(i){if(i===cycles.length){let den=L.reduce((s,v)=>s*fact[v],1n);return fact[u]/den}let x=cycles[i],out=0n;for(let j=0;j<L.length;j++)if(L[j]>=x){L[j]-=x;out+=rec(i+1);L[j]+=x}return out}return (1n<<BigInt(cycles.length))*rec(0)}
let tab=new Map(),count=0;
for(let n=1;n<=16;n++)for(let l of parts(n)){let D=0n;for(let mu of parts(n,n,true)){D=gcd(D,coeff(l,mu));count++}tab.set(l.join(","),D)}
let reps=[[]],tests=0,tot=0;
for(let n=1;n<=7;n++){
 let map=new Map();
 for(let a of reps)for(let m=0;m<1<<(n-1);m++){
  let b=a.map((v,i)=>v|((m>>i&1?0:1)<<(n-1))).concat(m);
  let d=b.map(x=>{let k=0;for(;x;x&=x-1)k++;return k}),order=Array.from({length:n},(_,i)=>i).sort((i,j)=>d[i]-d[j]),best=Infinity,aut=0;
  function rec(k){if(k===n){let code=0,s=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,s++)if(b[order[i]]>>order[j]&1)code|=1<<s;if(code<best){best=code;aut=1}else if(code===best)aut++;return}for(let j=k;j<n&&d[order[j]]===d[order[k]];j++){[order[k],order[j]]=[order[j],order[k]];rec(k+1);[order[k],order[j]]=[order[j],order[k]]}}
  rec(0);map.set(d.slice().sort((x,y)=>x-y).join(",")+":"+best,{b,aut});
 }
 reps=[...map.values()].map(x=>x.b);let cs=[...map.values()],ps=parts(n),raw=ps.map(()=>0n),norm=ps.map(()=>0n);tot+=reps.length;
 for(let {b:a,aut} of cs){
  let N=1<<n,H=Array(N).fill(0),d=Array.from({length:N},()=>Array(n).fill(0)),pc=Array(N).fill(0);H[0]=1;for(let i=0;i<n;i++)d[1<<i][i]=1;
  for(let m=1;m<N;m++){pc[m]=pc[m>>1]+(m&1);for(let i=0;i<n;i++)if(d[m][i]){H[m]+=d[m][i];let e=a[i]&~m;while(e){let x=e&-e;e^=x;d[m|x][31-Math.clz32(x)]+=d[m][i]}}}
  let memo=new Map();
  function cover(mask,l){if(l.length===1)return H[mask];let key=mask+":"+l.join(",");if(memo.has(key))return memo.get(key);let t=0;for(let s=mask;s;s=(s-1)&mask)if(pc[s]===l[0])t+=H[s]*cover(mask^s,l.slice(1));memo.set(key,t);return t}
  for(let i=0;i<ps.length;i++){let c=cover(N-1,ps[i]);if(c%aut)throw Error("aut");raw[i]=gcd(raw[i],BigInt(c));norm[i]=gcd(norm[i],BigInt(c/aut));tests++}
 }
 for(let i=0;i<ps.length;i++){if(raw[i]!==tab.get(ps[i].join(",")))throw Error("gcd");let l=ps[i];if(l.length===2){let [a,b]=l,w;if(a>b)w=(a&b)?2n:1n;else{let s=0;for(let j=a;j;j&=j-1)s++;w=1n<<BigInt(Math.min(s,2))}if(norm[i]!==w)throw Error("two-block")}}
 console.log(n,reps.length,ps.length);
}
console.log({count,tot,tests});if(count!==19710||tot!==532||tests!==7569)throw Error("receipt");
