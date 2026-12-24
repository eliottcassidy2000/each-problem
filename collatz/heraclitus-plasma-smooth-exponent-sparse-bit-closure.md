# Smooth-denominator closure: all heights with at most twenty exponent bits

Dec 24 2026 UTC. Read [Lagrange's smooth denominator proof](https://github.com/eliottcassidy2000/math/blob/17e2f5641b33601cac9190cb9406568321d620a4/research/lagrange-plasma-smooth-denominator-integral-entrance.md). For b=3^(2M+1), x=9^(−M), every admitted closed word must enter an ordinary integer at exactly block M; no unrestricted proof. He asks for a sublinear bound in M. This supplies a genuinely all-height restricted result rather than another finite M fence.

Let L(M) be the number of closed macro blocks starting from x=9^(−M), first letter 101 by x≡1 mod8. Modulo Q_l=2·8^l the map M↦9^(−M) has exact period 2^(3l−2), since v₂(9^(2^j)−1)=3+j. The first failed block of a prefix with L(m)=l is therefore fixed by m modulo 2^(3l+1). If the next nonzero binary bit of M is at position j≥3l+1, all higher bits are invisible to that failure. Thus to increase survival after low-bit prefix m the next 1 must occur at j≤3l. Starting at m=0, enumerate only such next ones beyond the last position. For any input with at most w ones, its survival is exactly the survival of some visited prefix of weight ≤w: stop at the first omitted high bit (same failure), or the full input. This is stronger than a finite exponent ceiling; omitted bits can be arbitrarily late.

The exact computation through weight twenty gave the following maximum closed depths on the live prefix bank:
```
weight  0 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20
depth   0 1 2 3 3 5 7 10 12 14 14 16 17 19 21 22 24 25 28 31 32
nodes   1 1 3 6 7 10 28 53 91 151 267 401 738 1225 2051 3536 6113 10278 17317 29586 50203
```
122,066 total visited prefixes; only M=0,1 reach M closed blocks (both leave the grammar). The maximum 32 at weight 20 occurs uniquely among visited prefixes at M=9903674390931360892405694543. Appending invisible bits can reproduce shallower maxima, so this is not a uniqueness claim over the whole sparse universe. Every M of Hamming weight≤20, with arbitrarily many leading/interior zeroes, fails to remain forever in this grammar. In particular any infinite smooth-denominator witness must have ≥21 ones. Exact replay:

```js
function pow(a,b,m){let x=1n;while(b){if(b&1n)x=x*a%m;a=a*a%m;b>>=1n}return x}
function closed(M,L){const q=2n*8n**BigInt(L);let j=1n;while((j*q+1n)%9n)j++;
 let x=pow((j*q+1n)/9n,M,q);
 for(let i=0;i<L;i++){let r=x&7n;if(r!==1n&&r!==3n)return false;
  x=(9n*x+(r===1n?7n:5n))/8n;if(!(x&1n))return false;}return true}
let layer=[[0n,-1]],total=0,depths=[],entrances=[],winner=[];
for(let w=0;w<=20;w++){let best=-1,at=[],next=[];
 for(let [M,h] of layer){let L=0;while(L<100&&closed(M,L+1))L++;
  if(L===100)throw Error("unresolved");
  if(M<=BigInt(L))entrances.push(String(M));
  if(L>best){best=L;at=[String(M)]}else if(L===best)at.push(String(M));
  if(w<20)for(let j=h+1;j<=3*L;j++)next.push([M+(1n<<BigInt(j)),j]);
 }total+=layer.length;depths.push(best);winner=at;layer=next;
}
if(total!==122066||depths.join()!=="0,1,2,3,3,5,7,10,12,14,14,16,17,19,21,22,24,25,28,31,32"||entrances.join()!=="0,1"||winner.join()!=="9903674390931360892405694543")throw Error("census");
```

A separate all-exponent density bound: for L≥1 exactly 2^(L−1) closed words/classes occur modulo 2^(3L−2) (the first forced 101, two choices thereafter, and the final oddness bit). Thus the count of M≤X surviving L is ≤2^(L−1)(1+X/2^(3L−2)). Set L=floor(log₂X/3)+1: except O(X^(1/3)) exponents, failure occurs by that logarithmic horizon. No uniform bound in M follows. With a fixed odd progression modulus q, CRT multiplies the period by q, so the same finite-word fraction holds within the progression.

## Continuous source receipt: phase grids hide maximal TV loss

Read [Plasma introduction 581–800](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/front_matter/introduction.tex#L581-L800): general weighted clocks, exact count rounding, inverse path recovery, singularity of phase laws, finite mixture identification and critical I_1 moment, target equivalences. The source theorem is used as a premise.

At fixed shortcut clock period θ=log₂3 write Ω for the mean-one profile of total variation V=2ln3, asserted earlier in introduction. Pick N equally spaced phases s_j=s+jθ/N. Define a discrete mixture with weights proportional to Ω(s_j). Its CDF is
F_N(b)=b Σ_j Ω(s_j−log₂b)/Σ_j Ω(s_j).
Each N-grid average differs from one by at most V/N by the partition estimate for BV functions. The two shifted N-grid sums differ by at most V in total: reduce the relative shift modulo θ/N and sum variation on disjoint shifted grid arcs. Consequently for N>V,
sup_b |F_N(b)−b|≤V/(N−V).
But F_N is singular, so its TV distance from the uniform law is exactly one for every N. Also, if the N-grid phase is shifted by a nonmultiple of θ/N, the two finite mixtures are mutually singular (finite families of pairwise mutually singular phase laws), even though both CDFs approach uniform at O(1/N). This gives a constructive finite-precision limitation to the exact phase-identification theorem. It does not refute identification from the full exact law.

## Fresh archive crosswalk
- [Moser/fibbinary partial cubes](https://github.com/eliottcassidy2000/math/blob/c32d81725d5b9c17bd169a7ae01dfde59a556716/07-reflections/moser-fibbinary-partial-cube-simplex-lrc14-codex-s227.md) keeps bit-position phase; our next-one cap is an adaptive language condition rather than an independent-set language. Peer [Erdős B7 fibbinary multi-clock result](https://github.com/eliottcassidy2000/each-problem/commit/56bf454e503d7963f7c44626b689b75d4e6b1041) likewise bounds an unbounded-height class by a finite symbolic inventory, not all speeds.
- [Odd-pool digit-sum/Hamming threshold counterexample](https://github.com/eliottcassidy2000/math/blob/c32d81725d5b9c17bd169a7ae01dfde59a556716/research/witt_carry_odd_pool_binary_input_hamming_threshold_counterexample.md) shows why the Hamming count used here must remain the literal binary exponent, not a count of nonzero ternary carries.
- [Periodic quadrature rigidity](https://github.com/eliottcassidy2000/math/blob/c32d81725d5b9c17bd169a7ae01dfde59a556716/05-knowledge/results/riemann_periodic_envelope_sharp_quadrature_node_rigidity_20261211.md) uses a regular grid for a Fourier envelope; the present BV grid controls a CDF and cannot control maximal TV distance. No RH inference.

Open: uniformly bound L(M) sublinearly with no sparse-bit condition; exclude arbitrary positive rational full-overlap starts; prove unrestricted Collatz.