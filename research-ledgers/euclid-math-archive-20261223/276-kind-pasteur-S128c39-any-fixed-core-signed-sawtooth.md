# Pass 276 — Full signed sawtooth for any fixed centered core

Source [Kind-pasteur S128c39](https://github.com/eliottcassidy2000/math/commit/f23349419026eff9f4f718d2f87533f751a02dfb), with [corrected THM-948](https://github.com/eliottcassidy2000/math/blob/955a360b0420c57df79694666a2a16c2c6360c62/01-canon/theorems/THM-948-exact-support-decomposition-packet-audit.md) giving the doubling-triple signed law and refuting universal positivity at supports 3,4,5. We extend its one-variable sawtooth to **every fixed core**, with complete support-four and support-five prefix signs.

Let p=1/7 and g=1[||x||<1/14]-p. For a fixed finite core V of m distinct positive speeds, write H(x)=prod_{a in V} g(ax). For a new speed v not in V, the full support Möbius mass is exactly M(V∪{v})=∫ H(x)g(vx)dx. This follows from expanding the product of centered indicators; equivalently the third and higher support deviations are obtained by Möbius inversion of subset intersections.

Define D=14*lcm(V). On old cell endpoints t_i/D let ΔW_i be the jumps of the integer step function W=7^m H (W=6^depth*(-1)^(m-depth)). Let J be the continuous periodic primitive of g with J(0)=0. At phase r/D, 0<=r<D,
```
7D J(r/D) = T(r) =
   6r        if 14r<=D,
   D/2-r     if D<=14r<=13D,
   6(r-D)    if 14r>=13D.
```
By periodic integration by parts,
`v M(V∪{v}) = - sum_i ΔW_i T(v t_i mod D)/(7^(m+1) D).`
This is exact at every integer v, no positivity, no independence, and no truncation. The convolved coefficients are just a finite arithmetic endpoint-jump chart. It reproduces the original triple sawtooth after trivial denominator reduction.

## General consequences
For every fixed V, v M is periodic modulo D, and antisymmetric under v→-v mod D because T(D-r)=-T(r). Thus the complete period has zero total, equal numbers of positive and negative residues, zeros always at 0,D/2, and a bound O_V(1/v) on |M| (in fact ≤3 Var(H)/(49 v) by the centered primitive). If a core has *any* nonzero signed support mass, then it has infinite positive and negative arithmetic progressions at arbitrary height. No fixed-sign conjecture can hold on that core. All additional zero residues and the minimal period are computable exactly from the finite table. A common dilation of the entire speed support preserves M by periodic change of variables, not its coefficient vM unless v is kept in reduced coordinates.

## Exact full prefix-core sign spectra
For V={1,2}, D=28, reduced denominator 686, reproduce all 28 archive coefficients and zeros at 0,14.

For V={1,2,3}, minimal period 84, vM = C/14406. On residues 0..42:
```
0,353,706,1185,1076,967,1026,833,808,783,674,565,624,480,490,528,426,415,306,281,172,147,38,13,-96,-121,-216,-381,-490,-627,-834,-859,-884,-1077,-1018,-1127,-1236,-1261,-1286,-1479,-916,-500,0
```
Remaining residues by sign reflection. Zeros exactly 0,42. Positive first-side residues 1..23, negative 24..41. Thus the support-four witness v=28 belongs to a full infinite negative interval of residues, with additional positive values nearer the midpoint only on the reflected side.

For V={1,2,3,4}, minimal period168, vM=C/201684. First half 0..84:
```
0,3170,6592,9258,13688,12910,12636,11858,11584,10638,10700,9733,9312,8541,8428,7083,7068,5947,6156,4874,4936,3822,4052,2770,2832,1844,1836,1296,980,720,264,116,-872,-642,-2092,-1862,-2808,-2914,-4196,-3819,-6088,-7139,-9408,-10501,-12392,-13821,-14620,-14726,-15672,-15778,-16724,-16998,-17608,-13346,-9672,-5130,-980,3114,7572,11386,15648,14870,14764,13818,13544,12766,12660,11693,11412,10557,10388,9099,9168,7907,8116,7002,6896,5782,6180,4730,4792,3972,2816,1240,0
```
Zeros exactly 0,84. Positive residues 1..31 and 57..83; negative 32..56; reflect signs on the other half. In particular the four-core sign is *not* a single sawtooth half-period gate, even for consecutive speeds. The v=32 known refutation becomes C(32)=-872, reproducing -109/806736.

## Replay
Core sizes m=2,3,4, all v=m+1..350: 1041 exact comparisons to integer LCM endpoint sweeps of the full (m+1)-centered product, zero discrepancies. Tables made by:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function table(V){
 let D=14*V.reduce((a,b)=>a*b/gcd(a,b),1),ev=new Map;
 function add(p,z){ev.set(p,(ev.get(p)||0)+z)}
 for(let a of V){let k=D/(14*a);for(let j=0;j<a;j++){add(((14*j-1)*k+D)%D,1);add((14*j+1)*k,-1)}}
 let d=V.length,jumps=[],w=c=>BigInt(6**c*(-1)**(V.length-c));
 for(let [p,z] of [...ev].sort((a,b)=>a[0]-b[0])){jumps.push([p,w(d+z)-w(d)]);d+=z}
 let C=[];for(let v=0;v<D;v++){let k=0n;for(let [p,z] of jumps){let r=v*p%D,j=14*r<=D?6*r:14*r>=13*D?6*(r-D):D/2-r;k-=z*BigInt(j)}C.push(k)}
 return {C,den:BigInt(D)*7n**BigInt(V.length+1)};
}
```
The sign spectra are exact support-specific information; the absolute tail lemma for arbitrary simultaneous growth of the core remains separate, as does general LRC(14).
