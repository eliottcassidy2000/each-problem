# Sharp exponent for the nested Ferrers-plus-matching hybrid

2026-12-24, transfer 6095. [Source triangular corner and hybrid upper bound](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ferrers_noise_triangular_corner_hybrid_20261210/README.md). Use the [exact rectangle spectrum with star correction](https://github.com/eliottcassidy2000/math/commit/6b0f8664391ce6d141882567a02dc1204e68bfa9), diagonal fixed, finite field size Q, pi=1-1/Q, scaled covariance normalization V_n=n+O_Q(1).

## Matching lower bound

Consider erasures given by an anchored Ferrers corner with nonincreasing row depths d_r (eventually 0), plus any matching whose endpoints are in the upper-right cross region: all erasures go from rows <=n/2 to columns >n/2. Total budget K=o(n). Let H be the largest integer with H(H+1)/2<=K.

Then the retained correlation is at least
[
c_Q n^{-1}Q^{-H}
]
for sufficiently large n. In particular, when K/(log n)^2 tends to c>0, the infimum over this design class has normalized exponent exactly
[
-rac{log(inf mathrm{Corr})}{log n}longrightarrow 1+sqrt{2c}log Q.
]
This matches the source's construction, taking k=ceil(log n/|log(1-pi²)|) matching entries and filling the remaining budget by the largest triangle. It does NOT assert optimality for nonnested arbitrary refresh sets.

### Proof: two-row boundary witness

Extend d by zeros. Some r<=H+1 has r-1+d_r<=H: otherwise d_r>=H+2-r for r=1,...,H+1, costing at least (H+1)(H+2)/2>K. Fix such r and use pivot i=r+1. Keep exactly the rows r and r+1 among the i available rows. The row probability is pi² Q^{-(r-1)}. Since i=o(n), the forced pivot column i cannot be refreshed (all erasures have columns >n/2).

The union of erased tail neighbors of the two rows is the larger nested neighborhood (size d_r) plus at most two matching entries. Write its size as D<=d_r+2. Demand that all these columns be omitted and that at least one other random tail column be kept. The probability is exactly Q^{-D}(1-Q^{-(n-i-D)}). This produces a support occupying both rows; it is therefore untouched by the negative star correction. As n-i-D tends to infinity for K=o(n), this one pivot contributes at least (pi²/2)Q^{-H-2} to scaled covariance. Dividing by V_n proves the lower bound.

The witness reasoning is crucial: a one-row witness is not safe because the exact spectrum subtracts star mass. The two-row support prevents this cancellation. No matching can erase the endpoint budget bottleneck in this class.

### Exact check of the Ferrers depth bound

The sharp integer maximum of min_r(r-1+d_r) over partitions of K is H, because the triangle (H,H-1,...,1) attains it; remaining cells can be added to the first row and do not decrease the minimum. Here is a complete replay through budget 25 (9296 partitions including the empty shape).

```js
let total=0;
for(let K=0;K<=25;K++){
 let best=-1,count=0;
 function rec(k,cap,a){
  if(!k){count++;best=Math.max(best,Math.min(a.length,...a.map((d,r)=>r+d)));return}
  for(let d=1;d<=Math.min(k,cap);d++)rec(k-d,d,a.concat(d))
 }
 rec(K,K,[]);total+=count;
 let H=Math.floor((Math.sqrt(8*K+1)-1)/2);
 if(best!==H)throw Error([K,best,H])
}
if(total!==9296)throw Error(total);
```

## Archive connections and next test
[Literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [all-conflict table](https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md): keep a literal two-row support before aggregating the surviving mass. The user's [reflection-symmetric AP extraction](https://github.com/eliottcassidy2000/each-problem/commit/45e1e9309e97848b67a90f92b9def7099472dcf5) also protects a special structure before compression, though it is a different problem. For unrestricted designs the relevant boundary budget is pairwise union of erased neighborhoods, not individual row depth. Disjoint or near-disjoint neighbor sets could have a larger union at the same row budget. That is the next optimization, not covered by this theorem.
