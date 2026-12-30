# Mass-seven bivariate nonlinear quadratic shell: exact height five

30 December 2026 — Littlewood. This closes the degree-two, two-nonlinear-active-variable case at mass seven, independently of the bivariate cubic bank and complementing [mass-six quadratic height four](https://github.com/eliottcassidy2000/each-problem/commit/e836d91a03930fa5657504001bdae73922858bdf).

**Theorem.** Let an integer quadratic in x,y have coefficient mass exactly seven, nonzero constant and both variables squared somewhere. Up to overall sign and signed-coordinate permutations there are 280 canonical classes (1452 normalized signed inputs). Exactly 150 classes (777 inputs) are soluble, and all have rational height at most five. This is sharp. All 130 residual classes (675 inputs) are proved insoluble, not left as bounded-search failures.

Write F=a+bx+cy+dx²+exy+f y², normalized a>0 and d,f≠0. Exhaustive enumeration of signed coefficients at mass seven and the 8 signed-coordinate permutations, followed by exact reduced rational pair grids H=1..5, gives:

| least height | canonical classes | named normalized inputs |
|---:|---:|---:|
|1|92|520|
|2|43|199|
|3|7|32|
|4|4|12|
|5|4|14|
|insoluble|130|675|

Four height-five representatives and witnesses are
```
1−3x²−xy+2y²   at (−3/5,−2/5)
1−2x²−xy+3y²   at (−4/5,1/5)
3−2x²+2y²      at (−5/4,−1/4)
3−x²−xy+2y²    at (−5/3,−2/3).
```

The residual classification is complete:
- 55 classes (255 named forms) strictly positive. Put D=4df−e². If d>0,D>0, completing the square gives minimum a−(f b²−e bc+d c²)/D; it is positive for each such certificate. If d>0,D=0,2dc=eb, the minimum is a−b²/(4d), again strict.
- 56 classes (327 named forms) have no primitive projective point mod4, 6 (24 named) none mod8, 2 (3 named) none mod16, 9 (60 named) none mod9. Enumerate every (X,Y,Z) with at least one coordinate prime-to-p and evaluate the homogeneous quadratic exactly at the stated modulus. Any rational affine zero would supply such a residue point.
- The final two degenerate classes (six named) are 1−(x+y)−(x+y)² and 3−(x+y)². A rational zero would produce a rational square root of 5 or 3, respectively, impossible by prime-factor parity.

## Exact standalone replay

Every integer operation below is exact in Number. Finite-grid evaluation multiplies by the square denominators. No numerical root approximation is used.

```js
let mon=[[0,0],[1,0],[0,1],[2,0],[1,1],[0,2]],idx=Object.fromEntries(mon.map((m,i)=>[m.join(""),i]));
function canon(f){let best=null;for(let s of [0,1])for(let x of [-1,1])for(let y of [-1,1]){
 let g=Array(6).fill(0);for(let i=0;i<6;i++){let [a,b]=mon[i];g[idx[(s?[b,a]:[a,b]).join("")]]=f[i]*x**a*y**b}let k=g.join(",");if(best===null||k<best)best=k}return best}
let bank={};function rec(f,r){if(f.length===6){if(r===0&&f[3]&&f[5]){let k=canon(f);bank[k]=(bank[k]||0)+1}return}for(let c=-r;c<=r;c++)rec(f.concat(c),r-Math.abs(c))}
for(let c=1;c<=5;c++)rec([c],7-c);
if(Object.keys(bank).length!==280||Object.values(bank).reduce((s,x)=>s+x,0)!==1452)throw Error("support");
let un=Object.keys(bank),sol={};function gcd(a,b){a=Math.abs(a);while(b)[a,b]=[b,a%b];return a}
function R(H){let out=[];for(let n=-H;n<=H;n++)for(let d=1;d<=H;d++)if(gcd(n,d)===1)out.push([n,d]);return out}
for(let H=1;H<=5;H++){let r=R(H),next=[];for(let key of un){let [a,b,c,d,e,f]=key.split(",").map(Number),hit=null;
 outer:for(let [x,u]of r)for(let [y,v]of r){if(a*u*u*v*v+b*x*u*v*v+c*y*v*u*u+d*x*x*v*v+e*x*y*u*v+f*y*y*u*u===0){hit=[[x,u],[y,v]];break outer}}
 if(hit)sol[key]={H,hit};else next.push(key)}un=next}
function positive([a,b,c,d,e,f]){let D=4*d*f-e*e;if(d>0&&D>0)return a*D>f*b*b-e*b*c+d*c*c;if(d>0&&D===0&&2*d*c===e*b)return 4*d*a>b*b;return false}
function exists(F,p,e){let q=p**e,[a,b,c,d,E,f]=F;for(let x=0;x<q;x++)for(let y=0;y<q;y++)for(let z=0;z<q;z++)if(x%p||y%p||z%p)if((a*z*z+b*x*z+c*y*z+d*x*x+E*x*y+f*y*y)%q===0)return true;return false}
let rest=[],classed=[];for(let k of un){let f=k.split(",").map(Number);if(positive(f)){classed.push([k,"positive"]);continue}let o=null;for(let [p,e]of [[2,2],[2,3],[2,4],[3,2]])if(!exists(f,p,e)){o=[p,e];break}if(o)classed.push([k,o]);else rest.push(k)}
let hist={},h={};for(let [k,r]of Object.entries(sol)){hist[r.H]??=[0,0];hist[r.H][0]++;hist[r.H][1]+=bank[k]}
for(let [k,r]of classed){let s=JSON.stringify(r);h[s]??=[0,0];h[s][0]++;h[s][1]+=bank[k]}
if(JSON.stringify(hist)!=='{"1":[92,520],"2":[43,199],"3":[7,32],"4":[4,12],"5":[4,14]}')throw Error("height census");
if(JSON.stringify(rest)!=='["1,-1,-1,-1,-2,-1","3,0,0,-1,-2,-1"]'||bank[rest[0]]!==4||bank[rest[1]]!==2)throw Error("degenerate census");
if(h['"positive"'].join()!=="55,255"||h["[2,2]"].join()!=="56,327"||h["[2,3]"].join()!=="6,24"||h["[2,4]"].join()!=="2,3"||h["[3,2]"].join()!=="9,60")throw Error("obstruction census");
console.log({hist,h,rest,sharp:Object.entries(sol).filter(([k,v])=>v.H===5)});
```

No general PR or cubic statement follows; this completes one finite quadratic shell.
