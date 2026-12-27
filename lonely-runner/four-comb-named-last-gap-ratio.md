# Named four-comb gap receipts: last ratio 25/8 is sharp

For the actual eight-small core and extras a<b<c<v, let G be the strict-safe set at level 1/14. The stronger long-gap target is |I|>1/(7v) for some component I of G. The [fourth-prefix envelope](https://github.com/eliottcassidy2000/each-problem/commit/eb1ddec6cc33ce71880bd85cf086054a6abc46ac) shows it can fail at small heights. In the regime v≥3c, **exactly one tuple fails**:
```
core {1,2,3,5,7,9,11,12}; extras (13,15,16,50).
```
Thus v/c>25/8 always passes, sharply. Also c≥4b always passes for any v>c. Together with [transfer 621](https://github.com/eliottcassidy2000/each-problem/commit/e3864390ffb11374860f9cdf3f4771ff35c617c0) this gives v>212,175,000 as a new sufficient absolute cutoff (all-fast K=414,000 and first multiplier 41 unchanged). The bounded cases still include failures of the stronger gap target, not failures of strict clearance.

## A named last-runner receipt

For a single parent strict interval (u,w), the fast runner v has a good tooth (j+1/14,j+13/14) in scaled time. Its intersection with (vu,vw) has length >1/7 iff
```
v(w−u)>1/7
and there is an integer j in (vu−11/14, vw−3/14).
```
The interval endpoints in the last line are strict. Consequently the full parent deck is an exact OR of floor tests, not just the longest-gap estimate. The useful [skip-deck collar coordinate](https://github.com/eliottcassidy2000/each-problem/commit/f5ad85ab744c945c9624d9093bdc5b341e5dd7c4) supplies named endpoints when available; this replay clips the full physical parent instead of assuming the complete skip deck for each arbitrary core. In the sole high-ratio obstruction the longest component has endpoints 29/168 and 27/154, owned by 12 and 11: its length is exactly 5/1848, the same numerical width highlighted by the inverse-residue collar work.

Two useful consequences: (i) if v(w−u)>3/7 the open j-interval has length >1 and the test passes. (ii) If a parent interval of length L is followed by two remaining speeds c<v and cL≥1, the two-runner continuation already passes. Indeed, in c-scaled time the largest remaining interval after c has width at least min(6/7,(cL−1/7)/2)≥3/7: either it contains a full good gap or it is split into at most two good pieces by one bad tooth. Since v>c, criterion (i) applies. This improves the earlier two-marginal sufficient threshold 34/(21L) to 1/L without requiring two-phase independence.

## Complete tail and replay

Use target-dependent prefix discharge from the [fourth-prefix proof](https://github.com/eliottcassidy2000/each-problem/commit/eb1ddec6cc33ce71880bd85cf086054a6abc46ac). With j levels in the prefix, desired scaled length d, s levels still unchosen, current longest component L and width B_d=1/7+d, the suffix is wholly discharged once its next speed u satisfies
```
uL > [s B_d(1−B_d)+d]/[1−s B_d].
```
For the last-ratio theorem take j=3 and d=1/7. Beyond that prefix bound c L3>1/7, so v≥3c implies vL3>3/7. Exactly 69,592; 3,354,514; 267,318 explicit prefixes are visited at their three levels (cutoff maxima 370,555,328). Only 262 depth-three cards have cL3≤1/7. For these test 3c≤v≤floor(3/(7L3)), giving 1,912 named terminal receipts. The independent clip agrees with every receipt and leaves only the displayed tuple.

For the penultimate ratio take j=2 and d=1/4. If bL2≥1/4, then c≥4b yields cL2≥1 and the new two-runner cutoff applies. The replay visits 42,495 and 112,734 explicit prefixes (max cutoffs 237,222), of which 1,238 have bL2<1/4. Test only 4b≤c<1/L2 and then v≤floor(3/(7L3)) or use the analytic cutoff. There are 14,236 c trials and 1,065 terminal receipts, all passing by clipping.

JavaScript replay (all intermediate integer products are within the safe exact range for these parameters):
```js
function clip(I,v){const out=[];for(let k=0;k<I.length;k+=4){
 const a=I[k],b=I[k+1],c=I[k+2],d=I[k+3];
 for(let j=Math.floor((v*a)/b);(14*j+1)*d<14*v*c;j++){
  let l=14*j+1,m=14*v,h=14*j+13,n=m;
  if(l*b<a*m){l=a;m=b}if(h*d>c*n){h=c;n=d}
  if(l*n<h*m)out.push(l,m,h,n);
 }
}return out}
function maxlen(I){let N=0,D=1;for(let k=0;k<I.length;k+=4){const n=I[k+2]*I[k+1]-I[k]*I[k+3],d=I[k+1]*I[k+3];if(n*D>N*d){N=n;D=d}}return[N,D]}

function receipt(I,v) {
 for(let k=0;k<I.length;k+=4) {
  const a=I[k],b=I[k+1],c=I[k+2],d=I[k+3];
  if(7*v*(b*c-a*d)<=b*d) continue;
  const j=Math.floor((14*v*a-11*b)/(14*b))+1;
  if((14*j+3)*d<14*v*c) return true;
 }
 return false;
}
function run(mode) {
 const j=mode==="last"?3:2, den=mode==="last"?21:28, R=mode==="last"?3:7, b=den/7+R;
 const counts=Array(j).fill(0), maxima=Array(j).fill(0);
 let tiny=0,penults=0,finals=0,fails=[];
 function end(I,v,pre,core) {
  const [n,d]=maxlen(clip(I,v)); const pass=7*v*n>d;
  if(pass!==receipt(I,v)) throw Error("named formula mismatch");
  finals++; if(!pass) fails.push({core,pre:[...pre,v],n,d});
 }
 function dfs(I,i,B,pre,core) {
  const [N,D]=maxlen(I); if(!N)throw Error("dead");
  if(i===j) {
   if(mode==="last") {
    if(7*B*N>D)return; tiny++;
    const K=Math.floor(3*D/(7*N)); for(let v=3*B;v<=K;v++)end(I,v,pre,core);
   } else {
    if(4*B*N>=D)return; tiny++;
    const K=Math.ceil(D/N)-1;
    for(let c=4*B;c<=K;c++){
     penults++; const J=clip(I,c),[n,d]=maxlen(J); if(!n)throw Error("dead");
     const K4=Math.floor(3*d/(7*n));
     for(let v=c+1;v<=K4;v++)end(J,v,[...pre,c],core);
    }
   }
   return;
  }
  const s=j-i, a=(s*b*(den-b)+R*den)*D, q=den*(den-s*b)*N;
  let K=Math.floor(a/q); if((K+1)*q<=a)K++; if(K*q>a)K--;
  maxima[i]=Math.max(maxima[i],K);
  for(let v=B+1;v<=K;v++){counts[i]++;dfs(clip(I,v),i+1,v,[...pre,v],core);}
 }
 for(let m=0;m<4096;m++){const core=[];for(let k=0;k<12;k++)if(m>>k&1)core.push(k+1);
  if(core.length!==8)continue;let I=[0,1,1,2];for(const z of core)I=clip(I,z);dfs(I,0,12,[],core);}
 return {counts,maxima,tiny,penults,finals,fails};
}
console.log(run("last"));
console.log(run("penult"));

```

Three archive comparisons:
- [Prime-gap chord endpoint ledger](https://github.com/eliottcassidy2000/math/blob/f4d651da7c2d28b46952d4bb8a9c9be4a59fdbb6/04-computation/prime_gap_extended_s116k.py): preserving named chord coordinates suggests recording the owners 12 and 11, not merely the width.
- [Relative cone/star paths](https://github.com/eliottcassidy2000/math/blob/3b0e693ff63074ee28cbd0469692b5e04cd57e7e/04-computation/beta2_cone_analysis.py): the admissible extensions depend on named faces, just as the final integer tooth depends on both endpoint inequalities.
- [Pentagon stress replay](https://github.com/eliottcassidy2000/math/blob/e4086283dc66bcdf2e03becc379a97c591c5c235/05-knowledge/results/nemenyi_mac_lane_conductor_pentagon_20261209/replay.mjs): a tight witness and a complete tail need separate checks; exact clipping provides an independent terminal control here.
