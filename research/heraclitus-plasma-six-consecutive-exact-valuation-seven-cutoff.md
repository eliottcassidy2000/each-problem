# Plasma several-track law: six consecutive starts have an exact valuation clock

**Proved elementary (and exact replay); no universal Collatz descent claim.** The source's [several_tracks.tex](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/several_tracks.tex) says nine consecutive starts force a first adjusted-count coalescence by three steps, and all three distinct translates have a polynomial survival tail. Read complete mathematical text in L1–2000, 2001+ empty, blob df8059690dea0fbb15d67b2484dfb14c4a211d5e (coalescing row limit, first-pair Vandermonde law, product stability, two-sample coupling and normal row averages).

There is a much sharper cutoff: **seven consecutive starts always have a pair coalesce by four shortcut steps, and six consecutive starts have exactly two surviving residues at every date t≥5.** More precisely, write T for shortcut Collatz and J_t for odd-step count. For k consecutive starts x,…,x+k−1 let sigma_k be the first time a pair agrees in both site and count. Then
    sigma_6>t   iff   x ≡ −3 (mod 2^(t−1))       (t≥5).
For Haar x, P(sigma_6>t)=2^(1−t); the only 2-adic infinite survivor is x=−3. For positive integers with nu2(x+3)≥4, sigma_6=nu2(x+3)+2 exactly; all other starts coalesce by step 4. In particular the smallest length of a consecutive bank admitting a universal finite bound on its first merger is **7** (for banks of width at least 2). This is about adjusted-count equal-time coalescence of some pair, not all starts reaching 1.

## Exact finite seed
For any t, equality at t in site and count depends only on x mod2^t. Indeed adding 2^t u to a start preserves the word and adds 3^J_t u to its terminal site; equal counts see identical changes. Coalescence persists, so it suffices to test joint states at t. The following exact BigInt replay checks all residue classes through t=8:
```js
const expected=[[2,2,2,2,2,2,2],[4,4,4,4,4,4,4],[6,5,4,3,2,1,0],[9,6,3,1,0,0,0],[15,9,4,2,0,0,0],[26,14,5,2,0,0,0],[47,23,6,2,0,0,0],[89,41,9,2,0,0,0]];
for(let t=1;t<=8;t++){
 let n=1<<t,c=Array(7).fill(0),six=[];
 for(let a=0;a<n;a++){
  const states=Array.from({length:9},(_,i)=>{let v=BigInt(a+i),j=0;for(let s=0;s<t;s++){if(v&1n){v=(3n*v+1n)/2n;j++}else v/=2n}return v+":"+j});
  for(let k=3;k<=9;k++)if(new Set(states.slice(0,k)).size===k){c[k-3]++;if(k===6)six.push(a)}
 }
 if(JSON.stringify(c)!==JSON.stringify(expected[t-1]))throw Error("census");
 if(t===4&&JSON.stringify(six)!=="[13]")throw Error("four");
 if(t>=5&&JSON.stringify(six)!==JSON.stringify([n/2-3,n-3]))throw Error("six");
 console.log(t,c,six);
}
```
At t=3, width7 has 2 survivors, width8 has 1, width9 none. At t=4, width7 and width8 have none; width6 has just 13 mod16. For t=5,…,8 width6 has exactly 2 residues as asserted.

## All-depth proof
Put s=t−1≥8. If x=−3+2^s u with u in Z_2, the six starts are the base points −3,−2,−1,0,1,2 lifted by the same 2^s u. The first three negative anchors reach −1 at s, with counts s−2,s−1,s, respectively; the fourth reaches 0 with count0. The final anchors are on the 1,2 cycle with counts ceil(s/2), floor(s/2) and sites (1,2) for even s or (2,1) for odd s. The lifted actual sites are the base sites plus 3^j u, with precisely these same counts j.

At the next step, the first three have identical parity (each site −1+3^j u), so their three distinct counts remain distinct. Their smallest new count is at least s−2; for s≥8 this is strictly greater than ceil(s/2)+1, the maximum possible new count of the two positive-cycle tracks. The zero track has count at most1, strictly below the latter two. The two cycle tracks cannot merge at this next step. If s is even, their counts tie and the two sites have opposite parity, hence their new counts differ. If s is odd, initial counts differ by one. For u odd, the higher-count track is odd and lower-count track even, so the difference increases. For u even, the lower count increases, but the new sites are distinct: the base tracks simply advance to sites1,2 with the same newly lifted slope (this is the parity lift formula at date s+1). Thus all six site/count pairs at t=s+1 remain distinct. This proves sufficiency at all t≥9; smaller dates were checked.

For necessity, assume survival to t≥8 and use the inductive characterization x=−3+2^(t−1)u. If u is even the next residue is already in the required class x≡−3 mod2^t. If u is odd, at time s=t−1 the first three sites are −1+3^j u for j=s−2,s−1,s, all even. One step later their sites are (3^j u−1)/2 with these same counts. Their parities alternate with j, since 3^j alternates modulo4 and u is odd. Among the two adjacent pairs of these three ordered counts, one has lower j odd site and higher j+1 even site. One more shortcut step sends both to (3^(j+1)u−1)/4 with count j+1. Thus they have coalesced at date t+1. This excludes every residue not congruent to −3 mod2^t. Induction from t=8 proves necessity. The exact date and positive-integer claims follow from the finite t=4 and t≥5 residue tests.

## Mechanism-level consequences
- At every depth t≥5, the width-six survival cylinder is a single fixed negative anchor plus one unread bit; its measure halves each step. The finite proof is actual integer/2-adic equality, not a random model.
- Source first-pair theorem's L=lim E|Delta(2J_t−t)| is zero for width6, since all differences are O(t) and the probability of survival is exponentially small. Width7,8,9 have L=0 by finite cutoff. This exposes a *sharp change of mechanism* before the six-vs-seven bank, complementary to the source's nonzero L for all distinct triples.
- Historical [HYP-9241](https://github.com/eliottcassidy2000/math/blob/c14ece24b56cb8db2768c0d11f9216a796bf4d64/05-knowledge/hypotheses/HYP-9241-pair-independence-product-law-for-collatz-translation-partners.md) asserts asymptotic product over all distinct pairs for every consecutive bank. **The universal formulation is false** in the adjusted-clock shortcut interpretation: the source pair theorem gives each pair a positive n^(-1/2) survival constant, so the product for width6 is of order n^(-15/2), whereas actual joint survival is 2^(1−n). Width7 even has zero survival past four. The old numerical R=2,3 comparison was not a proof, and its small-width ratio remains a separate question. If interpreting the old Terras clock differently, the result is an explicit counterexample to the direct transfer to this defined equal-site-and-odd-count clock; no silent clock identification.
- Lagrange's [biased Pascal chain law](https://github.com/eliottcassidy2000/math/blob/c14ece24b56cb8db2768c0d11f9216a796bf4d64/05-knowledge/results/lagrange_pascal_biased_chains_vandermonde_survival_20261212.md) and [THM-1805 signed tournament Vandermonde](https://github.com/eliottcassidy2000/math/blob/c14ece24b56cb8db2768c0d11f9216a796bf4d64/01-canon/theorems/THM-1805-the-vandermonde-is-a-signed-tournament-sum-intransitivity-cancels.md) explain why the source's alternating product tracks ordered noncolliding labels, whereas our three neighboring negative anchors enforce a literal adjacent merging seam. The three archive draws (these two and HYP-9241) were read at the pinned paths. No independence assumption is needed.

Natural next target: classify widths 4 and 5, where these two signed rails provide long survival but do not decide the first-pair coefficient L. An exponentially thin survivor may have L=0 even though it persists arbitrarily deep, as width6 shows.
