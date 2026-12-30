// Run with node. Exact integer replay, no geometric floating point.
for(let n=3;n<=9;n++){
 let count=0, groups={};
 for(let mask=0;mask<2**(n-1);mask++){
 let P=[0,...Array.from({length:n-1},(_,j)=>j+1+((mask>>j)&1)*n)].sort((a,b)=>a-b);
 let id=Array(2*n);for(let j=0;j<n;j++){let a=P[j],b=j<n-1?P[j+1]:P[0]+2*n;for(let i=a;i<b;i++)id[i%(2*n)]=j}
 let E=Array.from({length:n},(_,i)=>[id[i],id[i+n]]);
 let deg=Array(n).fill(0), adj=Array.from({length:n},()=>[]);
 for(let [i,j] of E){deg[i]++;deg[j]++;adj[i].push(j);adj[j].push(i)}
 let S=new Set();for(let [i,j] of E){if(deg[i]===1)S.add(j);if(deg[j]===1)S.add(i)}
 let core=deg.map((d,i)=>d>1?i:-1).filter(i=>i>=0),val;
 if(!S.size)val=core.length;else{let vis=new Set(S);val=2*S.size;for(let v of core){if(vis.has(v))continue;let q=[v];vis.add(v);for(let w of q)for(let u of adj[w])if(deg[u]>1&&!vis.has(u)){vis.add(u);q.push(u)}val+=2*Math.floor(q.length/2)}}
 let min=2*n;for(let s=0;s<3**n;s++){let a=s,V=[];for(let j=0;j<n;j++){V.push(a%3);a=Math.floor(a/3)}let sum=V.reduce((a,b)=>a+b,0);if(sum<min&&E.every(([i,j])=>V[i]+V[j]>=2))min=sum}
 if(min!==val)throw Error(JSON.stringify({n,mask,E,min,val}));
 let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>((P[j]-P[i]+2*n)%(2*n))<n&&i!==j));
 let dp=Array.from({length:1<<n},()=>new Int32Array(n));for(let i=0;i<n;i++)dp[1<<i][i]=1;
 for(let m=1;m<1<<n;m++)for(let i=0;i<n;i++)if(dp[m][i])for(let j=0;j<n;j++)if(!(m>>j&1)&&A[i][j])dp[m|1<<j][j]+=dp[m][i];
 let H=dp[(1<<n)-1].reduce((a,b)=>a+b,0);
 groups[H+":"+min]=(groups[H+":"+min]||0)+1;count++;
 }console.log(n,count,groups)
}