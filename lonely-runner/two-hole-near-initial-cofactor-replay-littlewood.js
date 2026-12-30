function gcd(a,b){return b?gcd(b,a%b):a}
function intervals(n,N,holes){let V=Array.from({length:N},(_,i)=>i+1).filter(v=>!holes.includes(v)),A=[];
 for(let d of holes)for(let a=0;a<d;a++)if(gcd(a,d)===1){
 let low=[0,1],up=[n,N+1];for(let v of V){let r=a*v%d,L=[d-n*r,v],U=[d*(n-1)-n*r,v];if(L[0]*low[1]>low[0]*L[1])low=L;if(U[0]*up[1]<up[0]*U[1])up=U}
 if(low[0]*up[1]<=up[0]*low[1])A.push({a,d,low,up})}return A}
let total=0;for(let n=4;n<=40;n++){let N=n+1,best=0,W=[];
 for(let d=1;d<N;d++)for(let e=d+1;e<=N;e++){
 let I=intervals(n,N,[d,e]),first=0;for(let s=1;s<=N&&!first;s++)for(let {a,d,low,up} of I){let l=Math.ceil(low[0]*s/low[1]),u=Math.floor(up[0]*s/up[1]),R=l+(((-a*n*s-l)%d+d)%d);if(R<=u){first=s;break}}
 if(!first)throw Error(JSON.stringify({n,d,e,I}));if(first>best){best=first;W=[[d,e]]}else if(first===best)W.push([d,e]);total++;
 }
 console.log(n,best,W)
}console.log("total",total);