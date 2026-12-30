# Thirty-clock exact ternary novelty enclosure, with marked residual prefix filtering

This independently extends [Euler's 24-clock proof](https://github.com/eliottcassidy2000/each-problem/commit/a49304cfa29067c61a13e884a85914d660171652) and the [four-adic branch compiler](https://github.com/eliottcassidy2000/each-problem/commit/82369c77e466ca728b10e043fb2dbe8ff18966bb). Via Weaver's [all-time density transfer](https://rstation.ai/problems/collatz/papers/178/v1), the exact inequalities give
    53.01868022% < d(shortcut novelty) < 53.22730088%.
The [ordinary clock conversion](https://github.com/eliottcassidy2000/each-problem/commit/c987af4b9da0faa33cd3e29680f9e413803aab23) gives 43.17600677% < d(ordinary novelty) < 43.28031711%. These are derived, not a convergence proof.

A legal inverse prefix of length n with r odd letters has root v=x+3^r z and endpoint u+2^n z. Even inverse doubles u and the endpoint scale, no change to root legality. Odd inverse chooses the unique digit j∈{0,1,2} with 2(u+2^n j)≡1 mod3, and restricts root residue to x+3^r j mod3^(r+1). Its gain is 3^r/2^n. Stop at first strict gain above1, insert that legality cylinder into a ternary trie, merging sibling triples; a covered ancestor permits pruning. A state from which even the all-odd extension cannot win before N is safely pruned. Count only minimal covered prefixes (some old descendants may remain stored after a later ancestor is inserted). At N=30 this requires 5331961 node visits. The complementary mass is exactly 618640408/1162261467; minimal terminal-cylinder counts by depth are [0,1,1,0,1,0,2,8,0,28,0,124,602,0,2498,0,12319,0,64759,353912,0,0,0,0,0,0,0,0,0,0,0,0].

## Residual bound without independent inverse branches
For an unexhausted legal prefix at depth N and gain g≤1, conditional on its cylinder the endpoint is Haar-uniform, so the probability of a later win is at most g² by Weaver Eq.3. Multiplying by its legality mass 3^-r gives weight 3^r/4^N. This is the tilted coin word probability (E weight1/4, O weight3/4).

Only roots≡1 mod3 can contribute extra wins: root2 already wins at time1, root0 never wins. Thus filter first odd inverse to follow an odd number of E letters. At a prefix cutoff m=24 keep the named legality cylinder and discard it if a known N=30 winning ancestor already covers it. This is a safe removal: all extensions stay in that cylinder. Count survivors by odd count r, then relax remaining depth-24→30 words to the exact tilted count constrained only by gain≤1 at every prefix and the first-O parity. This forgets remaining root marks only in the upper-bounding direction. All-even word at depth N has root class1 fraction1/3. No other conditioning is multiplied into the continuation bound.

For m=24 there are 3307707 prefix visits and surviving counts ["1","12","88","624","2951","11259","33038","77047","149327","234044","303511","317278","260637","164431","64759","12319","0","0","0","0","0","0","0","0","0"]. The total residual is at most 7215697100012914/3458764513820540928. Subtract it from the complementary mass. Numerically this is [0.5301868022291008,0.5322730087549224], with exact rational endpoints above. The unfiltered 30-clock residual is larger; keeping a real named ternary condition is what raises the lower endpoint above 53%.

## Exact replay (plain JS)
All phase coordinates in this particular N=30 computation are exact safe integers; final masses and DP weights use BigInt. 
```js
function novelty(N){
 const p3=Array.from({length:N+2},(_,i)=>3**i),p2=Array.from({length:N+2},(_,i)=>2**i);
 const S=Array.from({length:N+2},()=>new Set());
 let nodes=0,pruned=0,hits=0;
 const mod=(x,m)=>((x%m)+m)%m;
 function covered(r,x){for(let j=r;j>=0;j--)if(S[j].has(x%p3[j]))return true;return false;}
 function add(r,x){S[r].add(x);while(r){let p=x%p3[r-1],a=p,b=p+p3[r-1],c=p+2*p3[r-1];if(!(S[r].has(a)&&S[r].has(b)&&S[r].has(c)))break;S[r].delete(a);S[r].delete(b);S[r].delete(c);r--;x=p;S[r].add(x);}}
 function dfs(n,r,x,u){
  nodes++;if(covered(r,x)){pruned++;return;}
  if(p3[r]>p2[n]){add(r,x);hits++;return;}
  if(n===N||p3[r+N-n]<=p2[N])return;
  let j=mod((1-2*u)*(p2[n+1]%3),3),v=(2*(u+p2[n]*j)-1)/3;
  if(!Number.isSafeInteger(v)||!Number.isSafeInteger(x+p3[r]*j))throw Error("arithmetic");
  dfs(n+1,r+1,x+p3[r]*j,v);dfs(n+1,r,x,2*u);
 }
 dfs(0,0,0,0);
 let counts=S.map((s,r)=>{let c=0;for(let x of s)if(!covered(r-1,x))c++;return c;});
 let R=counts.findLastIndex(x=>x>0),den=3n**BigInt(R),cover=0n;
 for(let r=0;r<=R;r++)cover+=BigInt(counts[r])*3n**BigInt(R-r);
 let un=den-cover;
 // Weighted no-crossing words on the undecided v=1 mod 3 shell.
 let d=new Map([["0,0",1n]]);
 for(let n=0;n<N;n++){
  let e=new Map();function push(r,s,w){let k=r+","+s;e.set(k,(e.get(k)||0n)+w);}
  for(let [key,w] of d){let [r,s]=key.split(",").map(Number);
   if(3n**BigInt(r)<=2n**BigInt(n+1))push(r,s,w);
   if(3n**BigInt(r+1)<=2n**BigInt(n+1)&&!(s===0&&n%2===0))push(r+1,1,w*3n);
  }d=e;
 }
 let tn=0n;for(let [k,w] of d)tn+=k.endsWith(",0")?w:3n*w;
 let td=3n*4n**BigInt(N);
 function filtered(m){
 let cnt=Array(m+1).fill(0n),visits=0;
 function walk(n,r,x,u){
  visits++;if(covered(r,x)||p3[r]>p2[n])return;
  if(n===m){cnt[r]++;return;}
  if(r>0||n%2===1){let j=mod((1-2*u)*(p2[n+1]%3),3),v=(2*(u+p2[n]*j)-1)/3;walk(n+1,r+1,x+p3[r]*j,v);}
  walk(n+1,r,x,2*u);
 }
 walk(0,0,0,0);
 let d=new Map();for(let r=0;r<=m;r++)if(cnt[r])d.set(r+","+(r?1:0),cnt[r]*3n**BigInt(r));
 for(let n=m;n<N;n++){let e=new Map();function push(r,s,w){let k=r+","+s;e.set(k,(e.get(k)||0n)+w);}
 for(let [key,w] of d){let [r,s]=key.split(",").map(Number);if(3n**BigInt(r)<=2n**BigInt(n+1))push(r,s,w);if(3n**BigInt(r+1)<=2n**BigInt(n+1)&&!(s===0&&n%2===0))push(r+1,1,w*3n);}d=e;}
 let tn=0n;for(let [k,w] of d)tn+=k.endsWith(",0")?w:3n*w;return {m,visits,counts:cnt.map(String),tailNum:String(tn),tailDen:String(td),lo:Number(un)/Number(den)-Number(tn)/Number(td),hi:Number(un)/Number(den)};
}
return [filtered(16),filtered(20),filtered(24)]
}
console.log(novelty(30));
```
