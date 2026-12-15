# Error-correcting terminal tie equations from a Pascal suffix

**Scope.** A later edge supplies signed equations for unknown labels at fixed offsets J within a suffix of length S=2^m. The earlier labels and non-erased suffix labels are known. Allow e wrong equations and u missing equations from a named bank of depths. A wrong report may corrupt its signed coefficients as well as its right-hand side. This extends the [zero-error rank detector](terminal-ties-pascal-suffix-reconstruction.md), not the prime-wall prediction.

## Exact distance and decoder

By Lucas, the correct coefficient at offset j in depth residue v is 1 mod 2 iff j⊆v as bit masks. On each bit lift, the residual right-hand side on a good equation therefore reads the Boolean polynomial
`f(v)=sum_(j in J) b_j product_(i in j) v_i`.
Suppose the bank includes q(v) readings at v, with q *antitone* under inclusion; if the actual availability W is arbitrary use q(v)=min_(a⊆v) W(a), the largest antitone sub-bank. Define
`D = min_(j in J) sum_(v⊇j) q(v)`.
If D>0, the exact minimum distance of the full bank over Z/2^k, for any k≥1, is D. In particular **2e+u<D** suffices and is sharp as a uniform observation guarantee over this ring. For one copy of each depth, D=2^(m−max popcount(j)); this is the distance of the selected monomial subcode of the binary Reed–Muller code, not a claim that prime tapes form a linear code.

Proof and decoding: visit monomials in decreasing degree. For any given j, subtract the contributions of already decoded strict supersets. Fix the bits outside j and XOR the 2^|j| reports on that subcube. This returns b_j, since every monomial missing a variable of j cancels. For each outside pattern, form q(v_max) disjoint groups of copies, one observation at each vertex, where v_max has every bit of j set. Antitonicity guarantees those copies exist. Summing over outside patterns gives D_j groups. Each corrupt report can spoil at most one group, and each erasure can remove at most one. Majority therefore gets b_j if 2e+u<D_j. Unrelated higher monomials need not be subtracted; they still miss a bit of j. Repeat by increasing bit of each unknown label, subtracting the known lower-bit partial solution with the actual supplied equations before division by the current power of two; a nonintegral residual can be counted as a bad report. Thus errors in a sign word on a failed row are not assumed to look like random bit flips. For exact integer labels with a known finite range, lift beyond its width.

For distance, a nonzero difference over Z/2^k has a lowest nonzero bit. Pick a maximal monomial j of that bit; its derivative across each group is 1, so at least D_j row readings differ. Conversely the difference supported at minimizing j with coefficient 2^(k−1) is nonzero precisely on v⊇j and has weight D. This also gives the usual sharp ambiguity at 2e+u≥D in the unrestricted modular observation code. There is no claim that its extremal pair consists of positive increasing labels, obeys the underlying sign chamber, or consists of actual prime tapes.

For arbitrary (not necessarily antitone) multiplicities, the same decoder still works with group count
`D'_j = sum_(t⊆complement(j)) min_(r⊆j) W(t∪r)`
and lower bound min_j D'_j; there is no need to discard to the common sub-bank if all groups can be indexed. The exact weighted distance formula above is asserted only for antitone banks.

## Prime tape check

With S=256 and J all offsets of at most four set bits (163 unknown positions), the antitone sub-bank improves on q_min full copies at 4,338 of the 15,647 scanned endpoints strictly after 41617 through the 20,000th prime 224737. At endpoint **206933**, q_min=17 would give distance 272; the antitone rule certifies **410**, tolerating 204 arbitrary corrupt reports with no erasures, versus 135 under uniform thinning. This assumes the other 93 labels and the earlier prefix are known and that the marked depth addresses and reports are supplied. The census is about redundancy, not about where new ties will occur.

```js
const P=[],B=new Uint8Array(250000);
for(let p=2;p<B.length;p++)if(!B[p]){P.push(p);for(let j=p*p;j<B.length;j+=p)B[j]=1}
const A=new Int32Array(20000), W=new Uint16Array(256);
const pc=Array.from({length:256},(_,n)=>n.toString(2).replace(/0/g,"").length);
let gains=0, nGood=0, best=null;
for(let n=0;n<20000;n++){
  W.fill(0);let x=P[n],y=A[0];A[0]=x;
  for(let d=1;d<=n;d++){let t=A[d],z=Math.abs(x-y);if(!z)W[d&255]++;A[d]=z;x=z;y=t}
  if(P[n]<=41617)continue;
  let q=Math.min(...W);if(!q)throw Error(n);
  let V=Array.from(W);
  for(let b=1;b<256;b<<=1)for(let i=0;i<256;i++)if(i&b)V[i]=Math.min(V[i],V[i^b]);
  for(let b=1;b<256;b<<=1)for(let i=0;i<256;i++)if(!(i&b))V[i]+=V[i|b];
  const d=Math.min(...V.filter((_,i)=>pc[i]===4));
  if(d>16*q)gains++;
  if(d-16*q>(best?.gain??-1))best={p:P[n],d,q,gain:d-16*q};
  nGood++;
}
console.log({nGood,gains,best,last:P[19999]});
```
