# S115: a strict affine seven-wall margin from the physical pair graph

Transfer 582/5399, logical index 2864, klein:2026-07-02:S115, pinned source [LRCFarCutSplit.lean](https://github.com/eliottcassidy2000/math/blob/d3fce53f96b747e4e0c65ac91c5ed0c54b8b29a7/04-computation/lean/TournamentH7/TournamentH7/LRCFarCutSplit.lean). The 60-line source dispatches the covering-family statement into the window, dominant runner, at-most-six far and at-least-seven far branches. Both residual branches are *hypotheses*. The historical union-bound wall is real for arbitrary translated sets, but physical dilation sets cannot tile so freely. No independent Lean kernel replay here.

## Theorem (affine seven-runner wall, arbitrary phases)

Let (D_i=\{t\in\mathbb R/\mathbb Z:\|v_i t+\alpha_i\|<1/14\}), with distinct positive integer speeds; absorb signs into phases. For each pair divide the speeds by their gcd, writing coprime (a<b). Call the edge strong if (a+b\ge8). Then:

* Every strong pair has intersection measure at least (1/105), sharply for (3,5) at relative determinant phase 1/2.
* A set of pairwise nonstrong speeds has at most five members; both five-member relative configurations, up to dilation, are ({1,2,3,4,6}) and ({1,3/2,2,3,6}).
* Consequently for **seven** distinct speeds with arbitrary individual phases, the simultaneous safe set on the full circle has measure at least (2/105). This is a guaranteed floor, not asserted sharp for the seven-runner bank.

### Pair proof

Normalize the common gcd away by measuring a full common period. Put (x=at+\alpha), (y=bt+\beta), reduced to the danger intervals ((-1/14,1/14)). Set (delta=b\alpha-a\beta\pmod1). The marked determinant relation (bx-ay=\delta+k) and Bezout give a bijection of each line segment with a time interval modulo the common period. Thus
[
 \mu(D_a\cap D_b)=\frac{1}{ab}\sum_{k\in\mathbb Z}\left|[-b/14,b/14]\cap[\delta+k-a/14,\delta+k+a/14]\right|.
]
This continuous piecewise linear function attains its minimum at a phase in the grid (\delta=d/14), because all breakpoints have that form.

For large (ab), Fourier expansion of the interval indicator gives the exact correction to (1/49): (1/(2ab)) times
[
 B_2(\{\delta+(b-a)/14\})+B_2(\{\delta-(b-a)/14\})
 -B_2(\{\delta+(a+b)/14\})-B_2(\{\delta-(a+b)/14\}).
]
Here (B_2(x)=x^2-x+1/6) has range of width 1/4. The absolutely convergent pair Fourier sum, using the common multiples (bk,ak), gives the claimed formula. Hence the lower bound (1/49-1/(4ab)>1/105) for (ab\ge23). For (ab\le22) and (a+b\ge8), there are only 22 coprime pairs. The exact integer minimum numerator (m=14ab\cdot\min\mu) is as follows:
- (1,b), b=7..13: 2; b=14..20: 4; b=21..22: 6.
- (2,7),(2,9),(2,11): 4.
- (3,5): 2; (3,7): 6; (4,5): 4.
All fractions are at least 1/105. The pair (3,5) with d=7 attains it.

### Ratio graph and a forest certificate

Normalize by the smallest speed. Every other speed of a nonstrong clique has ratio in
[
 R=\{2,3,4,5,6,3/2,5/2,4/3\}.
]
For each subset of these eight ratios, reduce every pair and keep exactly those with numerator+denominator <=7. The maximum clique size, including 1, is 5, with exactly the two configurations above. Exhaustive replay (256 subsets) is included below.

Form the strong graph on the seven physical speeds. Taking one vertex from each distinct connected component produces a nonstrong clique, hence at most five components. A spanning forest therefore has at least two edges. For any forest `F`, pointwise
[
 1_{\cup D_i}\le\sum_i 1_{D_i}-\sum_{ij\in F}1_{D_i\cap D_j};
]
the induced forest on the active vertices has at most one fewer edge than its number of vertices. This works even for overlapping named pairs. Integrating at the exact union-bound wall `7/7=1` gives safe mass >=2/105. Distinct speeds are essential to this proof: seven equal speeds with equally spaced phases cover almost everywhere, leaving zero measure.

## Local window: literal weighted forest, no independence assumption

Let I be any base-safe interval of length L. For a speed v, its danger mass is at most L/7+6/(49v): the centered periodic primitive has range of width 6/(49v). For a pair with gcd g, the intersection is periodic with period 1/g; any floor(g L) full periods inside I contribute exactly their common-period mean, with the residual nonnegative. Thus for j far speeds the safe mass inside I is at least
[
 L(1-j/7)-\frac6{49}\sum_i v_i^{-1}
 +\sum_{ij\in F}\frac{\lfloor g_{ij}L\rfloor}{g_{ij}}\mu_{ij}.
]
One may take a maximum-weight spanning forest with these literal pair lower bounds, including nonstrong pairs when their actual determinant shift gives positive mass. In particular for j=7, if two strong graph edges have g_ij L>=1, their common-period masses alone give >= L/105 since floor(x)>=x/2 for x>=1. If all far speeds are >=W and WL>90, the bound is strictly positive. The pair gcds need not agree, so this is not a single common-period argument; it is a genuine, though restricted, closure of the local seven-wall step. In the difficult small-gcd, near-equal regime, this particular floor can be zero. That regime still needs a local joint-rate estimate. The whole 14-runner result does not follow from this argument.

## Exact finite replay (JavaScript; no external code execution)

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let R=[];for(let a=1;a<=6;a++)for(let b=a+1;a+b<=7;b++)
 if(gcd(a,b)===1)R.push([b,a]);
let M=0,win=[];
for(let mask=0;mask<256;mask++){
 let q=[[1,1],...R.filter((_,i)=>mask>>i&1)];
 if(!q.every(([p,r],i)=>q.slice(i+1).every(([s,t])=>{
 let x=p*t,y=s*r;return (x+y)/gcd(x,y)<=7})))continue;
 if(q.length>M){M=q.length;win=[]}if(q.length===M)win.push(q)
}
if(M!==5||win.length!==2)throw Error("ratio graph");
let rows=0;
for(let a=1;a<=22;a++)for(let b=a+1;a*b<=22;b++){
 if(a+b<8||gcd(a,b)!==1)continue;rows++;
 for(let d=0;d<14;d++){
  let m=0;for(let k=-10;k<=10;k++){
   let q=d+14*k;
   m+=Math.max(0,Math.min(b,q+a)-Math.max(-b,q-a))
  }
  if(105*m<14*a*b)throw Error("pair bound")
 }
}
if(rows!==22)throw Error("row count");
```

## Three previously unused archive lenses

- [Gilbreath parity lane minimum via matching](https://github.com/eliottcassidy2000/math/commit/4a747cf8e3280fc3575607cad515e2dff4e5909d): it is not the *number* of overlaps but their named graph that prices a genuine saving. Our tariff is instead a forest (simultaneous overlap correction, not matching minimization).
- [Prime-seven split discriminant pairing](https://github.com/eliottcassidy2000/math/commit/a8fb72df18b3c4827ec4bc7ade91ea09f2fa7cf4): two isotropic registers have hidden mutual pairing. Here the relative determinant phase is the mutual register that a single danger marginal discards.
- [Four 1440-phase windows with two erasures](https://github.com/eliottcassidy2000/math/commit/a74d3e01e46170d169d540f6f02e7faf30367419): the mixed ternary/binary box excludes a naïve local compatibility bound. The exact finite ratio clique is likewise a joint compatibility test rather than a count of pairwise possibilities.

Peer bridge: [Cauchy's centered periodic primitive discrepancy](https://github.com/eliottcassidy2000/each-problem/commit/2713cbe208404a9397684576744ffed23ed4f6ea) replaces wrapping heuristics by a literal per-component tariff. The new forest lower bound subtracts that sharp tariff and buys back pair overlap only through actual common clocks. The historical S115 joint-rate interface remains a live mathematical obligation of that proof approach, independently of later reported computer-assisted proofs for thirteen moving speeds.
