# S219: shortest F5-factor escape and complete five-run phase bank

Status: FINITE-EXACT plus all-length reduction, independent integer recurrence and one-apex count. This sharpens the archived run-complexity theorem in two different metrics. No claim of minimum order among arbitrary tournaments or resolution of Fermat-prime infinitude / Chan–Pak.

Primary source [S219 five-run theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session219_fermat_totient_chanpak_20261107/fermat/FIVE_RUN_THRESHOLD.md). It proves no at-most-four-run O/Z word separates q=6700417 from p=641, and exhibits a 69-letter five-run witness, explicitly not claiming shortest length. S213 [one-apex path-count formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session213/cycle-arithmetic/PROOF.md) supplies an independent count.

## 1. Exact shortest physical O/Z escape has 22 letters

Among ALL binary source words over O,Z (not restricted in runs), the minimum length with q|H and p∤H is **22**. Exactly two words attain it:

    ZOZOZOZZOOZZOOZZOOZZOO
    ZZOOZZOOZZOOZZOOZOZOZO

They are dagger mates (reverse and exchange O/Z, as in S199), each has 14 runs, and remarkably **H=q=6700417 exactly**, not a large multiple. Their literal closed tournament order is 25 (two initial vertices, 22 births, final closing J); H≡44 mod641. This is an exact shortest-length result within the inherited O/Z-root grammar only.

Proof of finite exhaustion: start D=1,E=0,U=2. Set W=U−1,R=D−E. The original recursions give O:(W,R,E)→(2W+1,R+E,0), Z:(W,R,E)→(2W,R+W,1), and read H=W+R+1. Enumerate every prefix in the complete depth-22 binary tree once, using exact integers. There are 2^23−1=8,388,607 nodes, zero q-multiples at depths0..21, and exactly two at depth22 (integer masks2804940 and3355434, O=0,Z=1). The maximum H encountered at depth21 is 8382467, at depth22 is 16769027, so the search has ample exact integer precision. No probabilistic search assumption matters. Independent modular D,E,U enumeration also yields the two words and zero shorter escapes. No full graph search is needed to certify minimality within this grammar.

Independent physical count: when every source move retains the original root, all other vertices form a transitive chain. Mark bits 0 for root→chain and 1 for chain→root. The closing J sets the last bit to1. Each word therefore gives a one-apex board with chain bitword 0,w,1 (replace O,Z by0,1). The direct two-chain-subsequence formula gives

    H=1+2Σ_{i<j,b_i=0,b_j=1} [1 if j=i+1 else 2^(j−i−2)].

Both bitwords independently sum to H=6700417. The chain first vertex is beaten by the root and its last vertex beats the root, giving a spanning directed cycle; strongness follows, and this Hamilton cycle is unique because the chain has a unique Hamilton word. The new 25-vertex examples are shorter than S219's 36-vertex multiple-q example, without using root changes in the source. They do not establish the smallest tournament order achieving q.

## 2. Exact complete 5-run phase inventory

Every positive block length is represented by k∈1..64, since 2 has order64 modulo p and q. Empty blocks cannot represent residue0. Enumerate r−1 prefix phases and solve the last block **algebraically** modulo q; no loop over every last phase is required. From state (D,E,U) and t=2^k, final O readout is D+tU, final Z readout is D−E−U+2+2t(U−1). Thus F=A t+B with A,B explicit. If A≠0, lookup t=−B/A in the order-64 subgroup (length64 represents t=1); if A=B=0, test all64 phases; otherwise there is no hit. For each q hit test the same literal phase word modulo p.

Exact results (start O or Z respectively):
|runs|q hits O/Z|q-only O/Z|degenerate-all-phase prefixes O/Z|
|---:|---:|---:|---:|
|1|1/1|0/0|0/0|
|2|2/127|0/0|0/1|
|3|322/322|0/0|1/1|
|4|846/42|0/0|1/0|
|5|1114/1114|98/98|0/0|

There are 196 q-only five-run phase tuples; the minimum total positive phase length is 69, attained by exactly two, dagger-related:

    O^31 Z^15 O^9 Z^5 O^9
    Z^9 O^5 Z^9 O^15 Z^31.

Thus the old 72-vertex witness is actually shortest AMONG FIVE-RUN WORDS, while the true shortest unrestricted O/Z witness has 25 vertices and 14 runs. Every longer run length in a phase is canonical representative +64t with t≥0, so exact phase minimization proves this all-length within-five-run claim. Equal period has not made the arithmetic count itself factor uniformly; run complexity and order are genuinely distinct.

The algorithm tests 2(1+64+64²+64³+64⁴)=34,087,042 prefix states rather than 2·64⁵ last-phase tuples for the largest rung. q²<2^53, so unit multiplication and each block expression in JS are exact for these moduli; exact integer inverse recurrence inv(i)=−floor(q/i)inv(q mod i) mod q is valid since q prime. The q subgroup lookup marks t=1 at phase64. Code is self-contained:
```js
const q=6700417,p=641;
let counts=Array(23).fill(0),hits=[],visits=0;
function tree(l,W,R,E,mask){let H=W+R+1;visits++;if(H%q===0){counts[l]++;hits.push([l,mask,H,H%p])}if(l===22)return;tree(l+1,2*W+1,R+E,0,2*mask);tree(l+1,2*W,R+W,1,2*mask+1)}
tree(0,1,1,0,0);console.log({visits,counts,hits});
let pow=[1];for(let i=1;i<=64;i++)pow.push(pow.at(-1)*2%q);
let log=new Int16Array(q);for(let i=1;i<=64;i++)log[pow[i]]=i;
let inv=new Uint32Array(q);inv[1]=1;for(let i=2;i<q;i++)inv[i]=(q-Math.floor(q/i)*inv[q%i]%q)%q;
function mod(x){return(x%q+q)%q}
function testP(ks,start){let D=1,E=0,U=2;for(let i=0;i<ks.length;i++){let t=1;for(let j=0;j<ks[i];j++)t=t*2%p;if((i+start)%2){D=((D-E+U+(t-2)*(U-1))%p+p)%p;E=1;U=((t*(U-1)+1)%p+p)%p}else{E=0;U=t*U%p}}return((D-E+U)%p+p)%p}
let stats=[],bestLen=Infinity,best=[];
for(let r=1;r<=5;r++)for(let start=0;start<2;start++){
 let hit=0,escape=0,degenerate=0,cases=0,ks=[];
 function rec(i,D,E,U,len){if(i===r-1){cases++;let z=(i+start)%2,A=z?mod(2*(U-1)):U,B=z?mod(D-E-U+2):D;
  function add(k){hit++;ks[i]=k;if(testP(ks,start)!==0){escape++;let L=len+k;if(r===5){if(L<bestLen){bestLen=L;best=[]}if(L===bestLen)best.push([start,...ks]);}}}
  if(!A){if(!B){degenerate++;for(let k=1;k<=64;k++)add(k)}}else{let t=mod(-B)*inv[A]%q;let k=log[t];if(k)add(k)}return}
 let z=(i+start)%2;for(let k=1;k<=64;k++){ks[i]=k;let t=pow[k];if(z)rec(i+1,mod(D-E+U+(t-2)*(U-1)),1,mod(t*(U-1)+1),len+k);else rec(i+1,D,0,U*t%q,len+k)}}
 rec(0,1,0,2,0);stats.push({r,start,hit,escape,degenerate,cases})
}console.log({stats,bestLen,best})
```

Three archival anchors: S199 dagger symmetry, S206 binary root obstruction and S213 one-apex pair tariff. S219's two F5 factors share order64 but do not share the root-state receiver. Hadamard's earlier signed primitive rails require separate readouts beyond a common phase; here a concrete prime count is recovered. The finite gap in low run complexity does not show that another Fermat prime cannot exist.
