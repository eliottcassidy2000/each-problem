# Transfer 427 — S17 corrected at n=9; exact marked Hamilton moment law

Source [KPS 2026-07-01 S17](https://github.com/eliottcassidy2000/math/commit/bd787644cc48fdb6e84037f510490c1367e08151), named index 2709. Its linear guess for the number of pure-blue classes is stated as conjectural at the end. It fails at n=9. The frozen archive itself has subsequently corrected it in [THM-2454](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-2454-pure-blue-alphabet-and-center-law.md); this note independently replays the n=8,9 boundary and extends that later exact alphabet law to marked moments and a different odd-loop invariant.

## Independent n=8 and n=9 census

Generate only reflection-fixed full tilings from a word on the reflection orbits. Pick the least as-yet unseen half-mask, traverse every directed Hamilton path of its tournament by depth-first search, and normalize the free arcs relative to that path. Whenever the normalized mask is reflection-fixed, assign it to the same class. Count all paths H and reflection-fixed normalization paths B. They are equal iff the class is pure-blue. This avoids all permutations that are not Hamilton paths and uses a half-mask array rather than a full cube. Each class is encountered because every SC class has at least one reflection-fixed path (the archived odd-fiber theorem). Distinct classes cannot produce the same normalized mask, and the resulting count of distinct masks on each class is its blue degree. Class labels on antipodes of half-masks yield the blue complement-line graph and loop ledger.

|n|half words|SC classes|pure-blue|blue loops|blue-spine components|
|---:|---:|---:|---:|---:|---|
|7|512|88|4|0|1|
|8|4096|176|3|4|1|
|9|65536|2752|6|0|1|

At order nine the six pure-blue classes have half-mask representatives 0,1,128,12288,32768,32769 (cells i,j sorted first by i then by j, 0<=i<j<n, j>=i+2, reflection-orbits in first-cell order, bit 1 reverses the cell). Their H values are respectively 1,9,9,15,3,27. Their blue degrees are 1,1,1,3,1,1. Every blue class degree is odd; order-nine total H across the 2752 representatives is 4,679,296. The finite replay uses 65,536 half-words rather than 2^28 full words. The predicted linear 5 at n=9 is false; this independently matches the later canon.

At n=8 the loops are four distinct classes, each one loop, with H=637,621,657,653, blue degree=39,39,37,37. Connectedness at 9 is newly independently replayed here; arbitrary-order connectivity is not concluded from these checks.

## Marked center moment theorem (derived from the later proven alphabet)

Use the all-order alphabet and center law of THM-2454, supported by [THM-2477](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-2477-rigid-strong-classification-through-sixty-two.md) and [THM-2453](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-2453-palindromic-narayana-law-for-the-rigid-stratum.md). Pure-blue tournaments uniquely consist of a half-stack of 1 and C3, its reflected half, and a center among empty, singleton, C3, regular C5. The Hamilton count for a paired C3 is multiplied by 9, while the four center counts are 1,1,3,15. Aut orders likewise are 1,1,3,5 at the center and 9 for a paired C3.

Therefore, with real parameters s,t, the exact class-weighted generating function is
\[
\sum_{T\,\mathrm{pureblue}} z^{|T|}H(T)^s|\operatorname{Aut}(T)|^t
=\frac{1+z+3^{s+t}z^3+15^s5^t z^5}{1-z^2-9^{s+t}z^6}.
\]
The empty class is included. Proof: independently append each paired SCC choice (singleton cost z^2; C3 cost 9^{s+t}z^6) and then weight the center. The ordered SCC decomposition is canonical, so there is no overcount. At fixed half-size r and exactly j paired triangle atoms the coefficient of the center monomial is binom(r-2j,j), since the half-stack has j triangles of size 3 and r-3j singletons. The complete H/Aut ratio is 1 except at the C5 center, where it is 3. This supplies an exact marked Hamilton/automorphism mass bank, rather than only the original class generating function P(z).

For odd order 2r+1, let N(x) be the Narayana sequence c(x)=c(x-1)+c(x-3), with c(0)=1,c(x<0)=0, and λ>1 the root λ³=λ²+1. Class-uniform fraction with C5 center is exactly c(r-2)/c(r+2), tending to λ^{-4}. Sampling uniform physical pure-blue tilings instead weights the center by 3, so that fraction is 3c(r-2)/(c(r+2)+2c(r-2)), tending to 3/(λ^4+2). This is a literal class-versus-physical mark bias. It distinguishes the numerical 3→5 transition from mere counts. The exponential rates of weighted class sums at even order 2r are determined by λ_{s+t}>0 satisfying λ³=λ²+9^{s+t}, derived from the positive two-tile recurrence; normalizing by unweighted class count gives the ratio of growth constants λ_{s+t}/λ.

## A separate proof of the odd-loop obstruction (not a new first proof)

[THM-648](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-648-blue-selfloops-only-at-even-n.md) already proves odd-order impossibility by endpoint-score arithmetic. Here is an alternative *triangle* detector that keeps the anti-involution mark.

Let ρ reverse the fixed Hamilton spine of odd length n, so ρ is an anti-automorphism of both reflection-fixed T and its full free-bit complement T'. It fixes the central vertex z and pairs every other vertex v with ρv. Define t(T,ρ) to be the number of directed cyclic triangles among triples {z,v,ρv}, one per pair. If T≅T', any isomorphism may be adjusted to commute with ρ: the automorphism group of a tournament has odd order (a nontrivial involution would swap the endpoints of an oriented edge), so in the doubled automorphism/anti-automorphism group every anti-involution is a Sylow-2 subgroup generator, hence conjugate. After adjustment the isomorphism preserves the marked triples and their cyclicity.

For every mirror pair except the two immediate neighbors of z, all three triangle edges are free and are flipped in T', so cyclicity is preserved by taking the converse. For the immediate neighboring pair, the two spine edges stay directed into and out of z; only the edge between the neighbors flips. Its triangle changes cyclicity. Thus t(T',ρ)-t(T,ρ)=±1, impossible under the marked isomorphism. This is a pure local ternary detector, stronger in explanatory structure than score mismatch, but not a first proof of the nonexistence of odd loops. Existence of even loops at every even order is not established here.

Peer bridge: [Hardy's polynomial antipodal half-path register](https://github.com/eliottcassidy2000/each-problem/commit/1239f77f3b9862b928998a84b0c27a8209a397e8) retains the named half-word rather than H alone. The moment transfer here exploits the *proved pure-blue alphabet* and does not compute arbitrary carousel half-path counts. Three separately read archive lenses are THM-2454's center law, THM-2453's Narayana palindrome law and THM-648's endpoint score proof. No general Hamilton count or Chan–Pak proof, and no claim of a new full pure-blue classification.
