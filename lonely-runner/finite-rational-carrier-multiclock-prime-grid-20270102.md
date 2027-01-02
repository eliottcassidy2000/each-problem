# Finite rational-carrier compiler for several far clocks; exact two-apex penultimate seed

Chronological transfer 2567. Read [S46 actual](https://github.com/eliottcassidy2000/math/commit/acc6265eb417af85167436a3c76b170d26bc54f2), [HYP-2900](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-2900-lrc-node3-equidistribution-induction.md) and its [actual interval script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc_node3_equidistribution_macmini_S46.py). The source's 6/7 is an approximation, not finite exact independence; it openly excludes resonant clocks. We replace a blanket independence assertion by an effective complete rational-carrier reduction for prime-grid blockers whenever 2rh<1. In response to Ramanujan's consecutive-11-core and Heraclitus's penultimate-12-core pair results in Slack, we give an analytic classification for the DIFFERENT penultimate-11 core at its actual 13-runner threshold.

## 1. Short rational carrier lemma

Let 0<h<1/2, r be positive integral with 2rh<1, eta=1/r-2h, J=floor(1/eta), g=eta-1/(J+1)>0. Consider any A consecutive integer indices of a rotation x=a theta mod1. If at least A/r of these are bad (||x||<h), set Q=floor(g A/3). Provided Q>=6/g, some 1<=q<=J satisfies ||q theta||<=1/Q<=6/(g A).

Proof: Dirichlet's elementary pigeonhole gives 1<=q0<=Q and b0 integral with |q0 theta-b0|<=1/Q. Reduce b0/q0 to b/q. Then q<=Q, |theta-b/q|<=1/(qQ). On each consecutive block of q indices the actual phases are within 1/Q of a translated uniform q-grid, because the initial phase is exact. That grid has at most q(2h+2/Q)+1 points in the expanded bad arc. Counting complete blocks and a final short remainder yields bad fraction <=2h+2/Q+1/q+q/A. If q>=J+1 this is <=2h+1/(J+1)+2g/3=1/r-g/3, contradiction. Hence q<=J, and rounding Q down costs at most a factor two. This is a deterministic marked-interval statement, not independence. A simpler variant with eta in place of g, Q=floor(eta A/4), Q>=8/eta, gives q<4/eta, ||q theta||<=1/Q: for q>=4/eta every error term is <=eta/4.

## 2. Full finite-template theorem

Fix a nonempty finite positive integer seed S, rational h=a/b in lowest terms with 0<h<1/2, and r>=1 with 2rh<1. For every sufficiently large prime p the following is an exact finite classification of all blocked tuples of r arbitrary integer phases V_1,...,V_r.

There are finite bounds Dmax and R, depending only on (S,h,r), such that a tuple is blocked iff for some positive D<=Dmax, some subset I of marked tails, and signed integers w_i with |w_i|<=R, one has w_i=D V_i mod p for i in I, and the continuous maximum of the finite physical tuple D S union {|w_i|:i in I} is <=h. This is a finite union of explicit residue cylinders, not a bounded-height assumption on the original V_i. The empty subset is allowed.

Effective bounds: put A0=ceil(3(6/g+1)/g), M0=max S, ell_j=1/(2b M_j²), M_(j+1)=max(J M_j,ceil(12/(g ell_j))), j=0,...,r-1. Take Dmax=J^r, R=M_r and p>max(b,Dmax,2M_r,2(A0+1)/ell_r).

Proof: start D=1, I empty. Multiplication by D is a permutation of the prime grid. If the already physical tuple F has continuous maximum <=h, stop. It blocks the entire grid because a grid clearance is an integer/p, never equal to h for p>b. Otherwise there is a safe interval of length ell_j for F with max speed <=M_j. Indeed the min of the distance functions is piecewise linear, and a maximum of positive value occurs where a positive and a negative slope meet, possibly at a cusp of the same runner. Its value is rational of denominator <=2M_j, so if >h the margin is >=1/(2bM_j); use the M_j-Lipschitz bound to obtain that interval. It contains A>=p ell_j-1>=p ell_j/2>=A0 consecutive grid numerators. Because the original full tuple is blocked, every such numerator is spoiled by at least one remaining clock, and one clock spoils >=A/r of them. Apply the short carrier lemma to theta=D V_i/p. Set D'=qD; retain each old marked w multiplied by q, and add the signed centered residue of qD V_i, which has absolute value <=p/Q<=12/(g ell_j). The new finite tuple obeys the next height bound. Repeat. Within r such steps, either stop at a continuous obstruction or every clock is physical. In the latter case a strict witness interval would contain a grid numerator, contradiction. Conversely any terminal certificate of the stated form really blocks all grid numerators, since D invertible mod p and equality is impossible. QED.

Thus a finite exact compiler exists for the *prime-grid* observer even when original heights are unbounded. This does not imply a finite denominator bank for all tuples, nor a general continuous LRC theorem. The number of unresolved tails, not the total number of runners, must satisfy 2rh<1.

## 3. Exact penultimate-11 two-apex theorem, analytical proof

Let S={1,...,10,12}, h=1/14, and V,W arbitrary integers. For every prime p>101357226786816 the set S union {V,W} has no prime-grid witness exactly in the following cases:
- one residue is zero mod p;
- the unordered absolute centered residues are {11,13}.
In particular there are 2p+7 blocked ordered named residue pairs (2p-1 from zero stripes, 8 nonzero order/sign combinations). The cutoff is an explicit sufficient bound, NOT optimized. By CRT these probabilities multiply across distinct such primes.

### 3a. Physical two-tail continuous maximum
For positive u,v, the physical tuple S union {u,v} has maximum >h except for the unordered {11,13}, which has exactly h.

If neither tail is divisible by 11, take t=1/11. If one tail equals 11, we have the consecutive core {1,...,12} plus the other speed. Its [exact consecutive-apex maximum](https://github.com/eliottcassidy2000/each-problem/commit/2f401c0263fd4bc50db22548f5528ccba1bebbdb) exceeds h except at other speed 13 (duplicates are harmless).
If one speed is 11m, m>=2, and the other is not divisible by 11, use t=c/11+delta for c=5,7,8,2. The right Farey denominators for the consecutive 1..10 core are respectively 2,3,4,5; the core is strictly safe for sufficiently small delta>1/(154m) since each right radius is 3/(154 rho) and rho<3m. The additional 12 moves by at most 12delta, while its initial distance is >=2/11, so is strictly safe as well (delta near <=1/308). The 11m clock is strictly safe. For the last clock the four c phases are distinct points of an 11-grid translated by its common delta phase; a closed bad arc of length 1/7<2/11 contains at most two. At least one hence gives strict common safety.
If both clocks are multiples 11m,11n with m,n>=2, choose t=5/11+x/11, 0<x<3/28. The consecutive core is safe: the adjoining Farey denominators are 9 and 2, giving upper endpoint 13/28. The 12-clock remains safe since it starts at phase 5/11 and increases by at most 12*3/308. The two tail bad masses on x in (0,L), L=3/28, sum to at most 4h L+h(1-2h)(1/m+1/n)<=9/98<L. This uses the exact periodic primitive bound int_0^T 1_{||x||<=h} dx -2hT <=h(1-2h), maximal at the first edge h and its integer translates. Thus some interior x is strictly safe for both. All cases covered.

### 3b. Half-phase aliases disappear
For the doubled core 2S plus positive physical speeds u,v, the only no-strict-witness pair is {22,26}. If both even, divide all by two and use 3a. If exactly one is odd, solve the undoubled seed plus half the even speed first by the [one-tail maximum theorem](https://github.com/eliottcassidy2000/each-problem/commit/7404ce22b792479924fe866c508dd7c5f0c51786), giving >=1/13 (including ties/duplicates). At least one of the two lifts t=x/2,(x+1)/2 then has odd-clock distance >=1/4. If both are odd and one is not divisible by 11, choose a unit c mod11 such that that odd speed times c is not 0,±1 mod11. It is strictly safe on BOTH lifts t=c/22 and t+1/2; the other odd clock is safe on at least one lift. If both are odd divisible by 11, at t=1/22 both have half-integer phase while 2S has clearance >=1/11. No odd-phase pair is tight. This is an all-height argument, not a finite physical speed search.

### 3c. Finite reduction and explicit cutoff
The seed S is safe on [5/11,13/28], length ell0=3/308 (as in 3a, incl endpoints). If the prime grid is blocked, some one tail spoils >=A/2 of this interval's A numerators. For r=2, eta=5/14, J=2, g=1/42. For A>=31752 the lemma gives D=1 or 2 and bounded signed centered w=DV mod p with |w|<=12/(g ell0)=51744. (Exchange tails if needed.) If w=0, we are done. Otherwise the scaled core DS plus |w| has continuous maximum >=1/13: either D divides w and reduce by D, or D=2,w odd and choose one of the two lifted core peaks with distance >=1/4. Its max speed M1<=51744 gives a safe interval of length ell1=1/(182*51744). All numerators there must be spoiled by the other scaled tail. For p>=4/ell1 consecutive centered residues have constant difference, since each is in (-p/14,p/14), and their total span is <p/7. Thus the other centered phase has absolute value <4h/ell1=2690688=M2. If this is zero, done. If the continuous physical pair with DS and these two bounded tails has a strict witness, its gap is >=1/(28M2) by the rational-max argument, and rounding to the prime grid costs at most M2/(2p). For p>14 M2²=101357226786816 it retains strict safety. This cutoff also ensures the required A and p>=4/ell1. Thus only the pairs in 3a/3b can block. When D=2 and the centered residues are {22,26}, division by 2 mod p is legal, giving original phases {±11,±13}; the converse follows from the exact consecutive maximum. QED.

The prior two-agent results concern cores {1,...,11} (Ramanujan's sharp cutoff 2339) and {1,...,11,13} (Heraclitus's 25 shelf pairs) at the same clearance. The present core {1,...,10,12} has one physical tight pair and is closed analytically. The large sufficient p threshold can be sharpened by exact finite tests.

## 4. Independent replay
530,036 exact prime-grid phase counts across eight marked intervals tested the coarse short-carrier lemma; 74 reached the density threshold, including a true half-phase and a denominator-10 phase. 512 literal bad-count checks independently matched the floor-sum implementation. Another 1,200,009 phase counts tested the finer J bound on intervals meeting its hypothesis (three qualifying phases, all zero). For the physical tight pairs, 10,100 exact pair tests up to u,v=100, both D=1,2, used every candidate time a/(s+t) and matched precisely {11,13} and {22,26}. No finite physical speed cap is used by the analytical proof.

```js
function fs(n,m,a,b){let ans=0;while(true){if(a>=m){ans+=(n-1)*n*Math.floor(a/m)/2;a%=m}if(b>=m){ans+=n*Math.floor(b/m);b%=m}let y=a*n+b;if(y<m)return ans;n=Math.floor(y/m);b=y%m;[m,a]=[a,m]}}
function ct(n,p,v,start,C){let b=v*start%p;return n-(fs(n,p,v,b+p-C)-fs(n,p,v,b))}
const cases=[[10007,1000,421,2],[10007,1500,3077,3],[10007,4000,1821,4],[100003,16000,32321,5],[100003,80000,7199,6],[100003,800,11001,2],[100003,2000,41501,3],[100003,5000,20000,4]];
let checks=0,qual=0;
for(let [p,A,start,r] of cases){
 let en=7-r,ed=7*r,Q=Math.floor(en*A/(4*ed)),H=Math.ceil(4*ed/en)-1,T=Math.floor((p-1)/14);
 if(Q*en<8*ed)throw Error("Q");
 for(let v=0;v<p;v++){
  let bad=ct(A,p,v,start,T+1)+A-ct(A,p,v,start,p-T);
  if(r*bad>=A){qual++;let ok=false;for(let q=1;q<=H;q++){let z=q*v%p;if(Q*Math.min(z,p-z)<=p){ok=true;break}}if(!ok)throw Error("carrier")}
  checks++;
 }
 for(let i=0;i<64;i++){
  let v=(i*i*8191+17*i+314)%p,bad=0;for(let a=start;a<start+A;a++){let z=a*v%p;if(14*Math.min(z,p-z)<p)bad++}
  if(bad!==ct(A,p,v,start,T+1)+A-ct(A,p,v,start,p-T))throw Error("literal");
 }
}
if(checks!==530036||qual!==74)throw Error("census");
let fine=0;
for(let [p,A,start,r] of [[100003,40000,11111,2],[100003,40000,20000,3],[1000003,400000,100001,4]]){
 let en=7-r,ed=7*r,J=Math.floor(ed/en),gn=en*(J+1)-ed,gd=ed*(J+1),Q=Math.floor(gn*A/(3*gd)),T=Math.floor((p-1)/14);
 if(Q*gn<6*gd)throw Error("fine Q");
 for(let v=0;v<p;v++){let bad=ct(A,p,v,start,T+1)+A-ct(A,p,v,start,p-T);if(r*bad>=A){let ok=false;for(let q=1;q<=J;q++){let z=q*v%p;if(Q*Math.min(z,p-z)<=p){ok=true;break}}if(!ok)throw Error("fine carrier")}fine++}
}
if(fine!==1200009)throw Error("fine census");
for(let D of [1,2]){
 let seed=Array.from({length:10},(_,i)=>(i+1)*D).concat(12*D),tight=[];
 for(let u=1;u<=100;u++)for(let v=u;v<=100;v++){
  let S=[...new Set(seed.concat([u,v]))],hit=false,den=new Set();
  for(let i=0;i<S.length;i++)for(let j=i;j<S.length;j++)den.add(S[i]+S[j]);
  outer:for(let d of den)for(let a=1;a<=d/2;a++){let ok=true;for(let s of S){let z=s*a%d;if(14*Math.min(z,d-z)<=d){ok=false;break}}if(ok){hit=true;break outer}}
  if(!hit)tight.push([u,v]);
 }
 if(JSON.stringify(tight)!==JSON.stringify([[11*D,13*D]]))throw Error("physical census");
}
```

This supplies exact discrete prime-grid obstruction templates for the resonant branch of S46, not an unrestricted Lonely Runner resolution, nor a statement about all finite denominator certificates.
