# A raw-clock finite-range all-miss bound for the residue-priced Collatz policy

Extends the [exact seven-step reset](https://github.com/eliottcassidy2000/each-problem/commit/cf2de1b42e13e6b6063b9a4ea7a87e01958a991c) and the [all-miss odd-clock certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798691457319219). The latter counts completed odd steps; the theorem here instead bounds the number of *actual starting integers in a finite interval* before a raw-clock deadline.

Use the same M=3^7, N=3M, integer potential and selected-edge policy. Let k=v2(3x+1) for an odd unit x. The transition to y=(3x+1)/2^k costs k raw shortcut steps. All k>8 are rejected. This cost is exact between consecutive odd visits.

For each fixed initial ternary residue x, define F_x(K) as the probability of no completed selected edge by raw time K in the finite valuation-cylinder law. This is measurable from x mod M and the odd starting residue mod 2^(K+1): the remaining incomplete gap is recognized by its requisite even steps. Define the positive rejected transfer B(z) by weights (z/2)^k for all rejected k, with destinations mod M.

**Certificate.** At z=1591/1000, there exists integer h with 300000000<=h_x<=1000000000 on unit states and B(z)h<=(99/100)h. The exact 1458-row bound uses rejection lengths 1..40 plus the entire omitted tail, bounded by max(h)*(1591/2000)^41/(1−1591/2000). Candidate generation uses floating point; the following final inequalities are BigInt exact. The minimum candidate value is 300262356 and the maximum is 10^9.

```js
const M=3**7,N=3*M,L=40,units=Array.from({length:M},(_,i)=>i).filter(i=>i%3);
const options=Array.from({length:N},(_,z)=>{
 if(z%3===0)return [];
 let a=[],pow=2;
 for(let k=1;k<=24;k++,pow=pow*2%N){
  let t=pow*z-1;if(t%3===0&&t%9!==0)a.push([k,t/3%M]);
 }return a;
});
let V=new Int32Array(M),round;
for(round=1;round<=100;round++){
 let w=V.slice();
 for(let y of units)for(let j=0;j<3;j++){
  let a=Infinity,b=Infinity;
  for(let [k,x] of options[y+j*M]){
   let c=5*k+V[x];if(c<a){b=a;a=c}else if(c<b)b=c;
  }w[y]=Math.max(w[y],b-26);
 }if(w.every((x,i)=>x===V[i]))break;V=w;
}
if(round!==35||Math.max(...V)!==22||V[5]!==8||
 V.reduce((a,b,i)=>(a+(i+1)*b)%1000000007,0)!==10536296)throw Error("V");
const sel=options.map((xs,y)=>xs.filter(([k,x])=>k<=8&&5*k+V[x]<=26+V[y%M]).slice(0,2).map(([k])=>k));
if(!sel.every((s,y)=>y%3===0||s.length===2))throw Error("policy");
const inv=[1];for(let k=1;k<=L;k++)inv[k]=inv[k-1]*((N+1)/2)%N;
const e=Array.from({length:M},(_,x)=>x%3?Array.from({length:L},(_,i)=>i+1).flatMap(k=>{
 let y=(3*x+1)*inv[k]%N;return sel[y].includes(k)?[]:[[k,y%M]];
}):[]);
const a=1591,b=2000,w=Array.from({length:L+1},(_,k)=>(a/b)**k);
let h=Array(M).fill(1);
for(let i=0;i<25;i++){
 let v=e.map(row=>row.reduce((s,[k,y])=>s+w[k]*h[y],0)),mx=Math.max(...v);
 h=v.map(x=>x/mx);
}
let H=h.map((x,i)=>i%3?Math.max(1,Math.round(x*1000000000)):0);
if(Math.min(...units.map(i=>H[i]))<300000000||Math.max(...H)>1000000000)throw Error("range");
const A=BigInt(a),B=BigInt(b),den=B**40n;
let ww=Array.from({length:41},(_,k)=>A**BigInt(k)*B**BigInt(L-k));
for(let x of units){
 let sum=e[x].reduce((s,[k,y])=>s+ww[k]*BigInt(H[y]),0n);
 if(100n*((B-A)*sum+A**41n*1000000000n)>99n*(B-A)*den*BigInt(H[x]))throw Error("inequality");
}
```

**Raw-time renewal theorem.** A survivor at K uniquely consists of j completed rejected edges with total length s<=K and an unfinished next gap >K−s (when s=K this last condition is automatic). The latter has probability 2^(−(K−s)). Consequently the nonnegative series satisfies
```
sum_{K>=0} F_x(K) z^K = ((I−B(z))^−1 1)_x /(1−z/2).
```
Positivity and the certified h bound give <= 100*(10^9/(3*10^8))/(1−1591/2000) < 1700. In particular each F_x(K)<=1700 z^(−K), uniformly in x, with no independence assumption on successive misses.

**Finite-range integer statement.** For X>=2M, set K=floor(log2(X/(2M))). Then the full CRT period D=M*2^(K+1)<=X. In each ternary unit class, the survival set is exactly 2^K F_x(K) odd residues on the dyadic factor, and each combined class has at most X/D+1<=2X/D representatives in [1,X]. Summing the 1458 unit classes gives
```
# {positive odd 3-units x<=X: no completed selected edge by raw time K}
  <= (2/3)*1700*X*z^(−K)
  <= (3400/3)*z*(2M)^alpha X^(1−alpha),
alpha=log2(1591/1000)=0.6699338356...
```
Thus the exceptional set at a logarithmic raw horizon has an explicit O(X^0.330067) cardinality bound. This is much stronger than a fixed-horizon natural-density statement, and it avoids replacing the natural clock by a balanced six-exponent surrogate. The bound is asymptotic with a large explicit constant, and cannot rule out individual all-miss paths; the selected-edge policy is not a proof of eventual descent or Collatz. The certificate measures a single policy, not all allowable reverse branches and not a global δ_1=1 result.
