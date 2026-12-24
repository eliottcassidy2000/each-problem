let total=0,rankHist={},maxRank=0;const R=(a,b)=>Array.from({length:Math.max(0,b-a+1)},(_,i)=>a+i);
function tri(n,i,j){if(n===5)return [[0,1,3,4,2],[1,3,4,0,2]];
 let P=(j===n-1&&j===i+2)?[0,1,i+1,...R(2,i),j]:[...R(0,i),...R(j,n-1),...R(i+1,j-1)];
 let Q=P.slice(1),k=Q.indexOf(i);Q.splice(k+1,0,0);return [P,Q]
}
function quad(n,j){if(n===5)return [[0,1,3,4,2],[2,3,0,4,1]];
 let P=[0,1,3,4,2,...R(5,n-1)],Q;
 if(j===4){Q=n===6?[3,0,4,1,2,5]:[2,...R(5,n-1),1,4,0,3]}else Q=[1,j,0,3,4,2,...R(5,n-1).filter(x=>x!==j)];
 return [P,Q]
}
for(let n=5;n<=75;n++){
 function test(P,Q,C){
  let E=new Map();for(let a of [P,Q]){if(a.length!==n||new Set(a).size!==n)throw Error("perm");for(let k=1;k<n;k++){let x=a[k-1],y=a[k];if(y===x-1)throw Error("back path");if(y===x+1)continue;let key=[Math.min(x,y),Math.max(x,y)].join(",");if(E.has(key)&&E.get(key)!==(x>y))throw Error("orient");E.set(key,x>y)}}
  let par=Array.from({length:n},(_,i)=>i),root=x=>{while(par[x]!==x)x=par[x];return x};
  let T=new Set();for(let k=0;k<C.length;k++){let x=C[k],y=C[(k+1)%C.length],key=[Math.min(x,y),Math.max(x,y)].join(",");if(!E.has(key))throw Error("cycle");T.add(key);par[root(x)]=root(y)}
  for(let key of E.keys())if(!T.has(key)){let [x,y]=key.split(",").map(Number);if(root(x)===root(y))throw Error("extra");par[root(x)]=root(y)}
  let rank=E.size-1;maxRank=Math.max(maxRank,rank);rankHist[rank]=(rankHist[rank]||0)+1;total++;
 }
 for(let i=2;i<n;i++)for(let j=i+2;j<n;j++)test(...tri(n,i,j),[0,i,j]);for(let j=4;j<n;j++)test(...quad(n,j),[1,j,0,3]);
}
console.log({total,rankHist,maxRank});if(total!==64752||maxRank!==6)throw Error("receipt");