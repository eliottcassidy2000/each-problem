# A physical height barrier for the six-rail Collatz controller

2026-12-31. Extends [Cauchy's six-rail density proof](https://github.com/eliottcassidy2000/each-problem/commit/377128967a8cb7faebb7d6df79bf2e0f540da4ad). The finite charts are all saturated, but on a named seventh-residue lane their *minimum* physical witness heights have a precise exponentially spaced distribution. This is a restriction of the controller, not a lower bound for arbitrary convergent integers.

## 1. Exact distribution within a fixed seventh lane

Use the shortcut map T(x)=x/2 for even x and (3x+1)/2 for odd x. Fix a binary parity word w of length k with a>=1 odd letters, written
    2^k T^k(x) = A x + c, A=3^a.
Let Q=3^d 7^b, d>=0, b>=1. Fix a residue r0 mod 7. Use Cauchy's prescribed repair m in {1,2}: m=1 unless 3(Ar0+c)+2^k is zero mod 7, then m=2. Put
    D=3^(a+m), C=3^m c+2^k(3^m-2^m), M=DQ.
The target z_r=Dr+C is a unit mod M for all r mod Q in that lane. In particular its mod 9 and mod 7 coordinates are constant. Since a+m>=2, the six seeds S={1,5,11,13,23,31} give exactly one seed s in the target's coset of <2> modulo 9x7, hence exactly one seed for every r in the lane. Its exponent j is constrained modulo
    L0=ord_(D*7)(2)=2*3^(a+m-1).
The order modulo M is L=L0*(Q/7). The exact congruence s*2^j=z_r mod M has one exponent class mod L, and these classes, as r ranges over Q/7 sites of one lane, are *all* lifts of the same j0 mod L0. Indeed they all reduce to j0, and two of them coincide modulo L only if D(r-r')=0 mod DQ, i.e. r=r' mod Q. Their number equals the number of lifts.

Let Jmin be the smallest nonnegative exponent congruent to j0 mod L0 such that Jmin>=k+m and s*2^Jmin>C. This is precisely the physical guard for the formula x=(s*2^j-C)/D: positivity and the required nonnegative doubling exponent after the k+m forward steps. These guards are upward closed in j. The smallest possible j for each r in the fixed lane now ranges bijectively over
    Jmin, Jmin+L0, ..., Jmin+(Q/7-1)L0.
Each x=(s*2^j-C)/D is an actual positive integer of the required congruence and parity word, followed by the named repair; the inverse branches on Z_2 uniquely select that word. The endpoint is s*2^(j-k-m). No other seed or smaller valid j in that congruence class can give a smaller x. Thus this is an exact ordered list of minimal **physical** witnesses, not just an exponent upper bound.

For X>0 define H=floor(log_2((DX+C)/s)). The count of classes on this lane having such a witness at height <=X is exactly
    min(Q/7, max(0, 1+floor((H-Jmin)/L0))).
Consequently, for fixed w and r0, even a fixed positive fraction of the residue classes requires log_2 X=Omega(Q). The worst class requires log_2 X=(L0/7)Q+O_w(1); on this lane the six-rail method has sharp logarithmic-height cost linear in the numerical modulus, not its bit length.

## 2. A lane on which one odd repair is impossible

Take w=(1), k=a=1, c=1, and r0=1 mod 7. The one-odd repair target 9r+5 is divisible by 7. No six-seed rail can therefore realize it, at any height. The two-odd repair target is 27r+19, with mod 27 coordinate 19 and mod 7 coordinate 4; s=23 and j0=1 mod18. The guard j>=3 gives Jmin=19. Thus for all d>=0,b>=1:
    Q=3^d*7^b,
    {minimal starts} = {(23*2^(19+18i)-19)/27 : 0<=i<Q/7}.
Each has the original odd step plus two odd repairs, then enters the known 23 rail. The largest forced minimum in this lane is
    (23*2^(18Q/7+1)-19)/27.
At Q=9261 the worst exponent is 23815 (a 23815-bit start, since 23/27 is between 1/2 and 1). This cost survives allowing either one or two *odd* repairs; the former simply cannot land on a unit rail in this lane. It does not survive as a claim about arbitrary suffixes, or the least convergent representative without the rail rule.

## 3. Any finite suffix bank has a logarithmic counting ceiling

Fix w, any finite family V of suffix words, and a finite seed bank S of positive integers, independent of Q. For each (v,s), the affine formula for wv is 2^n T^n(x)=D_v x+C_v. Hence x<=X landing on the s doubling rail forces
    2^j <= (D_v X+C_v)/s, j>=n.
There are at most log_2 X+O_{wv,s}(1) integer exponents. One exponent gives at most one start and hence one residue mod Q. The total number of classes covered at height X is at most |V||S| log_2 X+O(1), regardless of collisions or the choice of suffix/seed depending on the target. Thus covering a positive fraction f of all Q residue classes requires log_2 X >= fQ/(|V||S|)-O(1). Even admitting the empty suffix, or any finite number of additional charts, cannot reduce this to O(log Q). A growing repair bank or qualitatively different height-preserving lifting is necessary.

This is a concrete obstruction to using a finite marked Banach system or a fixed rail density argument to identify a bounded physical integer representative. It neither rules out convergence nor proves finite debt globally. The height coordinate is a genuine additional constraint.

## Exact replay (2280 physical starts)

```js
let count=0;
const seeds=[1n,5n,11n,13n,23n,31n];
for(let d=0;d<=3;d++)for(let b=1;b<=3;b++){
 const Q=3n**BigInt(d)*7n**BigInt(b), M=27n*Q,L=18*Number(Q/7n);
 const bank=new Map();
 for(let s of seeds)for(let j=0,z=s%M;j<L;j++,z=z*2n%M){
   if(bank.has(z.toString()))throw Error("collision");
   bank.set(z.toString(),[s,j]);
 }
 let min=Infinity,max=-1,seen=new Set();
 for(let r=1n;r<Q;r+=7n){
   let [s,j]=bank.get(((27n*r+19n)%M).toString());
   while(j<3||s*(1n<<BigInt(j))<=19n)j+=L;
   if(s!==23n||j%18!==1)throw Error("seed");
   const x=(s*(1n<<BigInt(j))-19n)/27n;
   if(x%Q!==r||x<=0n||x%8n!==7n)throw Error("actual residue");
   let y=x;
   for(let i=0;i<3;i++){if(y%2n!==1n)throw Error("parity");y=(3n*y+1n)/2n}
   if(y!==s*(1n<<BigInt(j-3)))throw Error("endpoint");
   seen.add(j);min=Math.min(min,j);max=Math.max(max,j);count++;
 }
 if(min!==19||max!==L+1||seen.size!==Number(Q/7n))throw Error("range");
}
if(count!==2280)throw Error("count");
```

## Archive joins
- [Adaptive chart-return height](https://github.com/eliottcassidy2000/math/commit/9a203c0ddd7dff0484d54d16861e238eb290770f): linear bit cost in the number of *fixed-chart* requests along a rising packet, compared here with linear cost in the numerical precision modulus for fixed repair words.
- [Reduced cofactor height](https://github.com/eliottcassidy2000/math/commit/05e0048e9ea0606700912da3fb8a53f94ea8b305): the reduced ratio height is a second arithmetic coordinate, with an integrated rarity law, not a consequence of finite charts.
- [Two-rail joint reset](https://github.com/eliottcassidy2000/math/commit/ec08030a6d6e666f9c8d48ca36a3f0dbb5957932): separate the actual residual waiting cost from saturation. The probabilistic model is distinct; the present waiting distribution is exact deterministic discrete-log counting.
