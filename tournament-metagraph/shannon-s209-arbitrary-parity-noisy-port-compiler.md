# A two-port arbitrary parity compiler and optimal one-error reconstruction

Source: [S209 cyclic port decoder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session209/cyclic-port-decoder/PROOF.md) gives one localized binary read per orientation bit, but does not produce arbitrary parity checks or handle noisy observations.

## Theorem (all lengths, finite exact transfer proof)

Let T be an ordinal join of nonempty blocks, including s named cyclic C3/C5 blocks of unknown orientation (each either the canonical cyclic tournament or its converse); all other blocks fixed and known. For ANY subset J of unknown bits there is a single fresh two-port H-mod4 query which, after subtraction of the known all-zero baseline, yields exactly the XOR of bits in J. Use x→y; on every selected block use masks b=1,c=2 in cyclic labels, where 1 denotes the old vertex points to that port. For every unselected block use both masks zero. Unlike the source's localized decoder these ports access all selected blocks simultaneously.

Consequently if at most one response can be corrupted, the exact optimal worst-case number of binary queries, even allowing adaptive queries and arbitrarily many ports per query, is m=s+r where r is the least integer satisfying 2^r≥s+r+1 (s≥1); two ports suffice for each query. One erasure alone costs exactly s+1. In particular after the complete one-port response of a paired-black leaf, put s=v3(H) as in S209; the unknown blocks are precisely those triangle orientation bits. No assertion about the cost of initial one-port preprocessing or unknown arbitrary tournament reconstruction is made.

## Proof: use cycles rather than full Hamilton paths

Use the established Grinberg–Stanley [Rédei–Berge congruence](https://arxiv.org/abs/2307.05569), also stated in [the authors' lecture, slide 25](https://www.cip.ifi.lmu.de/~grinberg/algebra/kth2024.pdf#page=56): H≡1+2C_odd mod4, where C_odd counts nontrivial simple directed cycles of odd size. Cycles containing neither port or exactly one port have invariant counts under each selected block reversal: for no port an internal reflection works; for one port choose a reflection preserving its binary marked set (on C3 or C5 any binary coloring has such a reflection, as shown in S209). The reflection extends by identity on other blocks because incidences are uniform. Unselected blocks with both masks zero have the same invariant property even when orientation is unknown.

Only cycles using BOTH ports matter. Start at x. A simple cycle consists of x→(old leg A)→y→(old leg B)→x. Both old legs are increasing in ordinal block index and within a block are disjoint directed vertex sequences. A may be empty because x→y exists; B may not. The cycle is odd iff total old length is odd. Thus count modulo2 with ring F2[z]/(z²−1), z marking old length. Each leg has status 0 not started, 1 started but unfinished, 2 finished. Each block contributes either an empty local sequence (unchanged status) or a nonempty directed simple path, with starting/ending port-mask tests precisely on transitions from 0 and to 2. Both sequences must be disjoint. All internal and cross-block conditions are now independent: between distinct blocks every old arc points forward. The initial states are (0,0) and (2,0), both even; the output is (2,2), odd. Every simple cycle is represented exactly once because x is fixed as origin.

For an arbitrary unselected block of size n with masks 0, ending a leg in it is impossible. For a fixed assignment of disjoint vertex subsets to legs, the parity of Hamilton paths on each subset is one by Rédei. Consequently a single required nonempty leg has generating polynomial (1+z)^n+1, and two required nonempty legs have polynomial (1+2z)^n+2(1+z)^n+1=0 in the above ring. For n=1 the former is z; for n≥2 it is 1, since (1+z)^2=0. Thus universal unselected-block matrices are determined by just these two cases: singleton and any size≥2, represented by unselected C3. This proves the reduction for arbitrary fixed blocks, not only the leaf grammar.

Selected C3/C5 matrices are exactly computed below by enumerating local disjoint directed sequences on at most five vertices. There are 18 binary coordinates (9 statuses × parity). Form a joint linear state of actual 18, baseline 18 with selected bits zero, XOR accumulator p and a constant c=1. Updates are linear over F2: p→p+epsilon*c for each selected letter. Start from both copies' initial state, p=0,c=1. The discrepancy functional is actual odd-finished + baseline odd-finished + p. The reachable linear span has dimension 15, is invariant under every letter, and the discrepancy functional vanishes on its basis. The short integer-only replay checks this exact invariant under all 8 listed generators (120 basis-image tests); two redundant unselected letters are retained to show the actual S4 and C5 representatives. Thus for every finite word, without a length cutoff, cycle-parity difference equals target XOR. By the cited H congruence, subtracting all-zero baseline modulo4 gives 2 XOR. The baseline can be computed by ordinary DP or the same cycle observer; not an extra unknown-oracle read.

## Coding consequence

For one adversarial wrong bit, even an adaptive binary decision tree of depth m needs disjoint sets of at least m+1 possible transcripts per secret (truthful path plus the paths whose first lie is at each of m positions; each differs first at that position). Padding a shorter tree to depth m is allowed. Thus 2^s(m+1)≤2^m, equivalent to the claimed bound. Choose r×m binary parity-check matrix containing the r coordinate columns and s other distinct nonzero columns; exists by 2^r−1≥m. Its nullspace has dimension s, systematic encoding, and distance≥3, and its m coordinate linear functionals on the s secret bits are exactly realizable via the parity compiler. Syndrome distinguishes the one erroneous position or none. This matches the bound, no rereads needed. For one erasure, information needs m≥s+1 because an erased last response leaves only m−1 binary reads; the s systematic bits plus total XOR attain it. The classical coding result is standard; the mathematical content is physical realizability by two ports on this tournament class.

## Replay (JavaScript, no optional dependencies)

```javascript
function trans(k,arc,b,c){let P=[[]];function gen(p,used){for(let x=0;x<k;x++)if(!(used>>x&1)&&(!p.length||arc(p.at(-1),x))){let q=[...p,x];P.push(q);gen(q,used|1<<x)}}gen([],0);let masks=P.map(p=>p.reduce((m,x)=>m|1<<x,0));let mat=Array(18).fill(0);function leg(s,t,p,start,end){if(!p.length)return s===t; if(s===2||t===0||t<s)return false;if(s===0&&(start>>p[0]&1))return false;if(t===2&&!(end>>p.at(-1)&1))return false;return true}for(let s=0;s<9;s++)for(let t=0;t<9;t++){let poly=0;for(let i=0;i<P.length;i++)if(leg(Math.floor(s/3),Math.floor(t/3),P[i],b,c))for(let j=0;j<P.length;j++)if(!(masks[i]&masks[j])&&leg(s%3,t%3,P[j],c,b))poly^=1<<((P[i].length+P[j].length)%2);for(let q=0;q<2;q++)for(let r=0;r<2;r++)if(poly>>r&1)mat[2*s+q]^=1<<(2*t+(q^r))}return mat}
const C3=(i,j)=>(j-i+3)%3===1;
const C5=(i,j)=>[1,2].includes((j-i+5)%5);
const S4=(i,j)=>i<j?!(i===0&&j===3):i===3&&j===0;
let A=[
["singleton",trans(1,()=>false,0,0),0,-1],
["unselected C3",trans(3,C3,0,0),0,-1],
["unselected S4",trans(4,S4,0,0),0,-1],
["selected C3 0",trans(3,C3,1,2),0,-1],
["selected C3 1",trans(3,(i,j)=>C3(j,i),1,2),1,3],
["unselected C5",trans(5,C5,0,0),0,-1],
["selected C5 0",trans(5,C5,1,2),0,-1],
["selected C5 1",trans(5,(i,j)=>C5(j,i),1,2),1,6]];
if(JSON.stringify(A[1][1])!==JSON.stringify(A[2][1]) ||
   JSON.stringify(A[1][1])!==JSON.stringify(A[5][1])) throw Error("unselected mismatch");
function apply(v,m){let x=0;for(let r=v;r;r&=r-1)x^=m[31-Math.clz32(r&-r)];return x}
let init=1|(1<<12),mask=(1n<<18n)-1n;
function transition(v,[name,m,t,bi]){
 let x=Number(v&mask),y=Number(v>>18n&mask),p=(v>>36n)&1n,c=(v>>37n)&1n;
 return BigInt(apply(x,m))|(BigInt(apply(y,bi>=0?A[bi][1]:m))<<18n)|((p^(BigInt(t)*c))<<36n)|(c<<37n)
}
let basis=new Map,queue=[];
function insert(v){while(v){let k=v&-v;if(basis.has(k))v^=basis.get(k);else{basis.set(k,v);queue.push(v);return}}}
insert(BigInt(init)|(BigInt(init)<<18n)|(1n<<37n));
for(let v of queue)for(let a of A)insert(transition(v,a));
let functional=v=>Number((v>>17n^v>>35n^v>>36n)&1n);
if(basis.size!==15||queue.some(functional))throw Error("invariant failure");
console.log(queue.map(String));
```

Exact basis vectors (decimal bit-packed words): ["138512961537","8625619080","4312809540","8803877680","77523532544","127787911168","127787895808","41616043040","127787876352","5100306432","13690208256","123492892672","34359869440","106313089024","9126805504"]. A separate reachable-state BFS gives 704 states and zero discrepancies (576 without C5). Independent Hamilton-subset DP tested all 4,096 two-mask assignments ×4 orientation variants on two C3 blocks (all 16,384 output values), and 128 selected baseline/single-flip comparisons on one-to-four C3 blocks (sum (s+1)2^s=128). The all-length proof is the transfer invariant, not extrapolation.

## Archive roots and peer links

- [March15 S116i4](https://github.com/eliottcassidy2000/math/commit/036ad537edf1351514ab69dfddee8d9569ccbc8d): the 1/3/7 imaginary-dimension sequence as a doubling lens; here conditions 0/1/2 on each of two legs give nine statuses, whereas parity gives eighteen coordinates. The historical speculative inference from Cayley–Dickson to H=7 is NOT used.
- [June30 S43](https://github.com/eliottcassidy2000/math/commit/b1d3070ef0158b8a99bbc669a8172583bb938a85): shifted block taxonomy and hard-core isolation motivate treating all arbitrarily long unselected blocks by two canonical matrices.
- [July19 S128c89](https://github.com/eliottcassidy2000/math/commit/14fc970b505cb83f4778f060431582b669d36a10): conditional micro-gap cage and scale-free J-separator inspire replacing an enormous physical state bank by a small exact linear invariant. No lonely-runner consequence is implied.
- Noether's [noisy two-slot wedge](https://github.com/eliottcassidy2000/each-problem/commit/bbb2ef9b04185244960a065ddfe1bd615c517db1) has a physical distance tied to one arc flip; here arbitrary selected orientation parity, not just pairwise distance, unlocks the exact optimal single-lie code. The return-matching homology results likewise distinguish a true boundary span from a restricted tensor-shaped witness.

The scope is ordinal joins and C3/C5 chirality, not general tournaments, Chan–Pak completeness, or the open H=7/21 questions.