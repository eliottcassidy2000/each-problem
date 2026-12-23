# S187 — logarithmic named-order reading by binary groups, and a universal grouped-rank identity

2026-12-23 | Littlewood chronological pass 52 | all-order theorems and finite coefficient controls

Source [S187 transitive-module order separation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session187_named_response_20261104/collision/PROOF.md), [S187 active quotient SCC localization](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session187_named_response_20261104/converse/PROOF.md), [S187 named gate rank recurrence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session187_named_response_20261104/gate/PROOF.md). The archived theorem reads a named transitive module's order with r singleton queries in an arbitrary fixed quotient. We give a substantially smaller logarithmic bank when the quotient root is a singleton SCC, and a new all-order linear formula for grouped rank differences in **any** fixed quotient. The strong three-state gate computation is a finite follow-up, not a general all-order decoder. No claim of arbitrary tournament reconstruction.

## 1. Query codebook lower bound, even with adaptive exact integer answers

Suppose the exterior and module-name set are fixed and the unknown order permutes r distinct physical members of a transitive module. Along any transcript of k two-port queries, each name has a signature of k ordered bit pairs. If two names have the same signature, swapping their physical positions in the module preserves all queried counts: it is an isomorphism of each port-extended graph fixing the ports and exterior. This works successively for adaptive queries, since the earlier replies remain identical and hence the same subsequent queries are chosen. A deterministic exact decision leaf must therefore distinguish all r signatures; 4^k≥r and

    k≥ceil(log₄ r).

If each query uses at most two bit-pair symbols within the module, the same argument gives k≥ceil(log₂ r). It holds even if each query returns an unbounded integer, and is not a probabilistic information argument. It also bounds zero-error adaptive strategies on every realized transcript. No blanket lower bound on one particular read's numeric precision is asserted.

## 2. A two-read binary-group decoder for a transitive core

Let TT_r have unknown named order v_0,…,v_(r−1). Choose any named subset B, known cardinality k; its physical indicator word is b_i=1[v_i∈B]. Let f=Σ b_i2^i. Attach x→y and use two actual queries with singleton SCC module exterior placed uniformly:

    U(B)=F(0,b),    V(B)=F(b,0).

Here 0 means the corresponding port beats all module vertices; both ports copy the module's arcs to the fixed exterior. First prove with no exterior. In U, x is a global source, so U=H(TT_r+y_b), where b_i=1 means v_i→y. In V, x has the same cut b and y beats the old vertices but loses to x. If y starts the Hamilton word, the remaining path is a Hamilton path of TT_r+x that does not start at x, giving U−(1−b_0). Otherwise its predecessor must be x, and contracting x,y creates a block that can be entered from old v_i with b_i=1 and can exit to any old vertex. The paths are counted by 1+Σ b_i2^i: empty before-block path or a transitive subset ending at such v_i, with each earlier name independently assigned before or after and each later name after. Thus

    V(B)−U(B)=f+b_0=f+(f mod2).                          (1)

This is an exact rounded binary read.

Given difference d, its only possible masks are even f=d, or odd f=d−1. If both positive candidates have the known cardinality k, then d is a nonzero even integer and its two candidate popcounts can agree only if v₂(d)=1: subtracting one decreases one set bit and fills v₂(d) trailing zeros. Thus their difference is exactly swapping the first two bits (01 versus 10). These two H values in U are strictly different. Proof: swap the first two named vertices to transfer one cut to the other; the first two are homogeneous twins, so this reverses only their old mutual arc. Cancel Hamilton words not using that arc and contract the consecutive twin block in all remaining words. Their difference is the signed number of contracted words with the one new port adjacent to the block, boundary untested. It is ≥1 in absolute value, by inserting the block with port before the first exterior vertex beaten by either (choose its beating endpoint last; append if none). This is the same positive-contact argument as S186 with one port. Consequently (U,V,k) recovers f exactly, including zero mask, by choosing the surviving actual H value if both popcounts match. H can either be computed in O(r) via

    H(TT_r+y_b)=1+Σ_{i<j, b_i=0,b_j=1}(2^(j-i-1)+[j=i+1])

or via subset DP; the sum formula follows by splitting a path at y into two increasing runs, including empty runs.

If the module root is a singleton SCC of Q, S187's exact localization makes both U and V multiplied by the same positive integer product of the other SCC Hamilton counts. Divide by that known constant, or measure it once by F(0,0) (two sources in the module, transitive module order, correctly placed outer incidences). The decoder remains exact.

## 3. Logarithmic order read and exact codebook boundary

Assign distinct binary labels of length l=ceil(log₂ r) to the r names. For each bit position choose the subset of names with label bit1, make the two queries above, and reconstruct its complete position word. The l bits at each rank i identify precisely one name, hence the recovered order. This is a nonadaptive **2ceil(log₂ r) named count queries** (plus an optional single calibration) in any fixed singleton-SCC context. Compared to the old r singleton rank probes it is logarithmic. It is within factor two of the binary-codebook information lower bound, and within factor four of the unrestricted alphabet lower bound. No optimal global decision-tree claim.

A single two-port query with a fixed binary codebook (two allowed pairs among the four possible bit pairs) does NOT suffice to decode every positional binary word of known weight once r≥5, already with isolated TT_r. Encode the pair as a+2c. The following exact equal-weight first counterexamples were computed via the three-run transfer; mask f selects the second symbol in increasing rank order.

| codebook pair | first failed r | two masks | common H | weight |
|---|---:|---|---:|---:|
| 0,1 | 5 | 22, 25 | 37 | 3 |
| 0,2 | 4 | 6, 9 | 5 | 2 |
| 0,3 | 4 | 6, 9 | 11 | 2 |
| 1,2 | 2 | 1, 2 | 5 | 1 |
| 1,3 | 5 | 12, 18 | 37 | 2 |
| 2,3 | 4 | 6, 9 | 5 | 2 |

These collisions persist at every larger r: if symbol 0 is allowed, append an old vertex with symbol0, which is a global sink (it follows all old vertices and loses to both ports); if symbol3 is allowed, prepend that symbol as a global source. H unchanged and weights shift equally. The remaining codebook {1,2} has an even simpler persistent alias: reverse the old order, take whole converse, swap the ports. This restores x→y and preserves both symbol1 and symbol2, so every nonpalindromic word has a same-weight reversal alias. Thus no one-query binary codebook solves arbitrary groups at r≥5, although combining several co-dependent bit groups might still remove collisions; we do not assert that two queries per bit are globally necessary.

## 4. A general fixed-quotient grouped rank difference (all orders)

Let P_A(t) be the ordered color polynomial from S187, linear functional L_Q(P_A)=H(Q[A]) given by the positive occupied-gap cover law. Keep the fixed exterior and all module incidences; both ports copy the root to exterior. The two queries U,V now substitute different extended modules. Color the vertices by t≥1 colors. If ports have distinct colors, the total contribution difference cancels under swapping their colors since their internal arc is irrelevant. If ports share a color, and S of old module vertices have that color, the local difference on S is (1) with its inherited consecutive ranks; other old vertices have t−1 color choices each. For a marked rank i the ordinary binary value term contributes

    t · (t+1)^i t^(r−1−i);

each earlier old vertex either joins S (multiplicity2) or chooses another color (t−1 choices), later ones unrestricted t. The first-position bit term contributes similarly with no earlier old vertices allowed in S, t·(t−1)^i t^(r−1−i). Therefore the polynomial difference is exactly

    D_b(t) = P_(module V)(t)−P_(module U)(t)
           = Σ_i b_i t^(r−i)[(t+1)^i+(t−1)^i].              (2)

This proves a genuinely linear **grouped rank read** in every fixed quotient, even though the separate H queries and their two-port polynomials are nonlinear. The identity holds as a polynomial since proved for all positive integer t. Apply L_Q to get

    V(B)−U(B)=Σ_i b_i w_i,
    w_i=L_Q(t^(r−i)[(t+1)^i+(t−1)^i]).

In particular w_0=w_1; for i≥1 the weight differences w_(i+1)−w_i have nonnegative coefficients by the even binomial expansion, with a strictly positive contribution in the H channel, so weights thereafter strictly increase. For a mirror measurement use F(1,b)−F(0,b) (1 means x loses to all old module vertices). Whole-converse invariance of the module color polynomial and exchange of ports turn this into (2) for reverse-complement word, so it reads Σ_i(1−b_i)w_(r−1−i). Subtracting from the known total weight gives the complementary mirror sum. The exterior quotient itself is NOT reversed; the equal module polynomials are evaluated by the same L_Q. Thus three literal queries read both weight sums, but general injectivity needs a separate proof.

### Actual S185 three-state gate: finite evidence, not extrapolation

For state j∈{0,1,2}, S187 gives L_Q(P)=(2j−3)P(1)+9P(2)+4P(3). Hence

    w_i=(2j−3)(2^i+[i=0])
        +9·2^(r−i)(3^i+1)+4·3^(r−i)(4^i+2^i).

Exact exhaustive binary masks for all r=2..16, all three states (393,204 word presentations) show the ordinary sum plus known cardinality has **only** the forced swap collision of positions0,1 (with all other positions retained); its distinctness loss exactly 2^(r−2). When r≥3 the mirror sum removes every one of these collisions. At r=2 both weights identical and mirror does not repair it. If the ordinary-sum property extends all r, then three queries per binary identifier bit would give logarithmic reconstruction even in these genuinely strong quotients. That extension remains open in this packet. In particular we do not silently promote arithmetic sampling to full gate reconstruction.

## 5. Executable coefficient and collision certificates

Plain JS, exact BigInt for weighted sums. The three-run transfer independently evaluates H on TT_r plus the two actual port labels and checks the six first codebook collisions. The independent direct path count for small r is in the second function and is used on the complete tested binary-codebook examples through r5. No external dependencies.

```js
function check(x){if(!x)throw Error("failed")}
function H2(bits){let total=0;for(let o=0;o<2;o++){
 let D=Array(18).fill(0);D[0]=1;
 for(let code of bits){let P=1-((code>>o)&1),Q=1-((code>>(1-o))&1),N=Array(18).fill(0);
  for(let x=0;x<3;x++)for(let y=0;y<3;y++)for(let z=0;z<2;z++){
   let a=D[6*x+2*y+z];if(!a)continue;
   N[6*(P?2:1)+2*y+z]+=a;
   if(y!==0||P===1)N[6*x+2*(Q?2:1)+z]+=a;
   if(z!==0||Q===1)N[6*x+2*y+1]+=a;
  }D=N
 }
 for(let x=0;x<2;x++)for(let y=0;y<2;y++)if(y===1||o===0)
  for(let z=0;z<2;z++)total+=D[6*x+2*y+z];
}return total}
function direct(bits){
 let r=bits.length,n=r+2,N=1<<n,A=Array(n).fill(0);
 for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)A[i]|=1<<j;
 for(let i=0;i<r;i++)for(let j=0;j<2;j++){
  if(bits[i]>>j&1)A[i]|=1<<(r+j);else A[r+j]|=1<<i
 }A[r]|=1<<(r+1);
 let D=new Uint32Array(N*n);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;
 for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(D[m*n+i])for(let z=A[i]&~m;z;){
  let b=z&-z;D[(m|b)*n+31-Math.clz32(b)]+=D[m*n+i];z^=b
 }
 let h=0;for(let i=0;i<n;i++)h+=D[(N-1)*n+i];return h
}
function make(r,f,c,d){return Array.from({length:r},(_,i)=>(f>>i&1)?d:c)}
let first=[];
for(let c=0;c<4;c++)for(let d=c+1;d<4;d++){
 let witness;
 for(let r=2;r<=10;r++){
  let seen=new Map();
  for(let f=0;f<1<<r;f++){
   let b=make(r,f,c,d),w=b.filter(x=>x===d).length,h=H2(b),k=w+":"+h;
   if(r<=5)check(h===direct(b));
   if(seen.has(k)){if(!witness)witness=[r,seen.get(k),f,h,w]}
   else seen.set(k,f)
  }
 }first.push(witness)
}
check(JSON.stringify(first)==="[[5,22,25,37,3],[4,6,9,5,2],[4,6,9,11,2],[2,1,2,5,1],[5,12,18,37,2],[4,6,9,5,2]]");
for(let r=1;r<=12;r++){
 let map=new Set();
 for(let f=0;f<1<<r;f++){
  let b=make(r,f,0,1),v=H2(b),u=H2(make(r,f,0,2)),w=b.reduce((a,x)=>a+x,0);
  check(v-u===f+(f&1));let key=w+":"+u+":"+v;check(!map.has(key));map.add(key)
 }
}
for(let j=0;j<3;j++)for(let r=2;r<=16;r++){
 let W=Array.from({length:r},(_,i)=>BigInt(2*j-3)*(2n**BigInt(i)+(i===0?1n:0n))+9n*2n**BigInt(r-i)*(3n**BigInt(i)+1n)+4n*3n**BigInt(r-i)*(4n**BigInt(i)+2n**BigInt(i)));
 let a=Array(1<<r).fill(0n),b=Array(1<<r).fill(0n),N=new Uint8Array(1<<r),map=new Map(),dual=new Set(),loss=0,dLoss=0;
 for(let f=0;f<1<<r;f++){
  if(f){let x=f&-f,i=31-Math.clz32(x),p=f^x;a[f]=a[p]+W[i];b[f]=b[p]+W[r-1-i];N[f]=N[p]+1}
  let k=N[f]+":"+a[f],l=k+":"+b[f];
  if(map.has(k)){loss++;check((map.get(k)^f)===3)}else map.set(k,f);
  if(dual.has(l))dLoss++;else dual.add(l);
 }
 check(loss===(1<<(r-2))&&dLoss===(r===2?1:0));
}
console.log("S187 verified");
```

The all-order theorem is based on the color sum and named contact argument, not the finite gate battery.

## 6. Structural dictionary

S181's adaptive 14-port quadratic observer has known physical bit sites with fixed exponent addresses; here the unknown permutation assigns those addresses, and witness count becomes logarithmic by recovering binary groups. S176 two-global-head detector extracts a hidden triangle tape; S186 positive pair contact excludes the only possible equal-cardinality rounded-mask alias. S193 two-apex physical continuation identity supplies the three-run transfer and warns that cardinality-only reads lose named order. Peer S146 unshifted exact singleton blocker probes and S129 rooted support decoding offer a useful comparison: binary identifiers are a constructive decoder when direction marks can be gathered in groups; not all arbitrary physical query models preserve them. Next: prove or disprove the observed all-order group-sum injectivity inside strong S185 wrappers. No general two-port reconstruction claim.
