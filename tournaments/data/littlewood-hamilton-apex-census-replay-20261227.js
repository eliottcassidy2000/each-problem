// Replay of transfer 949. Node.js; no dependencies. May take several minutes.
function canonIR(A){let n=A.length;let pc=x=>{let c=0;for(;x;x&=x-1)c++;return c};let scores=A.map(pc);let gr=Array.from(new Set(scores)).sort((a,b)=>a-b).map(s=>scores.map((v,i)=>v===s?i:-1).filter(i=>i>=0));function refine(gr){while(true){let masks=gr.map(g=>g.reduce((a,i)=>a|1<<i,0)),next=[];for(let g of gr){if(g.length===1){next.push(g);continue}let groups=new Map();for(let i of g){let key=masks.map(m=>pc(A[i]&m)).join("");let a=groups.get(key);if(a)a.push(i);else groups.set(key,[i])}for(let k of [...groups.keys()].sort())next.push(groups.get(k))}if(next.length===gr.length)return next;gr=next}}let best=Infinity;function branch(gr){gr=refine(gr);let j=gr.findIndex(g=>g.length>1);if(j<0){let p=gr.map(g=>g[0]),z=0,k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++)if(A[p[i]]>>p[j]&1)z+=2**k;if(z<best)best=z;return}for(let i of gr[j])branch([...gr.slice(0,j),[i],gr[j].filter(x=>x!==i),...gr.slice(j+1)])}branch(gr);return best}
function ext(A,m){let n=A.length,B=A.slice();for(let i=0;i<n;i++)if(m>>i&1)B[i]|=1<<n;B.push(((1<<n)-1)^m);return B}

function apex(A){let n=A.length,N=1<<n,M=N-1,d=new Int32Array(N*n),r=new Int32Array(N*n),c=new Int32Array(n*n);for(let i=0;i<n;i++){d[(1<<i)*n+i]=1;r[(1<<i)*n+i]=1}let R=A.map((v,i)=>M^v^(1<<i));for(let m=1;m<N;m++)for(let i=0;i<n;i++){let v=d[m*n+i],w=r[m*n+i];if(v)for(let s=A[i]&~m;s;s&=s-1){let b=s&-s,j=31-Math.clz32(b);d[(m|b)*n+j]+=v}if(w)for(let s=R[i]&~m;s;s&=s-1){let b=s&-s,j=31-Math.clz32(b);r[(m|b)*n+j]+=w}}for(let m=1;m<M;m++){let u=M^m;for(let j=0;j<n;j++){let w=d[m*n+j];if(w)for(let i=0;i<n;i++){let v=r[u*n+i];if(v)c[j*n+i]+=w*v}}}let constant=0,lin=new Int32Array(n),quad=new Int32Array(n*n);for(let i=0;i<n;i++){constant+=d[M*n+i];lin[i]=r[M*n+i]-d[M*n+i];for(let j=0;j<n;j++)lin[i]+=c[j*n+i]}for(let i=0;i<n;i++)for(let j=0;j<n;j++)quad[i*n+j]=-(c[i*n+j]+c[j*n+i]);let H=new Int32Array(N);H[0]=constant;for(let mask=1;mask<N;mask++){let b=mask&-mask,i=31-Math.clz32(b),m=mask^b,h=H[m]+lin[i];for(let s=m;s;s&=s-1){let j=31-Math.clz32(s&-s);h+=quad[i*n+j]}H[mask]=h}return H}

let reps=[{A:[0],w:1n}], spectra={};
for(let n=1;n<=9;n++){
  const next=new Map(), hist=new Map();
  for(const {A,w} of reps){
    const H=apex(A), mask=(1<<n)-1;
    for(let m=0;m<=mask;m++){
      if(n+1===9||n+1===10)hist.set(H[mask^m],(hist.get(H[mask^m])||0n)+w);
      if(n+1<=9){const B=ext(A,m),k=canonIR(B),q=next.get(k);if(q)q.w+=w;else next.set(k,{A:B,w});}
    }
  }
  if(n+1===9||n+1===10){spectra[n+1]=hist;const keys=[...hist.keys()].sort((a,b)=>a-b);console.error(n+1,keys.length,keys.at(-1));}
  if(n+1<=9){reps=[...next.values()];console.error('classes',n+1,reps.length,'weight',String(reps.reduce((s,x)=>s+x.w,0n)));}
}
let out="H\tlabeled_count_n9\tlabeled_count_n10\n";
for(let h=1;h<=15745;h+=2)out+=h+"\t"+(spectra[9].get(h)||0n)+"\t"+(spectra[10].get(h)||0n)+"\n";
process.stdout.write(out);
