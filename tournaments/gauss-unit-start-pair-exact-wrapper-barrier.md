# Unit-start +/-2 port pair: exact unavoidable wrapper barrier at every clock
Transfer Opus S76 [source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/unit_start_pm2_port_pairs_symmetry_split_mrb_20261104.md). It established distance 4 in the strong rooted arc-reversal graph, 7 if unit root-start s=1 is retained, and two shortest routes that stay strictly below the initial dyadic wrapper but leave s=1. We ask whether *arbitrarily long* unit-start routes can keep the wrappers low.

**Exact theorem for the named seven-vertex pair.** Starting at A=(h,F)=(29,157) and ending at any root-preserving relabeling of B=(31,157), any sequence of single arc reversals through strong unit-start tournaments has an interior state with wrapper count at least

    25+159·2^m = H(D_m(A)) + 2^(m+1)-4,    m>=1.

One length-seven route realizes this bound simultaneously at *every* clock; the lower bound is valid for routes of arbitrary length. At m=1 the interior maximum equals the initial wrapper; at m>=2 it exceeds it. In particular there is no unit-start route whose intermediate wrappers stay strictly below the starting wrapper at all clocks, even if more moves are allowed. This is a constrained local separation, not a general Hamilton-count extremal statement.

Proof: use the labelled 21-bit encoding with bit order lexicographic i<j, bit one for i→j, root zero. A=1156. In the strong unit-start graph restrict to vertices h+4F<661. Its A-component has exactly 18 labelled vertices, with profiles (29,157),(27,153),(27,155), each six times. Its exterior vertex boundary in the strong unit-start graph consists of 36 vertices, six each at profiles (35,183),(31,163),(29,169),(25,159),(31,183),(37,209). None has F below 159 or h below 25. B's profile (31,157) is absent from this component, so every A→B path must enter that boundary. Since the same boundary inequality holds at every positive dyadic clock, the lower bound follows.

Here is the seven-edge route attaining the envelope, in physical labelled codes and (h,F) pairs:
```
1156  (29,157)
1412  (27,153)
1924  (27,155)
6020  (25,159)
38788 (29,143)
46980 (27,147)
63364 (27,153)
194436 (31,157)
```
Each increment is one bit XOR; the final out-rows are 8,121,115,84,1,25,49, a root-preserving relabeling of B. All states are strong with s=1. For m>=1, every interior profile other than 6020 has h+2^m F <25+159·2^m (direct comparison). Thus the lower bound is attained.

Exact finite component certificate and replay (JS). The strongness and root-start tests are elementary directed reachability and a capped DFS. The integer subset DP counts h and the end-root two-slot F exactly; H(empty)=1. Since the component traversal examines every adjacent strong unit-start vertex, its boundary certificate excludes arbitrarily long detours.
```js
let edges=[];for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)edges.push([i,j]);
let build=c=>{let o=new Uint8Array(7);edges.forEach(([i,j],k)=>{if(c>>k&1)o[i]|=1<<j;else o[j]|=1<<i});return o};
let memo=new Map;
function profile(c){
 if(memo.has(c))return memo.get(c);let o=build(c);
 let a=1,b=1;for(let k=0;k<6;k++)for(let i=0;i<7;i++){if(a>>i&1)a|=o[i];if(o[i]&b)b|=1<<i;}
 if(a!==127||b!==127){memo.set(c,null);return null}
 let s=0;function go(i,used){if(used===127){s++;return}let nb=o[i]&~used;while(nb&&s<2){let v=nb&-nb;nb-=v;go(31-Math.clz32(v),used|v)}}go(0,1);
 if(s!==1){memo.set(c,null);return null}
 let dp=new Uint16Array(128*7),h=new Uint16Array(128);for(let i=0;i<7;i++)dp[(1<<i)*7+i]=1;h[0]=1;
 for(let S=1;S<128;S++)for(let i=0;i<7;i++){let v=dp[S*7+i];if(!v)continue;h[S]+=v;let nb=o[i]&~S;while(nb){let bit=nb&-nb;nb-=bit;dp[(S|bit)*7+31-Math.clz32(bit)]+=v;}}
 let F=0;for(let S=1;S<128;S+=2)F+=dp[S*7]*h[127^S];let p=[h[127],F];memo.set(c,p);return p
}
let q=[1156],seen=new Set(q),front=new Map;
for(let i=0;i<q.length;i++)for(let j=0;j<21;j++){let u=q[i]^(1<<j);if(seen.has(u))continue;let p=profile(u);if(!p)continue;if(p[0]+4*p[1]>=661){front.set(u,p);continue}seen.add(u);q.push(u)}
let hist=vs=>{let H={};for(let p of vs)H[p.join(",")]=(H[p.join(",")]||0)+1;return H};
console.log(q.length,hist(q.map(profile)),front.size,hist(front.values()));
let path=[1156,1412,1924,6020,38788,46980,63364,194436];for(let i=1;i<path.length;i++){let x=path[i]^path[i-1];if(x&(x-1))throw Error("not one flip");if(!profile(path[i]))throw Error("not unit strong");}
console.log(path.map(profile));
```

Archive lenses: [zero-ready clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/triangle_return_170807_20261103/ZERO_READY.md), [single-edge +/-2 gate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session176_tournament_information_20261104/spectrum/PROOF.md), [three-state gate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session185_proof_frontiers_20261104/alternative/PROOF.md). The [marked root-defect repair kernel](https://github.com/eliottcassidy2000/each-problem/commit/aa942da975c863e06db10e51b6e30e4f78238be0) likewise uses a small local bank with all relevant boundary transitions. Here the 18-state component and 36-vertex boundary replace a search over route lengths. The ternary parent and full spectrum remain open.
