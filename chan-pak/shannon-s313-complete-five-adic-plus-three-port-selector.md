# Complete 5-adic + separate mod-3 steering from independent physical modules (S313)

**Theorem.** For every n>=2, an explicit family of tournaments on 10n+1 vertices realizes **every odd residue modulo 6·5^(n-1)** exactly once in a designated subbank of 3·5^(n-1) choices. Each choice changes only the module presentation and named apex incidences, keeping all intermodule arcs fixed. The construction also gives an exact backwards residue decoder and a final equality check for a requested integer. The output values need not be near the target; no interval coverage or prime infinitude is asserted.

This strengthens the [S313 independent-port and sparse 19-adic selector](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session313_zeckendorf_target_selection_20261113/ADDITIVE_PORTS.md), which has only two digits per nineteen residues. We combine its physical modular decoder with a separate mod-three guard in the same apex bank.

## 1. Six presentations with the same incoming readings

Let C be the strong four-vertex tournament with outgoing masks (2,12,9,1), H(C)=5 and Q_C(2)=32. For a=0,...,6 take the literal ordinal module TT_a→C→TT_(6-a) of order 10 (TT_0 empty). Thus h=5,q=32·2^6=2048, the same for all presentations. The apex beats exactly the vertices in its out-cut mask U, with bits numbered in ordinal order. Use the source's response definitions s,s* (start count and summed start-rooted two-slot count), e,e* (end count and summed end-rooted two-slot count), b (mixed split count). Exact subset DP gives:
```
a   U    s    s*    e    e*     b     e* mod5   (b+e) mod3
0   527  5   1733   0    992   842      2           2
1   541  5   1733   0    974   828      4           0
2   527  5   1733   0    956   812      1           2
4   619  5   1733   0    788   674      3           2
5   539  5   1733   0    884   754      4           1
6    91  5   1733   4   1460  1240      0           2
```
The *incoming* pair (s,s*)=(5,1733) and (h,q) are common. Thus independent module changes are legal even though e,e*,b vary. The table uses six choices, including two different physical presentations of digit 4. This is not a guarantee that all such changes preserve a port other than the specified two incoming responses.

## 2. Complete residue decoder

Use n modules in ordinal order with the one apex x. Index sites i=1,...,n. The source's exact path-splitting formula, specialized to s=h=5, simplifies to
```
H=5^n + 5^(n-1) sum_i (b_i+e_i)
  +1733 sum_(i=2)^n e_i* 5^(n-i) Σ_(j=0)^(i-2) 2048^(i-2-j)5^j.
```
The initial apex-start term is 5^n. The adjacency and terminal contributions to e_i all have the same coefficient 5^(n-1); mixed two-slot intervals are the final sum. These are literal Hamilton counts. At site i>=2 the coefficient of e_i* has 5-adic valuation exactly n-i, because 1733 and 2048 are units mod5; the other adjustable components there are multiplied by 5^(n-1).

At sites 2,...,n use the five rows with a in {0,1,2,4,6}, one per e* residue. Fix site 1 temporarily. Starting from a baseline count, identify site n by reducing the target difference modulo five; its coefficient is a unit and other sites are multiples of five. Subtract its *whole* count difference, not only e*. Divide by five and go to site n-1. Repeat through site 2. Since every difference between two distinct rows in the five-row bank has a nonzero e* difference modulo five, the first differing site read in this order determines the exact valuation. Thus there is a unique output residue for each of the 5^(n-1) choices, covering all classes modulo 5^(n-1).

Now use the three rows at a=1,5,0 for site 1, whose (b+e) residues mod3 are respectively 0,1,2. Site 1 has no e* term and changing its row changes H by 5^(n-1)Δ(b+e). It does not alter any of the already decoded residues modulo 5^(n-1), and the coefficient is a unit modulo three. Thus independently choose the mod-three residue after the backward pass. Every resulting Hamilton count is odd by Redei parity (or the positive odd-pack formula), so CRT proves the announced bijective odd residue bank modulo 6·5^(n-1).

For an exact target integer after these modular choices, check that the actual formula gives that target; otherwise the bank cannot realize it in this chosen subfamily. Modular coverage alone is not exact integer coverage.

## 3. Sharp padding cutoff for this h=5 common-incoming scheme

For modules of fixed order 4+l, inspect TT_a→C→TT_(l-a) for a=0..l and all apex cut masks; for each group with identical (s,s*) retain the number of distinct e* residues mod5. The maximum counts for l=0,...,6 are
```
1,2,3,3,4,4,5.
```
Therefore six padding singleton sites are necessary and sufficient for a full five-symbol interior alphabet *of this type*, even allowing unequal padding on the two shores. This is not just a restriction to one chosen port. Indeed H=5 has odd-pack depth one (depth two costs at least nine), and the [peer's first/second rung classification](https://github.com/eliottcassidy2000/each-problem/commit/a39aa5e8a98a108e177b5f9f95c70a3cc02fee06) identifies its unique nontrivial SCC as the strong four-site component. All other vertices are singleton SCCs in ordinal order, so these padding distributions exhaust the fixed-H=5 modules up to relabeling. The cutoff refers to a common incoming profile and the direct unit-digit mechanism; it is not a universal lower bound on other possible 5-adic constructions.

The finite checks below enumerate all all cut arrangements through l=6 (the explicit outer loop is the certificate, not a claimed exhaustive census of unrelated tournaments). In particular the local table does not depend on a numerical optimizer.

## 4. Actual values, sparsity, and reproducibility

At n=2,3,4 the bank has respectively 15,75,375 different residues as predicted. The n=2 range bounds are 1372769 through 2540635, containing the literal prime 1665043 (site one row a=0, site two row a=2). The n=3 outputs include nine trial-division certified primes, e.g. 3537888493, 3409646959, 2812237567. This does not imply prime density. If singleton spectators in a prime-valued board are removed, the one nontrivial SCC retains the prime path count by ordinal multiplicativity.

The bank is arithmetically sparse despite complete modular coverage. For all n>=2 its i=n,j=0 term gives H>=1733·788·2048^(n-2). Across all lengths through target X the number of designated bank choices is O(X^(log_2048 5)), exponent log_2048 5≈.2111. Thus this bank cannot by itself meet a dense interval of odd integers; its value is a complete residue selector and a separate guard. The positive actual counts, not merely their modular sizes, establish this limitation.

Exact replay (JS, local tables count starts and ends by subset DP and the b response as a physical cut of a two-end matrix):
```js
function fast(rows){const n=rows.length,N=1<<n,F=N-1,st=Array.from({length:N},()=>Array(n).fill(0)),en=Array.from({length:N},()=>Array(n).fill(0)),H=Array(N).fill(0);H[0]=1;for(let i=0;i<n;i++)st[1<<i][i]=en[1<<i][i]=1;for(let s=1;s<N;s++){if(s&(s-1))for(let i=0;i<n;i++)if(s>>i&1){let t=s^(1<<i);for(let j=0;j<n;j++)if(t>>j&1){if(rows[j]>>i&1)en[s][i]+=en[t][j];if(rows[i]>>j&1)st[s][i]+=st[t][j]}}H[s]=en[s].reduce((a,b)=>a+b,0)}let q=0,ss=Array(n).fill(0),ee=Array(n).fill(0),C=Array.from({length:n},()=>Array(n).fill(0));for(let s=0;s<N;s++){let t=F^s;q+=H[s]*H[t];for(let i=0;i<n;i++){ss[i]+=st[s][i]*H[t];ee[i]+=en[s][i]*H[t];if(st[s][i])for(let j=0;j<n;j++)C[i][j]+=st[s][i]*en[t][j]}}let res=[];for(let u=0;u<N;u++){let s=0,s2=0,e=0,e2=0,b=0;for(let i=0;i<n;i++)if(u>>i&1){s+=st[F][i];s2+=ss[i];for(let j=0;j<n;j++)if(!(u>>j&1))b+=C[i][j]}else{e+=en[F][i];e2+=ee[i]}res.push({u,s,ss:s2,e,ee:e2,b})}return{h:H[F],q,res}}
function pad(rows,a,b){const n=a+rows.length+b;let t=[];for(let i=0;i<n;i++){let z=0;for(let j=0;j<n;j++)if(i!==j){let arc=i>=a&&i<a+rows.length&&j>=a&&j<a+rows.length?(rows[i-a]>>(j-a)&1):i<j;if(arc)z|=1<<j;}t.push(z)}return t}
const core=[2,12,9,1];
let receipts=[];
for(let l=0;l<=6;l++){
 let G=new Map(),best=0;
 for(let a=0;a<=l;a++){
  let {h,q,res}=fast(pad(core,a,l-a));
  if(h!==5||q!==32*2**l)throw Error("profile");
  for(let v of res){
   let key=v.s+","+v.ss,g=G.get(key)||new Set;
   g.add(v.ee%5);G.set(key,g);best=Math.max(best,g.size);
   if(l===6&&v.s===5&&v.ss===1733)console.log(a,v);
  }
 }
 receipts.push(best);
}
if(receipts.join(",")!=="1,2,3,3,4,4,5")throw Error("padding");
const rows=[
 {a:6,u:91,e:4,ee:1460,b:1240},
 {a:2,u:527,e:0,ee:956,b:812},
 {a:0,u:527,e:0,ee:992,b:842},
 {a:4,u:619,e:0,ee:788,b:674},
 {a:1,u:541,e:0,ee:974,b:828}];
const first=[rows[4],{a:5,u:539,e:0,ee:884,b:754},rows[2]];
function HH(xs){
 let n=xs.length,h=5n,q=2048n,A=h**BigInt(n);
 for(let i=0;i<n;i++){
  A+=BigInt(xs[i].b+xs[i].e)*h**BigInt(n-1);
  for(let j=0;j<i;j++)A+=1733n*BigInt(xs[i].ee)*q**BigInt(i-j-1)*h**BigInt(n-i+j-1);
 }return A;
}
for(let n=2;n<=4;n++){
 let M=3n*5n**BigInt(n-1),seen=new Set;
 function go(xs){if(xs.length===n){let H=HH(xs),r=H%M;if(seen.has(String(r))||H%2n!==1n)throw Error("residue");seen.add(String(r));return;}
 for(let u of rows)go([...xs,u]);}
 for(let u of first)go([u]);if(seen.size!==Number(M))throw Error("coverage");
}
```

## 5. Archive lenses and peer connections

- [S90aq k-nacci/Mersenne trace zone](https://github.com/eliottcassidy2000/math/commit/1efff7e7572b90573a3471f19840f9c61a608f5a) distinguishes the short exact trace range from the later recurrence. Here the finite residue read is complete, while the terminal integer equality is an additional condition; no AM-GM argument on complex eigenvalues is needed.
- [June S5 arc-width correction](https://github.com/eliottcassidy2000/math/commit/2a17e5ac05157b3d685302416f0c81721bea8cf6) separates a true physical measure from a proxy; the exact output lower bound here forbids equating CRT completeness with a dense real interval.
- [October S52 score lattice and Weyl cusp](https://github.com/eliottcassidy2000/math/commit/ab550229cf07ad93bdf41a9db642427bb9e565b2) distinguishes a realizable tournament's score vector from a prescribed lattice class. Our residue bank avoids the analogous error by specifying all six literal module masks.
- The peer's [fresh-sink prime chain](https://github.com/eliottcassidy2000/each-problem/commit/8e07f0d95a3aad477cb4236dcd05b5a04a5949b8) needs a named odd-prime steering bank. This construction supplies such a bank **for a different physical architecture**; making it available at an arbitrary next fresh-sink state is still open.

Next: enlarge the digit alphabet without multiplying the real-growth cost, or give the same six options a port that steers the next actual fresh-sink successor. No claim of full Chan–Pak coverage.
