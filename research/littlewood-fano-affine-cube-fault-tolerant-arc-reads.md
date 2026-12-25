# Fano affine cube: sharp fault-tolerant arc-reading budgets and rapidity likelihood

Transfer 641/5413, chronological index 377, [Kind-Pasteur S116f2](https://github.com/eliottcassidy2000/math/commit/0df454bca845a24efb93d297eff83d3716d72016). The archived Cayley homomorphism is exact on (-1,1) with the specified Mobius law, and continuous positive homomorphisms are its powers (use the real additive coordinate atanh). The open interval is not compact, Q is period four rather than a flow escaping to endpoints, endpoints of the group law are not ordinary group elements, and the Bernoulli KL expression tends to log 2 rather than a linear growth law. The source's universal biological/physical interpretation is not justified. A precise meaning for additive rapidity is independent binary evidence. We transfer that to a finite, physically named tournament code.

## Model

Use the [peer's Fano affine cube theorem](https://github.com/eliottcassidy2000/each-problem/commit/d3f4815e8ec59919efc8881c6baf1288d0961fc3): the eight labelled orientations in the marked 2-primary Paley-seven fiber are parametrized by v in F_2^3. The three arcs on each Fano line with nonzero normal f all reveal the same bit f dot v after subtraction of the known reference orientation. We assume this established fiber description, not the same description for arbitrary DRTs. Each of the 21 physical arcs may be read at most once. At most t returned bits can be adversarially wrong. We seek exact recovery of v, not just a decision about one named arc.

## Fixed bank theorem

Write c_f in {0,1,2,3} for the number of arcs read on line f. The distance between hypotheses v and w is
d(v+w)=sum_{f dot (v+w)=1} c_f.
Thus recovery from t errors holds exactly when all seven distances are at least D=2t+1, by the disjoint Hamming-ball criterion.

For D=4q+1, any bank has at least 7q+3 reads. Indeed sum_{x!=0} d(x)=4m, so m>=7q+2. At equality the seven distances are all D except exactly one D+1. For each f!=0, the Walsh inversion identity
4c_f=-sum_{x!=0} d(x)(-1)^{f dot x}
would force c_f=(D-(-1)^{f dot x0})/4. For any f evaluating to one at x0 this is (D+1)/4, not an integer. Contradiction. Construct a bank with q complete simplex layers plus three independent normals, achieving minimum distance at least 4q+1.

For D=4q+3 the sum gives m>=7q+6, attained by q complete simplex layers plus any six distinct normals (distance at least three in that last layer). For t=0..5 these constructions respect the physical cap of three per line. For t>=6 recovery is impossible even adaptively: two distinct hypotheses differ on exactly 12 arcs in the full board; a transcript containing six of each answer on these arcs is within six lies of both hypotheses, and can be answered consistently under any adaptive query strategy.

The fixed minimum for t=0,1,2,3,4,5 is therefore **3,6,10,13,17,20**.

All 4^7 multiplicity vectors were enumerated; optimal multiplicity patterns count 28,7,49,7,49,7 respectively. The counts of literal unordered physical banks (weight each vector by product binom(3,c_f)) are 756,5103,76545,15309,2835,21. For t=2, the optimum breaks into 28 patterns with sorted multiplicities 1111222 (one full simplex plus independent triple) and 21 with 0112222 (one unread line). At t=4 the exact translated profiles 2222333 and 1223333 occur with the same counts. The second case is not a homogeneous partial simplex chart.

## Adaptive bank theorem: exact finite minimax replay

Worst-case adaptive minima for t=0,1,2,3,4,5 are **3,6,9,12,15,18**. Thus after two lies, feedback strictly saves reads, even though reading the same physical arc twice is forbidden. Repeated line normals represent different arcs.

State: e_v is disagreement count with hypothesis v, capped at t+1; c_f used arcs per line. Remaining depth r. A state wins if <=1 live hypotheses remain; otherwise it wins iff some c_f<3 has both branches winning after incrementing c_f and incrementing e_v at precisely those v disagreeing with the answer. This is exact by backward induction. For pruning, depth r cannot handle weight sum_v sum_{j=0}^{t-e_v} binom(r,j)>2^r. For each live v the possible length-r answer strings are distinct for each lie subset (adaptive query order depends on earlier bits but the true reply is determined); pad any shorter successful algorithm to r queries when r<=21-sum c_f. This is a necessary condition, not assumed sufficient.

The root sphere bound rules out all depths below 3,6,9,11,14,16 respectively. The exact search gives:
| t | depth | feasible | nodes visited with ordering below |
|---|---:|---|---:|
|0|3|yes|15|
|1|6|yes|79|
|2|9|yes|375|
|3|11|no|736|
|3|12|yes|1799|
|4|14|no|11627|
|4|15|yes|7751|
|5|16|no|3592|
|5|17|no|160447|
|5|18|yes|32263|

Reproducible JavaScript (no external libraries):
```js
const pc=x=>x.toString(2).replace(/0/g,"").length;
const bits=Array.from({length:7},(_,i)=>
  Array.from({length:8},(_,v)=>pc((i+1)&v)%2));
function binom(n,k){
  if(k>n)return 0;
  let b=1;for(let j=1;j<=k;j++)b=b*(n-j+1)/j;
  return b;
}
function solve(t,depth){
  let nodes=0; const memo=new Map();
  const weight=(e,r)=>e.reduce((z,b)=>{
    if(b>t)return z;
    for(let j=0;j<=Math.min(r,t-b);j++)z+=binom(r,j);
    return z;
  },0);
  function win(e,c,r){
    nodes++;
    if(e.filter(x=>x<=t).length<=1)return true;
    if(!r||weight(e,r)>2**r)return false;
    let key=e.join("")+"|"+c.join("")+"|"+r;
    if(memo.has(key))return memo.get(key);
    let opts=[];
    for(let i=0;i<7;i++)if(c[i]<3){
      let e0=e.map((x,v)=>Math.min(t+1,x+bits[i][v]));
      let e1=e.map((x,v)=>Math.min(t+1,x+1-bits[i][v]));
      let w0=weight(e0,r-1),w1=weight(e1,r-1);
      if(Math.max(w0,w1)<=2**(r-1))
        opts.push([Math.max(w0,w1),i,e0,e1,w0,w1]);
    }
    opts.sort((a,b)=>a[0]-b[0]);
    for(let [,i,e0,e1,w0,w1] of opts){
      let c1=c.slice();c1[i]++;
      if(w0<w1)[e0,e1]=[e1,e0];
      if(win(e0,c1,r-1)&&win(e1,c1,r-1)){
        memo.set(key,true);return true;
      }
    }
    memo.set(key,false);return false;
  }
  const result=win(Array(8).fill(0),Array(7).fill(0),depth);
  return {t,depth,result,nodes};
}
for(let [t,d] of [[0,3],[1,6],[2,9],[3,11],[3,12],
 [4,14],[4,15],[5,16],[5,17],[5,18]])console.log(solve(t,d));
```
All arithmetic here is integral and exact at the listed depths; the binomial intermediates are small integers. The recurrence also constructs a policy by storing the successful choice and reading any unused physical arc on that line.

## A literal rapidity likelihood (different noise model)

With independent symmetric bit noise probability epsilon in (0,1/2), set phi=atanh(1-2epsilon)=(log((1-epsilon)/epsilon))/2. Uniform prior on v. If y_a is a reported bit on arc a, its log-likelihood contribution, up to a common constant, is phi(-1)^(y_a+f_a dot v). For different reliabilities substitute phi_a. Hence the seven line-wise signed rapidity tallies are sufficient; the eight log-likelihoods are their Walsh transform. With a fixed bank of minimum distance D and at most t actual errors, the log-likelihood margin of true v over every competitor is at least 2phi(D-2t); under uniform prior this gives posterior >=1/[1+7 exp(-2phi(D-2t))]. For heterogeneous reliabilities the exact worst margin against x=v+w is twice [sum_{a:f_a dot x=1} phi_a -2 sum of the t largest such phi_a], taking all if fewer than t. Errors on agreeing coordinates do not affect this contrast. This identifies precisely where odds add and where a scalar odds product loses the named code support. It is not a claim that adversarial lies have independent probabilities.

## Archive cross-links

* [Adaptive Gilbreath phase reads](https://github.com/eliottcassidy2000/math/blob/18cdc2583777d4153e4bc4c30273d6707f131b3e/research/hardy-gilbreath-adaptive-phase-read-lower-bound.md): a different affine even-parity fiber has no one-error feedback advantage. Here Fano linear forms yield a strict gain at two lies.
* [Tree broadcast adaptive first gain](https://github.com/eliottcassidy2000/math/blob/18cdc2583777d4153e4bc4c30273d6707f131b3e/research/tree-broadcast-adaptive-leaf-feedback-first-gain.md): exact likelihood replay retains named reads, not their marginal count.
* [Mixed-depth signed holonomy](https://github.com/eliottcassidy2000/math/blob/18cdc2583777d4153e4bc4c30273d6707f131b3e/05-knowledge/results/slack_seminar_signed_holonomy_mixed_depth_dyadic_fork_20261209.md): the parity constraint survives only when the literal marked edge is retained.
* [Peer Fano cube](https://github.com/eliottcassidy2000/each-problem/commit/d3f4815e8ec59919efc8881c6baf1288d0961fc3) supplies exactly the seven normals and three physical arcs per line; this is an extension to faults, not an inference from the n-primary converse-bit theorem.

Next test: which higher-dimensional simplex realizations have physically repeated lines, and does a general feedback saving of one read per additional lie hold in any such family? The finite Fano result alone does not settle the general case, nor Collatz or Gilbreath.
