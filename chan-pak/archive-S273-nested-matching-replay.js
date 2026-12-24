function Hamilton(rows){let n=rows.length,N=1<<n,dp=Array.from({length:N},()=>new Uint32Array(n));for(let i=0;i<n;i++)dp[1<<i][i]=1;for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(dp[m][i]){let e=rows[i]&~m;while(e){let z=e&-e;e^=z;dp[m|z][31-Math.clz32(z)]+=dp[m][i]}}return dp.at(-1).reduce((s,x)=>s+x,0)}
let checks=0;
for(let n=4;n<=9;n++)for(let d=1;d<=Math.min(3,Math.floor(n/2));d++){
 let N=1<<n,rows=Array.from({length:n},(_,i)=>(N-1)^((1<<(i+1))-1)),edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);
 let max=0,hits=0,best;
 function rec(k,left,arr){if(!left){let H=Hamilton(rows);checks++;if(H>max){max=H;hits=0;best=arr.slice()}if(H===max)hits++;return}for(let z=k;z<=edges.length-left;z++){let [i,j]=edges[z];rows[i]^=1<<j;rows[j]^=1<<i;rec(z+1,left-1,[...arr,[i,j]]);rows[i]^=1<<j;rows[j]^=1<<i}}
 rec(0,d,[]);
 for(let i=0;i<d;i++){let j=n-1-i;rows[i]^=1<<j;rows[j]^=1<<i}let nested=Hamilton(rows);
 console.log({n,d,max,nested,hits,best});
}
console.log({checks});if(checks!==13700)throw Error("receipt");