# S67: exact finite moat through 661, with all minimal carrier orders

The [archival session S67](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76) found H=63 at order eight and inferred the permanent moat {7,21} from sampling below 600 and source-padding monotonicity. The latter does not establish an unbounded spectrum. We now prove an exact larger finite-height statement and determine the smallest order for every height in it.

**Theorem.** Every odd 1<=H<=661 except 7 and21 has a tournament of order at most nine. Every H>1 in this range is first achieved at a strong tournament (that is, its minimum order allowing nonstrong boards equals its minimum strong order). Exact numbers of distinct heights having minimum order n=1,...,9 are
    1,0,1,1,4,12,58,243,9.
At order eight, the maximum is 661, and its missing odd values in [1,661] are exactly
    7,21,611,615,617,619,623,625,635,647,655.
In particular every odd 1..609 except 7,21 is already attained at order eight. All nine new holes at order eight have an explicit strong order-nine carrier, below. The all-order impossibility of 7 and21 is proved in [S66](https://github.com/eliottcassidy2000/each-problem/commit/c6f16f9b5a6bf717bf4df4d9bf0afe968172796a); we do not claim the unrestricted Chan–Pak conjecture.

## Exact subset-partition insertion tensor

For an old tournament A on n vertices, let E_i(S) count directed Hamilton paths of the induced subset S ending at i, and B_j(S) likewise starting at j (compute by reversing all arcs). Use the exact tensor formula inspired by the [distinguishing fixed-vertex atlas](https://github.com/eliottcassidy2000/math/commit/f830a560455ecf4c0e6c5c50dc993f97f13854f2):
    C_ij= sum over nonempty proper S of E_i(S) B_j(V\S).
Adjoin a vertex v whose outgoing shore is U. A Hamilton path in the new board uniquely splits at v; its two portions cover complementary subsets. Therefore
    H(A+v) = sum_{i notin U} E_i(V) + sum_{j in U} B_j(V)
              + sum_{i notin U,j in U} C_ij.
The two full-subset terms allow an empty portion. This correctly counts paths whose deletion of v is NOT an old Hamilton path. The old valid-slot sum is only a lower bound and cannot be used as equality. The exact tensor permits all apex masks in O(n²2^n+n²2^n) arithmetic per old board instead of running a separate subset DP for every mask.

Strong tournaments of order n>=4 have a strong (n−1)-vertex card, by the elementary cycle extension proof in [S66b](https://github.com/eliottcassidy2000/each-problem/commit/071d1eea8adacbd4de20934b022509f5fa1126ae). Generate all strong isomorphism classes at n=3..7 by mixed apex extensions, canonize degree-sorted upper arc words, and then scan all extensions at n=8 without needing to quotient the final layer. Counts at n=3..7 are 1,1,6,35,353. Exactly 46,848 mixed apex extensions were tested, yielding 297 distinct strong heights at order eight (and 320 distinct heights in all padded tournaments of order eight). Store first representative of each height. Ordered SCCs contribute a product of heights and sum of orders; the minimum-order multiplicative dynamic program verifies that no nonstrong tournament improves the minimum order of any attained height in the range. Since adding a source preserves height, the minimum-order table specifies every S_n for n<=8 in this range, and verifies full max order eight including all nonstrong boards. The nine residual witnesses all have strong induced topology, checked by reachability and direct subset DP.

## Nine exact new order-nine witnesses

Row masks bit j meaning arc to j; indices start 0.
611: 258,508,505,369,225,449,129,265,80
615: 2,508,505,113,481,449,385,265,9
617: 258,252,505,369,481,449,385,9,130
619: 2,252,505,369,225,193,129,265,115
623: 2,380,249,497,225,65,129,291,117
625: 258,508,505,113,481,193,385,9,168
635: 2,124,505,113,481,449,129,11,203
647: 2,124,121,241,481,193,129,7,239
655: 258,252,377,497,481,449,385,261,2

## Replay for orders <=8 (JS)
```js
function canon(A){let n=A.length,d=A.map(r=>r.toString(2).replace(/0/g,"").length),order=Array.from({length:n},(_,i)=>i).sort((a,b)=>d[a]-d[b]),groups=[];for(let v of order){let g=groups.at(-1);if(!g||d[g[0]]!==d[v])groups.push([v]);else g.push(v)}let best=null;function perm(g,k,cb){if(k===g.length){cb();return}for(let j=k;j<g.length;j++){[g[k],g[j]]=[g[j],g[k]];perm(g,k+1,cb);[g[k],g[j]]=[g[j],g[k]]}}function rec(i){if(i===groups.length){let p=groups.flat(),m="";for(let j=0;j<n;j++)for(let k=j+1;k<n;k++)m+=(A[p[j]]>>p[k])&1;if(best===null||m<best)best=m;return}perm(groups[i],0,()=>rec(i+1))}rec(0);return best}
function ep(A){let n=A.length,F=(1<<n)-1,D=new Uint32Array((F+1)*n);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;for(let S=1;S<=F;S++)for(let i=0;i<n;i++){let w=D[S*n+i];if(w)for(let R=A[i]&~S;R;R&=R-1){let b=R&-R,j=31-Math.clz32(b);D[(S|b)*n+j]+=w}}return D}
function table(A){let n=A.length,F=(1<<n)-1,B=A.map((_,i)=>F^A[i]^(1<<i)),E=ep(A),S=ep(B),C=Array.from({length:n},()=>Array(n).fill(0));for(let mask=1;mask<F;mask++){let rest=F^mask;for(let i=0;i<n;i++){let v=E[mask*n+i];if(v)for(let j=0;j<n;j++)C[i][j]+=v*S[rest*n+j]}}return [C,Array.from({length:n},(_,i)=>E[F*n+i]),Array.from({length:n},(_,i)=>S[F*n+i])]}
let cores=[{A:[2,4,1],H:3}],hist=[],find=new Map([[1,{n:1,A:[0]}]]),tests=0,at8=new Set();
for(let n=3;n<=7;n++){let h=new Set;for(let c of cores){h.add(c.H);if(!find.has(c.H))find.set(c.H,{n,A:c.A})}hist.push(cores.length);let next=new Map;for(let {A,H} of cores){let [C,e,s]=table(A);if(e.reduce((a,b)=>a+b,0)!==H)throw Error("H mismatch");for(let U=1;U<(1<<n)-1;U++){tests++;let Hnew=0;for(let i=0;i<n;i++)if(U>>i&1)Hnew+=s[i];else {Hnew+=e[i];for(let j=0;j<n;j++)if(U>>j&1)Hnew+=C[i][j]}let B=A.map((r,i)=>r|((U>>i&1)?0:1<<n));B.push(U);if(!find.has(Hnew))find.set(Hnew,{n:n+1,A:B});if(n===7){at8.add(Hnew);continue}let key=canon(B);if(!next.has(key))next.set(key,{A:B,H:Hnew});else if(next.get(key).H!==Hnew)throw Error("canon mismatch")}}cores=[...next.values()]}
if(tests!==46848||hist.join()!=="1,1,6,35,353"||at8.size!==297)throw Error("growth");
let max=Math.max(...find.keys()),m=new Map([...find].map(([h,v])=>[h,v.n]));
for(let h=3;h<=max;h+=2)for(let d=3;d*d<=h;d+=2)if(h%d===0&&m.has(d)&&m.has(h/d)){let v=m.get(d)+m.get(h/d);if(v<=8)m.set(h,Math.min(m.get(h)||Infinity,v))}
if(max!==661||m.size!==320||[...m].some(([h,n])=>n!==find.get(h)?.n))throw Error("minimal order");
let missing=Array.from({length:331},(_,i)=>2*i+1).filter(x=>!m.has(x));if(missing.join()!=="7,21,611,615,617,619,623,625,635,647,655")throw Error("gaps");
function verify(h,A){let n=A.length,F=(1<<n)-1;
for(let i=0;i<n;i++){if(A[i]>>i&1)throw Error("loop");for(let j=i+1;j<n;j++)if((A[i]>>j&1)+(A[j]>>i&1)!==1)throw Error("arc");let r=1<<i,last;do{last=r;for(let j=0;j<n;j++)if(r>>j&1)r|=A[j]}while(r!==last);if(r!==F)throw Error("not strong")}
let D=ep(A),H=0;for(let i=0;i<n;i++)H+=D[F*n+i];if(H!==h)throw Error("witness")}
for(let [h,v] of find)verify(h,v.A);
let nine={"611":[258,508,505,369,225,449,129,265,80],"615":[2,508,505,113,481,449,385,265,9],"617":[258,252,505,369,481,449,385,9,130],"619":[2,252,505,369,225,193,129,265,115],"623":[2,380,249,497,225,65,129,291,117],"625":[258,508,505,113,481,193,385,9,168],"635":[2,124,505,113,481,449,129,11,203],"647":[2,124,121,241,481,193,129,7,239],"655":[258,252,377,497,481,449,385,261,2]};
for(let [h,A] of Object.entries(nine)){verify(Number(h),A);m.set(Number(h),9)}
if(Array.from({length:9},(_,i)=>[...m.values()].filter(x=>x===i+1).length).join()!=="1,0,1,1,4,12,58,243,9")throw Error("order profile");
console.log("all verified",tests,m.size,missing);
```

Note on maximum for nonstrong boards: the above multiplicative DP need not stop at max strong without a check. For n<=8 a nonstrong tournament has either a sole nontrivial SCC of size<=7 (H<=189 from the computed strong spectrum) or 2 or more nonsingleton SCCs with sizes at least 3. The possible unordered size combinations are (3,3),(3,4),(3,5),(4,4), all much below 661 by the corresponding maxima (3,5,15). Thus no nonstrong board exceeds 661.

The archived mod-7 barrier at n=6 follows from the exact small-height spectrum, and breaks at n=7 (e.g. 49). The numerical identities Phi3(2)=7, Phi3(4)=21 hold, but cannot infer the remaining infinite moat from them or from any finite plateau. The explicit first-order profile is a falsifiable target for future strong-atom and apex-tensor grammars.
