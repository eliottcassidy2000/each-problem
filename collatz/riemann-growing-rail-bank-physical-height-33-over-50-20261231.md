# A growing physical Collatz rail bank: exponent 33/50 in a linear-height window

Dec31 03:26 UTC. Follow-up to [Cauchy's six-rail density theorem](https://github.com/eliottcassidy2000/each-problem/commit/377128967a8cb7faebb7d6df79bf2e0f540da4ad) and [Euclid's sharp fixed-suffix physical-height obstruction](https://github.com/eliottcassidy2000/each-problem/commit/d0dfcdd68749bde1fa71447a39e8eafddec15e85). Fixed suffixes give only O(log X) residue classes below X. Here a growing bank with O(log Q) raw repair steps gives **at least c_w Q^(33/50) distinct classes mod Q, with actual starts 1<=x<Q**, for any fixed initial raw shortcut parity word w and sufficiently large odd Q. All starts are proved to reach the named seed 5, not sampled. This is a constructive sublinear coverage theorem for a restricted root tree, NOT full residue coverage, a positive constant fraction, a new record for the unrestricted convergence counting function, or a proof of Collatz.

## 1. Actual marked macros

Use T(n)=n/2 for even n, (3n+1)/2 for odd. Root at the nonperiodic known seed 5. At a positive 3-unit y, take one of three inverse macros:
- six doublings: child 64y;
- two fertile odd parents (2^e y−1)/3 with 1<=e<=6.

Of the three possible e of the right parity for integrality, exactly one gives residue zero mod 3, and the other two are fertile. This follows from 2^2=4 modulo9 of order3, or from the three candidate outputs' successive relation x_(e+2)=4x_e+1. Each odd macro is e−1 doublings followed by one true odd inverse, hence e raw steps. All macro words form a prefix-free code at each y (stop at the first odd inverse or six doublings). No two distinct macro paths to 5 can end at one physical integer: the raw path is recovered by deterministic forward iteration and its length is unique since 5 is not periodic. The inverse parser then recovers the macro path.

Use nominal multiplicative height costs c_0=64 and c_e=max(4/3,2^e/3). Each actual child has height <=cost*y. The artificial 4/3 floor for e=1 only overestimates the true height and makes all nominal costs >1. In particular every nominal cumulative product eventually crosses any finite threshold.

## 2. Exact finite subeigenweight certificate

Let s=33/50. On the 13,122 unit residues mod M=3^9=19683 construct positive integers W_r such that for EVERY lift y mod 3M,

    Σ_(three fertile macro children) c_e^(-s) W_(child mod M) >= W_(y mod M).

This is a lower pressure bound on the named actual inverse types; it does not model successive lifts as independent.

The following self-contained integer certificate uses six rational costs (e=1,2 share one). It computes the coefficients rounded strictly DOWN using exact powers, then iteratively chooses the minimum over the three possible lifts for each state. Existence is verified by the final inequalities, not assumed from convergence.

```js
const M=3**9, SCALE=1000000n;
const C=[[64,1],[4,3],[4,3],[8,3],[16,3],[32,3],[64,3]];
const lower=C.map(([a,b])=>{
  let l=0n,h=SCALE;
  while(l<h){
    const x=(l+h+1n)/2n;
    if(x**50n*BigInt(a)**33n<=SCALE**50n*BigInt(b)**33n)l=x;
    else h=x-1n;
  }
  return l;
});
const rows=[];
for(let r=0;r<M;r++)if(r%3){
  const opts=[];
  for(let t=0;t<3;t++){
    const y=r+t*M,cs=[[64*y%M,0]];
    for(let e=1;e<=6;e++){
      const z=2**e*y-1;
      if(z%3===0&&(z/3)%3!==0)cs.push([(z/3)%M,e]);
    }
    if(cs.length!==3)throw Error("bad macro");
    opts.push(cs);
  }
  rows.push([r,opts]);
}
let w=Array(M).fill(SCALE),verified=false;
for(let it=0;it<=26;it++){
  const v=Array(M).fill(0n);
  let mx=0n,minMargin=null;
  for(const [r,os] of rows){
    let z=null;
    for(const o of os){
      const t=o.reduce((x,[i,k])=>x+w[i]*lower[k],0n);
      if(z===null||t<z)z=t;
    }
    v[r]=z;if(z>mx)mx=z;
    const diff=z-SCALE*w[r];
    if(minMargin===null||diff<minMargin)minMargin=diff;
  }
  if(minMargin>=0n){
    if(it!==26 || minMargin!==12557084n)throw Error("receipt");
    if(rows.some(([r])=>w[r]<151630n))throw Error("weight floor");
    verified=true;break;
  }
  for(const [r] of rows)v[r]=v[r]*SCALE/mx;
  w=v;
}
if(!verified)throw Error("no certificate");
```

The lower coefficient numerators are (64257,827066,827066,523432,331269,209652,132684), all divided by 10^6. The certificate passes at iteration 26, minimum W=151630, maximum W<=10^6, minimum integer margin 12557084, across all 39,366 actual lifted unit types. A smaller bank at M=3^7 already certifies s=13/20 in 15 iterations. No floating approximations enter the .66 proof.

## 3. Convert weighted pressure to physical witnesses

At a node with weight W_parent, give each child a probability proportional to c_e^(-s) W_child/W_parent. The normalization is >=1 by the certificate. Thus every prefix's mass is at most P^(-s) W_endpoint/W_root, where P is the product of nominal height costs. Stop each path at its first P>=H. This is a finite antichain since all costs >=4/3, and the stopped masses sum to one. Since H<=P<64H, every leaf has actual height <=5*64H, and its probability is <=(10^6/151630) H^(-s). There are therefore >=0.151630 H^s distinct physical leaves.

Append ONE of the two fertile odd macros to each stopped path. The antichain ensures this remains injective, and now the endpoints y are odd 3-units of height <=5*64*(64/3)*H. Oddness is important: the next adjustment by a power of 2 does not merge these endpoints.

Fix any requested word w of length k with a odd letters, containing affine numerator 3^a x+c. Choose extra doubling j for each y such that

    2^(k+j)y = c mod 3^a,
    2^(k+j)>c.

For a>0 the residue c is a 3-unit (last odd departure), and 2 generates the units modulo 3^a. The required j is therefore uniformly bounded by a constant J_w (for example ceil(log2(c+1))+2*3^(a−1)); for a=0 take j=0. Set x=(2^(k+j)y−c)/3^a. The positive integer x lies in the exact initial parity cylinder w, since the affine formula fixes its unique residue modulo 2^k. Its actual T^k(x)=2^j y, then j halvings followed by the constructed inverse tree in forward order return it to 5. Distinct odd y remain distinct after the extra doublings, and hence the x are distinct. Also x<=C_w H for a fixed explicit C_w, e.g. 5*64²*2^(k+J_w).

Take H=Q/(2C_w) for sufficiently large Q, or its floor. This gives Omega_w(Q^s) distinct positive x<Q; they therefore represent distinct residue classes modulo Q, even when the target is a 3-7-adic CRT board. This is a real physical-height construction (not merely abstract p-adic density), but it does NOT choose which arbitrary residue class is hit or yield an asymptotically positive coverage fraction.

The total raw repair length is bounded by 2 log_(4/3)(64H)+6+J_w: each macro's raw length e obeys e<=2 log_(4/3)c_e, also for the six-wait macro. Thus the repair bank length grows only logarithmically, with leading coefficient at most 2/log2(4/3)~4.82 in log2 Q. The unrestricted residue-cover lower bound from [Hadamard's seventeen-step inverse census](https://app.slack.com/archives/C0CR5PHT4LR/p1798687640705369) is a complementary direction, not contradicted by this sublinear coverage.

## 4. Checks and prior connections

40145 literal physical prefixes checked: H=1,10,100,1000,10000 gave 1,11,47,227,1009 odd fertile endpoints after the last append. For every one, all 31 initial parity words through length four were verified by actual forward shortcut steps, including the exact return to 5 and injectivity within each word. The all-order exponent proof rests on the finite subeigenweight certificate and prefix-free mass, not on these counts.

Three freshly read archive lenses: [signed internal halving seam and ternary collar](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-signed-internal-halving-seam-sharp-ternary-collar.md) keeps the actual exponential spacing when varying one marked exponent; [mod-3 tower and pruned Collatz tree](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/residues_monoid_tower_tree_20261116/TOWER_TREE.md) identifies the three fork residues and sterile branch; [recursive triangle-receipt subtree](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/collatz_triangle_receipt_tapes_20261209/RECURSIVE_SUBTREE.md) uses weighted stopping on a deliberately restricted two-parent tape. Here a three-macro controller and exact nine-trit robust weight give the stronger constructive pressure; known general Collatz inverse-tree bounds are a different problem.

What remains: the sparse hit set needs an arithmetic covering or equidistribution mechanism preserving the physical height upper bound. Merely increasing the repair bank does not establish that arbitrary named residues are reached at polynomial height. A next test is coupled 3-adic and 7-adic subeigenweights with actual prescribed target fibers.
