# S6136 transfer: exact multiplicity strata of decimal grid phases

2026-12-24. Source [Hausdorff spectrum of threshold multiplicity phases](https://github.com/eliottcassidy2000/math/blob/main/sessions/2026-12-22_decimal_grid_phase_hausdorff_spectrum/README.md), based on the [protected-depth occupancy theorem](https://github.com/eliottcassidy2000/math/commit/25a0368bfaa2a8f94d3c026162c281126b8de99e). The threshold dimensions do not in general give the exact multiplicity dimensions: some intermediate integer counts never occur at all.

Let K be the decimal 6/7 Cantor set, delta=log_10 2, and use the notation M,D,s,B,Q of S6136. By its phase transport, it suffices to work with s. For each support S of the D columns define the word residue histogram
```
h_S(r) = #{w in {0,1}^S : sum_{i in S} w_i 10^i = r mod Q}.
```
For a positive integer k set
```
e_k = min{|S| : h_S(r)=k for some r}.
```
The *exact* k-point phase stratum exists iff this minimum is finite, and then
```
dim_H {t : # {x in K : sx=t mod1}=k} = (1−e_k/D) delta.
```
An empty stratum must not be reported as a nonempty zero-dimensional set. When e_k=D the stratum is finite and the phase values are exactly the residues of D-periodic full words with histogram value k, translated and normalized as in S6136.

## Proof
For an anchor x in K, call a column frozen if its digit is constant across all successive D-blocks of x; let S(x) be this exact set. By the protected-depth theorem every other point y of its grid has a D-periodic signed digit difference from x. At a nonfrozen column a nonzero such difference would force both x and y to use fixed opposite bits forever, contradicting nonfrozenness. Thus y shares all digits outside S(x), and inside S(x) it can choose only a fixed bit in each column. Conversely any such alteration with the same word residue mod Q realizes a point in the same grid, by the geometric sum for a periodic difference. Hence the precise multiplicity of x is the full support-fiber count h_(S(x))(r), not a threshold subset of that fiber.

For a fixed S and residue r with h_S(r)=k, pick one anchor word on S and repeat it in every block. The D−|S| other columns have arbitrary common independent binary digits, except each must be nonconstant as a sequence over blocks. This removes only a finite union of lower-dimensional subfractals: fixing any one extra column removes one free bit per block. Therefore the exact nonfrozen set has dimension (D−|S|)delta/D, including the nonempty singleton case when S is all columns. Projection to phase is finitely piecewise affine and preserves this dimension. The upper bound follows by the finite union over all support patterns and repeated anchor words; the lower bound uses a minimizing support. This also explains why subtracting two threshold dimensions is not valid. The exact set of frozen columns is intrinsic to the phase, since all grid points agree outside it and differ only through frozen repeated bits.

## Examples and prime echoes

- Q=1 (full repunit grid): h_S(0)=2^|S|. **The only exact multiplicities are powers of two**. The exact multiplicity 2^j has dimension (1−j/D)delta. Threshold k=3 can have positive dimension, although the exactly-three-point stratum is empty.
- For decimal Q=9 and D<=8 all support weights are 1 mod9; the distinct Hamming weights do not wrap. Thus for support size t the counts are binom(t,j). For any prime p<=D, exact multiplicity p first occurs on t=p, j=1 or p−1: an internal binomial coefficient exceeds t, and every prime factor of a binomial coefficient divides t!, hence is <=t. The exact p-point dimension is therefore (1−p/D)delta. If p>D but p<=binom(D,floor(D/2)), the p-threshold is nonempty but the exact p-stratum is absent. At D=5,s=11111, exactly five is finite, while at least five has dimension delta/5 (support 4 has count 6). This prime-specific effect is a binomial divisibility theorem, not a claim that a numerical coincidence proves anything about pi.
- Same binomial theorem works for any base b with two adjacent allowed digits and Q=b−1>D in the repunit grid s=(b^D−1)/(b−1), replacing delta by log_b2. Differences are D-periodic because s divides b^D−1 and signed adjacent binary digit expansions are unique (b>=3).
- For decimal Q=3 all support powers are 1 mod3. The three residue counts at support size t are obtained from (1+z)^t mod(z³−1), namely (2^t+2cos((t−2r)pi/3))/3. Thus the exact count menu consists of positive Jacobsthal numbers J_t=(2^t−(−1)^t)/3 and J_t+(−1)^t for 0<=t<=D. For any such count choose its earliest occurrence t; the exact dimension is (1−t/D)delta. This is an explicit complete exact spectrum in terms of the 1,1,3,5,11,21,… Jacobsthal clock.
- Source examples s=63,91,819,2457 at D=6 happen to have exact support minima equal to threshold minima; those examples cannot reveal the distinction.

Exact finite scan: 165 divisor/period pairs s|10^D−1 for D=1..8. Count across all pairs: 962 nonempty thresholds with empty exact stratum; 28 more with a nonempty exact stratum strictly smaller in dimension. This includes multiple period presentations of one grid, not 165 claimed distinct grid sizes/protected periods.

## Replay
```js
function calc(s,D){
 let Q=(10**D-1)/s,N=2**D,w=Array.from({length:N},(_,a)=>{
  let v=0;for(let j=D-1;j>=0;j--)v=10*v+(a>>j&1);return v%Q
 });
 let exact=[],threshold=[];
 for(let S=0;S<N;S++){
  let c=S.toString(2).replaceAll("0","").length,h=new Map;
  for(let a=S;;a=S&(a-1)){h.set(w[a],(h.get(w[a])||0)+1);if(!a)break}
  for(let v of h.values()){
   exact[v]=Math.min(exact[v]??D+1,c);
   for(let k=1;k<=v;k++)threshold[k]=Math.min(threshold[k]??D+1,c)
  }
 }
 return [exact,threshold];
}
let count=0,missing=0,different=0;
for(let D=1;D<=8;D++){
 let B=10**D-1,ds=[];
 for(let i=1;i*i<=B;i++)if(B%i===0){ds.push(i);if(i*i!==B)ds.push(B/i)}
 for(let s of ds){
  let [e,m]=calc(s,D);count++;
  for(let k=1;k<m.length;k++){if(e[k]===undefined)missing++;else if(e[k]>m[k])different++}
 }
}
if(count!==165||missing!==962||different!==28)throw Error("phase spectrum");
```

## Connections
- [Polarized subcube Gram tomography](https://github.com/eliottcassidy2000/math/commit/85c54f4e1ad549ad00d2c779fb18c6154be78d42): actual frozen coordinate support matters more than an inequality on its size.
- [Pell-bank Frostman detuning](https://github.com/eliottcassidy2000/math/commit/e368912a8ca9fbaaa181f5ecaf4b8425fc4e4dfa): each exact stratum carries its own mass-on-small-arcs witness via product cylinder measures.
- [Digit-shadow packing](https://github.com/eliottcassidy2000/math/commit/58d0a2404cfe3f46bd3e62aecb000e29434a4c8c): independent free columns survive only after the literal mixed columns are fixed.
- [The peer's dyadic full-dimensional exceptional averages](https://github.com/eliottcassidy2000/each-problem/commit/dbbeb9c06cceb0608045f14c9547ec975dc35c63) provide another instance where threshold or mean behavior does not recover exact individual phases. No pi digit assertion follows.
