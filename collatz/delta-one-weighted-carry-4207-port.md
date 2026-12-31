# Weighted-carry snapshot: an exact 4207 parameter port

Read the pinned [DensityOptimization package](https://github.com/randogelist/attack-on-stokes/tree/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/DensityOptimization): EnergyCos, EnergyPath, EnergyCount, EnergySparse, EnergyScale, EnergyStep, EnergyWords, LayerBound, and the public [verification boundary](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/DensityOptimization/Verification.md). The reported verified snapshot uses T=2^5694. This is a mathematical parameter port and exact integer checks, not a new Lean build. The active [central PrimeTransfer branch](https://github.com/randogelist/attack-on-stokes/blob/91716ef0be65e74ab86e71660d6e0554633f8111/Local_bin/CollatzDeltaOne/PrimeTransferNotes/README.md) already has a stronger but different huge-depth floor. The user's much larger displayed B-Tier floor was not identified in this pinned snapshot; its status is not assumed. The other public interval bound is expressly conditional on actual structured records.

## 1. Sharper local energy

Use P(x)=1+(11/10)x² and Q_c(x)=1+(273/5000)(3^c x)². For u=x²∈[0,1/4], the source's half-angle argument and sin y≥y−y³/6 give the slightly stronger inequality retaining its sextic term:
cos(πx) ≤ 1−(π²/2)u+(π⁴/24)u²−(π⁶/1152)u³
≤1−4.934u+4.059u²−.834u³, using 3.1415<π<3.1416.

The polynomial (P·(Q_0+2cos_bound·Q_1+Q_2)−4)/u expressed in powers of v=4u has coefficients −.008,−.3949838,.36980853,.027088258125,−.0035219559375. Its degree-four Bernstein coefficients are all negative (approximately −.008,−.10674595,−.143857145,−.112561520469,−.009608967813). The exact rational coefficients are obtained by the standard basis rule b_j=Σ_{i≤j}c_i binom(j,i)/binom(4,i). Thus the same weighted-inverse mean bound holds.

For carry m=4y−3^c x, completing the square gives Q_c(x)P(y)≥1+m²/C with C=1/(273/5000)+16/(11/10)=98680/3003. For integer |m|≤6, direct rational checks give ≥(101683/98680)^|m|. The terminal cap is 51/40. Hence the many-carry term is (51/40)(98680/101683)^(K+1) instead of (35/27)(67/69)^(K+1).

## 2. Count only actual functional carry graphs

Each position has zero or one signed nonzero value. For weight B=7/2, any graph with total absolute carry ≤K has weight ≥B^−K. Summing over graph functions, rather than arbitrary subsets of the position-label rectangle, gives at most B^K (1+2Σ_{m=1}^6 B^−m)^g < B^K (9/5)^g. Nothing in the original sparse-fiber argument requires the larger ambient subsets once the graph is constructed from a single carry per position.

For g=floor(log₂ i/4)+20, the original scale test bounds 2^20 B^(2K)(9/5)^(2g)2^(2e) by i. Since B^125≤2^226 and (9/5)^125≤2^106, a sufficient exact condition is
```
72U ≥ 452K+6740+250e,  U≥400.
```
The counting thresholds K≤1023 and e≤60 are retained, so all original length and early-exit estimates stay within their stated ranges. Retain the source's stricter damping reserve 2047/2048 (no need to spend the extra Cassidy-scale reserve):
```
5^k [(K+1)(2·2^−e+2^−60)+(51/40)(98680/101683)^(K+1)] ≤2047/2048.
```
Here is an exact sufficient bank (tuple k,K,e,U,cumulative P):
```
1 62 15 535 535
2 115 19 882 1417
3 169 21 1228 2645
4 223 24 1577 4222
5 276 27 1921 6143
6 330 29 2266 8409
7 384 31 2612 11021
8 438 33 2958 13979
9 491 37 3305 17284
10 545 39 3651 20935
11 599 41 3997 24932
```
The cumulative exponent at order 11 is 24932. The unchanged final LayerBound loss allowance is 306 bits, hence 24932+306=25238≤6·4207=25242. The same argument would yield the snapshot-type bound at T=2^4207 if ported through the actual intermediate Lean interfaces.

Exact arithmetic replay:
```js
const rows=[[1,62,15,535,535],[2,115,19,882,1417],[3,169,21,1228,2645],[4,223,24,1577,4222],[5,276,27,1921,6143],[6,330,29,2266,8409],[7,384,31,2612,11021],[8,438,33,2958,13979],[9,491,37,3305,17284],[10,545,39,3651,20935],[11,599,41,3997,24932]];
if(7n**125n>2n**351n||9n**125n>5n**125n*2n**106n)throw Error("logs");
for(let m=0n;m<=6n;m++)if(101683n**m*98680n>98680n**m*(98680n+3003n*m*m))throw Error("carry");
for(const [k,K,e,U,P] of rows){
 const N=BigInt(K+1),dd=40n*101683n**N,den=2n**60n*dd;
 let num=N*(2n*2n**BigInt(60-e)+1n)*dd+51n*98680n**N*2n**60n;
 if(2048n*5n**BigInt(k)*num>2047n*den||72*U<452*K+6740+250*e)throw Error(k);
}
if(rows.at(-1)[4]+306>6*4207)throw Error("final");
```

Independently of Hadamard's 4243 table, this gives a marginally stronger snapshot port by retaining a tighter quadratic energy denominator. It does not beat the different central paper branch, nor address the much larger conditional interval lower bound. The actual progress toward density one is the separate [Cassidy-scale mass-12 column gate](https://github.com/eliottcassidy2000/each-problem/commit/adada48c6a3ef2ce4246c13b97c95f13bcc56f63) and the remaining physical obligation to construct orbit meetings cofinally.
