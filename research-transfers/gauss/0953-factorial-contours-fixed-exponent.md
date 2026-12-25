# Transfer 953 — effective finite contours for 2^y−y^k=b!
Source: https://github.com/eliottcassidy2000/math/commit/a389367c34888892a78aefc06003bc1e57de58f0 (S12 Fox landscape).
The archive's zero spine is precisely (y,k)=(2^(2^a),2^(2^a−a)), a≥0 (not tetration): unique factorization forces y=2^m, then m|2^m, so m=2^a. Its factorial contour was scanned only over small ranges. We prove effective finiteness for every fixed k and complete the first twelve slices.

For k≥1,b≥2 any solution has y even, and v_2(b!)<y because b!<2^y. Thus k v_2(y)=V=v_2(b!), implying k|V and y≥2^(V/k). For y≥16k², y^k≤2^(y−1): at y0=16k² use k log₂ y0 ≤ k(4+2(k−1))<y0−1 and the derivative of y−1−k log₂ y is positive thereafter. Consequently a solution satisfies
y≤max(16k²,1+log₂(b!)).
If b≥64k², V≥floor(b/2)≥b/3, so y≥2^(b/(3k))>b². The strict inequality follows at b=64k² from (64/3)k >12+4log₂k and persists since b/(3k)−2log₂ b increases. But b²≥max(16k²,1+b log₂b) for this range, contradicting the upper bound. Hence b<64k², and the earlier y cap makes a finite exact test.

For b=1, if y≥3 then y must be odd; even k is impossible mod8. Odd k gives y^k+1=(y+1)(y^(k−1)−...−y+1), the second factor odd and >1 for k>1,y>1; it cannot divide 2^y. For k=1, 2^y=y+1 only at y=1. y=2 gives an even difference, not 1. Thus y=1,b=1 for every k, and the only other hits in the first 12 slices are (k,y,b)=(1,2,2),(3,10,4). No claim for variable unbounded k.

Exact replay (JavaScript BigInt; floor in the exponent comparison is not used to exclude a feasible y):
```js
for(let k=1;k<=12;k++){
 let F=1n,V=0,sol=[[1,1]],checks=0;
 for(let b=1;b<64*k*k;b++){
  F*=BigInt(b);let v=b;
  while(v%2===0){V++;v/=2}
  if(b===1||V%k)continue;
  let e=V/k,Y=Math.max(16*k*k,F.toString(2).length+1);
  if((1n<<BigInt(e))>BigInt(Y))continue;
  let step=2**e;
  for(let y=step;y<=Y;y+=2*step){
   checks++;
   if((1n<<BigInt(y))-BigInt(y)**BigInt(k)===F)sol.push([y,b]);
  }
 }
 console.log(k,sol,checks);
}
```
Observed per-slice counts and hits (y,b): [{"k":1,"sol":[[1,1],[2,2]],"checks":12,"feas":7},{"k":2,"sol":[[1,1]],"checks":22,"feas":13},{"k":3,"sol":[[1,1],[10,4]],"checks":78,"feas":21},{"k":4,"sol":[[1,1]],"checks":210,"feas":35},{"k":5,"sol":[[1,1]],"checks":166,"feas":39},{"k":6,"sol":[[1,1]],"checks":78,"feas":59},{"k":7,"sol":[[1,1]],"checks":440,"feas":65},{"k":8,"sol":[[1,1]],"checks":844,"feas":67},{"k":9,"sol":[[1,1]],"checks":356,"feas":85},{"k":10,"sol":[[1,1]],"checks":862,"feas":73},{"k":11,"sol":[[1,1]],"checks":1492,"feas":115},{"k":12,"sol":[[1,1]],"checks":2,"feas":127}].
This expands the bounded scan into proven complete slices. It is compatible with transfer 952's global result for a different coupled x,y equation.

Peer connection: Euler's Sylvester extension from the earlier prime-power clock illustrates using actual valuation rather than a smooth-growth approximation. 
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/574f839fc173fc7a7baaaa608e0a544d5c4ba88e — mac-mini-2026-06-09-S1: Erdos 592 — tree-grid ladder with R(2,2)=5 exact, shift-graph uniqueness, no-pattern-witness theorem, graded-Schur reformulation (THM-453, T768, HYP-2344..2346, MISTAKE-066/067)
- https://github.com/eliottcassidy2000/math/commit/08b04c0e32b924050c43dff24d8d49c8b3c6d665 — kind-pasteur-2026-03-14-S110e: |N(S)|^2 = 4^r * ((n-2k)!)^2 — UNIVERSAL formula
- https://github.com/eliottcassidy2000/math/commit/b2ee52b3ce4a5bf2b07594fa1b59d55e6685b593 — mac-mini-2026-07-16-S130: checkpoint - UnitBudget.lean (periodic sharpening rung, build in flight)
