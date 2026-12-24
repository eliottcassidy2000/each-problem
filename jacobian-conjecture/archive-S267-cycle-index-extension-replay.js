let pointChecks=0,closureChecks=0,edgeChecks=0;
for(let p of [5,7]){
 const mod=x=>(x%p+p)%p,h=(p+1)/2,N=p**3;
 const rot=([x,y],k)=>{for(let i=0;i<k;i++)[x,y]=[mod(-y),mod(x-y)];return [x,y]};
 const id=(v,z,k=0)=>((k*p+z)*p+v[0])*p+v[1];
 const decode=(i)=>{let y=i%p,x=Math.floor(i/p)%p,z=Math.floor(i/(p*p))%p,k=Math.floor(i/N);return [[x,y],z,k]};
 const orientV=new Uint8Array(p*p),seen=new Set();
 for(let x=0;x<p;x++)for(let y=0;y<p;y++){if((!x&&!y)||seen.has(x*p+y))continue;for(let k=0;k<3;k++){let [a,b]=rot([x,y],k);orientV[a*p+b]=1;seen.add(a*p+b);seen.add(mod(-a)*p+mod(-b))}}
 const orient=(i,j)=>{let [v,z]=decode(i),[w,t]=decode(j),x=mod(w[0]-v[0]),y=mod(w[1]-v[1]);return x||y?orientV[x*p+y]:+(mod(t-z)<=((p-1)/2)&&t!==z)};
 let prev=null;
 for(let e of [0,1]){
  const mult=(i,j)=>{let [v,z,k]=decode(i),[w,t,l]=decode(j);w=rot(w,k);return id([mod(v[0]+w[0]),mod(v[1]+w[1])],mod(z+t+e*h*(v[0]*w[1]-v[1]*w[0])),(k+l)%3)};
  const act=(i,j)=>mult(i,j)%N;
  let generators=[id([1,0],0),id([0,1],0),id([0,0],1),id([0,0],0,1)];
  for(let g of generators)for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){if(orient(i,j)!==orient(act(g,i),act(g,j)))throw Error("orientation");edgeChecks++}
  let hist={},fixers=[];
  for(let i=0;i<3*N;i++){let seen2=new Uint8Array(N),cts={};for(let j=0;j<N;j++)if(!seen2[j]){let l=0,x=j;do{seen2[x]=1;x=act(i,x);l++;pointChecks++}while(x!==j);cts[l]=(cts[l]||0)+1}if(cts[1])fixers.push(i);let key=Object.entries(cts).map(([l,c])=>l+":"+c).join(",");hist[key]=(hist[key]||0)+1}
  if(prev&&JSON.stringify(prev)!==JSON.stringify(hist))throw Error("cycle-index");
  prev=hist;
  let S=new Set([0]),Q=[0];for(let i=0;i<Q.length;i++)for(let g of fixers){let j=mult(Q[i],g);if(!S.has(j)){S.add(j);Q.push(j)}closureChecks++}
  if(S.size!==(e?3*N:3*p*p))throw Error("N_fix");
  console.log({p,e,N,order:3*N,hist,fixers:fixers.length,Nfix:S.size})
 }
}
console.log({pointChecks,closureChecks,edgeChecks});
