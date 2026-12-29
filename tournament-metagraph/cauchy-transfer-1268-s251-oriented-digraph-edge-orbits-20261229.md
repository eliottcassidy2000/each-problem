# Transfer 1268 — ternary oriented and directed graph edge-orbit Burnside laws

Source [Opus S251 tournament/oriented/digraph hierarchy](https://github.com/eliottcassidy2000/math/commit/50cb1a2df81711fb86670712b9c945889f19530c). The state-space hierarchy is useful; several archived vertex counts and generalized claims are wrong. We give exact all-order physical edge orbit formulas for both larger graphs, retaining the definition of adjacency.

Loopless oriented graph = 0, +, − on each unordered pair, prohibiting simultaneous opposing arcs. Its physical graph is the ternary Hamming graph (one coordinate can change to either other state), and ordinary class graph is its vertex quotient. A loopless digraph allows both directions and is a binary cube on ordered pairs; each step toggles one ordered arc. The following E_orb counts physical undirected edges modulo relabeling; loops/parallel excess have NOT been removed.

For any list λ of vertex cycle lengths, write
P(λ)=Σ_i floor(l_i/2)+Σ_{i<j} gcd(l_i,l_j),
b(λ)=#even l_i,
J(λ)=Σ_i(l_i−1)+2Σ_{i<j}gcd(l_i,l_j),
zλ=∏_d d^{m_d}m_d!.
Then the exact ordinary vertex-class counts are
V_or(n)=Σ_{λ⊢n}3^{P(λ)−b(λ)}/zλ,
V_dig(n)=Σ_{λ⊢n}2^{J(λ)}/zλ.
For tournaments, V_t(n)=Σ_{λ⊢n, all parts odd}2^{P(λ)}/zλ. Indeed P and J count unordered- and ordered-pair orbits respectively. In an unordered pair orbit whose endpoint ordering twists after one traversal, an oriented graph must use the absent state, while for either untwisted orbit all three initial choices propagate. There is exactly one twisted orbit per even vertex cycle (antipodal pairs). For a tournament no absent state is allowed, hence odd vertex cycles only. Standard Burnside proves these sums.

## Oriented graph edges
Let λ range over partitions of n−2 and λ+=λ∪{1,1}. Define
A=Σ 3^{P(λ+)−b(λ)−1}/zλ,
F=Σ 3^{P(λ)+length(λ)}/zλ.
Then **Q_or(n)=(3A+F)/2**.

Proof: classify physical transitions by unordered state pair. An addition/deletion changes number of present arcs, so cannot be interchanged by a relabeling. Treat the addition as representative, distinguish the direction of the new arc, and fix its two ordered label endpoints. The other coordinates form exactly the residual signed orbit constraints for λ+. The absent coordinate is forced, giving the reduction by one in the exponent. Thus A addition/deletion edge orbits.

An orientation reversal has directed representatives whose current direction specifies ordered endpoints; the marked coordinate is now forced oriented rather than absent. It has exactly the same count A for directed transition orbits. To unorder, add the endpoint-exchange Burnside term. In any swap witness σ=(ab)τ with arbitrary residual permutation τ, the outside-outside board has 3^{P(λ)−b(λ)} possibilities. The two exterior ternary rows of a and b are τ-related in both directions; on each odd τ-cycle there is one independent trit, on each even τ-cycle two (the alternating parity classes). This gives 3^{length(λ)+b(λ)} choices, canceling the residual twisted-orbit factor. The marked physical edge is the unordered swap between directions and contributes one choice. Summing over the binom(n,2) endpoint pairs and residual τ, then dividing by n!, yields F/2. Thus the reversal orbit count is (A+F)/2, and adding the A addition/deletion orbits gives Q_or.

Unlike tournaments, an even residual cycle in oriented graphs is allowed and has two row bits; swap-fixed transition orbits need not be simple twin modules. The exact trit count above is why the correction simplifies rather than vanishes.

## Digraph edge orbits
Q_dig(n)=Σ_{λ⊢n−2}2^{J(λ+)−1}/zλ.
A physical edge toggles one ordered arc and changes total arc count, so no endpoint-exchange fixed edge. Represent it by the absent→present transition with named ordered endpoints, then apply Burnside on the remaining n−2 vertices; one ordered-pair orbit (the marked arc) is fixed absent. This proves the formula.

## Arithmetic and exhaustive census
Rows: n,V_t,V_or,V_dig,A,F,Q_or,Q_dig.
2, 1, 2, 3, 1, 1, 2, 2
3, 2, 7, 16, 9, 3, 15, 32
4, 4, 42, 218, 126, 18, 198, 1056
5, 12, 582, 9608, 3411, 165, 5199, 89472
6, 56, 21480, 1540944, 204552, 3132, 308394, 22638656
7, 456, 2142288, 882033440, 29472660, 137268, 44277624, 18416077312
8, 6880, 575016219, 1793359192848, 10665473040, 15548004, 16005983562, 50132284872192
9, 191536, 415939243032, 13027956824399552, 9959035019058, 4679446950, 14940892252062, 468789839808198656
10, 9733056, 816007449011040, 341260431952972580352, 24458809733808516, 3771927027864, 36690100564226706, 15354721815621167088128
The actual oriented class counts at 3,4,5,6 are 7,42,582,21480, not the archive's 10,66,792,25506. Digraph counts agree. Independent canonicalization of all ternary/binary masks and all physical undirected edges through order 4 under every label permutation gave (n,type,V,Q):
2, oriented, 2, 2
2, digraph, 3, 2
3, oriented, 7, 15
3, digraph, 16, 32
4, oriented, 42, 198
4, digraph, 218, 1056
Exact BigInt partition replay:
```js
function parts(n,min=1){if(n===0)return [[]];let out=[];for(let p=min;p<=n;p++)for(let s of parts(n-p,p))out.push([p,...s]);return out}function fac(n){let r=1n;for(let i=2n;i<=BigInt(n);i++)r*=i;return r}function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function z(l){let c={};for(let d of l)c[d]=(c[d]||0)+1;let x=1n;for(let [d,k] of Object.entries(c))x*=BigInt(d)**BigInt(k)*fac(k);return x}
function P(l){let x=0;for(let i=0;i<l.length;i++){x+=Math.floor(l[i]/2);for(let j=0;j<i;j++)x+=gcd(l[i],l[j])}return x}function B(l){return l.filter(x=>x%2===0).length}function J(l){let x=l.reduce((s,d)=>s+d-1,0);for(let i=0;i<l.length;i++)for(let j=0;j<i;j++)x+=2*gcd(l[i],l[j]);return x}
function calc(n){let den=fac(n),vo=0n,vd=0n,vt=0n;for(let l of parts(n)){let w=den/z(l);vo+=w*3n**BigInt(P(l)-B(l));vd+=w*2n**BigInt(J(l));if(!B(l))vt+=w*2n**BigInt(P(l))}let d=fac(n-2),a=0n,f=0n,qd=0n;for(let l of parts(n-2)){let w=d/z(l),ll=[...l,1,1];a+=w*3n**BigInt(P(ll)-B(ll)-1);f+=w*3n**BigInt(P(l)+l.length);qd+=w*2n**BigInt(J(ll)-1)}let A=a/d,F=f/d,Qd=qd/d;return [n,vt/den,vo/den,vd/den,A,F,(3n*A+F)/2n,Qd].map(String)}
for(let n=2;n<=10;n++)console.log(calc(n));
```

Other scope corrections:
- OCF identity H=I(Ω,2) cannot hold for every digraph: for an empty graph of n≥2, H=0 while the odd-cycle independence polynomial is identically1. A general directed-graph symmetric-function identity needs different terms.
- For loopless oriented graphs, vertex-disjoint directed odd cycles still each use ≥3 vertices, so the degree cap floor(n/3) does NOT loosen when arcs are removed. Likewise for loopless general digraphs (a directed digon has even length).
- Converse remains an involution; the orbits of whole isomorphism classes still have size one or two. Additional partially symmetric *marked* objects can occur, not a third orbit size.
- No absolute path-homology vanishing theorem follows just from completeness or missing-edge counts.

Archive lenses: [real-rootedness failure](https://github.com/eliottcassidy2000/math/commit/e3bf82a6745763e82e01700b42a07cfb05ae6aa2) separates polynomial properties from state-space extension; [frame-stratified sign](https://github.com/eliottcassidy2000/math/commit/76321fbd08f2ae51b9695439c2f60e0c8e72dc57) keeps actual orientation signs; [two healing modes](https://github.com/eliottcassidy2000/math/commit/226372b784c4ff8a9807142835ea036ed7ae36ba) motivates separating odd/even residual cycle types. Our [tournament exact rooted swap formula](https://github.com/eliottcassidy2000/each-problem/commit/d6970308cdea43ebc9e9647d213c3758a51375ad) is the two-state special case.

Scope: complete all-order Burnside vertex and physical edge-orbit formulas for specified ternary/binary graphs, not simple quotient-edge counts, and not a higher path-homology or Chan–Pak proof.
