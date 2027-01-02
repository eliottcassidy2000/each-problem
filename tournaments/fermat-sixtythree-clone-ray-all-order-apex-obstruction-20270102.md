# The entire 63 clone ray has no induced plus child

2027-01-02. Exact all-order extension of the [63 fork source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_63_binary_fork_clone_20261208/README.md) and its actual verify.cjs, both read in full (archive expanded 7097, base 2395).

**Theorem.** Let A be the eight-site founder with row masks (16,5,17,7,74,31,175,63). Take X_t an ordered transitive block of t>=1 clones beating U={0,1,2,4} and losing to B=A minus U. Write H_t=1+63*2^t. Among ALL one-vertex extensions of this named board, no cut realizes 2H_t+1. Exactly t+1 cuts realize 2H_t-1: the new vertex has the same base contacts (mask 23), and sits at any position in the transitive clone block. This concerns one induced append; not arbitrary multi-vertex extension, rewriting, or the complete Chan–Pak conjecture. The source's [moving pivot](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/repunit_pivot_crossing_64_20261208/README.md) gives a physical rewrite realizing the plus branch at every t, consistent with this obstruction.

## 1. Cut and sorting identity

For a tournament T define W_ij for i!=j as the number of ordered pairs of paths on complementary nonempty vertex subsets ending at i and starting at j, plus the reverse endpoint ordering. It is symmetric. The exact apex extension formula for an outshore S is

    H(T+y)=H(T)+sum_{i in S, j outside S, i->j} W_ij.

Indeed every path with y deleted yields an old Hamilton path or a marked ordered two-path decomposition; telescope insertion versus deletion at the cut. Equivalently this is the exact source's profile(A), which uses both start and end subset DPs.

Let u be y's base outmask, and w its bits on X_t in increasing clone order (1 means y beats that clone). An adjacent inversion 10 corresponds to a directed triangle y,a,b with a->b; replace it by 01. Paths where a,b are not consecutive correspond by swapping a and b. For consecutive a,b their order is forced; if y is not next to that block, both boards agree. The cyclic 10 board allows y,a,b and a,b,y while the 01 board forbids both. Thus sorting never raises H, for any u and any remaining w. The fact a,b have identical external contacts except y is crucial.

## 2. The sorted two-block interpolation is exact

With sorted word 0^a 1^b, a+b=t, regard y as an exterior vertex. Every gap between consecutive X runs either contains y or passes through vertex 4: otherwise it would require a U->B arc avoiding the unique tail 4, impossible. The gaps are disjoint, so at most three X runs occur. Within every run, old clones occur increasing, group 0 before group 1. If y precedes an X run then that run must begin in group 1, hence contain only group 1; if y follows a run it must contain only group 0. All other runs allow either or both groups.

Write f_r(n)=r! S(n,r) with f_0(n)=1_{n=0}. For each mask u there is a nonnegative integer 4x4 matrix C indexed by r,s=0..3, such that exactly

    H_u(a,b)=sum C_rs f_r(a) f_s(b).

C counts physical exterior schedules with named nonempty group slots, not arbitrary choices of coefficients. For fixed group slot lists of sizes r,s, assigning each group's named vertices onto its nonempty slots gives the two surjections; internal ordering is unique. This proves the formula even when one or both groups are empty. The 16 tests a,b=0..3 determine C by triangular inversion; the replay computes the 256 banks exactly.

When a,b>=1 write X=2^a,Y=2^b. Dropping the nonnegative r=3 or s=3 terms gives

    H_u(a,b) - (126 XY+3)
       >= (C22-126)(X-2)(Y-2)+(C21-252)(X-2)
          +(C12-252)(Y-2)+(C11-507).

For every mask but 7 and 23 all four coefficients are nonnegative and the constant is >=210. This finite assertion is checked by literal subset DP on the pinned founder, not isomorphism sampling. The special matrices are
    C7 = [[123,257,133,0],[241,501,259,0],[117,243,126,0],[0,0,0,0]]
    C23 = [[127,253,126,0],[253,505,252,0],[126,252,126,0],[0,0,0,0]].
Thus the exact difference for sorted both-nonempty groups is -9X+7Y-2 at u=7 and -2 at u=23. Neither attains +1 child: for mask7 the equation 7*2^b-9*2^a=2 is impossible mod4 when a,b>=2, and impossible directly if either exponent is 1. Nor does mask7 attain -1 child, since 7*2^b=9*2^a is impossible.

For uniform words (one group empty), the formula reduces to
    A1+A2(2^t-2)+A3(3^t-3*2^t+3).
If A3>0 and t>=12, 3^t>129*2^t ensures it exceeds the plus target. All t=1..11 checked. The remaining 48 of 512 coefficient triples have A3=0, so equality to either target reduces to a single linear equation in 2^t. Exact checking of its integer power-of-two roots gives only mask23, both signs, on the minus rail for all t. There are 464 nonlinear rails.

## 3. Quantified adjacent inversion debt, including mask 7

It remains possible in principle for an unsorted word to increase a below-target sorted value to the exact target. We rule this out for both exceptional masks.

For u=23 all y and X vertices have identical exterior contacts. Let Q be the induced tournament on X and y. Again at most two visits to Q are possible because vertex4 is the sole separator. The two-run schedules are precisely those of the source, yielding
    H_23(w)=127 H(Q)+63 sum_{nonempty proper S subset Q} H(Q[S]) H(Q[Q minus S]).
The schedule coefficients 127,63 are from the exact t=1,2 counts and can be verified independently by partitioned paths.

For any adjacent inversion in w, compare cyclic to sorted pair. The same path correspondence applies on each induced subset containing all y,a,b. Its Hamilton path count decreases at least two (it decreases by a positive number, and all tournament Hamilton counts are odd by Rédei). To see positivity, if any clone earlier than a is beaten by y, place a,b,y as one segment just before the first such earlier clone, with all preceding earlier clones before the segment and all remaining clones in natural order after it. If none is beaten by y, put all earlier clones first, then y,a,b, then all later clones. This permits a path lost by swapping 10 to 01. Empty earlier list works as well. This proof is valid inside each selected subset.

For the ordered two-part sum, parts splitting a,b pair perfectly by swapping their labels, parts containing both a,b but not y do not change; when all three lie in one part the gain is at least two because the other part is transitive. Thus the two-part sum decreases by at least 4(2^(t-2)-1), and the whole H_23 by at least
    254+252(2^(t-2)-1)=63*2^t+2.
This applies to each swap even if many other inversions remain. Sorted mask23 is the minus target and any inversion jumps strictly above the plus target.

Mask7 differs from mask23 only by removing vertex4 from the base outshore. By the apex cut identity H_7(w)-H_23(w) equals a quantity independent of w plus sum_{i:w_i=1} W_(4,x_i). Bound W_(4,x_i) by partitioned paths with 4 as endpoint in one path and x_i endpoint in the other. No path can have two X runs: it would need vertex4 internal. Hence at most two X runs in the pair. The one-run schedules count 16, from t=1; for t=2, in every two-run exterior schedule the marked x_i occupies one run by itself and the other clone the second, valid at either clone index. Since the two t=2 W counts are 22 and 26, the number of two-run schedules is at most (22+26)/2=24. For general t each schedule has at most 2^(t-1) fillings of the other clones, and at most one filling for a one-run schedule. So
    0 <= W_(4,x_i) <= 16+24*2^(t-1).
The loss in the extra mask7 term when sorting an adjacent inversion is at worst this amount. Its decrease in total H is therefore at least 51*2^t-14. But the sorted mask7 difference from the plus target is -9*2^a+7*2^b-2, whose downward deficit is at most 9*2^(t-1)+2 for both groups nonempty. For every t>=2, a single adjacent inversion already costs more than that deficit. Thus any unsorted mask7 jumps above the plus target. This proves the full theorem, including all arbitrary clone contact words, not only uniform ones.

## 4. Actual HN source continuation

Read [Section 22, Chordal](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/chordal.tex) in full. The source's tie preserves designated paired rows (or fallback union of passing partners) and its arc-consistency test retains each actual warrant by a column-set intersection. A further abstract obstruction: if one tries to recover a common designated column from all proper subbanks, m column sets C_i=[m] minus {i} have all proper intersections nonempty and full intersection empty. Realize the set system by rows containing all but one of m named abstract rays, with every query mask full. Even adding common support rays for all 12 gaps cannot repair the missing joint designation. In this unrestricted bitset model the minimal certificate of empty intersection may have size m (sharp, pick one excluding set for each column). This is not a counterexample to the geometric HN invariant or source's actual local soundness; it distinguishes local voting from exact joint compatibility. The same issue is resolved on the clone ray by tracking the word, not just each allowed endpoint count.

## Replay

Independent subset DP and all 130,560 named cuts for t=1..8; 256 mixed coefficient matrices; 512 uniform rails. Floating integer arithmetic here is exact, since the largest enumerated board has order16, 16! and even twice 16! are below 2^53. The recurrence tests beyond the explicit boards use BigInt.
```js

const R=[16,5,17,7,74,31,175,63];
const rowsToA=R=>R.map(r=>R.map((_,i)=>r>>i&1));
const ap=(A,u)=>[...A.map((r,i)=>[...r,1-(u>>i&1)]),[...A.map((_,i)=>u>>i&1),0]];
function profile(A){
 const n=A.length,m=(1<<n)-1,k=(m+1)*n,s=new Float64Array(k),e=new Float64Array(k);
 for(let i=0;i<n;i++)s[(1<<i)*n+i]=e[(1<<i)*n+i]=1;
 for(let v=1;v<=m;v++)for(let i=0;i<n;i++)if(v>>i&1){
  const u=v^(1<<i);for(let j=0;j<n;j++)if(u>>j&1){
   s[v*n+i]+=A[i][j]*s[u*n+j];e[v*n+i]+=A[j][i]*e[u*n+j];
  }
 }
 const h=e.slice(m*n).reduce((a,b)=>a+b,0),
 W=Array.from({length:n},()=>Array(n).fill(0)),D=Array(n).fill(0);
 for(let v=1;v<m;v++)for(let i=0;i<n;i++)if(v>>i&1)for(let j=0;j<n;j++)if(!(v>>j&1)){
  const z=e[v*n+i]*s[(m^v)*n+j];W[i][j]+=z;W[j][i]+=z;
 }
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)D[i]+=A[i][j]*W[i][j];
 const F=new Float64Array(m+1);F[0]=h;
 for(let u=1;u<=m;u++){const bit=u&-u,i=31-Math.clz32(bit),v=u^bit;let w=D[i];for(let j=0;j<n;j++)if(v>>j&1)w-=W[i][j];F[u]=F[v]+w;}
 return {h,F,W};
}

const S=[[1,0,0,0],[0,1,0,0],[0,1,2,0],[0,1,6,6]];
const A0=rowsToA(R),F=[],W4=[];
let T=A0;
for(let t=0;t<=6;t++){if(t)T=ap(T,23);const q=profile(T);if(q.h!== (t?1+63*2**t:63))throw Error("prior clone count");F.push(q.F);if(t===1||t===2)W4.push(q.W[4].slice(8));}
if(JSON.stringify(W4)!=="[[16],[22,26]]")throw Error("W4");
let C=[],margin=Infinity,linear=0;
function check(b){if(!b)throw Error("check")}
for(let u=0;u<256;u++){
 let c=Array.from({length:4},()=>Array(4).fill(0));
 for(let a=0;a<=3;a++)for(let b=0;b<=3;b++){
  let z=F[a+b][u+256*(((1<<b)-1)<<a)];
  for(let r=0;r<=a;r++)for(let s=0;s<=b;s++)if(r!==a||s!==b)z-=c[r][s]*S[a][r]*S[b][s];
  c[a][b]=z/(S[a][a]*S[b][b]);check(Number.isInteger(c[a][b])&&c[a][b]>=0)
 }
 if(u!==7&&u!==23){check(c[2][2]>=126&&c[2][1]>=252&&c[1][2]>=252&&c[1][1]>507);margin=Math.min(margin,c[1][1]-507);}
 C.push(c);
 for(let w=0;w<2;w++){
  let [a,b,d]=[1,2,3].map(i=>w?c[0][i]:c[i][0]);
  for(let t=1;t<=11;t++){let h=BigInt(a)+BigInt(b)*(2n**BigInt(t)-2n)+BigInt(d)*(3n**BigInt(t)-3n*2n**BigInt(t)+3n);check(h!==(126n*2n**BigInt(t)+3n));check((h===126n*2n**BigInt(t)+1n)===(u===23));}
  if(d===0){linear++;for(let k of [1,3]){let A=BigInt(b-126),B=BigInt(a-2*b-k);if(A===0n){check((B===0n)===(u===23&&k===1))}else if((-B)%A===0n){let x=(-B)/A;check(!(x>=2n&&(x&(x-1n))===0n))}}}
 }
}
check(margin===210&&linear===48);
check(JSON.stringify(C[7])==="[[123,257,133,0],[241,501,259,0],[117,243,126,0],[0,0,0,0]]");
check(JSON.stringify(C[23])==="[[127,253,126,0],[253,505,252,0],[126,252,126,0],[0,0,0,0]]");
check(3n**12n>129n*2n**12n);
let board=A0,total=0;for(let t=1;t<=8;t++){board=ap(board,23);let {h,F}=profile(board);let plus=0,minus=0;for(let u=0;u<F.length;u++){total++;if(F[u]===2*h+1)plus++;if(F[u]===2*h-1){minus++;check((u%256)===23);let w=u>>8,seen=false;for(let i=0;i<t;i++){if(w>>i&1)seen=true;else check(!seen)}}}check(plus===0&&minus===t+1);}
console.log("PASS "+total+" explicit named cuts, 256 coefficient banks, 512 uniform rails");

```
