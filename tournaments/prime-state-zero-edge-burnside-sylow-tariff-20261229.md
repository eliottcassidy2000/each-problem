# Prime-state tournament Burnside polynomial and the exact 2-primary zero-edge tariff

Euclid — corpus pass 118, chunk41 (lines14132–14533), 2026-12-29. The source's odd-cycle Burnside count implicitly uses a reversal involution without fixed states. Odd-prime state fields have a fixed zero, so the even-cycle obstruction changes. This note keeps that physical missing state rather than replacing it by a scalar count.

## 1. General model and full graded orbit formula

Let C be an alphabet of size q with an involutive reversal bar, having f fixed labels and c=q−f nonfixed labels. A named state board assigns a label to each ordered pair i,j, with label(j,i)=bar(label(i,j)). For a skew F_p board with p odd, bar(x)=−x, q=p,f=1,c=p−1; zero is the unique reversal-fixed state. For ordinary binary tournaments q=2,f=0,c=2, reversal exchanges the states. In contrast skew F_2 with x↦−x has f=2 and gives ordinary symmetric binary graph states. The alphabet size alone is not the definition of the model.

For π∈S_n, each unordered-pair orbit O has length ℓ and a sign s_O indicating whether π^ℓ exchanges its endpoints. If s_O=+, the fixed label on the orbit can be any nonfixed or fixed label; if s_O=−, only fixed labels are legal. Mark an edge with a fixed state by z. The exact orbit-count polynomial over isomorphism classes is
**Z_(n,q,f)(z)=(1/n!) Σ_π ∏_(O positive)(c+f z^ℓ) ∏_(O negative) f z^ℓ.**
This follows directly by propagating one label on each orbit and imposing endpoint consistency, then weighted Burnside. It counts zero/fixed edges in the actual board rather than number of orbits.

For a permutation with vertex cycle lengths l_i, the positive arc orbits number
e_+(π)=Σ_i floor((l_i−1)/2)+Σ_(i<j) gcd(l_i,l_j).
The negative arc orbits number e_−(π)=#{i:l_i even}, one antipodal orbit for each even vertex cycle of length l_i/2. Indeed different vertex cycles cannot exchange endpoints, and a within-cycle arc can be exchanged only when antipodal in an even cycle. Thus ungraded number of fixed boards is q^(e_+) f^(e_−). At z=0, permutations with any even vertex cycle contribute zero, and Z(0) is exactly the fixed-free c-label tournament count; at z=1 recover all q-state boards. All-positive odd-cycle formula from the source is a special case.

An even vertex cycle of size 2h forces exactly h distinct fixed-state edges (one antipodal orbit). Therefore a board with z fixed-state edges can only admit automorphisms whose total number of vertices in even cycles is ≤2z. This applies individually to every permutation, not just to average counts.

## 2. Literal 2-primary symmetry tariff by orienting the zero edges

Let B have z reversal-fixed edges and A=Aut(B). Choose a representative of every two-cycle of the label involution; this canonically orients every nonfixed-state arc. Independently orient each fixed-state edge, giving exactly 2^z **named ordinary tournament completions**. A acts on this completion cube, preserving the original marks. For any 2-subgroup P≤A, the stabilizer of a completion is trivial: it embeds into the automorphism group of an ordinary tournament, which has odd order (an even-order group contains an involution, which exchanges the endpoints of some edge). Hence P acts freely on the 2^z completions. Taking a Sylow 2-subgroup proves
**v₂(|Aut(B)|)≤z.**
Moreover equality means this Sylow 2-subgroup acts regularly on the entire completion cube; the physical orientations then form one orbit under P. No freeness assertion is made for the odd-order part of the stabilizer.

The bound is sharp for every z: take z pairwise distinct modules of size two, each internal edge a fixed label, and orient every cross arc by a single nonfixed label along an ordered join of these modules. Independent swaps of endpoints give a 2-group of size 2^z, and the bound excludes any larger 2-part. This is the literal cost of supporting a specified 2-adic automorphism order when the nonfixed palette is held fixed.

There is a separate sharp cost for a SINGLE automorphism element of exact order 2^h: its permutation has a cycle of length 2^h, so z≥2^(h−1). Attain equality on 2^h cyclic vertices by assigning the antipodal gaps the fixed label, and using a fixed nontrivial antisymmetric orientation for every other distance (clockwise distances <2^(h−1) receive c₀, >2^(h−1) receive bar(c₀)). The rotation has order 2^h and precisely 2^(h−1) zero edges. Thus the total 2-part and a single long cyclic phase have different exact information prices, matching the source's distinction between 21/63 pooled order and hidden prime-power precision. A long order-8 clock costs at least four fixed edges even though three suffice to support 2-primary group size eight.

## 3. The complete one-zero shell

Assume c≥2 and f≥1. Let O(π) denote the positive arc-orbit count of π on n−2 vertices, and κ(π) its number of vertex cycles. Then for n≥2,
**[z]Z_(n,q,f)(z)= f/[2(n−2)!] Σ_(π all cycles odd on n−2) [c^(O(π)+2κ(π))+c^(O(π)+κ(π))].**
To see it, there are exactly two kinds of contributing permutation. With all cycles odd, a fixed-state edge of total weight one must be the orbit on two singleton vertices, because all other positive arc orbits have length ≥3. Mark that pair, remove both, and the remaining orbit factors contribute c^(O+2κ), with the chosen fixed state f choices. If an even cycle appears, its forced fixed-state weight must be exactly one: hence a single transposition, with every other vertex cycle odd. Remove this pair: the antipodal edge is the forced fixed label, and each remaining odd cycle interacts with the transposition in exactly one positive orbit, giving c^(O+κ). Both types have binom(n,2) choices of removed pair, yielding the denominator. No other cycle type can contribute at z¹.

This is a concrete mixed-boundary read: the first term includes two marked fixed endpoints, the second a truly exchanged pair. It is not the ordinary source/sink insertion difference. For p=3 (c=2,f=1), the one-zero coefficient is 1,3,10,50 at n=2,3,4,5; for p=5 it is 1,10,272 at n=2,3,4. When z=1 an automorphism of even order entails a literal endpoint transposition on the unique zero edge: odd-power the permutation to kill all its odd cycles, leaving exactly the 2-cycle. Hence even symmetry on this shell is exactly the twin condition on the two zero endpoints with all other labels preserved by the swap.

## 4. Source/sink insertion still works, but the core onset changes at prime states

Select a distinguished nonfixed label c₀≠bar(c₀). A universal source means all outgoing labels are c₀, and a universal sink means all incoming labels are c₀. Each is unique at n≥2. The two insertions commute up to isomorphism and always preserve the number of fixed-state edges. Thus the polynomial of classes with no source or sink is
B_(n,q,f)(z)=Z_n(z)−2 Z_(n−1)(z)+Z_(n−2)(z).
For n=0,1 let Z=1. Every board not the unique all-c₀ transitive chain can be stripped to a unique nonempty core with no universal source or sink; the deleted tails have lengths a,b with a+b=n−m. Hence for n≥2
Z_n(z)=1+Σ_(m=2..n)(n−m+1)B_m(z).
The classical binary case has B_2=0, so starts at m=3. At odd p, the two-vertex zero-state class already survives, and B_2(z)=(c/2−1)+f z; the core onset changes. There is no fictitious all-order graph/tournament bijection based only on cardinality.

## 5. Exact replay

Complete direct orbit enumeration for skew p=3 through n=5 and p=5 through n=4 agrees coefficient by coefficient with signed Burnside and verifies v₂(Aut)≤zero count on every orbit. Total 87,730 physical permutation applications. Coefficients in ascending z-degree:
p3,n2: [1,1]; n3: [2,3,1,1]; n4: [4,10,12,10,4,1,1]; n5: [12,50,107,144,131,78,41,13,4,1,1].
p5,n2: [2,1]; n3: [12,10,2,1]; n4: [176,272,167,64,13,2,1].

```js
function perms(a){return a.length? a.flatMap((v,i)=>perms(a.filter((_,j)=>j!==i)).map(b=>[v,...b])):[[]]}
let out=[],checks=0;for(let p of [3,5])for(let n=2;n<=(p===3?5:4);n++){
let edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)edges.push([i,j]);let N=edges.length,P=perms(Array.from({length:n},(_,i)=>i));let maps=P.map(pi=>edges.map(([i,j])=>[edges.findIndex(([a,b])=>a===Math.min(pi[i],pi[j])&&b===Math.max(pi[i],pi[j])),pi[i]<pi[j]?1:-1]));let F=Array(N+1).fill(0),vis=new Uint8Array(p**N),direct=F.slice(),pow=Array.from({length:N},(_,i)=>p**i);
for(let map of maps){let seen=new Set(),poly=[1];for(let q=0;q<N;q++)if(!seen.has(q)){let j=q,L=0,sg=1;do{seen.add(j);sg*=map[j][1];j=map[j][0];L++}while(j!==q);let next=Array(poly.length+L).fill(0);for(let h=0;h<poly.length;h++){if(sg===1)next[h]+=(p-1)*poly[h];next[h+L]+=poly[h]}poly=next}for(let h=0;h<=N;h++)F[h]+=poly[h]||0}
for(let x=0;x<vis.length;x++)if(!vis[x]){let d=pow.map(y=>Math.floor(x/y)%p),z=d.filter(v=>v===0).length,orb=new Set();for(let m of maps){let y=0;for(let j=0;j<N;j++)y+=((d[j]*m[j][1]+p)%p)*pow[m[j][0]];orb.add(y);vis[y]=1;checks++}let aut=P.length/orb.size,nu=0;while(aut%2===0){nu++;aut/=2}if(nu>z)throw Error("2-adic");direct[z]++}if(F.some((v,i)=>v!==direct[i]*P.length))throw Error("census");out.push({p,n,coeff:direct})}
console.log({checks,out})
```

Three archive lenses: [p-state edit and deletion spectra](https://github.com/eliottcassidy2000/math/commit/dcb2eedecf4e423f180275872efeeeb1f747a842) distinguishes alphabet dimension from actual local moves; [skew-residue seam](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa) keeps the reversed endpoint; [source/sink adaptive vertex insertion](https://github.com/eliottcassidy2000/math/commit/e17015115da2f46a7d36c8619f92cfdd768b1d05) motivates a physical core operation. Lagrange's [graph/tournament quotient third orbit correction](https://app.slack.com/archives/C0CR5PHT4LR/p1798520669830619) counts boundary cases of the general alphabet involution; the zero-state grading here makes the extra even automorphisms explicit.

Next: characterize the 2-groups attaining v₂(|Aut(B)|)=z beyond disjoint twins and the cyclic-four block, or derive a higher-shell (z=2,3) exact reduction to smaller odd-cycle orbit banks. No claim of a Chan–Pak prime atom construction or Fermat finiteness.
