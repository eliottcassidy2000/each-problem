# Exact compact two-chord matching difference via finite marked transfer
Independent of Hadamard's closed-form one-used correction. For n=m+5, m>=0, let d_m be the Hamilton count of nested flips (1,n),(2,n-1) minus crossed flips (1,n-1),(2,n). Its ordinary generating function is exactly
```
(-2z²+10z³-16z⁴+12z⁵+2z⁶+10z⁷) /
 [(1-z²)(1-z-z²-z³)(1-2z-z²-2z³)].
```
The leading three-color factor cancels completely. This retains the two lower sectors and bounded parity residual, and is an exact finite-state proof for every n>=5.

## State register and proof
For each ordered list of distinct used forward chords (five possibilities: empty, either singleton, or either order of both), color path segments in traversal order. Every segment is a sequence of contiguous increasing runs in descending physical order. In a physical left-to-right scan tile each color into these literal runs. For the color before a used chord pin the end of its lowest run at that chord's low endpoint; for the color after pin the start of its highest run at the corresponding high endpoint. All segments must be nonempty. Every original downward chord that was flipped is forbidden inside a segment: on closing a higher run, check its end and the immediately preceding lower run's start. The only other invalid base descent is between consecutive physical singleton runs of the same color. This is the same run criterion as in the earlier [single-chord transfer](https://github.com/eliottcassidy2000/each-problem/commit/4e0ce57f12bd0c656763266be796707dd6a5084e).

The middle labels need no individual names. Keep the first label of each color's most recently closed run (low1,low2,middle,high1,high2 or absent), the color/start of the open run, its length capped at two, and a flag saying it must not be a singleton (because the immediately previous run was an adjacent singleton of its color). Every feasible word and cut pattern reconstructs one Hamilton path and conversely, including whether each named chord was used, so there is no inclusion-exclusion approximation.

The complete finite transfer has, for each matching, 10,45,42,73,73 reachable middle states for the five ordered lists. They are closed under adding a middle label, as checked by enumerating the literal transition. The difference sequence is therefore a linear observation of a fixed block-diagonal matrix of dimension 486. Let Q be the displayed denominator (degree 8). The sequence of residuals [z^m]Q sum d_m z^m for m>=8 is itself a linear observation of a power of that same matrix. Cayley-Hamilton implies that 486 consecutive zero residuals force every future residual to vanish. The replay below checks 512 such zeros, all exact integers, *and* checks state closure. Thus this is a bounded algebraic certificate, not recurrence fitting from small orders. Separate literal subset Hamilton DP compares both boards at n=5,...,12.

## Positivity
Initial d_0,...,d_11=0,0,-2,4,-6,4,6,36,114,364,1046,2964. Let b_m be the coefficient sequence after multiplying by 1-2z-z²-2z³, c_m after additionally multiplying by 1-z-z²-z³. From the numerator/(1-z²), c_m alternates -16,32 for even/odd m>=6. The b seeds at m=7,8,9 are 32,28,88. Since b_m=b_(m-1)+b_(m-2)+b_(m-3)+c_m, these seeds imply b_m>=16 for all m>=7. Finally d_m=2d_(m-1)+d_(m-2)+2d_(m-3)+b_m, with positive seeds at m=5,6,7. Hence d_m>0 for all m>=5, i.e. n>=10; n=9 is a genuine exception. This independently proves the finite compact matching comparison, not a finite threshold for all noncompact two-chord sets.

## Executed exact JavaScript certificate
```js

function gen(pi,order,N,stats){
 const r=order.length+1, lo=Array(r).fill(-1),hi=Array(r).fill(-1),owned=Array(5).fill(-1);
 for(let i=0;i<order.length;i++){let a=order[i],b=3+pi[a];lo[i]=a;hi[i+1]=b;owned[a]=i;owned[b]=i+1}
 // labels 0,1 low ; 2 middle ; 3,4 high. last per color = start of most recently completed run, -1 if none.
 function close(s,prev){let [last,c,start,multi,must]=s;if(c<0)return last; if(must&&!multi)return null;if(last[c]<0){if(lo[c]>=0&&prev!==lo[c])return null;}else if(prev>=3&&last[c]<=1&&pi[last[c]]===prev-3)return null;
  let nl=last.slice();nl[c]=start;return nl}
 function step(s,prev,mark){let [last,c,start,multi,must]=s,out=[];let own=owned[mark];if(c>=0&&(own<0||own===c))out.push([last,c,start,1,must]);let nl=close(s,prev);if(nl===null)return out;for(let j=0;j<r;j++)if(own<0||j===own)out.push([nl,j,mark,0,+(j===c&&!multi)]);return out}
 function key(s){return s.flat().join(',')}
 function pass(mp,prev,mark){let out=new Map;for(let {s,v} of mp.values())for(let ns of step(s,prev,mark)){let k=key(ns),a=out.get(k);if(a)a.v+=v;else out.set(k,{s:ns,v})}return out}
 let start=[Array(r).fill(-1),-1,-1,0,0],mp=new Map([[key(start),{s:start,v:1n}]]);mp=pass(mp,-1,0);mp=pass(mp,0,1);mp=pass(mp,1,2);let seen=new Map([...mp].map(([k,o])=>[k,o.s])),result=[];
 const cache=new Map;
 function finish(s){let k=key(s);if(cache.has(k))return cache.get(k);let v=0n;for(let t of step(s,2,3))for(let u of step(t,3,4)){let last=close(u,4);if(last&&last.every((h,i)=>h>=0&&(hi[i]<0||h===hi[i])))v++}cache.set(k,v);return v}
 for(let g=1;g<=N;g++){let val=0n;for(let {s,v} of mp.values())val+=v*finish(s);result.push(val);mp=pass(mp,2,2);for(let [k,o] of mp)seen.set(k,o.s)}
 for(let s of seen.values())for(let ns of step(s,2,2))if(!seen.has(key(ns)))throw Error('not closed');stats.push({pi,order,states:seen.size});return result;
}
function full(pi,N,stats){let acc=Array(N).fill(0n);for(let order of [[],[0],[1],[0,1],[1,0]]){let a=gen(pi,order,N,stats);for(let i=0;i<N;i++)acc[i]+=a[i]}return acc}

let stats=[],a=full([1,0],520,stats),b=full([0,1],520,stats),delta=a.map((v,i)=>v-b[i]);
const q=[1n,-3n,-1n,3n,5n,3n,-3n,-3n,-2n],num=[0n,0n,-2n,10n,-16n,12n,2n,10n];
for(let i=0;i<delta.length;i++){let v=q.slice(0,i+1).reduce((s,w,j)=>s+w*delta[i-j],0n);if(v!==(num[i]??0n))throw Error('rational certificate fails')}
let D=stats.reduce((s,x)=>s+x.states,0);
if(D!==486||delta.length-8<D)throw Error('not enough CH seeds');
function direct(pi,n){let adj=(i,j)=>{if(i===j)return false;if(i<2&&j===n-2+pi[i])return true;if(j<2&&i===n-2+pi[j])return false;return j===i+1||j<i-1};let N=1<<n,dp=Array.from({length:N},()=>Array(n).fill(0n));for(let i=0;i<n;i++)dp[1<<i][i]=1n;for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(dp[m][i])for(let j=0;j<n;j++)if(!(m>>j&1)&&adj(i,j))dp[m|1<<j][j]+=dp[m][i];return dp[N-1].reduce((s,x)=>s+x,0n)}
for(let n=5;n<=12;n++)if(direct([1,0],n)!==a[n-5]||direct([0,1],n)!==b[n-5])throw Error('direct mismatch');
console.log(D,stats,delta.slice(0,12).map(String));
```

Archive lenses: [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [no revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9), [path reversal](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203). The finite-dimensional proof strategy generalizes to fixed compact matchings without guessing when empirical recurrence data stabilize.
