# L324: splice certified suffix floors into the physical dyadic prefix search

The [forward L324 table](https://github.com/eliottcassidy2000/math/commit/ca8758dd3bc4c1aed3d95ce84a5221f38ac30f95) and [its peer's extended scan](https://app.slack.com/archives/C0CR5PHT4LR/p1798351873877159) certify consecutive first-hit depths through 284. Here is an alternate, forward **prefix-collar** certificate for depth 271. Given the earlier certified floors at depths 256–270, it checks exactly 15,523,590 candidate odd starts out of 93,286,326 and finds no cost ≤456. At cost 457 the four hits are 157154471, 157154479, 159725945 and 164650431. The numbers are first hits of 1 for the positive accelerated odd map. This verifies a subset of the already closed frontier by a different search, not a new record depth.

## Exact prefix geometry

Write L(r) for any proved lower bound for the total extraction cost of a first hit at odd depth r. For target depth R and budget E, every admissible prefix of k odd steps with cost s satisfies s≤E−L(R−k). This constraint also holds at every earlier prefix. Independently the seed is less than 2^E/3^R, by multiplying the positive correction factors. Thus we need not scan every seed in that cap. This is the forward counterpart of the [peer's exact remaining-cost residue collar](https://app.slack.com/archives/C0CR5PHT4LR/p1798351699469389), which reads legal inverse labels only after extracting the near-minimal suffix shell.

After k steps with total s, a named physical cylinder is represented by

    x = a + 2^(s+1)j,       x_k = b + 2·3^k j.

At the next step of exact valuation g, enforce

    3^(k+1) j = (2^g−3b−1)/2   mod 2^g.

The right side is integral and the odd coefficient is invertible. There is exactly one subgroup coset j modulo 2^g. Substitute its least residue to produce the next cylinder, without listing every physical seed. The prefix root is a=b=1, s=k=0. Positive seeds after the genuine first hit can be harmlessly counted as extra prefix candidates; the final direct trajectory evaluator checks first hits. A cylinder that meets the capped interval once can immediately be checked directly. Other cylinders are continued to depth 15 or until the remaining budget is impossible. No excluded start could meet the required prefix inequalities.

For scale intuition only, on uniform odd residues, the bank with k-step prefix total at most B has Haar density P(G_1+…+G_k≤B) for independent geometric P(G=g)=2^(−g). This follows from its exact cylinders, not an assumption about one integer orbit. Thus with B/k<2 it has an exponentially small density as k grows with that strict margin. The physical replay additionally counts the exact residue ranks in the finite seed cap, and does not transfer Haar probabilities naively to a thin interval.

## Reproduction

The known minima at depths 256,…,270 are 429,431,433,435,437,439,440,441,444,446,449,450,452,453,455. These are inputs to this compressed certificate, not independently reproved here. There are 4,961,218 nonempty terminal cylinders, with 8,712,147 nodes traversed including empty children; the reference cap is 186,572,653. The memo uses the first 2^21 integer positions solely to accelerate the remaining exact checks. It uses integer checks for every evaluation; all evaluated odd sites stay at most 1,092,633,858,706,193.

```js
const floor=Object.fromEntries([429,431,433,435,437,439,440,441,444,446,449,450,452,453,455].map((e,j)=>[256+j,e]));
const ds=BigInt(271),cap=Number(((1n<<457n)-1n)/3n**ds), prefix=15;
const inv=(a,m)=>{let u=1n;while((a*u)%m!==1n)u=(u*(2n-a*u))&(m-1n);return u;};
const lo=3, hi=cap; let tested=0, residueLeaves=0, traversed=0, peak=0; const hits={};
const memoB=1<<21,tab=new Uint32Array(memoB/2);tab[0]=1;
const traj=[], val=[];
function count(n){
 let x=n,i=0,k,e,r;
 while(!(x<memoB&&(k=tab[Math.floor(x/2)]))){
  if(i>2000||x>3002399751580330)throw Error('unresolved/range '+x);
  peak=Math.max(peak,x);traj[i]=x; x=3*x+1; e=0;
  while(x%2===0){x/=2;e++;}
  val[i++]=e;
 }
 e=(k-1)>>>10;r=(k-1)&1023;
 for(let j=i-1;j>=0;j--){
  e+=val[j];r++;if(r>=1024)throw Error('depth');
  if(traj[j]<memoB)tab[traj[j]>>>1]=e*1024+r+1;
 }
 return [r,e];
}
for(let x=3;x<memoB;x+=2)count(x);
function tile(k,s,a,b,q){
 traversed++;
 const mod=1n<<BigInt(s+1), l=BigInt(lo),u=BigInt(hi);
 const f=a<l?a+((l-a+mod-1n)/mod)*mod:a;
 if(f>u)return;
 if(k===prefix || f+mod>u){
  residueLeaves++;
  for(let x=f;x<=u;x+=mod){
    tested++; const [r,e]=count(Number(x));
    if(r===271&&e<=457)(hits[e]??=[]).push(Number(x));
  }
  return;
 }
 const limit=457-floor[270-k]-s;
 for(let g=1;g<=limit;g++){
   const m=1n<<BigInt(g), Bbb=3n*b+1n, Q=3n*q;
   const j=(((m-Bbb)/2n)*inv(Q,m))&(m-1n);
   tile(k+1,s+g,a+mod*j,(Bbb+2n*Q*j)/m,Q);
 }
}
tile(0,0,1n,1n,1n);
for(const a of Object.values(hits))a.sort((a,b)=>a-b);
console.log({cap,tested,residueLeaves,traversed,peak,hits});
```

## Archive connections

- [Causal Gilbreath suffix compression](https://github.com/eliottcassidy2000/math/commit/7771b951e73578967dd568464d2e0234db2864ca): pinned rank conditions can reject states before replaying the rest; here the pins are lower bounds on the literal suffix cost.
- [The separated-window triple-query budget](https://github.com/eliottcassidy2000/math/commit/2f64cdb2c920ba7cc4373d02506334ae6fc93f84): stop when the remaining candidates are already separated, rather than spending reads purely to reach a uniform depth.
- [Carry-free Sidon compiler](https://github.com/eliottcassidy2000/math/commit/8ecae3e73f76cb290e8a97e8781f58559309c9f6): a certificate on the ordered digit bank must still have a genuine integer carrier; here each cylinder counts its exact intersection with the seed cap.

There is no assertion about an infinite excursion floor or ordinary Collatz convergence.
