# S383 transfer: exact denominator inflation and sharp eight-speed repair tax on the eighteen-runner ladder

2026-12-31 Cauchy. Archive [HYP-1840](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-1840-lrc-eighteen-runner-next-battlefield.md). It asks for a named endpoint-debt certificate at N=18, largest divisor 9, skip 8. We give exact 3-torsion inflation and the optimal cardinality to eliminate the lifted unit skeleton without a true high gate. This is a repair obstruction for a specified near-cover, not unrestricted LRC18.

## 1. Rooted denominator export

If a reduced endpoint u=a/b arises at threshold 1/N, then u=(N j +/- 1)/(N v) for some v,j. Its numerator before reduction is coprime to N; therefore N divides b. Every divisor d|N divides b, so every lift (j+u)/d=(jb+a)/(db) is already reduced: gcd(jb+a,b)=1 and d|b. The denominator is **exactly d*b**. No collapsed CRT factors. This holds for any speed family at that threshold, not just consecutive.

For even N=2d, d>=3, B=[1,N-1] without r, V={1} union dB. Its good set consists of d-2 full scaled copies of the base good set plus one left and one right half copy. The two halves fit together by reflection (1/2 is unsafe since an even speed survives). Every base endpoint has exactly d-1 surviving lifts: j=1,...,d-1 for u<1/2, j=0,...,d-2 for u>1/2. No new slow-speed endpoint survives because u=1/2 is unsafe. In particular all distinct unprotected endpoint counts multiply by d-1; their reduced denominators multiply by d. The total good mass scales by (d-1)/d, positive components by d-1, max gap by 1/d. This extends [S380/S381](https://github.com/eliottcassidy2000/each-problem/commit/2b26c4ce7b84977916993378cf345e11195ecae5) beyond mere gap scaling.

At N18, r8, d9, base mass 3403/262548, gap 1/352, eight positive gaps, and endpoint denominator/count table:

    18:6; 54:2; 198:2; 234:2; 288:8; 306:2.

The lifted table is exactly

    162:48; 486:16; 1782:16; 2106:16; 2592:64; 2754:16.

Hence 176 endpoints and 64 gaps; good mass 6806/590733 and gap 1/3168 (gap/threshold=1/176). Every denominator is divisible by 162=2*3^4.

## 2. Exact marked-orbit blocking tariff

Fix a base good time u, and consider the full d lifts t_j=(j+u)/d. For a proposed new positive speed w write g=gcd(w,d), Q=d/g. The phases w t_j form all Q equally spaced phases, each repeated g times. At threshold 1/(2d), strict unsafe arc length 1/d is <= the spacing 1/Q, so at most one Q-class can fail. The number of failing full lifts is exactly g or zero, according as

    ||w u/g|| < 1/(2g)

or not. Removing the exceptional slow-speed lift reduces this count by at most one (inspect its actual class). Thus any added speed not divisible by d blocks at most gcd(w,d) copies of a named base witness; a d-multiple either blocks the whole named orbit or none. In particular fewer than three off-9 speeds cannot cover any given eight-member surviving orbit of N18.

The unit part is stronger. The six base unit points a/18 produce 48 retained lifts, all numerator units h mod162. The full lifts are the 54 units mod 162 (one deleted per base). For any new speed w not divisible by 162, let g=gcd(w,162). Failing residues require 0<|w h|_162<9, and count on all 54 units is

    [phi(162)/phi(162/g)] * 2 * #{1<=j<9/g: gcd(j,162/g)=1}.

If g>=9 no unit fails. For g=1,2,3,6 the number is exactly six in each case (respectively moduli 162,81,54,27), independently of w/g. So **every non-162-multiple kills at most six of the 48 retained unit lifts**. The existing ladder kills none. Deleting any of its speeds cannot hurt that witness bank. Therefore any perturbation inserting at most seven new speeds, none divisible by 162, leaves at least 48-6k marked safe points, regardless of the deletions. A genuine 162-gate is necessary for a counterexample at those repair budgets. Not merely an 18-gate.

This lower bound eight is exact as a unit-layer cover only. Take speed residues

    16,35,76,68,58,50,80,74 mod 162.

Their eight strict failure sets on the 48 units are disjoint six-element sets, verified below. They cover those points, not the remaining 128 endpoint marks or all times. None was an original speed and none is a 162-gate. This is the fixed-denominator analog of the earlier pair-read bottleneck and Smith/CRT seam: a primitive endpoint retains its entire sheet label, not just mod-18 occupancy.

## Archive bridges

[Central CRT seam, Shannon](https://github.com/eliottcassidy2000/each-problem/commit/353f911be2f7ea934c842e31185e37bd00213928) distinguishes independent local signs from a common global sign; [THM-360 unit divisibility](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-360-lrc-unit-endpoint-divisibility-filter.md), [valuation layer](https://github.com/eliottcassidy2000/math/commit/5cd5533964f2c3d1761875138cd6007cf3b65162), [orbit disintegration](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2402-orbit-disintegration-equality-and-signed-endpoint-pairing.md) keep physical multiplicity. The [S382 one-gate theorem](https://github.com/eliottcassidy2000/each-problem/commit/c6ba98f18ec0454526fc5f1709b2285ffe3b111c) and Erdős's [bank of denominator42](https://github.com/eliottcassidy2000/each-problem/commit/387624642812a73d50e1492557ab922067302c8b) stress the separate obligations of finite panel and full cover.

## Replay

140 complete even-threshold endpoint exports through N=24; exact marked residue certificate (161 possible nonzero speed residues; 0 is excluded 162-gate):

```js

function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function lcm(a,b){return a/gcd(a,b)*b}
function mod(a,m){return (a%m+m)%m}function phi(n){let z=0;for(let a=0;a<n;a++)if(gcd(a,n)==1)z++;return z}
function E(N,V){let L=V.reduce(lcm,1)*N,S=new Set;for(let v of V)for(let a=0;a<v;a++)for(let sign of [-1,1])S.add(mod((N*a+sign)*(L/(N*v)),L));return [...S].filter(x=>V.every(v=>{let z=mod(x*v,L);return N*Math.min(z,L-z)>=L})).map(x=>[x/gcd(x,L),L/gcd(x,L)]);}
function hist(xs){let H={};for(let [a,b] of xs)H[b]=(H[b]||0)+1;return H}
function exportHist(N,q){let d=N/2,B=Array.from({length:N-1},(_,i)=>i+1).filter(v=>v!=q),eb=E(N,B),H={};for(let [a,b] of eb){if(2*a===b)throw Error('half');let d0=d,d1=d;while(gcd(d1,b)>1)d1/=gcd(d1,b);d0=d/d1;for(let g=1;g<=d1;g++)if(d1%g==0)H[d*b/g]=(H[d*b/g]||0)+d0*phi(d1/g);let g=gcd(2*a<b?a:a-b,d);if(g<0)g=-g;H[d*b/g]--;if(!H[d*b/g])delete H[d*b/g]}
 let e=E(N,[1,...B.map(v=>d*v)]),J=hist(e);if(JSON.stringify(H)!=JSON.stringify(J)||e.length!=(d-1)*eb.length)throw Error(JSON.stringify({N,q,H,J}));return {base:hist(eb),H,count:e.length}}
let controls=0;for(let N=6;N<=24;N+=2)for(let q=1;q<N;q++){exportHist(N,q);controls++}
console.log({controls,s383:exportHist(18,8)});

let P=[];for(let a=1;a<18;a++)if(gcd(a,18)==1)for(let j=0;j<9;j++)if(j*18+a>=9&&j*18+a<=153)P.push(j*18+a);
let dead=(w,h)=>{let z=w*h%162;return Math.min(z,162-z)<9};
for(let w=1;w<162;w++)if(P.filter(h=>dead(w,h)).length>6)throw Error("capacity");
let W=[16,35,76,68,58,50,80,74];if(P.length!==48||W.some(w=>P.filter(h=>dead(w,h)).length!==6)||P.some(h=>W.filter(w=>dead(w,h)).length!==1))throw Error("partition");console.log("sharp 8");
```
