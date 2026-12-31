# Odd cycle–Kneser extremizers can use arbitrarily many named centres

Under the [uniform odd-cycle theorem's guards](https://github.com/eliottcassidy2000/each-problem/commit/a3e261ebcf06c74b30d47e791a5f06eb1b1ffb5a), the optimum centre word need not be supported on the three labels in the parity triangle. For any distinct a,b,c, any b_0≥1, and any list d_1,…,d_s of centres outside {a,b,c} (with repetitions allowed), the word
```
(a b)^(b_0) c d_1 c d_2 c … d_s c
```
attains the exact maximum for its length m=2b_0+1+2s. Thus by selecting b_0=1 and varying s it is possible to use as many as min(n,(m+3)/2) distinct centres on an optimal word. This does not assert that these are all optimum words.

## Exact per-subset loss identity

Fix a Kneser k-set S. Mark the rows whose centre is in S. Let L_S be the least number of eligible rows from which to delete S to avoid adjacency. For each proper marked run of length l the loss is floor(l/2); a fully marked odd cycle loses (m+1)/2. The extended word has
```
L_S(extended) = L_S((ab)^(b_0)c) + 1[c∈S] #{i:d_i∈S}.
```
If c is absent the d_i positions are isolated, so they cost nothing. If c is present and every d_i is present, a marked run (or a fully marked cycle) simply grows by 2s. Otherwise some d_i is absent. Interior runs in the excursion chain start and end at c and cost exactly their number of marked d_i positions. There are two remaining end pieces. If neither or exactly one of a,b is present, the original run through c has respectively zero or one marked neighbour, and no further marks in that run. The end pieces with c have odd length before attachments, so adding that one neighbour changes the floor count by exactly the original loss. If both a,b are present the entire base path now joins the end pieces into an even run of length 2b_0+2 plus twice its number of marked excursion sites. Its baseline loss b_0+1 is exactly the fully marked original odd-cycle loss. This proves the identity for all subsets, without an endpoint parity approximation.

Summing over k-sets gives s·binom(n−2,k−2) additional deletions. The row gain is 2s·binom(n−1,k−1), so the word exactly realizes the known optimum at the enlarged odd length.

## A complementary necessary restriction

In any proper optimum word let E_2 be the number of even-length maximal two-centre alternating blocks, summed across all unordered pairs of centres. Any such block is a marked component for every S containing its two letters but excluding the at most two outside neighbour letters. Different blocks counted this way cannot give the same component in a given S. Thus the total excess in twice the loss over the ordinary adjacent-edge count is at least E_2 binom(n−4,k−2). The pair-parity triangle gives E_2≥3 for any odd proper centre word (the odd pair graph is nonempty Eulerian and odd). If the strengthened guard 4 binom(n−4,k−2)>3B−2C holds, with B=binom(n−2,k−2) and C=binom(n−3,k−3), any proper optimum has E_2=3: exactly one even block for each edge of the parity triangle and no others. The star excursions show why that rigidity does not bound the number of centres. The new guard holds for fixed k and sufficiently large n independently of m.

Three historical bridges: [full versus fixed-path tiling](https://github.com/eliottcassidy2000/math/commit/15a6ad91ccbc8fce29e18794bc7e8598a545d1df) separates added physical coordinates from the projected register; [two-boundary elliptic character bookkeeping](https://github.com/eliottcassidy2000/math/commit/e2597920c2cf31494dcc1dab3c31846795f7ef7d) distinguishes the boundary charges from the old core; [Apollonius parity cube](https://github.com/eliottcassidy2000/math/commit/0fe0607cc7c2fcbf96666ac516a37f1b59e9a207) illustrates how a parity projection may stay fixed while named solutions vary.

## Exact finite check

```js
function loss(bits){
 const m=bits.length;if(bits.every(Boolean))return Math.ceil(m/2);
 let z=bits.indexOf(false),len=0,L=0;
 for(let j=1;j<=m;j++){if(bits[(z+j)%m])len++;else {L+=Math.floor(len/2);len=0;}}
 return L;
}
function run(){
 let checks=0;
 for(let b=1;b<=6;b++)for(let s=0;s<=5;s++){
  let inner=[];function rec(){
    if(inner.length<s){for(let j=3;j<=5;j++){inner.push(j);rec();inner.pop();}return;}
    const base=Array.from({length:2*b},(_,i)=>i%2).concat([2]),w=base.concat(inner.flatMap(x=>[x,2]));
    for(let mask=0;mask<64;mask++){
      const has=x=>!!(mask&(1<<x));
      const expected=loss(base.map(has))+(has(2)?inner.filter(has).length:0);
      if(loss(w.map(has))!==expected)throw Error(JSON.stringify({b,s,inner,mask}));
      checks++;
    }
  }rec();
 }
 return checks;
}
console.log(run()); // 139776
```
