# Seven-step reset and exact forward density of the residue-priced Collatz bank

**Status:** exact fixed-prefix natural-density theorem for one explicit selected inverse policy. It is not convergence, full inverse coverage, or a deterministic return bound for all integers.

The [earlier residue-priced bank](https://github.com/eliottcassidy2000/each-problem/commit/ed2664d9f50e3dfd80408028b9f8ba4d9776a279) has a verified integer potential V on the 1458 units mod M=3^7, max V=22, V(5)=8. For each y mod N=3M it selects the first two qualifying inverse exponents k<=8, satisfying x=(2^k y-1)/3 a 3-unit and 5k+V(x)<=26+V(y). The exact checksum is reproduced below.

## 1. Physical forward register

For a positive odd 3-unit x, write k=v2(3x+1), y=(3x+1)/2^k. The selected-edge predicate is determined by x mod M and k: y mod N is computed directly by (3x+1)2^(-k) mod N. In particular the division by 3 in the inverse rule does not grow the forward state. Define W[x,y mod M] += 2^(8-k) whenever k<=8 is selected at y mod N.

For each fixed successive exponent word k_0,...,k_{r-1}, the exact condition on an odd integer start is one residue class among odds modulo 2^(1+sum k_i). This follows inductively: the affine numerator for the intermediate y has odd slope 3^i, so extending by one prescribed valuation selects uniquely one of the 2^k possible lifts. Distinct words are disjoint. CRT makes that dyadic condition independent of any prescribed unit residue mod M of the start. Consequently in the finite-prefix probability law the exponents are independent with probabilities 2^(-k), k>=1. For infinitely many possible words at finite r, the natural-density formula follows by truncation: restricting each k<=K leaves a finite disjoint union, of density (1-2^(-K))^r, approaching 1. No assumption about infinite-time positive integer dynamics is used.

Thus the exact conditional density of r consecutive selected edges is (W^r 1)[x]/256^r. Let U=W^7 1 and Q=WU. All U[x]>0; the exact integer replay establishes
```
256*98463*U[x] <= 100000*Q[x] <= 256*98464*U[x].
```
By positivity this propagates under W. For r>=7 the density lies between (U[x]/256^7)*0.98463^(r-7) and (U[x]/256^7)*0.98464^(r-7), uniformly across every unit residue of the starting point.

## 2. The whole forward chain forgets its initial ternary mark exactly

For any prescribed k>=1 use the affine map f_k(x)=(3x+1)2^(-k) mod M. The difference between trajectories following the same word of seven exponents is multiplied by 3^7 times a unit, hence vanishes mod M. So after seven odd steps the full (not killed) forward chain is exactly independent of the initial residue. Its stationary residue law is the distribution of a seven-exponent random word starting at 1. The selected/missed predicate at step i>=7 is now determined by the eight exponents k_{i-7},...,k_i. In the fixed-prefix density law, each of the eight subsequences of miss indicators spaced by eight steps consists of independent identically distributed Bernoulli variables with a common mean p.

The exact stationary mean p can be tightly enclosed by cutting off the first seven exponents at K=32. Propagate their integer weights 2^(32-k), with total denominator 2^(32*7). For each resulting state multiply by its rejected current-step weight 256-row_sum(W); divide by 256*2^(32*7). Missing mass at most 1-(1-2^(-32))^7. Integer comparisons yield
```
0.01539894966 < p < 0.01539895130.
```
This is a different statistic from the all-selected survival rate above. In particular the finite-prefix mean miss count after the initial seven steps is exactly (r-7)p. For L=r-7>=8 the natural density of starting odds in any initial unit class for which the miss fraction over these L steps differs from p by >=epsilon is at most
```
16 exp(-2 floor(L/8) epsilon^2).
```
Indeed each of the eight disjoint index progressions has at least floor(L/8) independent Bernoulli variables; the elementary Hoeffding bound on each and the union bound imply the result. This is a controlled finite-horizon density statement, not a uniform assertion on individual positive integer trajectories.

## 3. Relative cylinder mass vs every branch

Each selected inverse r-edge ordered address has total shortcut length <=floor((26r+22)/5). Its corresponding forward valuation cylinder, among odds in the matching ternary class, has mass at least 2^(-floor((26r+22)/5)). This is relative to the selected address, not a point mass of an integer or a uniform physical-ball lower bound.

In fact arbitrarily long actual prefixes miss the selected policy at EVERY edge, even within the known basin of 5. From y=5 choose at every inverse step the least k in 9,...,14 such that 2^k y=1 mod3 but not mod9, and take (2^k y-1)/3. Such a k always exists by period six mod9; two choices are live. The first four new vertices are 853,291157,99381589,33922249045 with exponents 9,10,10,10. All are positive odd 3-units and reach 5. Reversing a finite prefix gives an actual forward branch with an arbitrarily long all-miss prefix. No universal re-entry time follows from the selected-cylinder bound or even the exponential concentration law.

## Replay

```js
const M=3**7,N=3*M;
const check=b=>{if(!b)throw Error("failed")};
const options=Array.from({length:N},(_,z)=>{
  if(z%3===0)return [];
  let arr=[],pow=2;
  for(let k=1;k<=24;k++,pow=2*pow%N){
    const t=pow*z-1;
    if(t%3===0&&t%9!==0)arr.push([k,(t/3)%M]);
  }return arr;
});
let v=new Int32Array(M),round;
for(round=1;round<=100;round++){
 const w=v.slice();
 for(let y=1;y<M;y++)if(y%3)for(let j=0;j<3;j++){
   let a=Infinity,b=Infinity;
   for(let [k,x]of options[y+j*M]){
     let c=5*k+v[x];if(c<a){b=a;a=c}else if(c<b)b=c;
   }w[y]=Math.max(w[y],b-26);
 }if(w.every((z,i)=>z===v[i]))break;v=w;
}
check(round===35&&Math.max(...v)===22&&v[5]===8);
check(v.reduce((a,b,i)=>(a+(i+1)*b)%1000000007,0)===10536296);
const select=options.map((xs,z)=>xs.filter(([k,x])=>k<=8&&5*k+v[x]<=26+v[z%M]).slice(0,2).map(([k])=>k));
check(select.every((a,z)=>z%3===0||a.length===2));
const units=Array.from({length:M},(_,i)=>i).filter(i=>i%3);
const inv=Array(33).fill(1);for(let k=1;k<inv.length;k++)inv[k]=inv[k-1]*((N+1)/2)%N;
const W=Array.from({length:M},()=>[]);
for(let x of units)for(let k=1;k<=8;k++){
 const y=(3*x+1)*inv[k]%N;
 if(select[y].includes(k))W[x].push([y%M,BigInt(2**(8-k))]);
}
const apply=x=>W.map(row=>row.reduce((s,[y,w])=>s+w*x[y],0n));
let a=Array.from({length:M},(_,i)=>BigInt(i%3!==0));
for(let r=0;r<7;r++)a=apply(a);
let b=apply(a);
check(units.every(x=>a[x]>0n&&256n*98463n*a[x]<=100000n*b[x]&&100000n*b[x]<=256n*98464n*a[x]));
let p=Array(M).fill(0n);p[1]=1n;
const K=32;
for(let r=0;r<7;r++){
 let q=Array(M).fill(0n);
 for(let x of units)if(p[x])for(let k=1;k<=K;k++){
   let y=(3*x+1)*inv[k]%M;q[y]+=p[x]*(1n<<BigInt(K-k));
 }p=q;
}
const miss=p.reduce((s,w,x)=>s+w*(256n-W[x].reduce((s,[,w])=>s+w,0n)),0n);
const denom=256n*(1n<<BigInt(K*7)),lost=denom-256n*p.reduce((s,w)=>s+w,0n);
check(miss*100000000000n>1539894966n*denom);
check((miss+lost)*100000000000n<1539895130n*denom);
let y=5n,example=[];
for(let i=0;i<4;i++)for(let k=9;k<=14;k++){
 let t=(1n<<BigInt(k))*y-1n;
 if(t%3n===0n&&t%9n!==0n){y=t/3n;example.push(String(y));break}
}
check(example.join(",")==="853,291157,99381589,33922249045");
```

## Archive transfer: S7078 and two other lenses

Actual source [signed sewing exact census](https://github.com/eliottcassidy2000/math/commit/dc92e2f68875921f6f6477ba13521c52494e8a45), math rotation base row2376, file 05-knowledge/results/twenty_four_signed_sewing_pi_20261207/sew.cjs, 49 lines read. Its XOR union-find passes every reflected non-spine arc relation as a named equality or offset and fixes an endpoint using a distinguished constant node. Free-component count gives the exact solution cube for each permutation; the later loop check uses literal path arcs, not only rank. The same finite exact-register principle appears here, but the state operation is forward affine contraction of a ternary mark, not XOR equivalence. The seven-step loss of initial residue is a direct multiplication-by-3 theorem, and does not imply selected forward survival. This is a transfer of the named finite register method, not an all-order classification of signed sewings.

[Resonance-debt calculation](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47) measures separate signed pair-type contributions; no independent global Lonely Runner claim is assumed. [H versus Euler residue](https://github.com/eliottcassidy2000/math/commit/0e1a7f0a2174ec484af7347569ae56611be677b8) records I(2)=I(-1) mod3 for integer coefficient polynomial I, another exact residue loss that says nothing about full H reconstruction. In contrast these forward ternary transitions forget the initial mark after seven steps even though the marked eight-exponent history can still distinguish misses.

Credit: the first forward-register and all-miss construction were independently suggested in research scouting; the exact replay, seven-step reset, stationary mean and finite-horizon concentration above extend that calculation.
