# Exact all-height Ostrowski ladder with two odd outsiders

Named archive session 713, index 2995, opus S72, 2026-07-04. [Original source and its actual program](https://github.com/eliottcassidy2000/math/commit/9f112b8049eac1c0d35f40ff49c80cbfbdd0b4f4) tests only nine named rungs, with odd speeds bounded by 70 and a floating preselection of one minimizing pair. Exact evaluation of that selected pair does not certify the minimum over all pairs. Here is a rigorous all-height closure of the stated ladder inequality, not the full folded residual.

Let S={2,4,...,20,22k,a,b}, k>=1, with distinct positive odd a,b. Write M(S)=max_t min_{v in S} ||vt||.

**Theorem.** M(S)>=1/12 for every k,a,b. For k=1 this is equality for EVERY pair. For every integer K=2,...,8, and all k>=K, M(S)>=K/(11K+2), strictly if k>K. At k=K the threshold is achieved (e.g. a=1,b=11). Thus the first eight rung minima are exactly 1/12, 1/12, 3/35, 2/23, 5/57, 3/34, 7/79, 4/45. No assertion of the exact formula at every higher rung. Notice that the archive's sampled list did not include k=6 or k=8.

## k=1: exact residue argument

The even core is 2 times {1,...,11}, whose M is 1/12 by the pigeonhole argument on 12 circular points. For t=j/24 with j a unit modulo 24, all eleven even speeds have clearance >=1/12. Among the four sign-classes of units (j=1,5,7,11), an odd outsider divisible by 3 forbids none; an odd outsider prime to 3 is a unit and forbids exactly one (vj=+/-1 modulo 24). The two odd outsiders therefore leave at least two classes. This proves the sharp statement for arbitrarily large outsiders.

## k>=2: recursive exact continuum cover

At h=K/(11K+2), the open safe interval intersection of the ten even base speeds has positive width. On any interval of width W a single closed bad comb ||vt||<=h has measure at most 2hW+2h(1-2h)/v: integrate full periods and one residual portion, whose excess over 2h times its length is at most 2h(1-2h). For l remaining speeds, sorted increasingly, if they cover a positive safe interval, their minimum v must be <=floor(2h(1-2h)l/((1-2hl)W)). This is finite (l<=3). After adding the next speed keep its exact positive-width safe intervals and repeat. Use the largest W. No finite maximum speed is imposed in advance. The third speed is restricted to multiples of 22 at least 22K; the other two are odd. Branches with zero width before the last speed would be unresolved; every such count is ZERO in the replay.

For K=2..8, here are search reads by depth, maximum caps, and terminal no-width count:
```
K  reads                   caps             terminal
2  108,1510,782            200,220,96       12
3  165,3439,2185           307,332,140      42
4  222,6153,4437           414,445,195      72
5  280,9658,8404           522,558,239      110
6  338,13947,13288         630,672,297      132
7  396,19021,20642         737,785,348      210
8  454,24877,29903         845,898,403      272
```
160209 search reads in total. Every no-width leaf is on rung k=K and has an exact witness t=j/q with q either 11K+2 or 2(11K+2). Conversely, the absence of positive width is equivalent to M<=h, by continuity. Each leaf thus has equality, and every omitted branch has M>h by the cap inequality. The K=2 equality pairs are
```
(1,11),(1,13),(1,35),(1,59),(11,23),(11,47),
(13,23),(13,47),(23,35),(23,59),(35,47),(47,59).
```
This closes the all-height 1/12 bound using a finite rigorous certificate over all heights, no residue-liar premise. The optimal minima past k=8 and the reduction of arbitrary even core to the ladder remain separate.

## Replay (JS BigInt)

```js

function run(k0){
let H=BigInt(k0),D=11n*H+2n;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const F=(a,b=1n)=>{let d=gcd(a<0n?-a:a,b);return [a/d,b/d]};
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],sub=(a,b)=>F(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const max=(a,b)=>cmp(a,b)>=0?a:b,min=(a,b)=>cmp(a,b)<=0?a:b;
function step(I,v){v=BigInt(v);let J=[];for(let [x,y] of I)for(let j=v*x[0]/x[1];j<=v*y[0]/y[1];j++){let a=max(F(j*D+H,D*v),x),b=min(F(j*D+D-H,D*v),y);if(cmp(a,b)<0)J.push([a,b]);}return J;}
const width=I=>I.reduce((w,[a,b])=>max(w,sub(b,a)),F(0n));
let I=[[F(0n),F(1n,2n)]];for(let v=2;v<=20;v+=2)I=step(I,v);
let fail=[],dead=[],vis=[0,0,0],caps=[0,0,0];
function rec(J,o,e,prev,a){let k=o+e,W=width(J);if(!W[0]){(k?dead:fail).push(a);return}if(!k)return;
let K=BigInt(k),cap=Number(2n*H*(D-2n*H)*K*W[1]/(D*(D-2n*H*K)*W[0]));
caps[3-k]=Math.max(caps[3-k],cap);
for(let x=prev+1;x<=cap;x++){
 if(x%2===1&&o){vis[3-k]++;rec(step(J,x),o-1,e,x,a.concat(x));}
 if(x%22===0&&x>=22*k0&&e){vis[3-k]++;rec(step(J,x),o,e-1,x,a.concat(x));}
}}
rec(I,2,1,0,[]);return {vis,caps,fail,dead};
}

for(let K=2;K<=8;K++){
 const r=run(K),D=11*K+2;
 if(r.dead.length)throw Error("unresolved prefix");
 for(const a of r.fail){
  if(a.find(x=>x%2===0)!==22*K)throw Error("higher rung");
  const s=[...Array.from({length:10},(_,i)=>2*i+2),...a];
  if(![D,2*D].some(q=>Array.from({length:Math.floor(q/2)},(_,i)=>i+1).some(j=>s.every(v=>Math.min(j*v%q,q-j*v%q)*D>=K*q))))throw Error("missing equality witness");
 }
 if(!r.fail.some(a=>a.join(",")===[1,11,22*K].join(",")))throw Error("sharpness");
 console.log(K,r.vis,r.caps,r.fail.length,r.dead.length);
}
```

Archive connections (not equivalences): [Cartesian Pascal collar equality](https://github.com/eliottcassidy2000/math/commit/29ec8c3b6d8b8cecf370715fd56ca0c38c987e61) separates missing combinations from a count; [adaptive alternating gauge packet](https://github.com/eliottcassidy2000/math/commit/50abc7c1fec58d024e27a4873537771ecdcb3172) distinguishes endpoint from interior placement; [two-mark mod-six meeting test](https://github.com/eliottcassidy2000/math/commit/038f84f49cfc4fdfac9b68877715b2b5426fbf02) retains a second independent parity guard. The prior [all-height interval proof](https://github.com/eliottcassidy2000/each-problem/commit/5a0e096f38abf07df7c24f0a6c11240407e8d0bc) supplies the comb cap; the [Gaussian Pell grid](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex#L2351-L2433) similarly distinguishes a finite discrete guard from the separate analytic remainder. Here the finite cap is proved before enumeration, not inferred from selected numerical witnesses.
