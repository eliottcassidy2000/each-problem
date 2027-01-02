# S86: exact shifted-grid discrepancy variance and flatness certificate

Actual [S86 checkpoint](https://github.com/eliottcassidy2000/math/commit/f773d45acf75e6756f5f90c0f844478676e3553c), [WitnessAttainmentBridge](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lean/TournamentH7/TournamentH7/LRCWitnessAttainmentBridge.lean) and PartA module read. The source's nearest-distance and compactness glue is valid. The finite sampling budget admits the following exact refinement.

For a finite union G of disjoint half-open intervals [a_i,b_i) in the unit circle (split at 0 if needed), write N_M(theta)=# {j=0,...,M-1 : (j+theta)/M in G} for 0<=theta<1. Give each start endpoint charge -1 and end +1. For integer M>=1,

    N_M(theta) = M mu(G) + sum_z epsilon_z {theta-M z}.

Indeed the count per interval is ceil(Mb_i-theta)-ceil(Ma_i-theta). This identity is exact, including grid-boundary conventions. Its mean over theta is M mu(G); the elementary |N_M-M mu(G)|<=#intervals follows, but the signed marked phases contain much more.

With B2(u)=u^2-u+1/6 for 0<=u<1,

    Var_theta(N_M) = (1/2) sum_{z,z'} epsilon_z epsilon_z' B2({M(z-z')}).

Proof: the covariance of two uniform shifted centered fractional parts is (1/2) B2 of the shift difference. Integrating the two affine pieces separated by the fractional-part break gives that identity directly. The sum of endpoint charges is zero. Equivalently the variance is the nonnegative Fourier energy of the signed endpoint measure after the map z->Mz mod1, divided modewise by 4pi^2 l^2.

Most importantly, this variance vanishes iff at each phase u mod1 the number of start endpoints with M a_i=u equals the number of end endpoints with M b_i=u. The forward direction follows because a zero-variance step function is a.e. constant, hence every net jump vanishes; the reverse is immediate from the exact identity. Thus perfect sampling flatness is a *marked congruence cancellation*, not a condition on the number of arcs or the total mass. For rational endpoints with denominator dividing Q, the error law and variance are exactly periodic in M modulo Q; perfect flatness implies M mu(G) is an integer. At nonflat phases an exact maximizer and minimizer over all theta require just one representative between consecutive marked endpoint phase residues. No claim that an arbitrary shifted witness grid is already an actual physical fast-clock witness; that separate lifting step is quantified in S82/S85b.

### Exact replay

All 4,094 nonempty proper unions of the twelve twelfth-cells, all M=1..20: 81,880 tests, 356,696 phase pieces; zero mismatches in mean, variance, and flatness. 7,992 flat cases. Work entirely in integers: for denominator D, twice D^2 times variance is sum epsilon_i epsilon_j[(r_i-r_j mod D)^2-D(r_i-r_j mod D)], since the constant term cancels. Exact count moments are obtained on the partition of theta by endpoint residues.

```js

const D=12;let ncases=0,comp=0,bad=0,zero=0;
for(let mask=1;mask<(1<<D)-1;mask++){let arcs=[],run=-1;for(let j=0;j<=D;j++){let on=j<D&&(mask>>j&1);if(on&&run<0)run=j;else if(!on&&run>=0){arcs.push([run,j]);run=-1}}
let len=arcs.reduce((s,[a,b])=>s+b-a,0);
for(let M=1;M<=20;M++){let marks=arcs.flatMap(([a,b])=>[[M*a%D,-1],[M*b%D,1]]),cuts=[...new Set([0,D,...marks.map(z=>z[0])])].sort((a,b)=>a-b);let first=0,second=0;
for(let j=1;j<cuts.length;j++){let x=cuts[j]+cuts[j-1],w=cuts[j]-cuts[j-1];let N=arcs.reduce((n,[a,b])=>n+Math.ceil((2*M*b-x)/(2*D))-Math.ceil((2*M*a-x)/(2*D)),0);first+=w*N;second+=w*N*N}
let varScaled=D*second-first*first, bern=0;for(let [a,s] of marks)for(let [b,t] of marks){let r=(a-b+D)%D;bern+=s*t*(r*r-r*D)}
let net=new Map;for(let [a,s] of marks)net.set(a,(net.get(a)||0)+s);let flat=[...net.values()].every(x=>!x);
if(first!==M*len||2*varScaled!==bern||flat!==(varScaled===0))bad++;if(flat)zero++;ncases++;comp+=cuts.length-1;}}
let res={ncases,comp,bad,zero};console.log(res);
```

Three archive lenses: [loose/tight gap and Riesz observer](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L21017-L21025), [heptagonal spectral dictionary](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L41387-L41395), [Fejér and overlap concentration](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L65823-L65831). This is a precise finite sampler theorem, not a universal lonely-runner theorem.
