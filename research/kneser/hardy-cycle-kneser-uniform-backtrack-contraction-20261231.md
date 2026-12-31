# Uniform all-cycle-length Kneser seam by literal backtrack contraction

Follow-up to the jointly reviewed [fixed-m result](https://github.com/eliottcassidy2000/proven-conjectures/commit/f5d3dd3e2a92ea2e943dc5086ef7fbc8ec31c15b). The parity-only obstruction independently found by Hardy and Shannon does not obstruct the actual seam formula. Here the required threshold on n depends only on k, **not** on the cycle length.

For k≥2,n>2k, define M=binom(n−1,k−1), B=binom(n−2,k−2), C=binom(n−3,k−3) (zero if k=2), D=binom(n−k−1,k−1)−1. Assume
```
2D ≥ 5B−2C,
M ≥ 4B−2C,
5 binom(n−4,k−2) ≥ 3B−2C.
```
Then **simultaneously for every m≥3**
`
α(C_m □ KG(n,k)) = mM − mB/2                       (m even)
                  mM − (m+3)B/2 + C                 (m odd).
`
These tests hold eventually for fixed k. They replace the previous binom(n−m,k−2) guard and completely remove n≥m. For even m only D≥B is needed. The classical [Hilton–Milner theorem](https://www.renyi.hu/~pfrankl/FP_Hilton_Milner170818.pdf) and elementary row proof are as in the linked joint result; the rest is new.

## Local contraction lemma

Let w be any proper cyclic centre word of odd length m≥3, with adjacent centres different. For each k-set S mark each position 1 iff its centre belongs to S. Let e_S be the number of adjacent 11 pairs including the closing edge. If L_S denotes the minimum vertex-cover size of the induced eligible cycle graph, put R_S=2L_S−e_S. If every site is eligible, R_S=1 (odd cycle). Otherwise R_S is exactly the number of **positive even-length runs of 1s** (an isolated run of length ℓ is a path with ℓ−1 edges and cover floor(ℓ/2)). Zero eligible positions gives R_S=0.

If m≥5 and w contains the cyclic backtrack a,b,a, replace these three positions by a single a. The new word is still proper, odd and has length≥3. Then R_S never increases, separately for every S:
- a,b∈S: a run loses two sites, keeps its parity, and does not vanish; if all sites eligible the score remains 1.
- a,b∉S: only a zero gap is shortened, remaining nonempty.
- a∉S,b∈S: the middle singleton eligible run disappears, with zero contribution.
- a∈S,b∉S: two runs of lengths p,q merge to length p+q−1. Their old contributions [p even]+[q even] dominate the new even-run indicator. If they are actually one cyclic run because b was the only zero, its old even length m−1 contributes one, and the new full odd cycle also contributes one.

Apply repeatedly until the word is a triangle or has no backtracking at all. No syndrome-only assertion is made: the actual run register is essential.

## Global excess lower bound

If reduced length is three, the three centres are distinct and the total R=Σ_S R_S is 3(B−C)+C=3B−2C, with exactly two or all three centres eligible. If the reduced word has length m'≥5, take any directed position edge (i,i+1). Its two marked centres c_i,c_(i+1) differ from both external neighbours c_(i−1),c_(i+2), by the absence of backtracking. The two external centres may coincide. Consequently at least binom(n−4,k−2) choices of S include the edge centres and omit both external centres; each makes that edge a maximal run of exactly two eligible positions. For a given S, every such edge gives a DISTINCT even run. Summing over all edges of the reduced word,
R≥m' binom(n−4,k−2)≥5 binom(n−4,k−2)≥3B−2C.
The contraction lemma transfers this bound to the original w, even if w has arbitrarily many sites and every centre is used. For proper centre words, Σ_S e_S=mB, so minimum total deficit is at least (mB+3B−2C)/2. The two earlier row guards handle a nonstar row and equal consecutive centres without invoking contraction. For the lower construction use the earlier alternating two centres closed by one third centre; it attains the bound. This proves the theorem. With strict last inequality, every optimal proper centre word must reduce to a triangle (necessary, not yet sufficient).

## Exact independent replay

All 5,456 binary local backtrack patterns at m=5,7,9,11,13, with the first and third bits equal, satisfy the contraction. All 14,368 proper centre equality patterns at m=3,5,7,9, k=2…5, using the smallest n allowed by the new guards, attain the predicted minimum excess (n=7,12,18,26, respectively). In particular the k=2,n=7,m=9 case no longer relies on n≥m. These are finite controls; the proof is all lengths.

```js
const C=(n,k)=>{if(k<0||n<k||n<0)return 0n;let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z};
const pen=x=>{let m=x.length;if(x.every(Boolean))return m%2;let p=0;for(let i=0;i<m;i++)if(x[i]&&!x[(i+m-1)%m]){let l=1;while(x[(i+l)%m])l++;if(l%2===0)p++}return p};
let local=0;for(let m=5;m<=13;m+=2)for(let bits=0;bits<1<<m;bits++){let x=Array.from({length:m},(_,i)=>!!(bits>>i&1));if(x[0]!==x[2])continue;if(pen([x[0],...x.slice(3)])>pen(x))throw Error("local");local++}
let cases=[],total=0;for(let k=2;k<=5;k++){let n=2*k+1;for(;;n++){let M=C(n-1,k-1),B=C(n-2,k-2),T=C(n-3,k-3),D=C(n-k-1,k-1)-1n;if(2n*D>=5n*B-2n*T&&M>=4n*B-2n*T&&5n*C(n-4,k-2)>=3n*B-2n*T)break}let B=C(n-2,k-2),T=C(n-3,k-3),target=3n*B-2n*T;for(let m=3;m<=9;m+=2){let P=Array.from({length:1<<m},(_,s)=>pen(Array.from({length:m},(_,i)=>!!(s>>i&1))));let w=[0],count=0,min=1n<<60n;function rec(d){if(w.length===m){if(w[m-1]===0)return;let masks=Array(d).fill(0);for(let i=0;i<m;i++)masks[w[i]]|=1<<i;let t=0n;for(let s=0;s<1<<d;s++){let h=0,x=0;for(let j=0;j<d;j++)if(s>>j&1){h++;x|=masks[j]}t+=BigInt(P[x])*C(n-d,k-h)}if(t<min)min=t;count++;return}for(let j=0;j<=d&&j<n;j++)if(j!==w[w.length-1]){w.push(j);rec(Math.max(d,j+1));w.pop()}}rec(1);if(min!==target)throw Error([k,n,m,String(min),String(target)]);cases.push([k,n,m,count,String(min)]);total+=count}}
console.log({local,total,cases});
```

Archive connections: [free reduction of rooted cycles and separate returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76), [clean marked boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). Contrast Shannon's [zero syndrome counterexample](https://github.com/eliottcassidy2000/each-problem/commit/17b90075e4148e8ad2922874f86a6ad616840380): even when the parity graph forgets everything, actual two-position runs survive the contraction. This is not a claim about all small n nor a Lonely Runner theorem.
