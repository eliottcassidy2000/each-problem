# Transfer 1258 — all-order weighted loop census and sharp nontwin-loop asymptotic

Source [S242 Burnside verification](https://github.com/eliottcassidy2000/math/commit/cf8d7b3a2d1d85b9a4c0b57861fd5e77ba3d650f), correcting the factorial conjecture as in [transfer 1256](https://github.com/eliottcassidy2000/each-problem/commit/d6970308cdea43ebc9e9647d213c3758a51375ad). We can now separate the true loop invariant itself asymptotically.

Let W_n be the sum over ordinary tournament isomorphism classes of the number of actual physical arcs which can flip back to the same class (no division by the automorphism action on those arcs). Let L_n count undirected physical edge orbits which are loops, and R_{n−1} the rooted class count, which is exactly the number of twin loop orbits.

**Exact weighted formula.** For a partition λ of n with exactly one even part d, write P(λ)=∑ floor(l_i/2)+∑_{i<j}gcd(l_i,l_j), z_λ=∏_k k^{m_k}m_k!. Then
W_n=∑_{λ with exactly one even part d}(d/2)·2^{P(λ)}/z_λ.
The sub-sum d=2 is exactly R_{n−1}. Furthermore
0≤L_n−R_{n−1}≤(W_n−R_{n−1})/2.

Proof: count all triples (T,e,σ) with σT=T^e. For a fixed ordinary class with a automorphisms, n!/a labeled copies, and l physical loop arcs, each (T,e) has exactly a witnesses σ, so dividing the total by n! gives ∑l=W_n. On a signed unordered-pair orbit of σ, a sign inconsistency occurs exactly if a power around the orbit exchanges the endpoints. This happens precisely once for every even vertex cycle (the antipodal pair orbit); there can be only one such orbit if σT differs in one arc. Choose a defect at any of the d/2 antipodal positions in that one orbit. Every pair orbit has two consistent assignments once defects are specified. Their number is P(λ), including floor(d/2) internal orbits of each vertex cycle. Burnside-type cycle-type summation gives the formula. For d=2, the mismatch is that transposition's marked pair; all remaining vertex cycles odd, and the pair orbit count equals P(λ')+1 where λ' replaces 2 by one rooted fixed label. The denominator contributes a factor 2, hence precisely the rooted formula from transfer 1256. In the transition involution, a twin loop is a single oriented-transition orbit; every other loop consists of two oriented-transition orbits. Thus 2L_n−R_{n−1}≤W_n, since every oriented transition orbit in each class uses at least one actual arc.

**Sharp asymptotic:**
L_n−R_{n−1} ~ 2^[binom(n−3,2)]/(n−4)!  as n→∞.
In particular nontwin loop orbits are a strictly smaller second layer; the asymptotic is not an exact finite formula.

Upper bound: the weighted sum W_n−R_{n−1} is asymptotically just the contribution from one 4-cycle with all remaining points fixed. For d=4 this contribution is
A_n=2·2^[binom(n−3,2)]/(n−4)!.
Here P=2+(n−4)+binom(n−4,2)=binom(n−3,2)+2 and z=4(n−4)!.

Justification of dominance: let s be the number of moved vertices of a witness with d≥4, and c the number of nontrivial vertex cycles. There are at most n^s such permutations; the number of possible mismatch positions is at most n. Relative to the N=binom(n,2) unconstrained pair bits, at least (s−c)(n−s) are lost from pairs connecting moved and fixed vertices. For these witnesses c≤s/3. The support sizes other than the unique type with s=4 begin at s=6 (one even 6-cycle) or s=7 (4+3), both satisfying s−c=5. These two sizes lose at least 5(n−7) pair bits. For 8≤s≤n/3 the loss is at least 4sn/9. For s>n/3 use the simpler bound: fixed pairs ≤binom(n−s,2)+s/2, other pair-orbits have length≥2, so loss ≥s(2n−s−2)/4≥s(n−2)/4. Summing n^(s+1) times 2 to the negative loss, and comparing to the 4-cycle term's numerator (order n^4 times 2^(N−3n+8)), the contributions of supports 6/7 are exponentially smaller, those of 8..n/3 are bounded by a geometric tail with exponent −Ω(n) (since log₂ n=o(n)), and those of larger support by 2^(−Ω(n²)). The common n! denominator cancels. So W−R~A, and the displayed loop inequality gives the asymptotic upper bound A/2.

Lower bound: take a prime rooted tournament on r=n−3 vertices (prime means no nontrivial proper module), and replace its root by the strong four-vertex tournament with directed cycle 0→1→2→3→0 and diagonals 0→2,1→3. The other vertices remain singleton. Reversing either diagonal preserves that four-site isomorphism class: rotation of the cycle acts transitively on the four patterns of diagonal directions. These two antipodal pairs are not twins (the intervening vertex sees their endpoints oppositely). The strong four-site tournament has trivial automorphism group: it must have odd order dividing 4!, and an order-three permutation would leave a directed triangle orbit with uniform contact to its fixed fourth vertex, impossible in a strong four-site board. Any two distinct strong modules of size four are disjoint: if they overlap properly, the uniform cross-relations forced by the module axioms give a one-way partition of one of the modules, contradicting strength. Thus another strong four-site module disjoint from the inflated root would be a module of size four in the prime quotient. For r>4 this is impossible. Every output has exactly one named strong four-module, so different rooted quotient classes yield different output classes. Its two diagonal loop arcs lie in distinct oriented-transition orbits, because every automorphism preserves the unique module and fixes its four vertices. Reversing a diagonal on that module is witnessed by rotating its directed cycle while fixing all exterior labels: the two diagonal transitions are exchanged by the involution on oriented-transition orbits. Alternatively, their two orbits are nonfixed by reversal as neither arc is twins, so at least one undirected nontwin loop orbit is obtained. Consequently L−R is at least the number of prime rooted classes on r vertices.

A uniform labeled r-tournament is prime with probability 1−o(1): a fixed s-set, 2≤s≤r−1, is a module with probability 2^{−(s−1)(r−s)}. Summing over the binomial choices gives o(1), by splitting s≤r/2 and r−s≤r/2 and comparing geometric tails. Mark one fixed label as root and divide by at most (r−1)! relabelings per class. This yields ≥(1−o(1))2^binom(r,2)/(r−1)! prime rooted classes, the matching lower bound. Together with the weighted formula this proves the asymptotic. Note the lower bound needs no assumption of asymptotic automorphism freeness.

## Exact arithmetic census
The weighted sum and its cycle-length partition (n, W, contributions by d):
3; 2; {"2":2}
4; 6; {"2":4,"4":2}
5; 16; {"2":12,"4":4}
6; 60; {"2":48,"4":8,"6":4}
7; 328; {"2":296,"4":24,"6":8}
8; 3160; {"2":3040,"4":96,"6":16,"8":8}
9; 54928; {"2":54256,"4":592,"6":64,"8":16}
10; 1722992; {"2":1716608,"4":6080,"6":256,"8":32,"10":16}
11; 97323552; {"2":97213472,"4":108512,"6":1440,"8":96,"10":32}
12; 9941203552; {"2":9937755904,"4":3433216,"6":13952,"8":384,"10":64,"12":32}
This gives n=7 W=328, R=296; L−R=14 from the exhaustive physical orbit count in transfer 1256, satisfying the upper bound16. Rooted weighted sum and exact L differ already at n4. nontwin asymptotic is a new result, not a replacement for finite multiplicity data.

Replay partition formula:
```js
function oddParts(n,min=1){if(n===0)return [[]];let out=[];for(let p=min;p<=n;p+=2)for(let s of oddParts(n-p,p))out.push([p,...s]);return out}
function fac(n){let r=1n;for(let i=2n;i<=BigInt(n);i++)r*=i;return r}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function pcount(l){let r=0;for(let i=0;i<l.length;i++){r+=Math.floor(l[i]/2);for(let j=0;j<i;j++)r+=gcd(l[i],l[j])}return r}
function rooted(n){let m=n-2,zf=fac(m),tn=0n,fn=0n;for(let l of oddParts(m)){let counts={};for(let k of l)counts[k]=(counts[k]||0)+1;let z=1n;for(let [k,c] of Object.entries(counts))z*=BigInt(k)**BigInt(c)*fac(c);let wt=zf/z;tn+=wt*(1n<<BigInt(pcount([...l,1,1])-1));fn+=wt*(1n<<BigInt(pcount([...l,1])))}if(tn%zf||fn%zf)throw Error("nonintegral");return [tn/zf,fn/zf]};function weighted(n){let den=fac(n),num=0n,by={};for(let d=2;d<=n;d+=2)for(let l0 of oddParts(n-d)){let l=[d,...l0],counts={};for(let k of l)counts[k]=(counts[k]||0)+1;let z=1n;for(let [k,c] of Object.entries(counts))z*=BigInt(k)**BigInt(c)*fac(c);let x=(den/z)*BigInt(d/2)*(1n<<BigInt(pcount(l)));num+=x;by[d]=(by[d]||0n)+x}if(num%den)throw Error("bad");return {sum:(num/den).toString(),by:Object.fromEntries(Object.entries(by).map(([d,x])=>[d,Number(x)/Number(den)]))}}
for(let n=3;n<=12;n++)console.log(n,weighted(n));
```

Archive lenses: [deep skeleton/manifest-v-hidden symmetry](https://github.com/eliottcassidy2000/math/commit/7eca1f381cc3d482f6d8bea7efb72af5273388f3) distinguishes actual loop incidences from quotient loops; [four-subtournament variance invariant](https://github.com/eliottcassidy2000/math/commit/e7186b55e4f01cce0a9d56cc01b517369c334a1b) motivates isolating the four-site defect; [Hamming-three rigidity](https://github.com/eliottcassidy2000/math/commit/2a6f23123a93b0c3d12bda4cd7220d333e4ae80b) motivates the support-size split. [Gauss's reviewed sparse cyclic inflation](https://github.com/eliottcassidy2000/proven-conjectures/commit/6ed9209706ff41a7fd36d08c2eab1e3d7f11add6) is the complementary recovery method for small modules.

Scope: exact weighted loop formula and leading nontwin loop orbit term; not an exact closed form for all L_n or simple E_n; no unrestricted Chan–Pak result.
