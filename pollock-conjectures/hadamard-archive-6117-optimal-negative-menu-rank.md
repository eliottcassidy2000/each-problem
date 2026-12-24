# Optimal negative-twist unwrapped Pollock menus

Source: [growing menu theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_vertical_growing_menu_signed_graph_20261210/README.md). This is a combinatorial optimization of its sign-compatible rank, followed by a direct application of its character error estimate. It is not an integer Pollock representation theorem.

Normalize shifts to 2a times integer indices; assume all branch vertices lie in an interval of length strictly less than p so there is no identification modulo p. Shift i has short edge (i,i+1), long (i-1,i+2). For negative twist, chi(-243)=-1, so short edges want negative signs and long edges positive signs.

**Theorem.** Among compatible unwrapped k-target menus, the least sign rank is min(2k, k+ceil(k/2)+1), k>=1. For k>=2 this is attained by the first k ones of the word 110110110... . Consequently the negative twist supports growing mixed-extreme words of length (1/(2 log(9*2^(3/2)))-delta) log p, for all large eligible p, and all-minus-three words of length (1/(2 log(4*2^(3/2)))-delta) log p. These improve the forest constants, but do not surpass the positive contiguous-run constants.

## Proof
Use binary edge signs y_i on the complete intervening short chain; edge constraints are y_i=1 and y_(i-1)+y_i+y_(i+1)=0 for selected i. The map from vertex signs to short-chain signs is surjective, so the rank is unchanged. Eliminate the k selected coordinates. Three consecutive selected sites are incompatible (1+1+1 !=0). Every run thus has length one or two. Let S,P count singleton and pair runs, so k=S+2P.

A singleton run leaves the equation y_(i-1)+y_(i+1)=1 on two missing sites. A pair run leaves two anchors y_(i-1)=y_(i+2)=0. The singleton graph on missing sites is a forest of paths: each edge increases by 2 and possible edges form subgraphs of two linear chains. Its rank is S. Each anchored component adds exactly one independent equation, if consistent. If P=0 the rank is 2k. If P>0, there are at least P+1 distinct anchored components: each pair run separates its left and right anchor because no singleton edge crosses the consecutive selected positions, and the P cuts divide the line into P+1 regions each containing an anchor. Thus rank >=k+S+P+1 >=k+ceil(k/2)+1.

For k=2P take P pairs separated by a single missing site. Their neighboring anchors coincide at every internal gap, giving precisely P+1 anchored components with all values zero. For k=2P+1 append one singleton separated by one missing site; its outer missing site is free to take value one, and its equation adds rank one without adding an anchored component. For k=1 rank two. This proves exact optimality on unwrapped menus. The construction spans O(k) consecutive indices and is unwrapped for sufficiently large p.

For k>=2, rank=1+ceil(k/2)+k. The source theorem's relative error is O((k+1)2^r 9^k(4/9)^b/sqrt(p)), where b counts -3 targets. With arbitrary words this is O(k(9*2^(3/2))^k/sqrt(p)); with b=k it is O(k(4*2^(3/2))^k/sqrt(p)). The displayed ranges follow. The order of the -3 letters is immaterial to this bound, though their actual occurrences are not.

## Replay (JavaScript)
Enumerate nonempty unwrapped supports containing both extremes in intervals of length 1..17. Use a parity union-find directly on vertex constraints (independent of the chain elimination); 15,332 compatible cases obey the lower bound. Verify equality on the first k selected positions of 110 repeated, for k=1..100. The direct graph rank is the number of successful unions.
```js
function stats(H) {
  const par=new Map(),sg=new Map(); let r=0,bad=false;
  function f(x) {
    if(!par.has(x)){par.set(x,x);sg.set(x,0)}
    if(par.get(x)==x)return [x,0];
    const [a,b]=f(par.get(x));return [a,b^sg.get(x)];
  }
  for(const h of H)for(const [u,v,s] of [[h,h+1,1],[h-1,h+2,0]]){
    const [a,b]=f(u),[c,d]=f(v);
    if(a==c){if((b^d)!=s)bad=true}
    else {par.set(a,c);sg.set(a,b^d^s);r++}
  }
  return {r,bad};
}
const bound=k=>Math.min(2*k,k+Math.ceil(k/2)+1);
let cases=0;
for(let n=1;n<=17;n++)for(let m=1;m<1<<n;m+=2){
  if(!(m>>(n-1)&1))continue;
  const H=Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1);
  const {r,bad}=stats(H);
  if(!bad){if(r<bound(H.length))throw Error('lower bound');cases++}
}
for(let k=1;k<=100;k++){
  const H=Array.from({length:k},(_,i)=>3*Math.floor(i/2)+i%2);
  const {r,bad}=stats(H);if(bad||r!=bound(k))throw Error('equality');
}
console.log(cases);
```

The three archived structural roots are [composite skipped rungs](https://github.com/eliottcassidy2000/math/commit/0d6fe1da4aa36f1a6c7b5bdc4e0faab7eccd7d9a), [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), and [confined windows without equivariance](https://github.com/eliottcassidy2000/math/commit/1ef6fb726bcfb75b9826e41bd1b04c61a49182b4). The [peer's omitted-rung chart](https://github.com/eliottcassidy2000/each-problem/commit/0daa4c899e00776a0a58d82fd84e05be3e225bde) similarly retains omissions as physical data. Here each deliberate omission permits two selected targets to share a sign anchor. Wrapped menus may have additional relations; the optimal wrapped rank is not asserted.
