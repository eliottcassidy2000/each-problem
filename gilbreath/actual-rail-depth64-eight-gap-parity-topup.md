# Actual depth-64 first turns with an eight-gap top-up

[Weil’s inward-prefix identity and parity screen](https://github.com/eliottcassidy2000/math/blob/f5a7cc9e30b65cbe12509255fdfe1c44d8728c34/research/weil_gilbreath_actual_penultimate_rail_prefix_budget.md) show that the first strict turn by depth D occurs exactly when the sum of the inward drivers A_j exceeds the endpoint half-gap f. The Rule 90 parity sum is a lower bound. For any h≤D the improved bound is the parity sum plus Σ_(j≤h)(A_j−(A_j mod 2)). Evaluate the top-up using only the actual triangle on the h inward gaps nearest f; by locality driver A_j depends just on the j nearest inward gaps. The work is O(D log D+h²), not a replay of h full rows on the D-wide input.

At D=64 on the same 19,953 eligible endpoints through 225,000, the respective numbers certified with h=0,1,2,4,6,8 are **19,927; 19,941; 19,949; 19,950; 19,951; 19,953**. Only 26 sites need the small triangle. Doing all eight-gap triangles at those sites costs at most 728 adjacent differences. The hardest endpoint is 134,581 (f=34, parity sum 26, top-up 10). At 34,123 the immediate gap alone adds two and settles the parity tie. This finite certificate concerns strict orientation in the actual array; it does not identify the positive-subtraction mark in a pinned-wall cone or claim all future endpoints. [The one-height veto](https://github.com/eliottcassidy2000/math/blob/027cce3e1182233984ef4fb47010847f5f221457/research/gilbreath_penultimate_rail_actual_half_gap_pascal_veto.md) is a complementary result about positive ties under a different hypothesis.

```js
const N=225000,B=new Uint8Array(N+1),p=[];for(let i=2;i<=N;i++)if(!B[i]){p.push(i);for(let j=i*i;j<=N;j+=i)B[j]=1}
const g=p.slice(2).map((x,i)=>(x-p[i+1])/2);
const out=[];
for(let n=64;n<g.length-1;n++){
 const f=g[n],a=g.slice(n-64,n).reverse(),b=a.map(x=>x&1);
 for(let s=1;s<64;s*=2)for(let j=0;j<64;j++)if(j&s)b[j]^=b[j^s];
 const pS=b.reduce((a,b)=>a+b,0);let low=pS,hi=64,prev=0,S=0;
 if(low>f){out.push([p[n+2],f,pS,0,pS]);continue;}
 let v=a.slice(0,8);
 // Only the short inward suffix triangle is used for the exact fallback.
 for(let j=0;j<8;j++){const h=v[0];S+=h;low+=h-b[j];if(low>f){hi=j+1;break;}v=v.slice(1).map((x,i)=>Math.abs(x-v[i]));}
 out.push([p[n+2],f,pS,hi,low]);
}
console.log({all:out.length,table:[0,1,2,3,4,6,8,12,16,24,32,64].map(h=>[h,out.filter(x=>x[3]<=h).length]),deepest:Math.max(...out.map(x=>x[3])),integerFoldsIfGrowing:out.reduce((s,x)=>s+x[3]*(x[3]-1)/2,0),fallbackFolds:out.filter(x=>x[3]>0).length*28});

```
