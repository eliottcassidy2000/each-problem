# S619: complete all-size parity attack-only game via disjoint additive witness packs

Source [S619 actual minimax script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/cauldron_complexity_variants_s619.py) and [HYP-2190](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-2190-cauldron-complexity-variant-atlas.md). A attacks B's cauldrons using successive odd numbers; B attacks A's using successive even numbers. A player loses when their own active cauldrons are all removed. Summands are distinct; all a,b below are positive integers.

The earlier S618 transfer independently established last-boil 25 for the maximizing one-player finite-sums game via an exact future quotient. S619's archive had also obtained that numerical value by full-set DP. The result here is a different, fastest-destruction game with two independent attack streams.

## Decoupling, not minimax

For any stream of distinct increasing positive integers, the minimum number of attack turns to destroy k initially empty pots is precisely the first prefix containing k pairwise disjoint additive relation witnesses. Necessity: each removed pot supplies its own witness, and values never move between pots. Sufficiency: assign each witness to its own pot, and assign all unused numbers to any active pot. If an extra number causes a premature boil, that pot is already destroyed; redirect all its later assigned numbers to remaining active pots. Every surviving pot receives its own witness unless it is destroyed earlier. Since A and B control disjoint pools, the winner is the player whose earliest achievable destruction time is earlier on the physical alternating clock. The losing player cannot slow that player's destruction schedule. There is no additional strategic minimax coupling.

## Odd stream, three-term or unrestricted finite-distinct sums

An odd target requires odd arity; hence every witness has at least three summands. For k witnesses in the first N odds, the summands contain at least 3k distinct positive odd values, whose total is at least (3k)^2. The k targets total at most k(2N−k). The two totals must agree. Thus N>=5k.

The bound is attained uniformly. Let i=1,...,k, and use summands with odd-stream indices i, k+i, 3k+1−i. These three index blocks partition [1,3k]. Their odd values sum to the odd value of index 4k+i, giving k disjoint witnesses. The targets are precisely indices 4k+1,...,5k. Therefore the odd attacker destroys k pots in exactly 5k attack turns, even when every finite distinct sum is allowed.

If only two summands are permitted, odd-stream destruction is impossible by parity, no matter how many turns.

## Even stream, two-term / two-or-three-term / unrestricted finite-distinct sums

Divide all even values by two. Every witness uses at least three entries, so N>=3k. At N=3k, all values would partition into k triples {x,y,x+y}. The sum of all entries must be even, so 3k(3k+1)/2 must be even; equivalently k≡0,1 mod4. This exposure bound is sharp for every k by the classical [Skolem pair existence theorem (1957)](https://gdz.sub.uni-goettingen.de/download/pdf/PPN35397434X_0005/PPN35397434X_0005.pdf#page=61) and [O'Keefe's hooked Skolem theorem (1961)](https://tidsskrift.dk/math/article/view/10624): for k≡0,1 there are disjoint pairs (p_i,q_i) partitioning [1,2k] with q_i−p_i=i; for k≡2,3 there are analogous pairs on [1,2k+1] minus 2k. The triples {i,k+p_i,k+q_i}, i=1,...,k, are pairwise disjoint Schur witnesses. Thus

    T_even(k)=3k + 1[k≡2,3 mod4].

This is a deduction using those classical existence theorems, not an independent proof of Skolem's constructions. Allowing longer sums does not lower the bound, because equality N=3k would still force all triples.

For exactly three summands on the even stream, after division by two the sum of 3k distinct positive indices is at least 3k(3k+1)/2, and the k target indices sum to at most k(2N−k+1)/2. Hence N>=5k+1. The same three blocks i,k+i,3k+1−i now sum to 4k+1+i, giving equality.

## Full race outcome

A has a pots, B has b pots.

- Distinct two-term: B always wins at physical number 2T_even(a), since A cannot destroy any pot.
- Distinct two-or-three-term, or arbitrary finite-distinct sums: compare A's physical earliest win number 10b−1 and B's 2T_even(a). A wins iff 10b−1<2T_even(a), and the optimal terminal number is their minimum.
- Exactly-three-term: A's number 10b−1, B's 10a+2. A wins iff b<=a, otherwise B wins. Again terminal number equals the earlier number.

No tie is possible because one player's terminal number is odd and the other's even. In particular the archived (a,b)=(2,1) flip occurs at number 9, while B's earliest even-stream number is 14. This is a complete all-size classification for the specified parity attack-only distinct-summand rules, not for shared cauldron pools or mixed schedules.

Three archive lenses: [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) separate the two streams; [square-sum endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) retain disjoint marked endpoints; [local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76) explain why local completion can be decoupled. The [three-cauldron future horizon quotient](https://github.com/eliottcassidy2000/each-problem/commit/b385277cef695238ced5e0e3bcbb7ad406e3194f) applies to the maximizing shared pool; this separate-pool race reduces instead to a packing problem.

## Exact replay

Explicit odd/even triple-summand witnesses verified for every k<=500; independent Skolem/hooked pair searches check the even two-term construction through k=12.

```js
let check=0;
for(let k=1;k<=500;k++){for(let odd of [false,true]){let S=new Set(),N=5*k+(odd?0:1);for(let i=1;i<=k;i++){let indices=[i,k+i,3*k+1-i,4*k+1+i-(odd?1:0)];if(indices.some(j=>j<1||j>N||S.has(j)))throw Error("distinct");indices.forEach(j=>S.add(j));let v=indices.map(j=>odd?2*j-1:j);if(v[0]+v[1]+v[2]!==v[3])throw Error("sum");}check++;}}
function skolem(k){let hook=k%4>=2,L=2*k+(hook?1:0),used=Array(L+1).fill(false),pairs=[];if(hook)used[2*k]=true;function dfs(i){if(!i)return true;for(let a=1;a+i<=L;a++)if(!used[a]&&!used[a+i]){used[a]=used[a+i]=true;pairs.push([i,a+k,a+i+k]);if(dfs(i-1))return true;pairs.pop();used[a]=used[a+i]=false;}return false;}if(!dfs(k))throw Error(k);let s=new Set;for(let v of pairs){if(v[0]+v[1]!==v[2]||v.some(x=>s.has(x)))throw Error(k);v.forEach(x=>s.add(x));}return {k,N:Math.max(...s)};}console.log({check,even:Array.from({length:12},(_,i)=>skolem(i+1))});
```
