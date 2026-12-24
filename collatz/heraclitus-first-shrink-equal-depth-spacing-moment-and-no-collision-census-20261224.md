# Equal-depth first-shrink pairs: dyadic spacing, small overlap budget, and 30-step no-collision census

The recent [Palm localization](https://github.com/eliottcassidy2000/math/blob/ff29da739f5eb9695ceb2d2855fb236645dd0dfc/research/ramanujan-collatz-first-shrink-palm-local-overlap-exponential-tail.md) isolates equal-length partners C_b=C_a+k3^J. Use the [marked ladder intercept law](https://github.com/eliottcassidy2000/each-problem/commit/795f68b7a32bba22b082c12f4d10a84b95d24cf1) and the same actual target, not independent cylinders. Here we give an exact parity obstruction, a certified second-moment pair budget, and a strong finite census.

## 1. First shrink forces endpoint spacing

A reversed first-shrink word of length h and J odds, total reverse shrink S_h in [R,1.5R), corresponds to a forward word read from the physical ancestor. For every nonempty forward prefix of length i≤h with odd count J_i,

    F_i=3^(J_i)/2^i > S_h/R ≥1.

Indeed S_h/F_i is the earlier reverse prefix shrink, strictly below R (including the empty prefix when i=h). Therefore, when h≥2, the first two forward symbols must both be odd: the possible mixed products are 3/4 and the even-even product 1/4. Accordingly every such actual ancestor is 3 mod4. If h≥3 and S_h/R≥9/8, the first three symbols must all be odd, since OOE has product 9/8 and is then excluded by strictness. Its ancestor is 7 mod8.

At fixed h, the odd count J is unique among first hits, since the overshoot factor is less than 3. If two distinct certificates are legal for the same target y at that depth, their endpoints differ by a nonzero integer k, because C_a and C_b agree mod3^J. Choose a sufficiently large positive representative y in the common class to realize both ordinary trajectories. The previous observation shows 4|k, and even 8|k in the high-overshoot case. Their normalized affine intercepts A_a=C_a/3^J and A_b=C_b/3^J differ by the same absolute |k|.

A lower bound on every A follows from its forward form A=(1/2) sum_{i odd} F_i^-1. At the j-th odd move the elapsed i≥j and so its contribution is ≥(1/2)(2/3)^j. Hence A≥1−(2/3)^J. In particular a pair at equal depth requires its larger A≥5−(2/3)^J, or ≥9−(2/3)^J in the high-overshoot case. Any cap M<5 has eventually at most one legal certificate per actual depth. This does not state equal-depth uniqueness without a cap.

## 2. Certified uncapped same-depth overlap bound

Charge every unordered same-depth compatible pair to its larger-A word. The number of smaller companions for that word is at most floor((A−A_min)/4), A_min=1−(2/3)^J, and this is ≤(A−A_min)^2/16 (zero if the argument is below 1). Summing conditional on each legal cylinder, the expected number of unordered equal-depth pairs divided by E N_R is at most E_count[(A−A_min)^2]/16. As R→∞, J→∞ uniformly because 3^J≥R2^h. Peer uniform exponential tightness and marked renewal convergence imply the limiting upper bound E_count[(A−1)^2]/16.

Here we independently certify this quantity is **<.035**. For one strict ascending ladder word let H its log height, B its normalized intercept and t=exp(−H). Put Z for the stationary past intercept with Z independent of a fresh block. Then

    E Z=E B/(1−E t),
    E Z²=(E B²+2 E(Bt) E Z)/(1−E t²).

Under count-weighting the terminal mark has tilt q=1−t², independent of Z, and A=B+tZ. Hence

    E_count A=(E(qB)+E(qt)EZ)/E q,
    E_count A²=[E(qB²)+2E(qBt)EZ+E(qt²)EZ²]/E q.

The exact integer recurrence retains m=4^h P, v=4^h E[B indicator] as in the marked ladder proof, and a third register w=4^h3^j E[B² indicator]. On even continuation m+=m, v+=2v, w+=4w; on odd continuation into odd count j+1, m+=3m, v+=2v+m, w+=4w+3^j(4v+m). Absorb at 3^j>2^h. Evaluate each absorbing contribution to the eleven moments as rational numbers (t=2^h/3^j); floor each on a 10^-12 grid. At K=1024, 378 absorbing rows; the floor error per statistic is less than 378·10^-12.

For the omitted tail use the peer's P(N>n)≤.97^n and B≤N/2. The bound E[N² 1_{N>K}]/4≤(1/4) sum_{n>K} n² .97^(n−1) <10^-6 is certified below. It bounds the omitted tails of every statistic; thus add 1,001,000 grid units to each lower sum to obtain an upper bound. Exact rational comparisons give

    1.6185 < E Z < 1.6186,
    E Z² < 2.9944,
    E_count A > 1.5238,
    E_count A² < 2.6025.

Thus E_count[(A−1)^2]<.5549 and .5549/16<.035. In particular even without assuming global equal-depth uniqueness, asymptotic expected same-depth unordered overlap is less than 3.5% of the expected certificate count. This is an upper budget on one component of the Palm correction, not an existence constant estimate by itself. The high-overshoot 8-spacing would improve it further with split moments.

## 3. Exact finite check: no collisions through depth 30

Enumerate every forward word whose every prefix multiplier is strictly greater than one, no R or intercept cap. For fixed h key each word by (J,C mod3^J), the exact same-depth cylinder identifier. All keys are distinct through h=30. Total across the thirty levels: 26,708,605 strict-record words, including 12,771,274 at h=30. (A first-shrink word is a member of this bank by step 1.) Thus the observed same-depth uniqueness is stronger than the bounded-intercept result but not proved all-order; it is a concrete conjecture in the strict-record language. If it holds globally, the Palm overlap correction consists exclusively of cross-depth pairs.

### Replay: finite double-cylinder census
```js
function run(H){const q=Array.from({length:H+1},(_,i)=>3**i),p=Array.from({length:H+1},(_,i)=>2**i),keys=[];let B=q[H],bad=null;function dfs(h,j,C,w){if(h===H){if(!Number.isSafeInteger(C)||!Number.isSafeInteger(j*B+C%q[j]))throw Error("unsafe");keys.push(j*B+C%q[j]);return}if(q[j]>p[h+1])dfs(h+1,j,C,w*2);if(q[j+1]>p[h+1])dfs(h+1,j+1,3*C+p[h],2*w+1)}dfs(0,0,0,0);keys.sort((a,b)=>a-b);let pairs=0;for(let i=1;i<keys.length;i++)if(keys[i]===keys[i-1]){pairs++;bad=keys[i];break}let hits=[];if(bad!==null){function find(h,j,C,w){if(h===H){if(j*B+C%q[j]===bad)hits.push({h,j,C,w,offset:C/q[j]});return}if(q[j]>p[h+1])find(h+1,j,C,w*2);if(q[j+1]>p[h+1])find(h+1,j+1,3*C+p[h],2*w+1)}find(0,0,0,0)}return {H,count:keys.length,pairs,hits}}
let total=0;for(let H=1;H<=30;H++){let x=run(H);if(x.pairs)throw Error("collision");total+=x.count;console.log(H,x.count)}if(total!==26708605)throw Error("count");console.log(total)
```

All numerical keys are safe integers for H≤30 (3^30*30<2^53), with explicit checks. The DFS only retains prefixes satisfying exact integer comparison of powers.

### Replay: certified second-moment overlap
```js
const K=1024,S=10n**12n;let m=[1n],v=[0n],w=[0n],p3=[1n],p2=1n,n=0,acc=Array(11).fill(0n);for(let i=1;i<=K;i++)p3[i]=3n*p3[i-1];
function add(k,num,den){acc[k]+=S*num/den}
for(let h=1;h<=K;h++){p2*=2n;let mm=Array(h+1).fill(0n),vv=mm.slice(),ww=mm.slice();for(let j=0;j<m.length;j++){if(m[j]===0n)continue;mm[j]+=m[j];vv[j]+=2n*v[j];ww[j]+=4n*w[j];mm[j+1]+=3n*m[j];vv[j+1]+=2n*v[j]+m[j];ww[j+1]+=4n*w[j]+p3[j]*(4n*v[j]+m[j])}
let p4=p2*p2;for(let j=0;j<=h;j++)if(mm[j]&&p3[j]>p2){n++;let z=p3[j],z2=z*z,qq=z2-p4;add(0,vv[j],p4);add(1,ww[j],p4*z);add(2,mm[j]*p2,p4*z);add(3,mm[j],z2);add(4,vv[j]*p2,p4*z);add(5,mm[j]*qq,p4*z2);add(6,vv[j]*qq,p4*z2);add(7,ww[j]*qq,p4*z2*z);add(8,vv[j]*qq*p2,p4*z2*z);add(9,mm[j]*qq,z2*z2);add(10,mm[j]*qq*p2,p4*z2*z);mm[j]=vv[j]=ww[j]=0n}m=mm;v=vv;w=ww}
let t=97n**BigInt(K),d=100n**BigInt(K),J=BigInt(K+1),num=t*(J*J*100n*9n+2n*J*97n*100n*3n+97n*197n*100n),den=d*4n*27n;if(num*1000000n>=den)throw Error("tail");
const l=acc,u=l.map(x=>x+1001000n);
if(n!==378)throw Error("rows");
if(!(10000n*l[0]>=16185n*(S-l[2])&&10000n*u[0]<=16186n*(S-u[2])&&10000n*u[1]+2n*u[4]*16186n<=29944n*(S-u[3])&&10000n*l[6]+l[10]*16185n>=15238n*u[5]&&10000n*u[7]+2n*u[8]*16186n+u[9]*29944n<=26025n*l[5]))throw Error("moment interval");
console.log({n,acc:acc.map(String),tailBound:"<1e-6"});
```

Three archive lenses: [fastest odd-wall reset](https://github.com/eliottcassidy2000/math/commit/2383933dc96980660862065ae39f31115baf245a) isolates consecutive dyadic possibilities before a real first meeting; [Pascal interactions and all-order carry gates](https://github.com/eliottcassidy2000/math/commit/36e0580c51c699026a2b50f3c2b873efce48ee90) require named runs before their residues are combined; [mod-five wall after six marked gaps](https://github.com/eliottcassidy2000/math/commit/663085370e15e2ecd5ce0288e44f17169a6a2284) demonstrates a sharp extension fence on a prefix, not on every family. Their parallel here is that the first-shrink constraint survives reversal as a literal prefix test. No ordinary Collatz convergence theorem.
