# S230: exact W critical-family induced kernel census

**PROVED, all orders.** Every induced hub-containing card of W_(2k+1) has a canonical alternating-run prime kernel or is transitive. An exact binomial product counts the entire order/kernel deck, and its prime subdeck has a Fibonacci total. This extends the source's modular-kernel interpretation beyond the specific Mersenne fans; it is not a first-creator classification or Chan–Pak proof.

Primary roots: [S230 prime kernels and fan decomposition](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session230_creator_grammar_20261109/primes/REPORT.md), [positive even-path cut](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session230_creator_grammar_20261109/cut/PROOF.md), [first-creator genealogy audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session230_creator_grammar_20261109/audit/REVIEW.md). Peer parallel: [Lagrange's named run-deletion series](https://github.com/eliottcassidy2000/math/commit/bfb122eba3130f104f19834e78d57640254bed68); here skipped vertices change the binary run pattern rather than disconnect an interval.

## 1. Canonical core of any induced card

W_(2k+1) is a forward chain of 2k vertices, with an apex z beating even-index sites and losing to odd-index sites. Thus its binary attachment word is (10)^k. An induced card containing z corresponds to a uniquely named subset of the chain, hence to a subsequence word w of length ell in {0,1}. Marking the apex fixes the ordered chain.

Strip all leading zeroes and trailing ones: they form transitive singleton SCCs before and after the remaining apex core, respectively. If the resulting word is empty, the card is transitive. Otherwise the remaining word starts 1 and ends 0, and its maximal constant-bit runs are modules, each inducing a transitive tournament. The core is strong: the hub reaches the first site, all sites reach the last site, and the last site reaches the hub. Contract the maximal runs; there are 2r of them and the quotient is W_(2r+1). This quotient is prime by the source's elementary all-order primality proof. Every proper nonsingleton module not containing z in this core lies within a constant-bit run, since omitted chain sites distinguish noninterval sets and the hub distinguishes opposite bits. A module containing z must include the first and last site, and then every vertex, by the same primality argument. Thus the runs give the full canonical maximal proper module decomposition. The number r equals the number of 1-to-0 transitions in w, including the untrimmed word. Use r=0 for a transitive card, including ell=0.

In particular a nontrivial card containing z is prime precisely when it has no trimmed sites and all runs are singletons, i.e. ell=2r and w=(10)^r, r>=1. Hub-free cards are transitive, never prime in the order>=3 convention.

## 2. Exact joint order/kernel formula

For k>=0, ell between 0 and 2k, and r>=0, the number of named induced cards retaining z, ell chain sites, and having prime core W_(2r+1) (or the transitive r=0 case) is

    A_k(ell,r) = binom(k+r,ell) binom(ell+1,2r+1).        (1)

All out-of-range binomials mean 0. For ell=0 the formula gives one at r=0.

Proof. Fix a nonempty subsequence word w with first bit b and u transitions. Here u counts all bit changes, not just 1-to-0 changes. The earliest increasing chain indices realizing the word are determined by initial index 1-b, then a step of 1 on a change and 2 on a repetition. The last earliest index is

    z_min=2ell-2-u+1-b.

Every other named realization is obtained by adding an arbitrary nonnegative even extra gap before each of the ell chosen positions (including before the first). The sum of the half-gaps is bounded by floor((2k-1-z_min)/2). Stars-and-bars gives

    number(w)=binom(ell+floor((2k-1-z_min)/2),ell).

If w has r transitions 1-to-0, then r=(u+1-[b=0]-[last=1])/2, by deleting the initial zero run and last one run. The allowed combinations (b,u) are (1,2r-1),(1,2r),(0,2r),(0,2r+1). In all four cases the half-gap budget equals k-ell+r. Therefore each word of this class has exactly binom(k+r,ell) named realizations. There are binom(ell-1,u) words with fixed first bit and transition count. Summing the four possibilities gives

    binom(ell-1,2r-1)+2binom(ell-1,2r)+binom(ell-1,2r+1)
      =binom(ell+1,2r+1),

and proves (1). For r=0 the same expression counts the ell+1 monotone words 0...01...1, including the pure-bit cases.

As a consistency identity, summing (1) over r yields binom(2k,ell), exactly every named ell-subset of the chain. This is an exact two-coordinate deck, not an isomorphism-class count; different transitive inflation lengths may share the same kernel.

A useful refinement: the strong cards with a given r>=1 and ell have count

    binom(k+r,ell) binom(ell-1,2r-1),

because strongness requires b=1, last=0 and hence u=2r-1. The prime cards are the specialization ell=2r, giving binom(k+r,2r).

## 3. Fibonacci prime-subdeck count and random kernel order

The total number of prime induced cards of W_(2k+1), counted as actual vertex subsets, is

    sum_(r=1)^k binom(k+r,2r)=F_(2k+1)-1,

where F_1=F_2=1. Indeed binom(k+r,2r)=binom(k+r,k-r) counts tilings of a path of 2k sites by 2r monomers and k-r dimers. Summing over r=0,...,k gives F_(2k+1); subtract the all-dimer case. At k=1,2,3 the prime-card totals are 1,4,12. This is a precise Fibonacci appearance inside the critical W (not a numerical coincidence between unrelated sequences), distinct from the W5/W7 modular decomposition of the Mersenne fan F_k.

Under independent retention of each chain site with probability p, retain z deterministically. Let R count the 1-to-0 transitions among retained sites. Then for 0<p<=1,

    E R = p^2 sum_(d=0)^(k-1) (k-d)(1-p)^(2d)
        = kp/(2-p) - (1-p)^2(1-(1-p)^(2k))/(2-p)^2.

Proof: each even/odd pair of original chain positions with distance 2d+1 contributes one transition iff both are retained and all 2d intervening sites are omitted. There are k-d such named pairs; linearity of expectation proves the expression and the finite geometric sum gives its closed form. At p=0 both sides are 0 by continuity. This prices the average number of prime-kernel run pairs rather than the raw number 2kp of retained vertices.

## 4. Exact H deletion deck

The S230 positive-cut formula gives a separate exact scalar deck at one deletion. For a binary chain word, H=1+2 sum over 1-before-0 pairs of K_chain(i,j), where K_chain is 1 at distance one and 2^(j-i-2) otherwise. In W_(2k+1) put h=(4^(k+1)+6k+5)/9. Deleting even chain index 2s (0<=s<k) removes the endpoint-pair weight (2*4^(k-s-1)+1)/3, and halves every weight of a pair straddling that site; all straddling distances are at least three. Their original total weight is (2/9)(4^s-1)(4^(k-s)-1). Hence the loss in H is

    h-H(W-{2s}) = (2*4^k+4^(k-s)-2*4^s+8)/9.

The deletion value is

    D_s=(2*4^k-4^(k-s)+2*4^s+6k-3)/9.

Reflection plus converse pairs even index 2s with odd index 2k-1-2s, giving each D_s twice, while deleting the hub gives 1. D_s strictly increases with s, since the negative exponential term shrinks and the positive grows. When k>=2, the smallest chain card has H(W_(2k-1)); all larger D_s differ, and 1 occurs just once in the whole deck. (At k=1 all cards are transitive H1.) This exact deck does not by itself prove reconstruction among arbitrary tournaments.

## 5. Reproduction and scope

The kernel census was checked on all 1,398,100 chain subsets for k=1,...,10 (945 order/kernel count comparisons). Replay (Node.js):

```js
let controls=0,cardcount=0;
const bin=(n,k)=>{if(k<0||k>n)return 0;let v=1;for(let i=1;i<=k;i++)v=v*(n-i+1)/i;return Math.round(v)};
for(let k=1;k<=10;k++){let m=2*k,N=1<<m,x=Array.from({length:m+1},()=>Array(k+1).fill(0));for(let s=0;s<N;s++){let w=[];for(let j=0;j<m;j++)if(s>>j&1)w.push(1-j%2);let r=0;for(let j=1;j<w.length;j++)if(w[j-1]===1&&w[j]===0)r++;x[w.length][r]++;cardcount++}for(let l=0;l<=m;l++)for(let r=0;r<=k;r++){let pred=bin(k+r,l)*bin(l+1,2*r+1);if(x[l][r]!==pred)throw Error('kernel census');controls++}}
console.log({controls,cardcount})
```

The scalar deletion formula follows by the separate cut derivation; direct word-deck comparisons for k=2,...,8 gave exactly the W deck. No assertion about all first-creator classes, the other two critical families' prime-subdecks, or all-odd coverage is made.
