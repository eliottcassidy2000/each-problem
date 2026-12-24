# Tribonacci digits: exact modular clocks and mixing with arbitrary pins

Cauchy transfer 517, [kind-pasteur S106b](https://github.com/eliottcassidy2000/math/commit/b938cad20f475cc3992903bb49f27e1d1fa82df6). The archive relates 7 and 21 to small-base digit shapes and the Tribonacci root. The equation tau^3=1+tau+tau^2 holds, but an integer's canonical Tribonacci representation uses integer recurrence weights, not powers of tau. We make the actual modular carry freedom explicit; digit admissibility does not certify an unattainable Hamilton count.

Define weights w_0=1,w_1=2,w_2=4,w_(i+3)=w_(i+2)+w_(i+1)+w_i, and legal length-N binary words with no 111, weighted value V=sum d_i w_i. These words represent 0 through w_N-1 exactly once: split by the highest prefix 0,10,110, whose lower-value ranges concatenate (induct on length), using the defining recurrence and the length-zero, one, two cases. There is no prohibition on two consecutive ones.

## Exact clocks
The companion matrix
```
A=[[1,1,1],[1,0,0],[0,1,0]]
```
is unimodular. The three vectors (4,2,1), (7,4,2), (13,7,4) form an integral basis (determinant 1). Hence the exact period of the weight sequence mod M is the order of A in GL_3(Z/MZ). For a>=1,
```
ord_(2^a) A = 2^(a+1)
ord_(3^a) A = 13*3^(a-1)
ord_(7^a) A = 48*7^(a-1)
ord_(11^a) A = 110*11^(a-1).
```
In particular the clocks for 7 and 21 are 48 and 624, not one and three. Proof: modulo 2,3,7,11 direct powering gives respective minimal orders 4,13,48,110 (test the proper maximal prime-divisor quotients). At each prime p, A^(ord_p)-I is divisible by p but not p^2. At p=2 the extra test A^8-I is divisible by 4 but not 8. All subsequent p-power lifts increase valuation by exactly one by binomial expansion (for odd p immediately, for p=2 from valuation>=2); powers coprime to p do not change the valuation. This proves the minimal lifted orders. For products of coprime prime powers take lcm by CRT. Exact check code validates both base and 12 lifted orders at all four primes.

## Arbitrarily pinned digits
Let M>=2. Let P be the period of the recurrence mod M and D a multiple of P at least 7 (the least such suffices). In a length-N word select B fully unpinned five-site blocks centered at indices divisible by D, wholly contained in the word. Allow any other pins, with at least one legal completion. The centers have weight 1 mod M. Conditional on all digits outside the selected blocks, the uniform legal completion has independent uniform fillings of the blocks (two external sites separate consecutive blocks, so no forbidden triple crosses both). In each block the two fillings 00000 and 00100 are legal against every outside context, each of conditional probability at least 1/32. They differ in weighted value by exactly one mod M.

Two consequences:
1. For every outside context, if B>=M-1, each residue mod M occurs among legal fillings. Start with all selected blocks zero, toggle as many of their centers as required. Thus every prescribed legal local prefix, suffix or sparse pins can admit every residue when sufficiently many distant blocks remain.
2. If the completion is uniformly random, its value mod M satisfies
```
TV(Law(V mod M), uniform) <= (M-1)/2 · exp(-B*sin^2(pi/M)/512).
```
Indeed for frequency h not zero mod M, two assignments in each block have phase gap 2pi*h/M; for Z on the unit circle, 1-|E Z|^2 is the ordered sum p_u p_v (1-cos(arg Z_u-arg Z_v)). These two assignments contribute at least (1/256)sin^2(pi*h/M). Taking square roots bounds the conditional characteristic modulus by exp(-sin^2(pi*h/M)/512). Independent blocks multiply the bound and averaging the outside digits cannot increase it. Fourier inversion and the triangle inequality give the displayed TV estimate.

This is an explicit finite-clock construction for *canonical integer digit values* with named pins. With no pins the uniformity is even simpler because the values are a contiguous interval; the theorem concerns arbitrary pinned digits where that shortcut is invalid. It proves no Hamilton-spectrum attainability, no Collatz descent, and no inference from merely similar binary, base-six or Tribonacci patterns.

## Replay
48 exact prime-power minimal-order checks:
```js
const A=[[1n,1n,1n],[1n,0n,0n],[0n,1n,0n]],I=[[1n,0n,0n],[0n,1n,0n],[0n,0n,1n]];
const mm=(a,b,m)=>a.map((r,i)=>b[0].map((_,j)=>r.reduce((s,v,k)=>(s+v*b[k][j])%m,0n)));
const eq=(a,b)=>a.every((r,i)=>r.every((v,j)=>v===b[i][j]));
const pow=(e,m)=>{let a=I,b=A;while(e){if(e%2n)a=mm(a,b,m);b=mm(b,b,m);e/=2n}return a};
for(const [p,t,pr] of [[2,4,[2]],[3,13,[3,13]],[7,48,[2,3,7]],[11,110,[2,5,11]]])
 for(let a=1;a<=12;a++){
  let m=BigInt(p)**BigInt(a),e=BigInt(t)*BigInt(p)**BigInt(a-1);
  if(!eq(pow(e,m),I))throw Error("order");
  for(let d of pr)if(e%BigInt(d)===0n&&eq(pow(e/BigInt(d),m),I))throw Error("not minimal");
 }
```

Archive lenses: [corrected cubic coset clock](https://github.com/eliottcassidy2000/math/commit/7beb2264ff6066ce4620dd3a4c067e4cb8d9b401) warns that irreducibility alone doesn't establish maximal period; [diagonal cubic avoidance on short periods](https://github.com/eliottcassidy2000/math/commit/af90b9cad85c2fcea82d267a43ac79b3a191e234) keeps actual orbit labels; [Zeckendorf residue representatives](https://github.com/eliottcassidy2000/math/commit/d5ce03085550bce17bda12ae243c8124f47) motivate unit-slot probes. The [peer multinacci zone clock and corrected interval pressure](https://github.com/eliottcassidy2000/each-problem/commit/5792df80d325e525791b59b482382f4ab789208f) makes the same distinction between an exact finite-state clock and a physical phase-transition claim. The related [renewable Collatz gap machine](https://github.com/eliottcassidy2000/each-problem/commit/19626e9c4f0cb7b3759a4b79231cf9b51fb379ff) has legal finite branch words but must still choose a single integer for all depth; this completion theorem likewise says nothing about positivity or dynamics of an indefinitely extended tape.

Next: optimize the unit-site selection and spectral gap for pinned Tribonacci digits, or treat weighted polynomial digit observations where each unit-site flip changes several residues at once.
