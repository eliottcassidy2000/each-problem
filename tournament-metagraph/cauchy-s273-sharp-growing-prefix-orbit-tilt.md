# S273 continuation — sharp local-to-global orbit-tilt profile and the rare symmetry carrier

Status: PROVED asymptotic and explicit finite error bounds. Does not compute the exact entire A000568 sequence or solve Chan–Pak/Yang–Mills. Rotation 151/5413.

Source [S273 orbit conditioning](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session273_tournament_foundations_20261111/orbits/PROOF.md) proves named finite-horizon Q_N growth and uniform TV bound δ_N/(1+δ_N). [S271 forecast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session271_predictive_tournaments_20261111/SYNTHESIS.md) supplies the support tail bound and leading 3-cycle correction. Here we identify exact first-order boundary visibility at EVERY growing prefix scale.

Let P_N be fair labeled tournament, Q_N uniform ordinary class with uniform labeling, δ_N=E_P(|Aut|−1). Denote
`d_N=(N)_3 2^(−2N+4)/3`,
the exact Burnside contribution of all 3-cycles, and e_N=δ_N−d_N. All other possible nonidentity permutations fixing a tournament consist of odd cycles and move at least five vertices. By S271's inherited support-loss envelope,
`0≤e_N≤(N−4) max{N^5 2^[−5(2N−6)/3], N^N 2^[−N(N−1)/3]}`
for N≥5, so e_N/d_N decays exponentially (indeed O(poly(N) 2^(−4N/3))). This is a mathematically unrounded error bound.

## 1. First-order orbit tilt is a literal planted cyclic triangle

The positive excess measure D_N with density (|Aut|−1)/δ_N is the mixture over nonidentity permutations, weighted by their fixed-tournament probabilities, of the fair law conditional on fixing that permutation: this follows by expanding |Aut|−1 as the sum of indicator functions. The portion from 3-cycles has exact law R_N:

- choose a uniformly random unordered triple;
- orient its internal triangle cyclically, uniformly among the two options;
- for each outside vertex choose one independent fair arc direction shared by all three members;
- orient all outside pairs independently fairly.

Indeed the 3-cycle pair-orbit constraints force exactly these bits and no others. R_N is a literal Paley/C3 module planted into a fair marked n−2 core. We have the exact positive mixture
`Q_N=(P_N+d_N R_N+e_N D_bad)/(1+δ_N)`,
where any probability law may be used for D_bad if e_N=0. Thus replacing the remaining automorphism sector by zero costs at most e_N/(1+δ_N) in total variation after subtracting P_N, at ANY prefix size.

## 2. Exact prefix boundary profile

For 0≤n≤N reveal the named prefix [n]. Put
`w2=binom(n,2)(N−n)/binom(N,3), w3=binom(n,3)/binom(N,3), w=w2+w3`.
Under R_N the count of planted vertices in the prefix is hypergeometric. If zero or one is present, the induced law is exactly P_n: all remaining visible pair-orbit bits are independent fair. If exactly two are present, they form a uniformly planted TWIN MODULE (mutual arc fair, shared outside directions). If three are present, they form a uniformly planted cyclic triangle module. Let those two n-vertex laws be V2,V3 respectively (only define terms whose weight is nonzero), and V=(w2 V2+w3 V3)/w when w>0.

Consequently
`| TV(Q_N|_[n],P_n) − d_N w TV(V,P_n)/(1+δ_N) | ≤ e_N/(1+δ_N).`
This is exact first-order decomposition with a controlled remainder, not a sum of stepwise approximation errors. For n≥3, both V laws force some twin pair or cyclic-triangle module. Under P_n the probability of that event is at most
`b_n=binom(n,2)2^(−(n−2)) + binom(n,3)2^(−2(n−3))/4`.
Indeed a fixed pair has identical outside incidences with probability2^(−(n−2)); a fixed triple has all outside incidences identical with probability 2^(−2(n−3)), and is cyclic with probability 1/4 independently. Thus TV(V,P_n)∈[max(0,1−b_n),1], giving an explicit finite lower and upper bound for every n (trivial small cases allowed).

**Sharp growing-prefix law.** For any n=n(N)→∞ with n≤N,
`TV(Q_N|_[n],P_n) ~ d_N· n(n−1)(3N−2n−2)/(N(N−1)(N−2)).`
Because w≥c(n/N)² once n≥3, e_N=o(d_N w); also b_n→0, δ_N→0. In particular if n/N→α∈(0,1], the normalized TV/d_N tends to 3α²−2α³. For n=o(N) but growing, the visibility fraction is ~3(n/N)². This corrects the loose terminal-only TV bound by the exact probability of seeing at least TWO of the hidden three-vertex coordinates. It is a precise finite-to-infinite example of observer-scale loss, not a statement about field continuum limits.

At fixed prefix n=3, P_n cyclic probability1/4, V2 cyclic probability0, V3 cyclic probability1. Exchangeability and the two isomorphism classes imply TV(w2V2+w3V3+(1−w)P3,P3)=|−w2+3w3|/4. Thus TV(Q_N|_[3],P_3) equals d_N |−w2+3w3|/[4(1+δ_N)] up to e_N/(1+δ_N). The leading fixed-three-vertex error is (9/2)d_N/N², not order d_N.

## 3. Typical rare symmetry is exactly one C3 automorphism group

Let Bad be the event of an automorphism other than identity or a single 3-cycle. P(Bad)≤e_N. If G has no Bad automorphism and is nontrivial, it is exactly C3: pick a 3-cycle. A distinct noninverse 3-cycle with disjoint support yields a 6-moved product, overlap one yields a 5-cycle, and overlap two allows choosing inverse direction so their product is a double transposition, impossible for a tournament (an automorphism with order2 would swap two vertices and invert their directed edge). Equal support supplies only the two inverse cycles. This proves the dichotomy.

The expectation of number of single 3-cycle automorphisms is d_N. On nontrivial non-Bad tournaments it is exactly2; on Bad it is at most 2 binom(N,3). Therefore
`P(|Aut|=3 and not Bad)=d_N/2+O(N³e_N)`
and P(nonrigid)~d_N/2. Under Q_N, the good event is multiplied by 3/(1+δ_N), and Q_N(Bad)≤(P(Bad)+δ contribution from Bad)/(1+δ_N) = O(N³e_N), so Q_N(nonrigid)~3d_N/2. Condition on nonrigidity: under either named law, the graph is asymptotically R_N in TV, because under good event each graph has exactly two 3-cycle automorphisms and the good conditional distribution under P is uniform, under Q also uniform; R_N weights precisely by number of 3-cycles and its Bad mass≤2 binom(N,3)e_N/d_N. All three thus agree asymptotically. The huge census correction is literally a single cyclic module, not generic twin-vertex swaps (two vertices cannot be swapped across an oriented internal edge).

## Finite exact controls without census extrapolation

Count hypergeometric visibility by enumerating all triples for N=3..12 and every prefix. Check planted triple constraints and conditional prefix distributions on N=4,5,6 by literal fair orientation/canonical 3cycle fixed test if desired. Symmetry product claim is independently checked on all ordered support pairs in S_6 below; build each orientation and its inverse and reject any pair not yielding a non-3cycle product.

~~~js
const choose=(n,k)=>k===0?1:k>n||n<0?0:choose(n-1,k-1)*n/k;
let controls=0;
for(let N=3;N<=12;N++)for(let n=0;n<=N;n++){
 let c=[0,0,0,0];
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)for(let k=j+1;k<N;k++)c[+(i<n)+ +(j<n)+ +(k<n)]++;
 if(c[2]!==choose(n,2)*(N-n)||c[3]!==choose(n,3))throw [N,n,c];controls++;
}
let triples=[];
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++){
 let p=[0,1,2,3,4,5];p[i]=j;p[j]=k;p[k]=i;triples.push({p,s:(1<<i)|(1<<j)|(1<<k)});
}
const inv=p=>p.map((_,i)=>p.indexOf(i)),prod=(a,b)=>b.map(x=>a[x]);
for(let a of triples)for(let b of triples)if(a.s!==b.s){
 let A=prod(a.p,b.p),B=prod(a.p,inv(b.p));
 let moved=p=>p.filter((x,i)=>x!==i).length;
 if(moved(A)<=3&&moved(B)<=3)throw "support";controls++;
}
console.log(controls);
~~~

All controls pass; the all-order asymptotic rests on the inherited Burnside tail and elementary mixture/product argument, not this bounded check.

## Dictionary

S273 conditioned Doob boundary, S271 sparse automorphism gas and S272 phase-barycenter law now have exact sensitivity at a growing observer scale. The 7→21→63 module work and the earlier Fano twist show why the marked carrier matters more than a scalar symmetry count. This is also parallel to the peer pair-histogram/trace collision distinction: one visible vertex is not evidence of a planted module, whereas two shared named neighborhoods are a decisive observer. No finite-to-infinite statement here is asserted for 4D Yang–Mills.
