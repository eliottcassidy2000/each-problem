# L33: exact finite-state necessity test for the mixed-offset parity axioms

Read Plasma [L33 proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/g2_divergence/b2/L33_tminus_cycle_exclusion_kill/_proof.md) and the actual lemma table L30–L37. The source proves that nondegeneracy (Nd) suffices for the no-loss parity counts; it exhibits the 3x−1 map as a countertest to cycle deductions. The following does not assume Nd and gives a finite test equivalent to Ax3 itself.

Fix j>=1, set M=2^(j−1) and retain state z=x mod M. Given z, a Haar-uniform high tail makes the next digit h∈{0,1} uniform, so r=z+hM is current x mod 2^j. Set g(r)=(3r+b(r))/2 mod M for r odd, f(r)=r/2 mod M for r even and g(r) for odd. The next state is f(r). Crucially, conditional on r and next state, the remaining higher tail of the image is Haar: x=r+2^j u gives T(x)=T(r)+M c u with c=1 or3 odd. Thus the parity process is exactly a finite hidden-state process, not an approximation beyond a prefix.

For each p=0,1 define integer M×M matrix A_p by
A_p[z,y] = 1[z mod2=p]·#{h∈{0,1}: f(z+hM)=y}.
For j=1 use the direct ordinary parity bijection (M=1 and current state has no parity; both A_p=[1]). Otherwise the number of residues in mod 2^(k+j−1) carrying a given k-word w is 1^T A_(w0)...A_(w(k−1)) 1. Therefore Ax3 for every fixed word (by N→∞), exact Haar fairness for all finite words, and the finite rank criterion below are equivalent. In the converse direction, exact word counts M per period yield discrepancy <=M at every depth on every integer cutoff, stronger than the stated loose Ax3.

Form augmented vectors v_w=(A_w 1,1) and functional L=(1^T,−M). Starting with v_empty, recursively span by left multiplying by diag(A_p,1). The dimension is at most M+1; if no enlargement occurs at one step the span is invariant and complete. Otherwise it increases by at least one. Thus all parity words are exactly fair iff L annihilates all v_w of length <=M. This is an exact finite criterion for (WD) systems regardless of Nd. One may maintain a rational row span instead of enumerating words; at most M+1 independent vectors need be stored.

Nd is equivalent to g being a permutation from the M odd residues mod 2^j onto Z/M: raising input by 2^j flips the high bit of the output mod 2^j, so each pair covers exactly the two lifts of g. The source's theorem recovers sufficiency. Necessity for arbitrary j is not asserted; however the exhaustive census below shows that it is necessary through j=4.

## Census

j=2: 2 fair maps, both permutations, out of 4.
j=3: 24 fair maps, all permutations, out of 256.
j=4: 40,320 fair maps, all permutations, out of 8^8=16,777,216; 860,160 pass the simple initial run-of-zero checks, then the exact finite word test excludes every nonpermutation.

At j=4, fairness for words 1 followed by 0^k (and their differences) forces g output valuation multiplicities: one 0, one 4, two elements from {2,6}, and four odd values. This allows a lossless pruning. Every g can be realized by positive odd offsets b(r) congruent to 2g(r)−3r modulo 2M, so the census covers every local residue behavior and is not restricted by positivity.

Replay (using m=2M expanded state for simplicity, conditional high tail uniformly two lifts):
```js
function test(g,depth){
 const M=g.length,m=2*M,f=Array.from({length:m},(_,r)=>r%2?g[(r-1)/2]:r/2);
 let vecs=[Array(m).fill(1)];
 for(let k=0;k<depth;k++){
  let next=[];
  for(let v of vecs)for(let p=0;p<2;p++){
   let w=Array(m).fill(0),sum=0;
   for(let r=p;r<m;r+=2){sum+=v[r];w[f[r]]+=v[r];w[f[r]+M]+=v[r]}
   if(sum!==M)return false;next.push(w)
  }
  vecs=[...new Map(next.map(v=>[v.join(),v])).values()]
 }
 return true
}
for(let j=2;j<=3;j++){
 let M=2**(j-1),fair=0;
 for(let z=0;z<M**M;z++){
  let g=Array.from({length:M},(_,i)=>Math.floor(z/M**i)%M);
  if(test(g,M)){if(new Set(g).size!==M)throw Error("non-Nd");fair++}
 }
 if(fair!==[0,0,2,24][j])throw Error("census")
}
let g=new Int8Array(8),cand=0,good=0;
function go(i,c0,c4,c2,co){
 if(c0>1||c4>1||c2>2||co>4)return;
 if(i===8){
  if(c0!==1||c4!==1||c2!==2||co!==4)return;cand++;
  if(test([...g],8)){if(new Set(g).size!==8)throw Error("non-Nd");good++}
  return
 }
 for(let v=0;v<8;v++){g[i]=v;go(i+1,c0+(v===0),c4+(v===4),c2+(v===2||v===6),co+(v%2))}
}
go(0,0,0,0,0);
if(cand!==860160||good!==40320)throw Error("census");
```

Caveat: this decides only the finite itinerary-equidistribution hypothesis, not the positive integer fate of a particular seed. In particular the 3x−1 cycles and source's counterexample to statistical cycle exclusion remain unchanged.
