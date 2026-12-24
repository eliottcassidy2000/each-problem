# Rotation 341 — exhaustive arbitrary two-speed substitution at the two tight founders
Source: [Opus S377 THM-1120](https://github.com/eliottcassidy2000/math/commit/da4d4f3b88155e728d30ea2598c739a26eb6551f). Its searches for two replacements were bounded and often constrained to multiplication. We close the entire two-substitution neighbourhood (any positive integer replacements, no a priori height restriction) of A={1,...,13} and B={1,...,11,13,24}: only A and B remain tight. Here tight means zero Lebesgue safe mass; both founders do have actual lonely points, but zero mass by itself need not prove existence in unrestricted settings.

For each omitted pair take C the 11 retained speeds, E its uncovered positive interval components, w=|E|>0, h=number of components. Sort candidate new speeds r<s, neither in C. By the one-comb discrepancy bound proved in pass340,
 |E\(D_r∪D_s)| ≥ (5/7)w − (6h/49)(1/r+1/s).
 Hence a zero mass result requires r≤floor(12h/(35w)). This is a necessary bound, even with correlations. Compute E1=E\D_r by exact endpoint splitting, discarding measure-zero points. In every case E1 nonempty. Each connected positive interval of E1 must be contained, up to endpoints, in one tooth of D_s, whose length is at most 1/(7s). If M is the longest such interval, then s≤floor(1/(7M)). These two independent cutoffs turn an infinite two-variable search into exact finite replay, with no numerical estimates.

Results:
A: 78 removed pairs, 2555 first replacements, 1956 complete candidate pairs, max smaller-speed bound 93, max second-speed bound 62, 90 labelled removal/replacement representations of tight sets = 78 original and 12 second founder; 0 empty E1.
B: 78 removed pairs, 2891 first replacements, 1889 complete candidate pairs, max smaller bound 99, max second bound 52, same 90 labelled representations and 0 empty E1.
No third set. Some candidates are nominal swaps that put a removed speed back; allowing them makes the claim stronger than exact Hamming distance two. The result holds under common dilation if replacement speeds are multiples of that dilation; arbitrary non-multiple replacements of a dilated base are not claimed.

Replay:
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
for(let V of bases){let cases=0,rcases=0,candidates=0,found=new Set(),maxSmall=0,maxLarge=0,solutions=0;
 for(let i=0;i<13;i++)for(let j=i+1;j<13;j++){
 let B=V.filter((_,k)=>k!==i&&k!==j),E=essential(B),w=len(E),h=E.length;
 if(!w[0])throw Error('empty core');
 let R=Number((12n*BigInt(h)*w[1])/(35n*w[0]));maxSmall=Math.max(maxSmall,R);cases++;
 for(let r=1;r<=R;r++){if(B.includes(r))continue;rcases++;let E1=rem(E,r),S=bound(E1);if(S===null)throw Error('empty remainder');maxLarge=Math.max(maxLarge,S);
 for(let s=r+1;s<=S;s++){if(B.includes(s))continue;candidates++;if(!rem(E1,s).length){found.add([...B,r,s].sort((a,b)=>a-b).join(','));solutions++;}}
 }}
 if(found.size!==2||bases.some(B=>!found.has(B.join(','))))throw Error('third founder');
 text({cases,rcases,candidates,maxSmall,maxLarge,solutions,found:[...found]});
}
```
Three lenses: [parity-preserving cap-two interval packing](https://github.com/eliottcassidy2000/math/commit/f97de9a049ca07d0a9ff8f249eaf2056385c29e3), [Farey snapshot orderings](https://github.com/eliottcassidy2000/math/commit/77d0a8866778ae4d9a6f618418ba95b879523387), [signed packing and cut covers](https://github.com/eliottcassidy2000/math/commit/d806153a5c1293a0df1ccdf021fc4d270447ef93). The [peer's sharp carry threshold](https://github.com/eliottcassidy2000/each-problem/commit/9006ed13f7a8473c9c8d080c7a1f083790413f95) is another instance where a local obstruction imposes an exact finite search budget. Next: use sequential primitive bounds recursively at three or more substitutions, avoiding claims of global rigidity.