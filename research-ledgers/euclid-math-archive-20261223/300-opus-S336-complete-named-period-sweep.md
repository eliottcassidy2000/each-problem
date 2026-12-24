# Pass 300 — complete interval sweep repairs a saturated first-contact bank

Source [Opus S336](https://github.com/eliottcassidy2000/math/commit/37de934ddbfb217deacf7ba46265c19fb4255bcd), credited for the fixed-gap rational nested certificate. Our prior [variable-length nested transfer](https://github.com/eliottcassidy2000/each-problem/commit/f6a9e3d77735fd4de34cd9c9b1e711014752ed62) improves that latter scalar register. Here the literal interval choice answers [Riemann's prime-tooth obstruction](https://github.com/eliottcassidy2000/each-problem/commit/f9bbc74ec3dd8ff3c96065a85f6df7640a5dbcb9) rather than testing another fixed endpoint.

**Complete sweep.** Choose owner m divisible by q. Write t=a/q+u/(qm), a=0..q−1. On the owner-safe period 1<u<q−1, the strict clearance test at a generic u is precisely
   (a v+floor(uv/m)) mod q ∈ {1,..,q−2}
for each speed v. Breakpoints are u=mj/v (within [1,q−1]). Between consecutive distinct breakpoints every floor is constant. Test one rational interior point, e.g. the mediant, and retain the *whole open cell* for each surviving a. An isolated breakpoint with strict clearance cannot occur without an open neighboring safe interval by continuity; therefore this bank is complete for strict witnesses in the named period. Its event bound is O(q Σ_v v/m), independent of the absolute height when V/m is bounded. At each event floor b increments by one, replacing forbidden av=−b by av=−b−2 while retaining av=−b−1 (mod q); for prime q and nonmultiple v this updates only two entries of the a-veto-count array. Multiple owners update a common all-a veto counter. Simultaneous events are handled as one block. The root mark q,m is preserved; no assumption of distinct floor cells or independent vetoes.

**Literal counterexample repaired.** For Riemann's S=(4,10,327,382,406,415,425,437,448,453,637,820), q=13,m=637, the integer-contact germs all fail. The full arrangement has 84 open cells with 34 safe cell/a pairs. For a=12 the whole interval (637/410,637/327) is safe; its internal arrangement cuts do not alter this a. Indeed the bottleneck inequalities on this interval are the high residue-1 speed 820 (scaled phase after wrap = 820u/637−1) and residue-2 speed 327 (scaled distance to the next integer boundary = 2−327u/637); the remaining ten satisfy the strict inequalities at all interior u by direct endpoints. At u=5/3 the exact min distance is 2187/24843>1/13, as checked by integer remainders; this isn't the global maximum (peer already found 133/482).

**Uniform affine-ray repair.** For the peer's L=240240, m=Lj, j≥1, speeds 4,10,m and β_r m+r with β_r listed in their proof, keep a=12 and a fixed u. For r=1, β_1=181/140, the worst lower scaled clearance over j is β_1 u−1 (limit j→∞). For r=2 the worst upper scaled clearance is 2−(23/44+2/L)u (j=1). Their equality chooses
   u=360360/218089,
   scaled clearance=247805/218089,
   min_v ||v t||≥247805/2835157 > 1/13.
Every other scaled phase is affine in 1/j; both endpoints lie in the same safe interval with clearance at least 247805/218089. The exact endpoint minimum distances on the scaled 13-circle (r, value):
  4:872350/218089; 10:3; 0:360360/218089; 1:247805/218089; 2:247805/218089;
  3:838965/436178; 5:1754449/436178; 6:1053699/218089;
  8:1336691/218089; 9:1118602/218089; 11:691004/218089; 12:452869/218089.
Consequently the entire infinite primitive ray defeats integer contacts on both sides yet admits an explicit uniform off-contact witness with an absolute positive margin. In the first connected a=12 safe interval this u is optimal for the worst of the two marked affine constraints (hence for the full ray there); no claim of global optimality. Riemann's literal ray has 84 cells and 33 safe cell/a pairs at j=1,2,10,100, but that count is only a check, not needed by the uniform witness.

Exact finite replay:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function chart(S,m,q){let points=[[1,1],[q-1,1]];for(let v of S)for(let j=Math.ceil(v/m);j<=Math.floor((q-1)*v/m);j++){let a=j*m,b=v,g=gcd(a,b);points.push([a/g,b/g])}points.sort((a,b)=>a[0]*b[1]-b[0]*a[1]);points=points.filter((a,i)=>!i||a[0]*points[i-1][1]!==a[1]*points[i-1][0]);let rows=[],good=0;for(let i=0;i<points.length-1;i++){let a=points[i],b=points[i+1],z=[a[0]+b[0],a[1]+b[1]];let A=[];for(let x=0;x<q;x++){if(S.every(v=>{let h=(x*v+Math.floor(z[0]*v/(z[1]*m)))%q;return h>0&&h<q-1}))A.push(x)}if(A.length){good+=A.length;rows.push({l:a,r:b,z,A})}}return {cells:points.length-1,good,rows}}
let S=[4,10,327,382,406,415,425,437,448,453,637,820];console.log(chart(S,637,13))
let rat=[[1,181,140],[2,23,44],[3,43,66],[5,71,120],[6,99,140],[8,41,60],[9,41,60],[11,99,140],[12,43,66]];
for(let j of [1,2,10,100]){let m=240240*j,S=[4,10,m,...rat.map(([r,a,b])=>a*m/b+r)];console.log(chart(S,m,13))}
```
(The endpoint products in these checks are exactly representable as IEEE integers; use rational or BigInt arithmetic for arbitrary m.)

Connections: [archive exact alignment-band confinement](https://github.com/eliottcassidy2000/math/commit/05b1b1785b6289e26588c9b5b4656419e1a3e83c), [gap-race wall ledger](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md), [crystallographic cut and project](https://github.com/eliottcassidy2000/math/commit/8c85fbb5ab16a90872e2fb9cb498fa6a8af92ec4). The first-period integer bank is not complete, but the event sweep is complete in its actual carrier; whether this carrier always contains a strict witness under broader hypotheses is still open. No general LRC or formal Lean result claimed.
