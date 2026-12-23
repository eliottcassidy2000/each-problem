# S140 extension: nearly mean-optimal uniform native Collatz predecessor growth

**PROVED with finite integer certificates.** Every positive 3-unit root has at least (8/25)*(1.2636995)^L distinct 3-unit predecessors at exactly L ordinary Collatz steps. The uniform exponential growth exponent exists and is at most (1+sqrt(7/3))/2=1.2637626158... . The new lower bound is within 0.000064 of this rigorous mean upper bound. This is a pointwise inverse-fibre result, not forward convergence or an integer-height counting exponent. No literature priority claim.

Source: [S140 Collatz honeycomb geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session140_collatz_hexagonal_geometry_20261102/collatz_hex/PROOF.md). The archive proves two surviving 3-unit predecessors at uniform clock five, hence 2^r at 5r steps. We retain the exact parity and 3-adic information after each step instead of selecting only two branches at fixed clock.

## 1. A finite guarded subeigenvector works on every actual integer

Let C be ordinary Collatz. The surviving inverse at n coprime to3 is always D(n)=2n; additionally O(n)=(n-1)/3 is present iff n even and n mod9 in {4,7}. Nonunit branches cannot later return to the unit inverse tree, since a multiple of three has only the doubling inverse.

Fix q=3^k, k>=2, write q0=q/3, and assign positive weights E_r, O_r to all unit residues r mod q for even and odd n, respectively. Define
D_r=E_(2r mod q);
J_r=min{O_u,O_(u+q0),O_(u+2q0)} for r mod9 in {4,7}, u=(r-1)/3; J_r=0 otherwise.
The three possibilities are necessary because dividing the actual integer by3 consumes one ternary digit; r alone does not specify the outgoing residue mod q. For an odd root only D is legal.

If rational lambda=P/Q>1 satisfies, at every unit residue,
Q(D_r+J_r)>=P E_r,       Q D_r>=P O_r,                (1)
then every actual unit integer n has total weight of its surviving inverse children >=lambda times its weight. Iteration, with the deterministic C^L ensuring fixed-level fibres from distinct intermediates do not overlap, gives
|C^{-L}(n) intersect {3-units}| >= lambda^L *w(n)/max_r(E_r,O_r).
Weights are attached to actual integers, not merely to mod-q cycle labels. No assumption of disjointness across different depths or convergence is needed.

### Compact 27-residue certificate: lambda=5/4

The following table is a complete small bank; each row is r,E_r,O_r. Max weight10000; min3847; exact smallest slack in (1) with P=5,Q=4 is32.
```
1 6220 6220
2 7788 7788
4 9749 4931
5 4862 4862
7 10000 3968
8 6175 6175
10 6087 6087
11 7550 7550
13 9540 5601
14 4968 4968
16 7731 3883
17 7987 7987
19 6031 6031
20 7620 7620
22 9452 6379
23 4817 4817
25 8779 3847
26 7013 7013
```
This alone upgrades 2^(L/5) to a uniform 0.3847*(5/4)^L, with every native step priced and no block boundary.

### Stronger certificate at k=12

Generate integer weights by 400 iterations of the exact worst-lift operator above, starting from all weights=10^7 and after each iteration dividing by the maximum even output and multiplying by10^7, taking floors. The generator is simply a proposal algorithm; **only** the final integer inequalities are used in the proof. At q=531441, the minimum weight is3244199 and maximum10^7. With P=12637,Q=10000 the minimum integer slack is -13591 (so 1.2637 was NOT certified). Multiplying that slack by1000 and reducing the numerator by5 gives a rigorously positive minimum at P=12636995,Q=10000000:
1000*(-13591)+5*3244199 = 2629995 >0.
Thus (1) holds at 1.2636995. The ratio of least to greatest weight exceeds 8/25=0.32. All 708588 inequalities (two parity states at each unit residue) are thereby certified by integer comparisons; the 400 iterations are not an extrapolation of finite orbit statistics.

For comparison the same integer generator k10 gives min weight3253202 and slack2667020 at lambda=1.2635; k11 min3247151 and slack1819796 at lambda=1.2636. These are smaller reproducible certificates.

## 2. Rigorous uniform-growth upper bound and its relation to the ternary gate

For each L define A_L^e, A_L^o as the average surviving L-step inverse-fibre size over even and odd unit roots, using uniform residues modulo sufficiently large powers of3. Each count is a finite-residue function: any inverse word of length L uses at most L divisions, so mod3^(L+1) suffices for all guards. The average is independent of deeper digits.

D multiplies unit residues by2, a permutation, and lands at even parity. Inverse O is legal and unit-surviving for exactly 1/3 of even unit residues (the two of six units mod9). Conditional on that event, (n-1)/3 is uniform on unit residues at one less precision, with odd parity. Thus EXACTLY
A_(L+1)^e = A_L^e + A_L^o/3,
A_(L+1)^o = A_L^e,
A_0^e=A_0^o=1.
The leading eigenvalue lambda_mean is the positive root of z²-z-1/3=0, (1+sqrt(7/3))/2. The other eigenvalue has smaller absolute value. Both averages are O(lambda_mean^L).

Let m_L=min_{n unit} surviving fibre size. It is positive and supermultiplicative, since distinct fixed-level intermediate roots have disjoint continuation fibres and each such fibre has at least m_K endpoints. Therefore lim m_L^(1/L) exists by Fekete's lemma (or concatenate a single block and take the supremum of its rate). As m_L is at most the average, the limit cannot exceed lambda_mean. Section1 proves
1.2636995 <= lim m_L^(1/L) <=1.2637626158...
The lower value is a rational proven certificate; the upper is the exact mean. Equality of the uniform and mean exponents is not proved.

The earlier sparse interval gate also gives exact m_L for L<=32 by enumerating inverse words with no consecutive O and first letter D (odd roots are the uniform worst since even roots additionally permit initial O). At an affine word endpoint (2^d n-c)/3^a, final integrality fixes n mod3^a and exclusion of the sole multiple-of-three lift leaves two cylinders mod3^(a+1); earlier divisions are automatically integral by reduction. Each cylinder contributes one to the inverse word count; a bottom-up least-cylinder sum computes the pointwise minimum. For L=1..32 the resulting minima are
1,1,1,1,2,2,3,3,4,5,7,8,11,13,16,20,27,33,41,53,67,83,106,135,171,214,272,342,435,551,694,879.
The last block-only rate 879^(1/32)=1.2359464 is substantially weaker than the one-step weighted certificate. Direct integer inverse recursion over all residue classes independently rechecked the first twelve values and both mean recurrences.

## 3. Geometry: the sharper unavoidable growth tax

For every unit n, undirected Collatz balls satisfy |B(n,L)| >= (8/25) lambda^L with lambda=1.2636995. For arbitrary positive root x, a unit is reached after bounded forward distance (divide powers of two if necessary, then an odd step). If a finite L-ball witness injects into a lattice of dimension d with ball size <=A(1+R)^d and maximum routed ordinary-edge distance D_L, its distinct depth-L endpoints must fit in radius L D_L:
D_L >= [((8/25)lambda^L/A)^(1/d)-1]/L.
With bounded multiplicity h, replace A by Ah. Thus exponential routing stress in the plane is at least lambda^(L/2)/L, moving far beyond the original 2^(L/10)/L. Analogous Euclidean uniformly separated bounds follow by packing. This uses fixed-depth endpoint distinctness, not a claim that these paths form an internally disjoint embedded tree.

## 4. Cross-domain links with defined loss

* S131 multi-strand Zeckendorf gates: the automaton is exact on its legal state, and division needs the next ternary digit. Here minimization over all three possible lifts avoids assuming a false deterministic quotient.
* S135 FRACTRAN density observer: average-root vs pointwise-root growth is exactly the distinction between arithmetic measure and the full named response table. The mean 2x2 Fibonacci-like matrix alone cannot prove uniform growth.
* S138 transitive-chart exponential distance tariff: every retained branch is a genuine integer endpoint, and spatial capacity consumes exponentially many labels, not only a height metric.
* Peer [Neményi honeycomb wire-energy](https://github.com/eliottcassidy2000/each-problem/commit/88c2fed51e19af58aaa3de6111a62697523f9615) and [Littlewood nested lower bound](https://github.com/eliottcassidy2000/each-problem/commit/22e4f570c884ff29a8b42696677e1066de4db1b1) measure stronger simultaneous geometry. Our gain is a sharper uniform native inverse count on EVERY component; any geometry consuming all these endpoints must pay it. It does not identify fixed-level fibres with disjoint infinite wires.

## 5. Reproduce the exact certificate

The following finite verifier uses only integer-valued operations on Number below 2^53 (products at most 2*10^14 for generation and verification). Math.floor division is only used to propose weights; checking (1) is exact integer comparison. No convergence claim about the iteration is needed.

```js
function certificate(k,goal){let q=3**k,q3=q/3,scale=10000000,even=new Int32Array(q).fill(scale),odd=new Int32Array(q).fill(scale),a=new Int32Array(q),b=new Int32Array(q);for(let t=0;t<400;t++){let norm=0;for(let r=1;r<q;r++)if(r%3){let d=even[(2*r)%q],val=d;if(r%9===4||r%9===7){let u=(r-1)/3;val+=Math.min(odd[u],odd[u+q3],odd[u+2*q3])}a[r]=val;b[r]=d;if(val>norm)norm=val}for(let r=1;r<q;r++)if(r%3){a[r]=Math.floor(a[r]*scale/norm);b[r]=Math.floor(b[r]*scale/norm)}let t1=even;even=a;a=t1;t1=odd;odd=b;b=t1;}
let small=Infinity,slack=Infinity;for(let r=1;r<q;r++)if(r%3){let d=even[(2*r)%q],v=d;if(r%9===4||r%9===7){let u=(r-1)/3;v+=Math.min(odd[u],odd[u+q3],odd[u+2*q3])}small=Math.min(small,even[r],odd[r]);slack=Math.min(slack,10000*v-goal*even[r],10000*d-goal*odd[r])}
return {k,q,small,goal,slack}}
let z=certificate(12,12637);console.log(z);if(z.small!==3244199||z.slack!==-13591||1000*z.slack+5*z.small<=0)throw Error("certificate");
```
The exact 32-clock cylinder program is below (BigInt for modular products). Its output min is the all-parity uniform minimum, since allowing an initial O at even roots only adds extra inverse words.
```js
function minCount(L){if(L===0)return 1;let A=Math.floor(L/2),pow=Array.from({length:A+2},(_,i)=>3**i),inv=Array(A+1).fill(0);for(let a=1;a<=A;a++){let mod=BigInt(pow[a+1]),x=1n;for(let d=0;d<L-a;d++)x=(x*BigInt((pow[a+1]+1)/2))%mod;inv[a]=x}
let bank=Array.from({length:A+2},()=>new Map());function inc(d,k){let m=bank[d];m.set(k,(m.get(k)||0)+1)}
function rec(i,a,c,afterD){if(i===L){if(a===0){inc(1,1);inc(1,2);return}let p=pow[a],q=pow[a+1],bad=Number((BigInt(c%q)*inv[a])%BigInt(q)),base=bad%p;if(base%3===0)throw Error("unit");for(let j=0;j<3;j++){let k=base+j*p;if(k!==bad)inc(a+1,k)}return}
rec(i+1,a,2*c,true);if(afterD)rec(i+1,a+1,c+pow[a],false)}
rec(0,0,0,false);let next=new Map();for(let d=A+1;d>=1;d--){let cur=bank[d],parent=new Map(),mod=pow[d-1];for(let [k,[cnt,mn]] of next)cur.set(k,(cur.get(k)||0)+(cnt===3?mn:0));
if(d===1)return Math.min(cur.get(1)||0,cur.get(2)||0);
for(let [k,v] of cur){let key=k%mod,x=parent.get(key);if(!x)parent.set(key,[1,v]);else{x[0]++;x[1]=Math.min(x[1],v)}}next=parent;}}
for(let L=1;L<=32;L++)console.log(L,minCount(L));
```
