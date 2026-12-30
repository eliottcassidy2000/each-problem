# Independent binary fourth-moment replay by the smaller-overflow side

The [full small-prime closure](https://github.com/eliottcassidy2000/each-problem/commit/4e9d200d098eb085c2c8335cbea8eeafefbafd6b) uses descending multiplicities. Here is an independent ascending replay of p=2. At capped output mass 97 it finds exactly one unordered pair. It reproduces 90,662 smaller-overflow-side candidates using 1,859,921 visited first-pass recursion states and 349,930 companion states. Nearby cutoffs from higher primes are not needed.

Use the overflow Ω(P)=sum j max(n_(j−1)−2n_j,0). For disjoint quotient partitions with identical mass m, count k, and square, third, and fourth moments, the output exponent tariff is m−k+Ω(P)+Ω(Q); adjacent opposite signs reinforce. Descartes's rule for the order-five root at 1 forces at least six alternating sign runs, hence at least three support runs on each side. Their endpoints cost at least 2+3+4+5+6+7=27 overflow in all. The side avoiding exponent 1 has sites at least 2,4,6, so m−2k≥6. Hence 97≥m/2+30 and m≤134. The fourth-moment quotient census at the preceding source gives m≥35. One side must satisfy 2Ω≤97−m+k. On either side, when the last occupied exponent is j, the minimum pending charges are j+1 for the open run, then j+3,j+5 as necessary to get three runs. Extending the open run can only move its endpoint farther. The other overflow contributions are nonnegative.

The companion loops with exact residual count, mass, and moments. For fixed mass among remaining parts with minimum allowed part l, convexity minimizes every power sum at the balanced vector, and maximizes it at all but one part equal to l. The extra tests u²≤sv and v²≤uw are Cauchy–Schwarz, so cannot prune a genuine companion. The unique returned result has overflows 34 and 35 and gives 35−7+34+35=97, hence no smaller tariff.

```js
const cnt={nodes:0,low:0,comp:0,hits:[]};
function tail(j,r){let v=0;for(let d=0;d<=Math.max(0,3-r);d++)v+=j+1+2*d;return v;}
function companion(A,m,k,S2,S3,S4,lowOmega){const ban=new Set(A.map(x=>x[0])),path=[],budget=97-m+k-lowOmega;
 function feasible(k,s,u,v,w,l){if(!k)return !s&&!u&&!v&&!w;if(s<k*l||u<0||v<0||w<0||u*u>s*v||v*v>u*w)return false;const f=Math.floor(s/k),h=s%k,M=s-(k-1)*l,Z=[u,v,w];for(let d=2;d<=4;d++)if(Z[d-2]<(k-h)*f**d+h*(f+1)**d||Z[d-2]>(k-1)*l**d+M**d)return false;return true;}
 function go(k,s,u,v,w,j,a,cost,r){cnt.comp++;if(!k){if(cost+(j+1)*a<=budget&&r>=3&&s===0&&u===0&&v===0&&w===0){const key=[JSON.stringify(A),JSON.stringify(path)].sort().join("|");if(!cnt.hits.includes(key))cnt.hits.push(key);}return;}
 if(!feasible(k,s,u,v,w,j+1)||cost+(j?tail(j,r):12)>budget)return;
 for(let x=j+1;x<=Math.floor(s/k);x++){if(ban.has(x))continue;for(let b=1;b<=k;b++){const s1=s-b*x;if(s1<(k-b)*(x+1))break;const u1=u-b*x*x,v1=v-b*x**3,w1=w-b*x**4;if(!feasible(k-b,s1,u1,v1,w1,x+1))continue;
 const adj=j&&x===j+1,y=cost+(adj?x*Math.max(a-2*b,0):(j+1)*a),t=r+!adj;if(y+tail(x,t)>budget)continue;path.push([x,b]);go(k-b,s1,u1,v1,w1,x,b,y,t);path.pop();
 }}
 }go(k,m,S2,S3,S4,0,0,0,0);
}
for(let m=35;m<=134;m++){const cap=Math.floor((m-6)/2), A=[];
 function go(s,k,u,v,w,j,a,cost,r){cnt.nodes++;if(!s){const o=cost+(j+1)*a;if(r>=3&&2*o<=97-m+k){cnt.low++;companion(A,m,k,u,v,w,o);}return;}if(k>=cap)return;
 const max=Math.min(cap,k+Math.floor(s/(j+1)));if(2*(cost+(j?tail(j,r):12))>97-m+max)return;
 for(let x=j+1;x<=s;x++)for(let b=1;b*x<=s&&k+b<=cap;b++){const y=s-b*x;if(y&&y<=x)continue;
 const adj=j&&x===j+1,e=cost+(adj?x*Math.max(a-2*b,0):(j+1)*a),t=r+!adj;
 if(2*(e+tail(x,t))>97-m+Math.min(cap,k+b+Math.floor(y/(x+1))))continue;
 A.push([x,b]);go(y,k+b,u+b*x*x,v+b*x**3,w+b*x**4,x,b,e,t);A.pop();}
 }go(m,0,0,0,0,0,0,0,0);
}
if(cnt.low!==90662||cnt.hits.length!==1||cnt.hits[0]!=="[[1,1],[3,2],[4,1],[8,3]]|[[2,3],[6,1],[7,2],[9,1]]")throw Error(JSON.stringify(cnt));
console.log(cnt);
```
