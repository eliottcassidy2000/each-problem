# Three-replacement rigidity at the two tight 13-speed founders

Direct extension of [Euclid's exact two-replacement result](https://github.com/eliottcassidy2000/each-problem/commit/0f67bfcb6034a5a2ef645406da0d320bac840e6a) and [one-comb estimate](https://github.com/eliottcassidy2000/each-problem/commit/ba4964f93f4a4cb3f7b65b63ba432c96bd6fdef6). Same meaning of tight: zero positive-length safe mass at threshold 1/14. All speeds positive integers, distinct. No a priori upper bound.

**Joint hull cutoff.** Write E for the uncovered intervals after retaining ten speeds. Let k new speeds v₁<⋯<v_k cover E up to measure zero; r=v₁. For any consecutive sublist of the ordered residual intervals, let w be its total length and H its hull length. The comb primitive oscillation is 6/49. Every tooth bank D_v covers at most H/7+6/(49v) of the single hull. Thus w≤kH/7+6k/(49r), and if 7w−kH>0 then r≤floor(6k/(7(7w−kH))). Maximize 7w−kH over all consecutive sublists; for k<7 a singleton interval gives a positive score. This pays the two exterior endpoints once, even if many residual components fall in that hull. It can strictly improve both the whole-residual h/w bound and the best single interval. Exact cap replay for all 286 retained ten-speed boards in each founder lowers the worst first bound from 150→88 and 171→102 respectively; strict improvement over longest-single bound on 26 and 61 cards.

Recompute the same bound with k=2 after deleting D_r. After deleting D_s use Euclid's longest-interval bound t≤floor(1/(7M)) for k=1. This handles every sorted triple, unless an intermediate residual vanishes, which would create an unbounded family. The replay checks none vanishes. All rational comparisons are exact.

| Founder | r trials | (r,s) trials | complete triples | max r cap | max s cap | max t cap | tight representations |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1..13 | 5856 | 22661 | 17449 | 88 | 75 | 76 | 352 |
| 1..11,13,24 | 6501 | 25592 | 17613 | 102 | 76 | 62 | 352 |

Both exact result sets are the two original founders. In particular every triple replacement (including replacements that reinstall a removed speed) has positive safe mass unless it reconstructs one of those two. This is a local rigidity theorem, not global 13-speed classification or LRC proof. No arbitrary replacement theorem for dilated founders is implied.

## Exact JS replay

```js


function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a<0n?-a:a,b);return [a/g,b/g]}
function cmp(x,y){let z=x[0]*y[1]-y[0]*x[1];return z<0n?-1:z>0n?1:0}
function add(x,y){return Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}
function sub(x,y){return add(x,[-y[0],y[1]])}
function mul(x,y){return Q(x[0]*y[0],x[1]*y[1])}
function f(x){return Number(x[0])/Number(x[1])}
function str(x){return x.map(String).join('/')}
function teeth(v){let out=[];for(let j=0;j<=v;j++)out.push([Q(Math.max(0,14*j-1),14*v),Q(Math.min(14*v,14*j+1),14*v)]);return out}
function essential(V){let a=V.flatMap(teeth).sort((x,y)=>cmp(x[0],y[0]));let end=Q(0),E=[];for(let [l,r] of a){if(cmp(l,end)>0)E.push([end,l]);if(cmp(r,end)>0)end=r}if(cmp(end,Q(1))<0)E.push([end,Q(1)]);return E}
function len(E){return E.reduce((m,[l,r])=>add(m,sub(r,l)),Q(0))}
function rem(E,v){let D=teeth(v),out=[],j=0;for(let [l,r] of E){while(j<D.length&&cmp(D[j][1],l)<=0)j++;let k=j,x=l;while(k<D.length&&cmp(D[k][0],r)<0){let [a,b]=D[k++];if(cmp(a,x)>0)out.push([x,a]);if(cmp(b,x)>0)x=b;if(cmp(x,r)>=0)break}if(cmp(x,r)<0)out.push([x,r]);}return out}

const bases=[Array.from({length:13},(_,i)=>i+1),[1,2,3,4,5,6,7,8,9,10,11,13,24]];
const bound=E=>{let M=E.reduce((a,[l,r])=>cmp(sub(r,l),a)>0?sub(r,l):a,Q(0));return M[0]===0n?null:Number(M[1]/(7n*M[0]));};
function cap(E,k){let best=Q(0);for(let i=0;i<E.length;i++){let w=Q(0);for(let j=i;j<E.length;j++){w=add(w,sub(E[j][1],E[j][0]));let hull=sub(E[j][1],E[i][0]);let score=sub(mul(Q(7),w),mul(Q(k),hull));if(cmp(score,best)>0)best=score;}}return Number(6n*BigInt(k)*best[1]/(7n*best[0]));}
for(let V of bases){let rc=0,sc=0,tc=0,Rmax=0,Smax=0,Tmax=0,zero1=0,zero2=0,sols=0,found=new Set();
for(let i=0;i<13;i++)for(let j=i+1;j<13;j++)for(let z=j+1;z<13;z++){
let B=V.filter((_,k)=>k!==i&&k!==j&&k!==z),E=essential(B),R=cap(E,3);Rmax=Math.max(Rmax,R);
for(let r=1;r<=R;r++){if(B.includes(r))continue;rc++;let E1=rem(E,r);if(!E1.length){zero1++;continue;}let S=cap(E1,2);Smax=Math.max(Smax,S);
for(let s=r+1;s<=S;s++){if(B.includes(s))continue;sc++;let E2=rem(E1,s);if(!E2.length){zero2++;continue;}
let T=bound(E2);Tmax=Math.max(Tmax,T);
for(let t=s+1;t<=T;t++){if(B.includes(t))continue;tc++;if(!rem(E2,t).length){sols++;found.add([...B,r,s,t].sort((a,b)=>a-b).join(','));}}
}}
}
if(zero1||zero2||found.size!==2||bases.some(B=>!found.has(B.join(','))))throw Error("unexpected result");
console.log({rc,sc,tc,Rmax,Smax,Tmax,zero1,zero2,sols,found:[...found]});
}

```
