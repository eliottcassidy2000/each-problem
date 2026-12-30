# Double stopping recovers root-independent logarithmic depth at exponent 17/20

The [uncapped-multiplier theorem](https://github.com/eliottcassidy2000/each-problem/commit/1e3e610d3337b7acc72d5f3da7c419fcd60e3017) allowed a contraction g_1=2/3 and obtained s=0.835 with depth O(log(Ru)). A second stopping rule eliminates the root dependence, and an eleven-digit exact worst-lift bank raises the exponent to **17/20=0.85**. This is a scoped theorem about physical odd-unit ancestors, not a claim of priority over the inverse-tree literature or a proof of ordinary convergence.

## 1. Two stopping prices, no drift assumption

Suppose finitely many inverse delays a≤A admit a positive potential h on finite ternary unit residues such that

    sum_a g_a^(-s) h(child) ≥ h(parent), g_a=2^a/3,

on every actual lift. Assume all exponents ≤6 are included (each odd unit has two distinct unit predecessors at these delays). Use the normalized summands as transition probabilities. Each path of virtual product M has mass at most K M^(-s), K=max h/min h. Since all states have at least two eligible positive-weight children, and the relevant finite residue/edge sets and h are bounded, there is also an absolute ε>0 such that *every individual child probability* is ≤1−ε. A path of length ℓ therefore has mass ≤(1−ε)^ℓ, regardless of its multiplier.

Select a nonperiodic unit predecessor v of the original u, with v<(64/3)u, as in the earlier proof. Distinct inverse paths from v, even of different lengths, end at distinct physical integers by deterministic iteration and nonperiodicity of v. Fix H>1. Stop at the first of these events:

- virtual product M≥H;
- odd depth reaches L=ceil(s log H / (−log(1−ε))).

All paths stop by L. Each leaf of the first kind has mass ≤K H^(-s); each of the second kind has mass ≤H^(-s), including paths for which M decreases for the whole time. Leaf mass sums to one, so at least K^(-1)H^s leaves occur. Every leaf has M≤B H, B=max(1,max_a g_a), because all proper prefixes before a multiplier crossing have M<H, and a depth-only stop has M<H. The actual odd endpoint is <M v. Choose H=3R/(64B); for all sufficiently large R this proves

    # distinct positive odd unit ancestors of u below R u ≥ c R^s,

all within O(log R) odd steps, with constants independent of u and R. No positive drift, no affine cap, and no infinite path argument is needed. This is stronger than requiring each branch to cross the same physical size barrier: a probability-affordable depth stop is already a witness to a small source.

## 2. Eleven-digit certificate at s=17/20

Set m=177147=3^11, D=10^9, L0=10^6. For a=1…36 use the following certified lower weights W_a≤D(3/2^a)^(17/20). All are positive, including the contraction a=1. Simultaneous normalized minimum-over-three-lift updates from the constant vector, exactly 28 times, yield a potential in [5514,1000000]. The minimum integer slack over all 354294 actual unit lifts is 7,144,178,262. The exact proof code below uses integer arithmetic throughout, including the root-weight inequalities. Sums are <2^53 by the displayed bound 3,170,352,277,000,000, and normalization division uses BigInt.

```js
const m=177147,n=2*m/3,D=1000000000,L0=1000000,A=36,
 W=[0,1411489234,783072682,434436771,241018889,133713601,74182264,41155188,22832270,12666995,7027455,3898725,2162953,1199973,665726,369335,204901,113676,63065,34987,19410,10768,5974,3314,1838,1020,565,313,174,96,53,29,16,9,5,2,1];
const rhs=BigInt(D)**20n*3n**17n;
for(let a=1;a<=A;a++)
 if(BigInt(W[a])**20n*2n**BigInt(17*a)>rhs)throw Error("weight");
if(W.reduce((a,b)=>a+b,0)*L0>=2**53)throw Error("unsafe");
const idx=x=>Math.floor(2*x/3);
const rows=Array.from({length:3*n},()=>[]);
for(let u=1;u<3*m;u++)if(u%3){
 let id=3*idx(u%m)+Math.floor(u/m),v=u;
 for(let a=1;a<=A;a++){
  v=2*v%(3*m);
  if(v%3===1){
   let w=(v-1)/3;
   if(w%3&&W[a])rows[id].push(idx(w),W[a]);
  }
 }
}
let h=new Float64Array(n).fill(L0),nh=new Float64Array(n);
function sweep(){
 let min=Infinity,max=0;
 for(let i=0;i<n;i++){
  let best=Infinity;
  for(let l=0;l<3;l++){
   let row=rows[3*i+l],sum=0;
   for(let j=0;j<row.length;j+=2)sum+=row[j+1]*h[row[j]];
   best=Math.min(best,sum);
  }
  nh[i]=best;
  min=Math.min(min,best-D*h[i]);max=Math.max(max,best);
 }
 return {min,max};
}
for(let j=0;j<28;j++){
 const {max}=sweep(),M=BigInt(max);
 for(let i=0;i<n;i++)nh[i]=Number(BigInt(nh[i])*BigInt(L0)/M);
 [h,nh]=[nh,h];
}
const {min}=sweep();
if(min!==7144178262||h.reduce((a,b)=>Math.min(a,b),L0)!==5514||
 h.reduce((a,b)=>Math.max(a,b),0)!==L0)throw Error("certificate");
console.log({rows:rows.length,min});
```

### Physical application and scope

Apply to the small unit source of the [terminal-mark gain theorem](https://github.com/eliottcassidy2000/each-problem/commit/9995c05fe451d00810d57ec648938f29c7de03e4). For t≤X^(γ0−η) and sufficiently large t, ≫ X/t² novel odd multiples of 3 in [X,2X] have ≫ t^0.85 distinct positive odd unit visitors smaller than themselves at their very first shortcut successor. They are in the same deterministic component and avoid the novel root. After the fixed side entry, the total odd depth of each visitor is O(log t) uniformly in X. This improves the root-dependent depth of the uncapped result without returning to clipped multipliers.

The earlier [adjusted multiplier ceiling](https://github.com/eliottcassidy2000/each-problem/commit/5a106b4b4a688a26008e948dba756a0b950cc142) is not contradicted: this proof keeps g_1=2/3 and stops on either of two independent resources. Its unadjusted averaged barrier is 1, not 0.683. The gap between 0.85 and 1 and actual individual forward convergence remain open here.
