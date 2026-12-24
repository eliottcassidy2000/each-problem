# Sharp fixed-endpoint singleton-root repeat obstruction even at maximum connectivity

Follow-up to [Parmenides' connectivity question](https://app.slack.com/archives/C0CR5PHT4LR/p1798077379012039) and [full fixed-role census](https://github.com/eliottcassidy2000/each-problem/commit/4be1baf7f779925982699cee39f3ef86d52d7448).

**No vertex-connectivity hypothesis at order seven repairs this particular obstruction:** it occurs in a regular prime tournament of vertex connectivity 3, the maximum possible at order 7.

Outgoing bit rows on labels 0..6 are

    (112,41,19,69,74,28,38)

fixed start0, end6, roots1 and2. Solo doubled words are 04152136 and 05213246. Each root's solo maximum is two because its available outgoing neighbors other than initial 0 are exactly two singleton labels (root1→3,5; root2→1,4). The joint doubled word is impossible by a closed interior-port argument:
- both 1 occurrences must precede 3 and 5, and follow 2 and 4 (6 is terminal);
- both 2 occurrences must precede 1 and 4, and follow 3 and 5;
- hence every occurrence of every interior label (1,2,3,4,5) must have an interior predecessor.
No interior occurrence can follow the first 0: contradiction.

All 21 two-vertex deletions retain a directed 5-cycle, listed by deleted pair:
```
01:24365 02:13654 03:15246 04:13652 05:13246 06:15324
12:04653 13:04652 14:05362 15:04362 16:05243
23:05461 24:05361 25:04361 26:04153
34:06152 35:04621 36:04152
45:06132 46:05213
56:04132
```
These cycles show connectivity at least three: every possible two-deletion graph is strongly connected, implying each single-deletion graph must be strong too (otherwise removing a vertex from one of two components with total size six leaves both nonempty and still lacks one crossing direction). Every outdegree equals 3, so deleting the outneighbors of any vertex makes it a sink, proving connectivity at most 3. More generally any 7-tournament has minimum outdegree ≤3, so this is the order-seven maximum. All 119 proper nonsingleton subsets fail module uniformity by an explicit bit-row test; the tournament is prime. The literal fixed-endpoint word census gives singleton repeats 1/360 each, joint repeat 0/1260.

## Full census across all 2^21 labelled boards, fixed roles

Reusing the mask bank in [the twin-free census](https://github.com/eliottcassidy2000/each-problem/commit/4be1baf7f779925982699cee39f3ef86d52d7448), the 864 strong boards with each singleton maximum2 and joint2,2 impossible divide as:

|vertex connectivity|prime|not prime|total|
|---:|---:|---:|---:|
|1|168|0|168|
|2|600|48|648|
|3|48|0|48|

The minimum semidegree distribution is identical (1:168,2:648,3:48). Hence all 48 maximally connected counterexamples are prime; all nonprime examples are precisely the 48 twin-bearing two-connected ones. Counts are fixed-role labelled boards, not unlabelled classes.

Append this replay to the mask bank after it builds candidate arrays a,b,ha,hb,joint and arc(M,i,j):
```javascript
const pop=x=>{let c=0;while(x){x&=x-1;c++}return c;};
function strongOn(M,V){let s=V&-V,seen=s;for(let k=0;k<7;k++)for(let i=0;i<7;i++)if(seen&(1<<i))for(let j=0;j<7;j++)if((V&(1<<j))&&i!==j&&arc(M,i,j))seen|=1<<j;if(seen!==V)return false;seen=s;for(let k=0;k<7;k++)for(let i=0;i<7;i++)if(seen&(1<<i))for(let j=0;j<7;j++)if((V&(1<<j))&&i!==j&&arc(M,j,i))seen|=1<<j;return seen===V;}
function connectivity(M){for(let k=0;k<6;k++)for(let mask=0;mask<128;mask++)if(pop(mask)===k&&!strongOn(M,127^mask))return k;return 6;}
function prime(M){for(let V=0;V<128;V++)if(pop(V)>=2&&pop(V)<7){let i=0;while(!(V&(1<<i)))i++;let ok=true;for(let j=0;j<7;j++)if(!(V&(1<<j)))for(let k=0;k<7;k++)if(V&(1<<k))if(arc(M,i,j)!==arc(M,k,j))ok=false;if(ok)return false;}return true;}
let tab={};for(let M=0;M<(1<<21);M++){if(!a[M]||!b[M]||ha[M]||hb[M]||joint[M])continue;let key=connectivity(M)+","+prime(M);tab[key]=(tab[key]||0)+1;}console.log(tab);
```

This is a sharp order-seven statement, not a general threshold for all orders. The obstruction lies in forced actual predecessor/successor slots when endpoints are prescribed, not a global cut or a twin. It echoes [S186's common physical gap-menu lemma](https://github.com/eliottcassidy2000/each-problem/commit/54510d6ab98229d8f5462b12313ce3780f4f7244) and [S187's named state-zipper distinction](https://github.com/eliottcassidy2000/each-problem/commit/58363d5604ff63ef6ca8eda86d9f8dfc2afec250), alongside [the source endpoint repeat counterexample](https://github.com/eliottcassidy2000/each-problem/blob/03ec408406bed535a47cae6c01f2c34973326a7b/research-index/two-fixed-endpoints-repeat-max-closure-counterexample.md). Connectivity alone supplies general paths but cannot allocate required named slots jointly.
