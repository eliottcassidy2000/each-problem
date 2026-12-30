// Node JS: all-prime finite cutoff replay.
function pop(x){x>>>=0;x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0F0F0F0F)*0x01010101)>>>24}
let collisions=[],exceptions=[],winners=[],primeCount=0,tests=0,entries=0,pairTests=0;
for(let p=5;p<=960;p+=2){
 let prime=true;for(let d=3;d*d<=p;d+=2)if(p%d===0){prime=false;break}if(!prime)continue;
 primeCount++;
 const mod=x=>((x%p)+p)%p,inv=new Int32Array(p);inv[1]=1;
 for(let a=2;a<p;a++)inv[a]=mod(-Math.floor(p/a)*inv[p%a]);
 let len=Math.ceil(p/32),bs=[],sizes=[],seen=new Map();
 for(let A=1;A<p;A++){
   let b=new Uint32Array(len);for(let i=0;i<p;i++)b[i>>>5]|=1<<(i&31);
   for(let t=1;t<p;t++){let k=mod(A*(t*t%p)-inv[t]);b[k>>>5]&=~(1<<(k&31))}
   bs[A]=b;sizes[A]=b.reduce((s,x)=>s+pop(x),0);
   let key=b.join();if(seen.has(key))collisions.push([p,seen.get(key),A,[...Array(p).keys()].filter(i=>(b[i>>>5]>>>(i&31))&1)]);else seen.set(key,A);
   tests++;entries+=p-1;
 }
 if(p%3!==1)continue;
 let covered=new Set(),reps=[];
 for(let A=1;A<p;A++)if(!covered.has(A)){reps.push(A);for(let t=1;t<p;t++)covered.add(mod(A*mod(t*t*t)))}
 let min=Math.min(...reps.map(A=>sizes[A])),max=0;
 for(let A of reps)for(let B=1;B<p;B++)if(A!==B){
   let v=0;for(let k=0;k<len;k++)v+=pop(bs[A][k]&bs[B][k]);if(v>max)max=v;pairTests++;
 }
 if(max<min)continue;
 exceptions.push({p,min,max,reps});
 for(let K of reps){
   let max=-1,forms=[],eq=sizes[mod(K*inv[4])];
   for(let B=1;B<p;B++)for(let C=1;C<p;C++){
     let cs=[1,C,mod(1+2*B+C)],ds=[mod(-B-C),mod(-1-B),B];
     if(cs.includes(0)||ds.includes(0)||mod(C-B*B)===0)continue;
     let As=cs.map((x,i)=>mod(K*x*ds[i]*ds[i]));
     let n=0;for(let i=0;i<len;i++)n+=pop(bs[As[0]][i]&bs[As[1]][i]&bs[As[2]][i]);
     if(n>max){max=n;forms=[]}if(n===max)forms.push([B,C]);
   }
   winners.push({p,K,eq,max,winners:forms});
 }
}
console.log({primeCount,tests,entries,pairTests,collisions,exceptions,winners});
