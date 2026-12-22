const H=13122,L=8;
function step(x,b){
 let y=3*x+b,a=0;if(!Number.isSafeInteger(y))throw Error("overflow");
 while(!(y%2)){y/=2;a++}return [y,a]
}
function costs(b){
 let B=4*L,prev=new Int16Array(3);prev.fill(32767);prev[1]=prev[2]=0;
 for(let j=1,m=9;j<=L;j++,m*=3){
  let now=new Int16Array(m);now.fill(32767);let pw=[1];
  for(let i=1;i<=B;i++)pw.push(2*pw.at(-1)%m);
  for(let r=1;r<m;r++)if(r%3){
   let best=32767;
   for(let a=1;a<=B-j+1;a++){
    let u=((pw[a]*r-b)%m+m)%m;
    if(u%3===0)best=Math.min(best,prev[u/3]+a)
   }
   now[r]=best
  }prev=now
 }return prev
}

function macro(b,K){
 const W=costs(b),roots=new Map,all=[];
 let steps=0,deep=0;
 for(let x=1;x<=H;x+=2)if(x%3){
  let y=x,low=0,hi=0,run=0,root=0,charge=0,v=[],seen=new Set,as=[0],trace=[];
  while(!seen.has(y)){
   seen.add(y);let j=as.length-1;
   let val=j>=L?as[j]-as[j-L]:W[y%W.length];if(val<W[y%W.length])throw Error("exact");
   charge+=val-L;
   if(y<=H){low++;run=0;root=y;trace=[];}
   else {hi++;run++;trace.push(y);}
   all.push([low,hi,charge]);steps++;deep=Math.max(deep,j+1);
   if(run===K){
    let q=roots.get(root);if(!q){q={trace,opts:[]};roots.set(root,q);}
    q.opts.push([low,hi,charge]);
    break;
   }
   let [z,a]=step(y,b);as.push(as.at(-1)+a);y=z;
  }
 }
 const items=[...roots.values()],adj=items.map(()=>new Set()),by=new Map();
 for(let i=0;i<items.length;i++)for(let y of items[i].trace){let a=by.get(y)||[];a.push(i);by.set(y,a);}
 for(let a of by.values())for(let i of a)for(let j of a)if(i!==j)adj[i].add(j);
 let comps=[],seen=new Set();for(let i=0;i<items.length;i++)if(!seen.has(i)){
  let q=[i];seen.add(i);for(let j of q)for(let a of adj[j])if(!seen.has(a)){seen.add(a);q.push(a);}
  let ch=[];for(let m=0;m<2**q.length;m++){
   let a=q.filter((_,i)=>m>>i&1);if(!a.some(i=>a.some(j=>adj[i].has(j))))ch.push(a);
  }comps.push(ch);
 }
 return {items,all,comps,deep,steps};
}
function scoreChoices(opts,P,Q,N){
 let arr=new Int32Array(N+1).fill(-214000000);
 for(let [d,c,w] of opts)if(c<=N) arr[c]=Math.max(arr[c],Q*d-P*w);
 let out=[],old=-214000000;for(let c=0;c<=N;c++)if(arr[c]>old){out.push([c,arr[c]]);old=arr[c];}
 return out;
}
function certify2(B,P,Q,N){
 let dp=new Int32Array(N+1);
 const terminal=scoreChoices([[0,0,0],...B.all],P,Q,N);let v=0;for(let h=0;h<=N;h++){while(v+1<terminal.length&&terminal[v+1][0]<=h)v++;dp[h]=terminal[v][1];}
 const root=B.items.map(x=>scoreChoices(x.opts,P,Q,N));
 for(let cs of B.comps){
  const prev=dp, next=dp.slice();
  for(let a of cs)if(a.length){
   function mul(j,c,w){if(j===a.length){for(let i=c;i<=N;i++)next[i]=Math.max(next[i],prev[i-c]+w);return;}
    for(let [d,g] of root[a[j]])if(d+c<=N)mul(j+1,d+c,w+g);
   }mul(0,0,0);
  }dp=next;
 }
 for(let h=0;h<=N;h++)if(5*Q*(N-h)<=5*dp[h]+24*P*N)return h;throw Error("none");
}

for(const [b,K,P,N,want] of [[1,8,2,1000,669],[-1,8,2,1000,687],[1,32,0,1000,923],[-1,32,0,1000,920],[1,32,0,1668,1591],[-1,32,0,1668,1588]]){
 const B=macro(b,K),h=certify2(B,P,100,N);
 if(h!==want)throw Error([b,K,P,N,h,want]);
 console.log({b,K,P,N,h,roots:B.items.length,deep:B.deep,steps:B.steps});
}
