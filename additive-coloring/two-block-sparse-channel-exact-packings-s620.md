# S620: exact sparse-channel destruction clocks for two-block schedules

Sources: [actual S620 script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/cauldron_two_block_adversarial_s620.py), [HYP-2191](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-2191-cauldron-two-block-adversarial-schedules.md). We consider distinct two-term witnesses only and separate attack pools. By [S619's packing theorem](https://github.com/eliottcassidy2000/each-problem/commit/8206e2f4a483c4487c8645886b47e10d5de8832e), the fastest way to remove k opposing pots is precisely the earliest prefix of one's attack stream containing k disjoint Schur triples.

## Sparse residue channels

For the strict two-block A stream {1,2} mod 4, a witness must have two residue-one summands and one residue-two target. Index the residue-one numbers as 4i+1, i>=0; the target of indices i,j is 4(i+j)+2. For the one-handicap B stream {2,3}, the corresponding residue-three numbers 4i+3 have target 4(i+j+1)+2. All other residue pair types leave the channel.

If q residue-two values are available, the k distinct target indices must sum to at most k(2q−k−1)/2. The 2k distinct summand indices sum to at least k(2k−1). Hence the exact lower bounds are q>=ceil((5k−1)/2) for {1,2}, q>=ceil((5k+1)/2) for {2,3}. The following lemma attains both.

## Balanced pair-sum lemma

For every k>=1 one can pair [0,2k−1] into k pairs of distinct sums, largest sum exactly ceil((5k−1)/2)−1. Restrict to pairing i with k+π(i), i=0,...,k−1.

For odd k=2r+1, choose π(i)=(i+r) mod k. Then the sums i+π(i) are precisely r,...,3r, so the target maximum is sharp. For even k=2r, construct a permutation σ of [0,2r−1] whose signed displacements are exactly −r,...,−1,1,...,r. Let π(i)=2r−1−σ(i). This yields distinct i+π(i) in [r−1,3r−1] with its midpoint omitted, hence the exact bound.

Existence of σ:
- r≡0,1 mod4: use transpositions from a classical Skolem pairing, one displacement of each sign for distances 1..r.
- r≡2,3 mod4 and r>=7: use a perfect Langford sequence of defect 3 and length r−2, on the first 2r−4 positions, realizing transpositions with differences 3..r. The length is >=5 and ≡0,1 mod4, so [Simpson's existence theorem](https://doi.org/10.1016/0012-365X(83)90008-0) applies. On the last four consecutive positions use the cycle 0→2→3→1→0 with displacements +2,+1,−2,−1.
- r=2,3,6: the following explicit π work: (1,3,0,2), (2,3,5,0,4,1), (5,6,4,7,9,10,11,1,8,0,2,3).

The Skolem and Langford existence results are imported classical results; the pairing transfer and the sharp lower bound are self-contained. All 32 sizes through k=32 are independently replayed below.

Thus the sparse channel destruction times in physical numbers are exactly

    strict A {1,2}: 4(ceil((5k−1)/2)−1)+2
                 = 10k−4 if k odd, 10k−2 if k even;
    handicap B {2,3}: 4(ceil((5k+1)/2)−1)+2
                   = 10k if k odd, 10k+2 if k even.

There are sufficiently many summand values before those targets (the target-count bounds are >=2k, accounting for the final target coming before its same-block residue-three value). Since distinct positive summands are always smaller than their own target, every witness fits its prefix.

## Dense channel comparison and equal-size outcomes

The two dense streams {0,1} and {0,3} have identical weak two-term additive incidence at identical stream indices. A valid relation has either all three values residue-zero, or a zero-residue summand and two c-residue sites with c=1 or3; all depend on the same difference of indices, independently of c.

For k pots, use k mixed witnesses, one zero-residue value 4i for each i=1,...,k, and a Skolem (or hooked Skolem) pairing of the odd-residue indices, so every difference i occurs once. This gives an upper bound using at most 2k+1 odd-residue sites. In the handicap A channel that means physical turn <=8k+1 (and for k=1 the explicit witness 1+4=5). In strict B it means <=8k+3. The dense stream minimum has the counting lower bound of 3k attack turns and at least one more if k≡2,3 mod4 (the full prefix total is then odd). These bounds do not classify its exact unequal-pot thresholds.

For equal k on each side, the handicap dense A upper bound 8k+1 is strictly below the sparse B finish for every k>=1. In the strict game, the dense B upper bound 8k+3 is strictly below the sparse A finish for k>=4. The remaining small cases resolve literally:
- k=1: A finishes at 6, before B can get its third attack at 7.
- k=2: B has disjoint triples (4,7,11),(3,12,15), finishing by 15<18.
- k=3: B has (7,12,19),(3,8,11),(4,16,20), finishing by 20<26.

So one-handicap A wins for every equal size; strict A wins only at k=1, B always for equal k>=2. This is an all-size winner classification for those equal-size weak games, not a claim on shared-pool play or higher summand arities.

Three archive lenses: [periodic return separation](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [marked endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [signed local moves](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76). The [parity race proof](https://github.com/eliottcassidy2000/each-problem/commit/8206e2f4a483c4487c8645886b47e10d5de8832e) supplies the independent attack packing transfer. The present sharp sparse result retains actual sum magnitudes, which the residue self-hit histogram cannot recover.

## Exact replay

```js
function pairs(lo,hi){let n=hi-lo+1,used=Array(2*n).fill(false),out=[];function f(d){if(d<lo)return true;for(let a=0;a+d<2*n;a++)if(!used[a]&&!used[a+d]){used[a]=used[a+d]=true;out.push([a,a+d]);if(f(d-1))return true;out.pop();used[a]=used[a+d]=false;}return false;}if(!f(hi))throw Error([lo,hi]);return out;}
function perm(k){if(k%2){let r=(k-1)/2;return Array.from({length:k},(_,i)=>(i+r)%k);}let r=k/2;if(r===2)return [1,3,0,2];if(r===3)return [2,3,5,0,4,1];if(r===6)return [5,6,4,7,9,10,11,1,8,0,2,3];let s=Array(k);if(r%4<=1){for(let[a,b]of pairs(1,r)){s[a]=b;s[b]=a;}}else{for(let[a,b]of pairs(3,r)){s[a]=b;s[b]=a;}let a=k-4;s[a]=a+2;s[a+2]=a+3;s[a+3]=a+1;s[a+1]=a;}return s.map(x=>k-1-x);}
let rows=[];for(let k=1;k<=32;k++){let p=perm(k);if(new Set(p).size!==k)throw Error(k);let sums=p.map((v,i)=>i+k+v);if(new Set(sums).size!==k||Math.max(...sums)+1!==Math.ceil((5*k-1)/2))throw Error(k);rows.push([k,Math.max(...sums)+1]);}console.log(rows);
```
