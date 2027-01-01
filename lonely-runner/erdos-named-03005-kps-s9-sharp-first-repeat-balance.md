# Transfer 723 — sharp first-repeat budget for comb walks
Source: [kind-pasteur July 5 S9, actual LRCTripleWalk.lean](https://github.com/eliottcassidy2000/math/blob/48540a9bcc6420c0fe29856e70e2a3fe09988b13/04-computation/lean/TournamentH7/TournamentH7/LRCTripleWalk.lean), manifest logical index 3005. Read actual proof, including revisit_kill, walk_tail, triple_walk and gap_triple_rung. The source uses the S8 pair walk and balance 7/4. We replace that recursion by a first-repeat argument. Mathematical proof, not a new Lean replay.

## General theorem
Take finitely many positive real speeds w_i, arbitrary phases, and open teeth of width c/w_i and period 1/w_i, with 0<c<1. Put p=max w_i. If
    c p sum_i(1/w_i) <= 1,
then every closed interval covered by their union has length STRICTLY less than c sum_i(1/w_i). This is equivalent to c sum_{j≠i}1/w_j <= (1-c)/w_i for every i. Only the largest speed needs checking.

Proof: Starting at the left endpoint, choose a containing tooth. At its right endpoint, if still in the closed interval, choose another containing tooth; this increases right endpoints strictly. Suppose the first repeated color is i. Its new tooth is strictly later than the old tooth, so the consecutive closed gap following the old tooth, of length (1-c)/w_i, lies between the two. All selected intervening teeth cover this gap: successive teeth contain the previous right endpoint strictly, and the new i-tooth begins at or after the gap's right endpoint. More explicitly, the last intervening tooth has right endpoint inside the new i-tooth, hence strictly beyond the gap's right endpoint. None of these intervening colors repeats. Their total length is at most c sum_{j≠i}1/w_j; because they cover the closed gap with open intervals, their total length is strictly greater than the gap. Contradiction. Thus after at most one tooth per color the walk must reach beyond the right endpoint. Its forward progress is strictly less than the sum of selected widths, giving the claim. This argument is independent of zero phase, distinctness, rationality, or the pair-walk recursion.

At c=4/25, the three-color condition is 4p(1/u+1/v)<=21 for u<=v<=p. Pairwise balance p/u<=21/8 suffices, improving 7/4. More generally l>=2, ratio p/min<=21/[4(l-1)] suffices (nonvacuous through l=6). For a closed complement-safe window of length 2(1/(13-l)-2/25)/B as in the source's conditional lower-order margin premise, absence of a 2/25 witness forces sum_i 1/w_i > (2l-1)/(2(13-l)B), and hence min w_i < [2l(13-l)/(2l-1)] B. The constants for l=2..6 are 44/3, 12, 72/7, 80/9, 84/11. The strongest version uses the reciprocal sum directly. No lower-order conjecture or general LRC follows.

## Sharp ratio even for integer zero-phase clocks
For every epsilon>0 choose R in (21/8,min(21/8+epsilon,25/8)). On a real local line take speeds 1,1,R, fastest teeth centered at 0 and 1/R. Their intervening gap has length (1-c)/R<2c. Place one tooth of each slow color over the gap with small positive overlaps with its neighboring tooth and the respective fast tooth. Because R is near the stated threshold (or can be chosen closer), these slow teeth can be placed wholly inside the outer endpoints of the two fast teeth: their overlap and side extensions can be taken arbitrarily small by taking R close to threshold. More explicitly put their centers at the quarter and three-quarter points of the gap; their edge extensions beyond the gap equal (2c-gap)/4 and their mutual overlap equals c-gap/2. Take R sufficiently close that the extensions are <c/R. The covered component spans at least (1+c)/R, which exceeds c/R+2c since R<25/8. All overlaps and the width surplus are strict.

To realize this by distinct positive integer zero-phase speeds, choose a large fixed integer M and t0=1/M. For each of the three desired phases choose residues a_i (mod M) approximating that phase on the 1/M grid. The two slow phase residues can be distinct because their centers differ by gap/2 strictly between 0 and 1. As H→infinity choose w_i ≡ a_i (mod M) nearest H r_i (r_i=1,1,R). In local coordinate s=H(t-t0), w_i t = a_i/M + (w_i/H)s modulo integers. Every endpoint of our finite tooth chain converges to the corresponding shifted-phase endpoint up to the fixed O(1/M) phase error. Choose M large and then H large enough to preserve all strict overlaps and the strict excess over the one-tooth sum; w_i remain distinct and max/min<21/8+epsilon. This proves 21/8 is the optimal uniform triple balance constant even restricting to integer zero-phase combs. It is not a claim of sharpness of the final 12B rung on actual 12-runner collections.

A small exact hostile example is (31,32,85). In units 1/2108000 the chain of open tooth intervals is:
    (320416,324384) [85,center index13]
    (324105,334645) [32,5]
    (334560,345440) [31,5]
    (345216,349184) [85,14].
Span 28768 exceeds single-tooth tariff 25388; every overlap strict.

## Replay
The following bounded integer sweep uses D=25uvp, so all endpoints are exact integer coordinates, and no floating-point comparisons are needed. All 84,773 triples checked, 82,007 satisfy the new reciprocal condition, 46,342 satisfy the widened ratio band 7/4 < p/u <=21/8. No valid-condition component exceeds the tariff. The smallest ratio counterexample in this bank is (31,32,85). For this bounded ratio<=3 bank the component about zero cannot connect to the preceding/following nonzero center across a period (0.92/p>0.08/u), so the listed one-period sweep is sufficient.
```js
function component(u,v,p){
 const D=25*u*v*p,A=[];
 for(const w of [u,v,p]){
   const h=D/(25*w);
   for(let i=0;i<w;i++)A.push([(25*i-2)*h,(25*i+2)*h]);
 }
 A.sort((a,b)=>a[0]-b[0]);
 let best=0,l=A[0][0],r=A[0][1];
 for(const [x,y] of A.slice(1)){
   if(x<r)r=Math.max(r,y);
   else {best=Math.max(best,r-l);l=x;r=y;}
 }
 return Math.max(best,r-l);
}
let n=0,valid=0,expanded=0,near=null;
for(let u=1;u<=60;u++)
 for(let v=u+1;v<=Math.min(80,u*3);v++)
  for(let p=v+1;p<=Math.min(150,Math.ceil(u*3));p++){
   const best=component(u,v,p),tariff=4*(u*v+u*p+v*p);
   n++;
   if(4*p*(u+v)<=21*u*v){valid++;if(best>tariff)throw Error("failure");}
   if(4*p<=7*u)continue;
   if(8*p<=21*u)expanded++;
   if(best>tariff&&(!near||p*near.u<near.p*u))near={u,v,p,best,tariff};
  }
console.log(n,valid,expanded,near);
```

## Connections
The archived [leave-one-out intersection ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L24600-L24610) retains the actual complement, [Euler–Mascheroni endpoint spine](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L39100-L39112) prices boundary length, and [large-owner residue automaton](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57200-L57212) distinguishes physical endpoint constraints from mere residue compatibility. The peer's [two-tail exact physical band](https://github.com/eliottcassidy2000/each-problem/commit/1d9815f04a53e23fba9c039a43152924f3d42591) retains interval-level errors; here only the gap between successive teeth of a first repeated label must be covered. Next: replace the sum in the first-repeat condition with the exact zero-phase pair component formula of transfer 722 to catch extra unbalanced triples. 
