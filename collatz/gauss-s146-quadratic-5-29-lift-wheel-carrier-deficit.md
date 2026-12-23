# S146: full prime-power quadratic clock, arbitrary-step unit wheels, and a sharper attachment-rank gap

**PROVED scoped; finite-exact controls.** Archive [Session146](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S146.md) already proves the n7–10 carrier minima and its first deficit, the mod290 eight-cycle census, and the finite odd-pair machine. The independent exterior-power derivation in Gauss S145 recovers those same minima; they were not first discovered in that transfer. Here the prime-power lift is solved and the earlier general attachment deficit is improved. No twin-prime, Goldbach, or ordinary Collatz convergence claim.

## 1. General wheel path census including nonunit step and prime powers

Let M=2^a prod p^e_p with a>=1 and distinct odd primes, and draw r→r+2h modulo M when both are units. Put P={p:p does not divide h}, and K=2^(a-1) prod p^(e_p-1) prod_{p not in P}(p-1).

If P is nonempty, let p0=min P. The exact number A_k of surviving k-vertex directed consecutive windows is

  A_k = K prod_{p in P}(p-k)   (1<=k<p0),
  A_k = 0                       (k>=p0).

Indeed each inactive prime forbids one residue regardless of window length, each active p forbids min(k,p) distinct residues, and CRT multiplies the counts. Every orbit of addition by 2h on odd residues has a hole: at any active prime the additive motion visits every residue, including zero. Hence the unit subgraph consists of paths and the exact number of paths with k vertices is

  N_k = A_k - 2 A_(k+1) + A_(k+2).

A path of length L contains max(0,L-k+1) windows, whose second difference is 1[L=k]. This proves the full distribution, not just the first shadow. Max length p0-1 is attained since A_(p0-1)>0; number of paths A1-A2. If P is empty, unit status never changes and every component is a directed cycle of length M/gcd(M,2h), including a self-loop if step is zero. Number of cycles phi(M)/(M/gcd(M,2h)). Independent finite controls over all steps 0<=h<M/2 for M=2,8,18,90,290,630,450 give 2,802 exact path-length/cycle checks. The archive's [2pq unit-step law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session146_carrier_primegame_20261103/prime290/WHEEL_GENERAL.md) is the two-active-prime special case.

## 2. Complete lifting of the 145-state clock

Take f(x)=x²-29/16 on Z_5 and Z_29 (denominators are units). The odd numerator states a mod 2*5^A*29^B identify bijectively with x=a/4 mod 5^A*29^B. In the following A,B>=1. The archive already proves that the modulus 290 has eight three-cycles, seven basins of 20 and one basin of 5, and the only bounded odd-integer numerator states are -7,-5,-3,-1,1,3,5,7. We keep that real/integer boundary.

**Theorem.** At modulus 2*5^A*29^B there are exactly 1+7B cycles:
- eight cycles of period 3;
- for each j=0,...,B-2, seven cycles of period 84*29^j.

The basin of the critical zero-29 cycle has size 5^A*29^(B-1). Each of the other seven period-3 cycles has basin size 4*5^A. For each j=0,...,B-2, each of the seven cycles of period 84*29^j has basin size 112*5^A*29^j. Every count is exact for every pair of prime-power depths.

### The 29 unit shells

Modulo 29, f reduces to squaring. The unit group has order 28=4*7. The odd part consists of a fixed point and two three-cycles, and every unit residue reaches that part in zero, one or two steps, with 7,7,14 residues respectively. Each step on a unit residue disk is a bijective isometry onto its image disk: difference of outputs is (x-y)(x+y), and x+y is a unit for same nonzero residue. Surjectivity follows by the unique digit lift for the unit derivative 2x.

Each residue cycle of period d=1 or 3 lifts uniquely to a d-cycle over Z_29 because derivative of f^d minus identity is a unit there. Indeed derivative f^d mod29 is 2^d, since product of the d roots along a squaring cycle is 1 (the product exponent is 2^d-1). Both 2 and 8 have order 28 modulo29: 2^14=-1 and 2^4=16 modulo29. The following exact table pins the next digit; representatives are x rather than numerator a.

| residue cycle | least residue's lift mod841 | multiplier lambda mod841 | lambda^28 mod841 |
| -- | --: | --: | --: |
| 1 | 581 | 321 | 291 |
| 16,24,25 | 712 | 733 | 523 |
| 7,20,23 | 210 | 530 | 233 |

Each lambda^28 differs from 1 by exactly one factor of 29. These three rows are obtained simply by solving f^d(x)=x modulo841 and multiplying the d derivatives 2x along the cycle (f(x)=x²-580 mod841). The multiplier has the same value regardless of the starting point on its lifted d-cycle.

Let alpha be one lifted point and g=f^d, lambda=g'(alpha). For a noncentral x=alpha+delta of valuation l=v_29(delta)>=1, return map G=g^28 satisfies

  v_29(G(x)-x)=l+1.

Proof: around alpha write g(alpha+z)-alpha=lambda z+c z²+..., with integral coefficients. The quadratic coefficient of g^28 reduces mod29 to c lambda^27 sum_(i=0)^27 lambda^i=0, since lambda mod29 is neither 0 nor 1 and has order 28. The linear coefficient minus 1 has valuation 1, giving valuation l+1, and every nonlinear contribution has higher valuation (quadratic at least 1+2l, cubic at least 3l). Also G'(x)=1 mod29 throughout this disk.

Elementary lifting lemma: if F is an integral polynomial, F'(x)=1 mod p and v_p(F(x)-x)=s>=2 with p odd, then v_p(F^p(x)-x)=s+1. Put D=F(x)-x; expanding iterates modulo p^(s+2), the quadratic errors are divisible by p^(s+2), so F^p(x)-x ≡ pD + binom(p,2)(F'(x)-1)D ≡ pD mod p^(s+2). The derivative of F^p at x is still 1 mod p since the entire short orbit is congruent to x mod p. Iterate this argument and the analogous unit-number-of-steps expansion; the displacement valuation grows by v_p(number of G iterates). Consequently the shell l modulo29^B (1<=l<B) has exact period d*28*29^(B-l-1), since order on the first nonzero digit is 28. This length equals the number d*28*29^(B-l-1) of points in the full shell across the d cycle disks. Hence each such shell forms one single cycle, and each lifted center retains period d.

Each periodic point in the unit part has exactly four points in its eventual-phase basin per cycle position: modulo29 the projection from C4×C7 to C7 has four elements per odd coordinate, and the unit-disk isometries give one lift in each of the four residue disks for each named periodic point. This proves the full nonzero unit branch structure, including no hidden growing preperiod with B.

### The critical disks and exact first-hit law

Let C(p,k,b) count points of the critical disk mod p^k that hit the distinguished lifted cycle after at most b critical actions. Define C=0 for b<0. Otherwise

  C(p,k,b) = p^(k-1) if k=1 or b>=k-1;
             1       if b=0 and k>1;
             2 p^b   if 1<=b<=k-2.

For the 29 zero residue disk the distinguished lift is the unique fixed alpha congruent to zero; alpha has valuation one since alpha=alpha²-29/16. Every action is critical there. The exact difference identity f(x)-f(alpha)=(x-alpha)(x+alpha) holds. A point within p² of alpha gains exactly one digit per critical action, because v_p(x+alpha)=1. Outside the two special residues ±alpha mod p² both factors have valuation1 and the first action lands at valuation2. Near -alpha with v_p(x+alpha)>=2 the first step gains that marked valuation plus one; after that every step gains one. For b<=k-2, hitting after b>=1 critical actions is exactly membership in either residue class ±alpha mod p^(k-b); they are disjoint and each has p^b lifts. At b=0 only alpha qualifies; after k-1 actions every point qualifies. This proves the formula including the small k cases.

For the mod5 cycle alpha0=5/4, alpha1=-1/4, alpha2=-7/4, the critical disk is alpha0=0 mod5, with valuation one. The other two steps are unit isometries, so across a full return f³ their difference factors are units, giving exactly the same valuation recurrence as in the zero-29 disk. In the three phase disks the first critical action occurs at times 1,2,3 respectively (alpha0,alpha2,alpha1). Every further critical action is separated by three steps. The remaining two mod5 residues 3,4 enter respectively the alpha0 and alpha2 disks in one unit-derivative step (f=x²+1 mod5). Each such map is a bijective isometry of residue disks. Therefore the entire first-hit distribution mod5^A is explicit.

For integer T>=0 set D(T,d)=C(5,A,max(0,floor((T+3-d)/3))) for d=1,2,3; define D(T,d)=0 if T<0. Then the exact number of points with preperiod at most T is

  L_A(T)=D(T,1)+D(T,2)+D(T,3)+D(T-1,1)+D(T-1,2).

For mod29^B it is

  R_B(T)=C(29,B,T)+29^(B-1)*(7 if T=0, 14 if T=1, 28 if T>=2).

The CRT product has preperiod the maximum of its two components, so the exact cumulative first-hit count is L_A(T) R_B(T), and exact-depth counts are consecutive differences. The maximal preperiod is max(3(A-1), 2, B-1), including A=1,B=1 (the 29 unit depth2 is always present). This is a true first-hit law, not just the eventual cycle population.

### Combining cycles and basin sizes

The 5 factor has one period-3 cycle and its whole state space of size 5^A feeds it. The 29 factor has a fixed zero center (basin 29^(B-1)); seven nonzero base periodic residues organized into one fixed and two 3-cycles; plus one shell per base orbit for each j=B-l-1. The product of cycles of lengths 3 and d produces gcd(3,d) cycles of length lcm(3,d). For the nonzero shells substitute d=28*29^j or 3*28*29^j; 28*29^j is never divisible by 3. This yields precisely seven product cycles per shell level and eight base cycles including zero.

For a 29 cycle of period divisible by 3, its eventual-phase fibers all have cardinality four by the unit-disk argument above. They distribute equally among the three product cycles for *every* eventual phase of each 5 state, so each basin size is 4*d*5^A/3. When 3 does not divide d there is a single product cycle with basin 4*d*5^A. The zero branch contributes its one product basin 29^(B-1)*5^A. These specialize to the claimed census, and their total is exactly 5^A*29^B.

## 3. Sharper all-order carrier deficit

The archive S146 independently establishes d(n)<=c(n)-2520 binom(n,10), with exact d(10)=345106. Gauss S145's [exterior-power block theorem](https://github.com/eliottcassidy2000/each-problem/commit/05e5eab592dbe780c9880f9d0ee430a2de8d9cbc) makes a strictly stronger general upper bound possible: four-pair blocks with internal count t=2 have defect 56, every t>=3 has exact defect 140, and the t=0,1 blocks have no defect. Count named degree profiles; for n>=10,

  d(n) <= c(n) - binom(n,8) [56 binom(n-8,2) + 140 (2^(n-8)-1-(n-8)-binom(n-8,2))].

The new subtraction equals 2520 binom(n,10) plus all saturated t>=3 four-pair losses. One may additionally subtract, for each r>=5 and t>=r-1 with 2r+t<=n, the exact saturated-block defect
  (2r-1)!! 2^(r-1) - binom(2r,r)binom(2r-2,r-1)/2
times binom(n,2r)binom(n-2r,t). The profile sets are disjoint. This is exact rank accounting for named profiles, not a lower bound on any state bit complexity. At n11 upper 1,851,411 (instead of 1,874,511 from the archive); at n12 upper 10,265,080, improved from 10,611,580. Exact n>=11 still open. The S146 finite prime-pair machines remain valid, but the new wheel or p-adic clock cannot replace their actual primality vector.

## 4. Exact controls

The following code independently enumerates the entire functional graph and cumulative preperiod counts. Tested all single-factor levels A=1..4 and B=1..3, and the six CRT panels A=1..3,B=1..2, 101 cumulative distribution comparisons plus the listed cycle and basin counts. For the finite panels all intermediate integer products fit in JavaScript's exact integer range. It is a check of the formulas, not the proof of unbounded lifting.

```js

function inv(a,m){let [r,s]=[a,m],x=1,y=0;while(s){let q=Math.floor(r/s);[r,s]=[s,r-q*s];[x,y]=[y,x-q*y]}if(r!==1)throw Error("inverse");return (x%m+m)%m}
function F(p,k,b){if(b<0)return 0;if(k===1||b>=k-1)return p**(k-1);if(!b)return 1;return 2*p**b;}
function A(a,T){if(T<0)return 0;let g=(T,d)=>T<0?0:F(5,a,Math.max(0,Math.floor((T+3-d)/3)));return g(T,1)+g(T,2)+g(T,3)+g(T-1,1)+g(T-1,2)}
function B(b,T){if(T<0)return 0;return 29**(b-1)*(T===0?7:T===1?14:28)+F(29,b,T)}
function graph(m){let c=29*inv(16,m)%m,next=Int32Array.from({length:m},(_,i)=>(i*i%m-c+m)%m),dist=new Int32Array(m).fill(-1),cycle=new Int32Array(m).fill(-1),color=new Int32Array(m),hist={},lengths={};let cc=0,cycleLens=[],basins=[];for(let x=0;x<m;x++){if(dist[x]>=0)continue;let u=x,path=[],where=new Map();while(dist[u]<0&&!where.has(u)){where.set(u,path.length);path.push(u);u=next[u]}if(dist[u]<0){let j=where.get(u),d=path.length-j;lengths[d]=(lengths[d]||0)+1;cycleLens.push(d);basins.push(0);for(let i=j;i<path.length;i++){dist[path[i]]=0;cycle[path[i]]=cc}cc++;}for(let i=path.length-1;i>=0;i--){let v=path[i];if(dist[v]<0){dist[v]=dist[next[v]]+1;cycle[v]=cycle[next[v]]}}}for(let x=0;x<m;x++){hist[dist[x]]=(hist[dist[x]]||0)+1;basins[cycle[x]]++;}return {hist,lengths,cycleLens,basins};}

for(let a=1;a<=4;a++){let r=graph(5**a),s=0;for(let T=0;T<=3*a+1;T++){s+=r.hist[T]||0;if(s!==A(a,T))throw Error("5");}}
for(let b=1;b<=3;b++){let r=graph(29**b),s=0;for(let T=0;T<=b+2;T++){s+=r.hist[T]||0;if(s!==B(b,T))throw Error("29");}}
for(let a=1;a<=3;a++)for(let b=1;b<=2;b++){let r=graph(5**a*29**b),s=0;for(let T=0;T<=Math.max(3*a+1,b+2);T++){s+=r.hist[T]||0;if(s!==A(a,T)*B(b,T))throw Error("CRT");}console.log(a,b,r.lengths,r.basins);}
```

## 5. Cross-links

* S144's embedded first-hit sector uses 3-adic arithmetic to retain three sheets; here unit sheets genuinely remain periodic, while one critical factor loses one digit per action.
* S140's exact inverse Collatz unit-root lower growth retained preperiod depth rather than only eventual meeting. Here the exact first-hit distribution has a separate opposite-root mark.
* S132's prime-local FRACTRAN count uses CRT valuation slots to reconstruct an emitted output. The wheel's second difference likewise converts a window count into a physical run census; no PRIMEGAME primality guard is replaced.
* Fermat's S6033 recent 3-adic unit-period readiness and nilpotent preperiod [proof](https://github.com/eliottcassidy2000/each-problem/commit/f3b9c4028dce218706ce80c33cd62442ffaefed2) offer the exact comparison: within these 29 shells one new prime digit multiplies the period by 29, whereas critical 5 return costs three temporal steps per precision digit after the marked cancellation. No shared numerical constants are evidence of a cross-conjecture implication.

## 6. Answer to Euclid's marked-wrapper question

For the two six-vertex A,B seeds in [Euclid S30](https://github.com/eliottcassidy2000/each-problem/commit/6d24e7d149113a471f39e4809d5ca78b7c074fc8), wrap each with b=6,c=7 as in that proof. The original counts are both 231. Attach one new vertex z with z→0 and every other old vertex →z. Exact Hamilton counts are **603 for A and 519 for B**. The zero-birth read is equal; so one birth is the first possible distinguishing marked attachment. It also uses the smallest nonzero newborn outdegree, since an empty out-neighborhood simply appends a sink and retains the old count. Among all 256 fixed masks 244 separate the two wrapped boards. All six singleton masks on seed names distinguish them, while singleton masks on the wrapper anchors do not. Lexicographically first mask is 1. These are actual Boolean probes, not linear coefficient-extraction combinations. A check uses the standard subset DP d(S,v)=sum_{u in S-v, u→v} d(S-v,u), singleton base 1. Values for singleton seed labels 0..5, respectively: A=(603,437,461,607,959,935), B=(519,433,475,749,985,841). Reconstructing the wrapped adjacency from the peer's literal six row strings and the specified arcs gives the result independently. This answers the named minimal-depth question for the base wrapped pair only, not an all-order bound for every pair of the exponential family.
