# GLn finite mixed-weight flags: shell sufficiency fails first at total weight 16 over F2

2026-12-30. Resolves the finite question posed after [Riemann's shell bound](https://github.com/eliottcassidy2000/each-problem/commit/ac2c745bd8734bacc1340db4ab67437b96e141a4) and [Parmenides's critical-minor test](https://github.com/eliottcassidy2000/each-problem/commit/cf3ca5d4a1ee10cd213bc27a0b5dc9cf31745c5b). This is solely the restricted finite rank/meet/width model, not a claim about actual GLn arithmetic geometry.

**Theorem (exact finite certificate).** The weight bank (2,2,3,3,3,3) over F2 passes every shell inequality, but admits no flag with simultaneous ranks min(w,a(S)). In fact it fails at width SEVEN, long before the total width 16. All shell-admissible multisets of total width at most 15 are realizable (271 multisets with at least three cells checked by explicit valid witness matrices; one or two cells are elementary). Thus this is a minimum-total-weight counterexample over F2.

## Shell checks

N_2=2<=4 and N_3=4<=8-2·2=4. The full shell polynomial (1-t²)^2(1-t³)^4/(1-2t) has coefficients at degrees 0..16:

    1,2,2,0,1,10,26,48,84,164,334,676,1353,2702,5402,10804,21609.

All are nonnegative, and after degree16 coefficients double forever. This also passes unoccupied-width shell nonnegativity, not just the occupied-weight tests. Every local pair-Kraft inequality holds: at width4 all cells give total 1 (two weights2, four weights3); at width5 at most one weight2 can coexist with the four weight3, sum3/4; other widths are no stronger.

## Exhaustive rank certificate with no graph-isomorphism or symmetry pruning

Choose flag rows in the final direct sum of named cell quotients. By the required singleton rank law, the first a_i rows in block i form a square invertible matrix. Independently changing the columns within each block normalizes that entire leading square to identity, without changing any named projection rank. For row r<=max a_i, the fixed entries are therefore exactly these identity rows. For r>max a_i, subtracting previous flag rows is free (it leaves all preceding flags and singleton normalization unchanged). Use the unique representative with zeros at the highest-bit pivot positions of the previous full row span.

For each subset of total weight d>=r, the projected previous r-1 rows are independent. The next projection must avoid their span. If d=r over F2, the span has a unique nonzero annihilator and this avoidance is one affine linear equation with right side1. Solve all simultaneous critical-width equations plus the fixed entries by binary elimination; enumerate every solution of that affine system and check every subset of weight d>r. This is exhaustive and uses no necessary-condition shortcut. In particular it never assumes an extension-field or polynomial model.

The valid prefix counts for widths 1,2,3,4,5,6,7 are exactly

    1,1,12,288,576,2304,0.

There are 219,666 total candidate row tests. Each of the 2,304 width-six prefixes has precisely 64 normalized row-seven candidates satisfying ALL critical (weight7) equations. Of these 147,456 candidates, 145,152 fail at least one projection of weight8, and the remaining 2,304 fail a weight9 projection. Therefore *testing only the current critical squares is incomplete unless the future ranks are also protected*. This is a concrete simultaneous-extension obstruction with ample shell capacity, not merely a bad construction.

For minimality, enumerate all partitions of widths3..15 into at least three positive weights, retain exactly the shell-admissible cases, and output an actual flag for each. Independently test all positive prefix widths and all nonempty block subsets of each resulting matrix: 57,651 rank tests, zero failures. A two-cell bank (a,b), a<=b, always exists: first a rows identify the two leading coordinate copies, next b-a fill the second block, final a rows complete the first independently. A one-cell bank is trivial.

## Standalone JavaScript replay (all integer bits, W<=16)

```js
function shell(a,q=2){let m=Math.max(...a),v=Array.from({length:m+1},(_,i)=>q**i);for(let i=1;i<=m;i++){let n=a.filter(x=>x===i).length;if(n>v[i]||v[i]<0)return false;for(let k=0;k<n;k++)for(let j=m;j>=i;j--)v[j]-=v[j-i]}return true}
function solve(A,limit=1e6){
 let W=A.reduce((s,a)=>s+a,0),n=A.length,off=[],p=0;for(let a of A){off.push(p);p+=a}let masks=A.map((a,i)=>((1<<a)-1)<<off[i]),subs=[];
 for(let S=1;S<(1<<n);S++){let m=0,d=0;for(let i=0;i<n;i++)if(S>>i&1){m|=masks[i];d+=A[i]}subs.push({m,d})}
 let pop=x=>{x^=x>>>16;x^=x>>>8;x^=x>>>4;return (0x6996>>>(x&15))&1};
 function reduce(x,b){while(x){let j=31-Math.clz32(x);if(!b[j])return x;x^=b[j]}return 0}
 function basis(rows,m){let b=Array(W).fill(0);for(let x of rows){x=reduce(x&m,b);if(x)b[31-Math.clz32(x)]=x}return b}
 function orth(b,m){let v=0;for(let j=0;j<W;j++)if(m>>j&1){if(b[j]){if(pop(v&b[j]))v|=1<<j}else v|=1<<j}return v}
 let steps=0,timeout=false,rows=[],res=null,depth=Array(W+2).fill(0),hist={};
 function rec(r){
  depth[r]++;if(r>W){res=rows.slice();return true}
  let check=[],eq=[],fixed=0,value=0;
  for(let i=0;i<n;i++)if(r<=A[i]){fixed|=masks[i];value|=1<<(off[i]+r-1)}
  if(r>Math.max(...A)){let bb=basis(rows,(1<<W)-1);for(let j=0;j<W;j++)if(bb[j])fixed|=1<<j}
  for(let j=0;j<W;j++)if(fixed>>j&1)eq.push([(1<<j),value>>j&1]);
  for(let {m,d} of subs)if(d>=r){let b=basis(rows,m);if(d===r){let v=orth(b,m);if(!v)throw Error('orth');eq.push([v,1])}else check.push([m,b,d])}
  let E=Array(W).fill(null),ok=true;
  for(let [x,y] of eq){while(x){let j=31-Math.clz32(x);if(E[j]){x^=E[j][0];y^=E[j][1]}else{E[j]=[x,y];break}}if(!x&&y){ok=false;break}}
  if(!ok)return false;
  let free=[];for(let j=0;j<W;j++)if(!E[j])free.push(j);
  for(let k=0;k<2**free.length;k++){
    if(++steps>limit){timeout=true;return false}
    let x=0;free.forEach((j,i)=>{if(k>>i&1)x|=1<<j});
    for(let j=0;j<W;j++)if(E[j]&&(E[j][1]^pop(E[j][0]&x)))x|=1<<j;
    let bad=check.filter(([m,b])=>reduce(x&m,b)===0);if(bad.length){if(r===7){let d=Math.min(...bad.map(z=>z[2]));hist[d]=(hist[d]||0)+1;}continue;}
    // equal block histories: sort new block values if no constraint asymmetry
    let sym=true;if(r<=Math.max(...A))for(let i=1;i<n;i++)if(A[i]===A[i-1]&&r>A[i]){
      if(rows.every(y=>((y&masks[i])>>>off[i])===((y&masks[i-1])>>>off[i-1]))&&((x&masks[i])>>>off[i])<((x&masks[i-1])>>>off[i-1])){sym=false;break}
    }// no symmetry pruning
    rows.push(x);if(rec(r+1))return true;rows.pop();if(timeout)return false;
  }return false;
 }
 rec(1);return {status:res?'yes':timeout?'timeout':'no',steps,rows:res,depth,hist}
}

const A=[2,2,3,3,3,3], r=solve(A,100000000);
if(!shell(A)||r.status!=='no'||r.steps!==219666||r.depth.slice(1,9).join()!=='1,1,1,12,288,576,2304,0'||r.hist[8]!==145152||r.hist[9]!==2304)throw Error(JSON.stringify(r));
let bank=[];function parts(a,left,min){if(!left){if(a.length>=3&&shell(a))bank.push(a);return}for(let i=min;i<=left;i++)parts(a.concat(i),left-i,i)}
for(let w=3;w<=15;w++)parts([],w,1);
function verify(a,rows){let off=0,count=0,blocks=a.map(x=>{let m=((1<<x)-1)<<off;off+=x;return m;});for(let S=1;S<(1<<a.length);S++){let d=0,m=0;for(let i=0;i<a.length;i++)if(S>>i&1){m|=blocks[i];d+=a[i]}for(let w=1;w<=off;w++){let b=[],rank=0;for(let x of rows.slice(0,w).map(x=>x&m))while(x){let j=31-Math.clz32(x);if(b[j])x^=b[j];else{b[j]=x;rank++;break}}if(rank!==Math.min(w,d))throw Error('witness');count++}}return count}
let checks=0;for(let a of bank){let x=solve(a,100000000);if(x.status!=='yes')throw Error(a);checks+=verify(a,x.rows)}
if(bank.length!==271||checks!==57651)throw Error('census');console.log(r,bank.length,checks);

```

Archive sources: [Ducci full-spark third-trace bank](https://github.com/eliottcassidy2000/math/commit/cf1931647069ee4036e079ba28e188f1f8655da9) shows the distinction between individual residues and every named minor; [three-flag finite associator spectrum](https://github.com/eliottcassidy2000/math/commit/548c9460832b4bfd94bab473d09eab63cf6b3808) isolates a failure of simultaneously reading flags; [odd simplex finite-field repair](https://github.com/eliottcassidy2000/math/commit/fc807576c20f38fd6b63a20aab21d4d44e8bb15e) is a prior rank condition that needed an actual joint realization.

This provides the requested genuinely unrealizable bank passing the exact mixed-weight shell inequalities. It is not a refutation of the stated full GLn World over its characteristic-zero / real-rank field context, nor a proof of generalized Ramanujan or RH.
