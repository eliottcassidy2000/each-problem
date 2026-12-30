# Independent exact mass-six r=3 quadratic closure

The independent marked degree-two census has 1,040 normalized signed inputs in 100 sign/permutation classes. At least one square per variable, C>0. The exact height histogram is 874, 24, 18, then 124 strictly positive failures (15 classes). Every failed polynomial has positive square coefficients and no linear coefficient of magnitude 2. The three squares and constant spend four mass units. Two cross units are absorbed by |uv|≤(u²+v²)/2, leaving a nonnegative quadratic form; one cross and one linear unit leave a half square at the linear variable, costing at most 1/2; two distinct linear units cost at most 1/2. Additional square or constant weight improves these inequalities. Thus all failures are positive on R³. Height 3 is sharp in this marked bank. A linear-only variable gives height≤S−1=5 by the three-point grid for its nonzero coefficient; zero constant gives the origin. This covers all degree≤2 three-variable inputs, complementary to Fermat's exact cubic height-23 claim.

Replay:
```js
const mons=[[0,0,0]];for(let a=0;a<=2;a++)for(let b=0;b<=2-a;b++)for(let c=0;c<=2-a-b;c++)if(a+b+c)mons.push([a,b,c]);
const perm=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]], maps=perm.map(p=>mons.map(m=>mons.findIndex(v=>p.every((i,j)=>v[j]===m[i]))));
function canonical(a){let best=a.join(",");for(let map of maps)for(let s=0;s<8;s++){let v=map.map(i=>a[i]*mons[i].reduce((r,e,j)=>r*((s>>j&1)&&e%2?-1:1),1)).join(",");if(v<best)best=v}return best}
let M=new Map();function rec(a,S){let k=a.length;if(k===mons.length){if(S||!mons.every((m,i)=>!m.includes(2)||a[i]))return;let c=canonical(a);M.set(c,(M.get(c)||0)+1);return}for(let v=k===0?1:-S;v<=S;v++)rec([...a,v],S-Math.abs(v))}rec([],6);
let cases=[...M].map(([k,count])=>({a:k.split(",").map(Number),count,h:null}));function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
for(let H=1;H<=3;H++){let R=[];for(let x=-H;x<=H;x++)for(let d=1;d<=H;d++)if(gcd(x,d)===1)R.push([x,d]);for(let p of R)for(let q of R)for(let r of R){if(Math.max(...[...p,...q,...r].map(Math.abs))!==H)continue;let v=mons.map(m=>m.reduce((s,e,j)=>s*[p,q,r][j][0]**e*[p,q,r][j][1]**(2-e),1));for(let c of cases)if(c.h===null&&c.a.reduce((s,a,k)=>s+a*v[k],0)===0){c.h=H;c.w=[p,q,r]}}}
let hist=cases.reduce((d,a)=>(d[a.h]=(d[a.h]||0)+a.count,d),{});if(cases.length!==100||hist[1]!==874||hist[2]!==24||hist[3]!==18||hist.null!==124)throw Error("histogram");
for(let c of cases.filter(a=>!a.h))if(mons.some((m,i)=>m.includes(2)&&c.a[i]<=0)||mons.some((m,i)=>m.reduce((s,e)=>s+e,0)===1&&Math.abs(c.a[i])>1))throw Error("positivity");
console.log(hist,cases.filter(a=>a.h===3||a.h===null));
```

Monomial order 1,z,z²,y,yz,y²,x,xz,xy,x². Height-three types: `2,0,-1,0,-1,1,0,0,0,1` (12); `2,0,-1,0,0,1,0,0,-1,1` (6). Strictly positive types: `1,-1,1,-1,0,1,0,0,0,1` (12); `1,-1,1,0,-1,1,0,0,0,1` (24); `1,-1,1,0,0,1,0,0,-1,1` (12); `1,-1,1,0,0,1,0,0,0,2` (12); `1,-1,2,0,0,1,0,0,0,1` (6); `1,0,1,0,-2,1,0,0,0,1` (6); `1,0,1,0,-1,1,0,-1,0,1` (12); `1,0,1,0,-1,1,0,0,0,2` (6); `1,0,1,0,-1,2,0,0,0,1` (12); `1,0,1,0,0,1,0,0,0,3` (3); `1,0,1,0,0,2,0,0,0,2` (3); `2,-1,1,0,0,1,0,0,0,1` (6); `2,0,1,0,-1,1,0,0,0,1` (6); `2,0,1,0,0,1,0,0,0,2` (3); `3,0,1,0,0,1,0,0,0,1` (1).

No general cubic claim.
