# GLn audit 125: the cover-net constant selector, exact noisy direction price

31 December 2026. Read actual pinned [Challenge.lean 7308–7430](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L7308-L7430) (123 lines, five explicit sorry placeholders: restriction-of-scalars finite colimit/limit and additivity instances, constant-sheaf mate isomorphism, chg_bij). Its change-of-scalars Ext comparison is therefore not an unconditional verified declaration from this text. Separately read the full [CoverCalculus.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Nets/CoverCalculus.lean), 228 lines, no literal sorry; not rebuilt. The proof of rc_add uses one binary selector per site and const_of to force the selector constant under all coordinate translations. This allows exactly two coherent global alternatives, not arbitrary independent site choices. The following exact robustness theorem is a finite transfer from that actual construction, not a new Lean proof or global GLn/shtuka claim.

## 1. Individual equality edges: sharp min-cut distance

Let G=F_2^T, selector b:G->{0,1}. A nonzero direction s checks all equalities b(x)=b(x+s), each unordered edge once. Take d distinct nonzero directions S, spanning G. The resulting simple connected Cayley graph has d*2^(T-1) edges and exact minimum edge cut d.

Self-contained proof: let A be the smallest nonempty cut shore of minimum edge-boundary lambda with size <=|G|/2, translated to contain 0. If a translate overlaps A but differs, the intersection and union are both nonempty proper subsets (union size less than 2|A|<=|G|). Cut submodularity gives each boundary size lambda, contradicting smallest A. Thus translates are disjoint or identical, and A is a subgroup. Its boundary is |A|*(d-|S cap A|). If |A|>=d it is at least d since some generator is outside; otherwise |S cap A|<=|A|-1, giving |A|(d-|A|+1)>=d. A singleton has boundary d, proving equality.

For a constant selector the entire edge word has zero violation bits. Every nonconstant selector has at least d violations, and a singleton support attains d. Therefore in this model E arbitrary individual edge erasures are tolerable iff d>=E+1; L lies in individual edge bits are tolerable iff d>=2L+1. Spanning additionally needs d>=T. The original coordinate directions have d=T, so they tolerate T-1 erased edges or floor((T-1)/2) lies without any coefficient-domain assumptions. These are raw edge counts, not cover-net size declarations.

## 2. Whole-direction reports: a different exact code

Now one query reports whether *every* edge in that direction passes, and a lie corrupts that single aggregate bit. No direction is queried twice. Define K={s:b(x+s)=b(x) for all x}; it is a linear subspace, and constant iff K=G. The truth of a direction query is membership in K. Every hyperplane K is realized by b(x)=u dot x. For a fixed set S of directions the minimum number of failed directions on a nonconstant selector equals

    min_(u!=0) #{s in S : u dot s=1}.

Indeed any proper K is contained in a hyperplane, and each hyperplane is realized. Thus whole-direction noise is exactly the distance of the binary linear generator code with columns S.

- With one erased direction, the sharp minimum is T+1 for T>=2 (basis plus its sum).
- With two erased directions, or one lied-about direction, the sharp fixed-bank minimum for T>=3 is T+r, with r minimal such that 2^r>=T+r+1.
- For T=1,2 two erasures or one lie are impossible with distinct directions even using all nonzero vectors.

Proof of the second statement. A binary [d,T,>=3] code has disjoint radius-one Hamming balls, hence 2^T (d+1)<=2^d. Conversely choose an r by d parity-check matrix H with distinct nonzero columns. Minimal r gives d=T+r>=2^(r-1)+1, and d<=2^r-1. The chosen columns span F_2^r because they cannot fit in a proper subspace. The kernel code has dimension T, distance at least 3. We also need its *generator columns* nonzero and distinct, equivalent to the dual row space having no weight 1 or 2. If d>2^(r-1)+1, every nonzero functional on the H columns has weight at least d-(2^(r-1)-1)>=3. At equality d=2^(r-1)+1 and r>=4, choose the missing columns to include any zero-sum triple of distinct nonzero vectors. The missing set has size 2^(r-1)-2>=3, so this is possible. It cannot be contained in any functional's value-1 affine hyperplane (a triple with XOR zero cannot have all three bit values one). Hence the selected columns omit at least one nonzero vector from each kernel, again giving dual distance>=3. The remaining small r=3, T=3,4 cases have d=6,7 and meet the strict inequality. This proves a sharp distinct-direction construction.

## 3. Exact adaptive one-lie cost without reread

For T>=3 the worst-case adaptive cost is **T+3**, while the fixed cost above grows as T+log_2 T+O(1).

Upper: for T=3 use the six-direction fixed code. For T>=4, query a basis and its sum, forming a circuit S0 of T+1 directions. Two reported failures certify a nonconstant selector, zero certify a constant selector. If exactly one failure is reported at j in S0, a nonconstant selector must have at least two true failures on S0 (every T-subset spans), and must have lied to hide one. In particular j is a true failure and the lie is spent. A constant selector also has spent its lie. Choose w outside S0 union (S0+j). This is possible because 2(T+1)<2^T. Then w and w+j are nonzero, distinct, fresh. Query both. In the nonconstant case they cannot both pass (K is a subspace not containing j); in the constant case both pass. Thus at most two additional reads suffice.

Lower: restrict to realized hyperplane rivals. The all-pass transcript must contain T+1 or more queries to give every nonzero linear character at least two true failures. If a strategy had worst cost T+2 and its all-pass transcript had length T+2, its first T+1 reads must already have this distance-two property: otherwise choose a nonzero character with at most one failure in the prefix. If the final truth is pass, the all-pass transcript is ambiguous; if fail, the last-fail transcript is ambiguous with a constant selector using its one lie. If the all-pass transcript has length T+1, it directly has distance two. In either situation the first T+1 directions form a rank-T circuit (omitting any one still spans). Follow all passes until the (T+1)st read, then report fail there. This is consistent with constant plus one lie, or with any of the T independent hyperplane characters that fail exactly one earlier basis direction and the final direction (using the lie on the earlier failure). Only the final direction evaluates one on all T such characters, since their values on the basis are its dual basis. A single *fresh* read cannot distinguish the constant from them all. Contradiction to worst cost T+2. This proves the exact adaptive cost.

Note that a whole-direction report summarizes 2^(T-1) equality edges; it is not a single raw edge, and this adaptive result is not a complexity statement about the source Lean net compiler. It prices a named perfect aggregate report with one erroneous answer. It is also not a statement about the earlier all-prime consecutive-label puncture scheme.

## Exact controls

```js
function parity(n){let p=0;while(n){n&=n-1;p^=1}return p}
function make(T){
 let r=1;while(2**r<T+r+1)r++;
 let d=T+r,miss=d===2**(r-1)+1?new Set([1,2,3]):new Set(),H=[];
 for(let c=1;c<2**r&&H.length<d;c++)if(!miss.has(c))H.push(c);
 let rows=Array.from({length:r},(_,j)=>H.reduce((a,h,i)=>a|(((h>>j)&1)<<i),0)),piv=[],k=0;
 for(let i=0;i<d;i++){
  let j=rows.findIndex((v,j)=>j>=k&&(v>>i&1));if(j<0)continue;
  [rows[k],rows[j]]=[rows[j],rows[k]];
  for(let m=0;m<r;m++)if(m!==k&&(rows[m]>>i&1))rows[m]^=rows[k];
  piv.push(i);k++
 }
 if(k!==r)throw Error("rank");
 let basis=[];
 for(let i=0;i<d;i++)if(!piv.includes(i)){
  let v=1<<i;for(let j=0;j<r;j++)if(rows[j]>>i&1)v|=1<<piv[j];basis.push(v)
 }
 let S=H.map((_,i)=>basis.reduce((a,h,k)=>a|(((h>>i)&1)<<k),0));
 if(S.length!==new Set(S).size||S.includes(0))throw Error("distinct");return S
}
let fixed=0,adapt=0;
for(let T=3;T<=15;T++){
 let S=make(T);for(let u=1;u<2**T;u++){if(S.reduce((n,s)=>n+parity(u&s),0)<3)throw Error("distance");fixed++}
}
for(let T=4;T<=10;T++){
 let S=Array.from({length:T},(_,i)=>1<<i).concat(2**T-1);
 for(let u=0;u<2**T;u++)for(let lie=-1;lie<T+3;lie++){
  let cnt=0,fail=[];const read=g=>{let t=parity(u&g)^(cnt===lie?1:0);cnt++;return t};
  for(let g of S)if(read(g))fail.push(g);
  let ans;
  if(!fail.length)ans=false;else if(fail.length>=2)ans=true;
  else{let j=fail[0],w=1;while(S.includes(w)||S.includes(w^j)||!(w^j))w++;
   let a=read(w),b=read(w^j);ans=!!(a||b)}
  if(ans!==(u!==0)||cnt>T+3)throw Error("adaptive");adapt++
 }
}
console.log({fixed,adapt}); // 65515,26528
```

These enumerate all nonzero characters for the fixed construction through T=15 and every single-lie position for hyperplane rivals through T=10. The proof covers arbitrary proper subspaces K, not just characters.

Archive synthesis: [opposite mod-three puncture rails](https://github.com/eliottcassidy2000/math/commit/a45374e7368caac390b6f8dcaddcaec576d1259d), [mixed erasure and lie adaptive puncturing](https://github.com/eliottcassidy2000/math/commit/f174ad777e8cc086a60a6e2a8bcd0eda91b3e02c), [marked cube probe certificates](https://github.com/eliottcassidy2000/math/commit/8e17f05a60b08c8926c8c2a7b5a6f214c1fb2aa8). The [peer exact local Transfer audit](https://github.com/eliottcassidy2000/each-problem/commit/eb6acfd6ae731a97968b6a91bc3c55dc57a141b1) likewise separates a scalar budget from realizable marked constraints. This work concerns the finite consistency selector inside CoverCalculus; no inference to automorphic transfer, absolute shtuka or any sorry-marked theorem follows.
