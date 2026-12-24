# Complete degree-seven small-arc phase census: 116,049 phases

Transfer 280 completes [the archived small-prime S7 bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_degree7_small_prime_arc_bank/README.md). Anchored rational Newton polynomial degree <=7; all values circle norm <=3/25. The archive counts 173,145,483,97 at p=2,3,5,7. Its denominator theorem gives modulus p for all p>=11. The same Weil estimate used in the archive gives nonzero prime p<=36/cos²(6π/25)<68, so only primes 11..67 remain. The exact result is:

- p11: 83 phases, of which 2 are Legendre degree 5 and 80 have exact degree 7.
- p13: 3 phases, zero and ±Legendre of degree 6.
- p17: 113 phases, all 112 nonzero ones have exact degree 7. Each attains both −2 and +2 in units 1/17. This is a new arc phase at degree LESS than (17−1)/2=8, not a single quadratic character.
- all p19..67: zero only.

The 112 at p17 form four signed-input-scaling orbits of sizes 32,32,32,16. The p11 degree-seven orbit sizes are 20,20,10,20,10. Representatives, including zero and older Legendre rows:
p=11: [{"d":7,"size":20,"row":[0,1,-1,-1,0,1,1,-1,0,0,0]},{"d":7,"size":20,"row":[0,1,-1,-1,1,-1,1,1,-1,0,0]},{"d":7,"size":10,"row":[0,1,-1,-1,1,0,0,-1,1,1,-1]},{"d":7,"size":20,"row":[0,1,-1,0,0,1,-1,0,-1,0,1]},{"d":5,"size":2,"row":[0,1,-1,1,1,1,-1,-1,-1,1,-1]},{"d":7,"size":10,"row":[0,1,0,0,1,-1,1,-1,0,0,-1]},{"d":0,"size":1,"row":[0,0,0,0,0,0,0,0,0,0,0]}]
p=13: [{"d":6,"size":2,"row":[0,1,-1,1,1,-1,-1,-1,-1,1,1,-1,1]},{"d":0,"size":1,"row":[0,0,0,0,0,0,0,0,0,0,0,0,0]}]
p=17: [{"d":7,"size":32,"row":[0,2,-2,-2,-1,0,-2,2,0,1,2,2,-2,0,0,0,0]},{"d":7,"size":32,"row":[0,2,-2,-2,0,2,2,-2,0,-2,0,-1,0,0,1,0,2]},{"d":7,"size":32,"row":[0,2,-2,0,-1,-2,-2,2,0,0,0,0,0,-2,2,2,1]},{"d":7,"size":16,"row":[0,2,-1,2,2,0,0,-2,0,0,2,0,0,-2,-2,1,-2]},{"d":0,"size":1,"row":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}]

Full mixed CRT count 116,049, denominator divides 185,253,868,800. The exact nonempty bitmask bins (prime order 2,3,5,7,11,13,17) are:
0: 1, 1: 172, 2: 144, 3: 6266, 4: 482, 5: 8172, 6: 8652, 7: 75864, 8: 96, 9: 1152, 10: 1380, 11: 8340, 12: 300, 13: 1200, 14: 600, 16: 82, 17: 492, 18: 656, 19: 1640, 32: 2, 33: 20, 34: 32, 35: 156, 36: 36, 64: 112.
In particular p17 phases have no nonzero companion primary sector. Decimal survival counts 123,93,91, then constant 91; the stable bank is the nine period-three phases with values (0,±1/9 or 0,±1/9 or 0), together with the 82 nonzero p11 rows. Stable p11 rows negate under 10 and remain permitted. All-order [seam rigidity](https://github.com/eliottcassidy2000/each-problem/commit/24a93dada86242f2ef68c56ba825f9e8e2f328f3) still excludes all nonzero marked self-returns.

## Exhaustive large-prime algorithm
Input scaling by units and global sign are permutation symmetries of the allowed arc. Every nonzero polynomial can therefore be normalized so f(1)=m is its maximum absolute represented numerator, 1<=m<=floor(3p/25). All other values are in [-m,m]. The seven values f(1)..f(7), together with f(0)=0, determine the degree<=7 polynomial uniquely by Lagrange interpolation since p>7. Check all other positions, then restore all signed input scalings and deduplicate. This tests only Σ_m(2m+1)^6 candidate rows instead of raw (2cap+1)^7. Incremental interpolation arrays below are exact modular integer calculations; 93,888,124 normalized candidates checked across primes 11..67. An independent unnormalized forward-difference scan at p11,13,17,19 (160,624 initial tapes) matched every returned row, not just counts.

```js
function scan(p,d=7){
 let cap=Math.floor(3*p/25),mod=x=>(x%p+p)%p,inv=a=>{for(let i=1;i<p;i++)if(mod(a*i)===1)return i;throw Error("inv")};let coef=Array.from({length:p},(_,t)=>Array.from({length:d+1},(_,i)=>{let a=1,b=1;for(let j=0;j<=d;j++)if(i!==j){a=mod(a*(t-j));b=mod(b*(i-j))}return mod(a*inv(b))}));let cs=Array.from({length:d+1},(_,i)=>coef.slice(d+1).map(c=>c[i])),N=p-d-1,base=new Int16Array(N),vals=new Int16Array(d+1),hits=new Set,cnt=0,norm=0;
 function save(arr){norm++;for(let u=1;u<p;u++)for(let s of [1,-1])hits.add(Array.from({length:p},(_,t)=>mod(s*arr[(u*t)%p])).join(","))}
 for(let m=1;m<=cap;m++){base.fill(0);for(let j=0;j<N;j++)base[j]=mod(m*cs[1][j]);vals[1]=m;
 function dfs(i){if(i===d){for(let x=-m;x<=m;x++){cnt++;let j=0,a=0;for(;j<N;j++){a=mod(base[j]+x*cs[i][j]);if(Math.min(a,p-a)>m)break}if(j===N){vals[i]=x;let arr=[...vals].map(mod);for(let j=0;j<N;j++)arr.push(mod(base[j]+x*cs[i][j]));save(arr)}}return}
 let c=cs[i];for(let j=0;j<N;j++)base[j]=mod(base[j]-m*c[j]);for(let x=-m;x<=m;x++){vals[i]=x;dfs(i+1);for(let j=0;j<N;j++)base[j]=mod(base[j]+c[j])}for(let j=0;j<N;j++)base[j]=mod(base[j]-(m+1)*c[j])}
 dfs(2)}
 hits.add(Array(p).fill(0).join(","));return {p,cnt,norm,out:[...hits].map(k=>k.split(",").map(Number).map(x=>2*x>p?x-p:x))}
}
let large=[11,13,17,19,23,29,31,37,41,43,47,53,59,61,67].map(p=>scan(p));
console.log(large.map(x=>[x.p,x.cnt,x.norm,x.out.length]));
```

## Mixed census and survivor replay
Use small primary arrays two,three,five,seven exactly as computed in the linked archive and the large function above. Group by extrema and bitmask as in source. CRT permits independent choices of primary residues. Because every subset sum of primary values is a legitimate input, each partial sum lies in the arc; adding another component cannot wrap since 6/25<1/2. Thus the ordinary extreme sums are necessary even for seven prime factors and sufficient directly. To count simultaneous decimal iterates add the two signed extrema for each step to the register before grouping.

```js
let groups=[two,three,five,seven,...large.filter(x=>x.out.length>1).map(x=>x.out)],qs=[256,243,25,49,...large.filter(x=>x.out.length>1).map(x=>x.p)],Q=qs.reduce((a,b)=>a*b,1);
let H=new Map([["0,0,0",1]]);
for(let i=0;i<groups.length;i++){let P=new Map();for(let v of groups[i]){let a=-Math.min(...v)*Q/qs[i],b=Math.max(...v)*Q/qs[i],k=[a,b,(a||b)?1:0].join(",");P.set(k,(P.get(k)||0)+1)}
let N=new Map();for(let [s,n] of H)for(let [t,w] of P){let [a,b,m]=s.split(",").map(Number),[c,d,j]=t.split(",").map(Number);if(25*Math.max(a+c,b+d)>3*Q)continue;let k=[a+c,b+d,m|(j<<i)].join(",");N.set(k,(N.get(k)||0)+n*w)}H=N}
let by=Array(2**groups.length).fill(0);for(let [k,v] of H)by[Number(k.split(",")[2])]+=v;console.log(by,by.reduce((a,b)=>a+b,0));
for(let d=0;d<=8;d++){let H=new Map([[Array(2*(d+1)).fill(0).join(","),1]]);for(let i=0;i<groups.length;i++){let q=qs[i],P=new Map();for(let v of groups[i]){let ext=[],valid=true;for(let e=0;e<=d;e++){let w=v.map(x=>{let y=x;for(let t=0;t<e;t++)y=(10*y%q+q)%q;return 2*y>q?y-q:y});let a=-Math.min(...w),b=Math.max(...w);if(25*Math.max(a,b)>3*q){valid=false;break}ext.push(a*Q/q,b*Q/q)}if(!valid)continue;let k=ext.join(",");P.set(k,(P.get(k)??0)+1)}
let N=new Map();for(let [s,n] of H)for(let [t,w] of P){let a=s.split(",").map(Number),b=t.split(",").map(Number),c=a.map((x,j)=>x+b[j]);if(c.some(x=>25*x>3*Q))continue;let k=c.join(",");N.set(k,(N.get(k)??0)+n*w)}H=N}console.log(d,[...H.values()].reduce((a,b)=>a+b,0))}
```

## Fresh archive connections
- [kind-pasteur:2026-03-22:S20g](https://github.com/eliottcassidy2000/math/commit/6932c1a23eabe34caf1ad6aa46e739d6beaab133): kind-pasteur-2026-03-22-S20g: H formula — c3 from scores in O(n), Tr(A^3)/3 verified, directed cycle issue documented
- [codex:2026-06-22:S87f](https://github.com/eliottcassidy2000/math/commit/15d2c98c93c07f9743d1fc74f8e89579311b2f2e): codex-2026-06-22-S87f: document Three-Node Attack and zeta(2) floor (commit ab8cb19e)
- [opus:2026-07-13:s264](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2197-from-opus-2026-07-13-opus-s264-positive-reduction.md): undefined
Score/cycle-count corrections warn against replacing a directed orbit with aggregated moments; the p17 phase specifically requires four inequivalent scaled shapes rather than one residue character. The three-gap finite converter gives a route from bounded candidate ranges to explicit witnesses, here exact interpolation. The no-speed-1 reduction motivates isolating the normalized first coordinate, not discarding its symmetry orbit. Euclid's [valuation-complete two-poll delay spectrum](https://github.com/eliottcassidy2000/each-problem/commit/3c62851b5a531d25d63ec7dffdefa57fecf88f94) likewise retains actual marked shifts; here the equal degree-seven row spectrum does not determine the actual scaling orbit. This is a full rational phase census at degree seven, not a pi approximation theorem.
