# S376: exact recursive Farey cell and physical endpoint transport

Transfer codex:2026-05-31:S376. The [session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59859-L59868), [full atlas](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lonely_runner_recursive_metrics_s376.out), and [reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lonely-runner-recursive-metrics-s376.md) distinguish arrangement complexity, residue geometry, and endpoint defect. We resolve the exact arrangement and initial endpoint counts for every n, then construct an exact marked refinement and explain why literal physical endpoint overlap cannot be the transfer between consecutive n. This is not an unrestricted LRC proof.

## 1. Arrangement complexity is exactly a totient summatory function

For n>=2, alpha is partitioned by a/(ni) for i=1,...,n−1. The vector of interest is floor(n frac(i alpha)), i=1,...,n−1. Put beta=n alpha=j+x, 0<=j<n, 0<=x<1. The breakpoints in x are exactly all reduced fractions of denominators at most n−1 (the Farey sequence F_(n−1)), and the bin in coordinate i is
`(ij + floor(i x)) mod n`.
Different j give distinct first-coordinate bins. Within fixed j, if two interior x yield the same complete pattern, each difference of the integer floors lies in [0,i] with i<n, so equality modulo n forces equality of every floor. No actual breakpoint could lie between them. Thus different physical open cells never collapse under the full pattern, and

`C(n)= n Phi(n−1), Phi(m)=sum_(e=1)^m phi(e)`.

In particular the exact jump is C(n+1)−C(n)=Phi(n−1)+(n+1)phi(n). The source's 812,960,1152,1360,1728 all follow, including the 17→18 jump 368.

## 2. The physical endpoint set has exactly n(n−1)−phi(n) sites

Initial segment speeds are 1,...,n−1; every named endpoint (i,k,sign) is t=(nk±1)/(ni) mod1, k in [0,i−1]. There are n(n−1) signed endpoint occurrences. Every reduced physical denominator is a multiple of n: t=b/(ne), e<=n−1, gcd(b,ne)=1, because numerator nk±1 is coprime to n before reduction.

For any endpoint with denominator ne, all speeds owning it are i=e g where 1<=g<=floor((n−1)/e) and g b≡±1 mod n. The two possible g residues are complementary units g and n−g. If e>=2, the upper bound is strictly below n/2, so at most one signed endpoint owns it. If e=1, every unit b gives both signs at exactly the two complementary speeds, which are both in [1,n−1]. For n=2 those two sign-labeled occurrences coincide at the same speed; the multiplicity statement remains true. No other collisions occur.

So every endpoint has multiplicity one except exactly phi(n) unit endpoints of denominator n, which have multiplicity two. Consequently the source's E0 metric is exactly
`E0(n)=n(n−1)−phi(n)`.
An alternative arithmetic check uses K_n(J), the set of signed unit inverse residues ±g^{-1} mod n for 1<=g<=J (gcd(g,n)=1). At denominator ne the count is |K_n(floor((n−1)/e))| phi(ne)/phi(n). Summing gives the same closed form: for e>=2 there is no sign overlap; the multiplicative convolution (phi(ne)/phi(n))*1_{g coprime n}=id, as seen separately at primes dividing n and primes not dividing n.

A particularly sharp negative transfer: **the literal physical endpoint sets at n and n+1 are disjoint**. Any common reduced denominator would have to be a multiple of n(n+1) but the first set has maximum n(n−1). This is why a literal common-site correspondence cannot be the recursive endpoint map.

## 3. The correct marked micro-staircase refinement

In the rescaled fractional coordinate x=frac(n alpha), pass from F_(n−1) to F_n. Adjacent Farey endpoints a/b<c/d have bc−ad=1 and b+d>=n. The old open interval splits iff b+d=n, in which case the unique new rational is the mediant (a+c)/n. Hence phi(n) parents split into two and all other parents have one child. A child chooses its exact floor-word for i<n+1; it preserves the old prefix before reducing modulo its new size. The sheet index j must be retained separately, not inferred from the old scalar count. Under the explicit affine rescale with shared beta, the first n sheets each have that refinement and the new sheet j=n has no parent.

The split interval has length 1/(bd). Its left and right subintervals have lengths 1/(bn),1/(dn), so its conditional child probabilities are d/n and b/n. Each unit b of n corresponds to one ordered denominator pair (b,n−b); the determinant condition uniquely fixes a,c. Thus the fraction of phase mass requiring a binary split decision under uniform x is
`P_split(n)=sum_(1<=b<n,gcd(b,n)=1) 1/[b(n−b)] = (2/n) sum_(b<n,gcd(b,n)=1) 1/b`.
The exact conditional entropy of the child inside its old cell, in bits, is
`sum_(b<n,gcd(b,n)=1) h_2(b/n)/[b(n−b)]`.
Here h_2 is binary entropy. This is a genuine all-order reading budget: the worst extra named comparison is one bit, and the expected number under uniform x when asking only on split cells is P_split. It does not say the physical runner constraint at n descends to n+1.

A larger jump to F_(m−1), m>n, also has a literal refinement: for an old adjacent pair a/b,c/d, all new fractions in its interior are uniquely (r a+s c)/(r b+s d), r,s positive coprime and r b+s d<=m−1. The determinant-one matrix of adjacent fractions supplies the inverse. Its child count is one plus the number of such lattice points. This gives a precise recursive Farey/Ferrers triangular-board update.

## 4. Endpoint multiplicities over a common rescaled seam

At reduced base x=a/e (0<=a<e, gcd(a,e)=1, including 0/1), a lift in sheet j has t=(e j+a)/(ne). Let d=gcd(e,n), J=floor((n−1)/e), K=K_n(J) as in section 2. That lift is an actual endpoint iff e j+a mod n lies in K, since this automatically makes b=e j+a a unit modulo n. The affine congruence e j+a=u mod n has d solutions iff u≡a mod d. Therefore its exact endpoint occupancy is
`d * #{u in K: u≡a mod d}`.
If e is coprime n the occupancy is |K| independently of a; otherwise a named congruence mark survives. This is the endpoint transport profile on a common named x seam, in contrast to nonexistent common physical t. It counts each site only once; endpoint sign multiplicities at e=1 remain two. The identity for all n=2..80 was checked for every reduced base seam (51,891 exact cases).

## 5. Exact checks

n | C(n) | E0(n) | split parents | split phase mass | entropy (bits)
---|---|---|---|---|---
14 | 812 | 176 | 6 | 1666/6435 | 0.144333
15 | 960 | 202 | 8 | 1205/4004 | 0.167686
17 | 1360 | 256 | 16 | 143327/360360 | 0.250621
18 | 1728 | 300 | 6 | 14838/85085 | 0.087686
57 | 54948 | 3156 | 36 | 18915475171653081657/160087094273916009200 | 0.052493
80 | 154720 | 6288 | 32 | 1227341666114105016969416902880/20271162034246239319764232691019 | 0.023725
100 | 300400 | 9860 | 40 | 2188456119642070057959340924894250200/43575234518570298227833630584570189723 | 0.018981

Literal endpoint enumeration checks through n=100 verify multiplicity 1 or 2, exactly phi(n) double sites; all Farey split counts and exact harmonic probabilities are verified. Entropy values above are floating approximations to the displayed exact analytic expression, not proof of the counting identities.

```javascript
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function bg(a,b){while(b)[a,b]=[b,a%b];return a}
function phi(n){return Array.from({length:n},(_,i)=>i+1).filter(i=>gcd(i,n)===1).length}
for(let n=2;n<=100;n++){
 let P=new Map;
 for(let i=1;i<n;i++)for(let k=0;k<i;k++)for(let s of [-1,1]){
  let a=(n*k+s+n*i)%(n*i),b=n*i,g=gcd(a,b),key=`${a/g}/${b/g}`;
  P.set(key,(P.get(key)||0)+1)
 }
 if(P.size!==n*(n-1)-phi(n)||[...P].filter(([k,c])=>c===2).length!==phi(n)||[...P.values()].some(c=>c>2))throw Error("endpoint");
 let F=[];for(let b=1;b<n;b++)for(let a=0;a<=b;a++)if(gcd(a,b)===1)F.push([a,b]);F.sort((x,y)=>x[0]*y[1]-y[0]*x[1]);
 let Q=0,NN=0n,DD=1n;for(let i=0;i<F.length-1;i++){
  let [a,b]=F[i],[c,d]=F[i+1];if(b*c-a*d!==1||b+d<n)throw Error("farey");
  if(b+d===n){Q++;let D=BigInt(b*d);NN=NN*D+DD;DD*=D;let q=bg(NN,DD);NN/=q;DD/=q}
 }
 if(Q!==phi(n))throw Error("splits");
 let nn=0n,dd=1n;for(let b=1;b<n;b++)if(gcd(n,b)===1){let D=BigInt(n*b);nn=nn*D+2n*dd;dd*=D;let g=bg(nn,dd);nn/=g;dd/=g}
 if(NN*dd!==nn*DD)throw Error("mass");
}
function inv(a,n){for(let x=1;x<n;x++)if(a*x%n===1)return x;throw Error("inv")}
let checks=0;
for(let n=2;n<=80;n++){
 let E=0;
 for(let e=1;e<n;e++)for(let a=0;a<e;a++)if(gcd(a,e)===1){
  let K=new Set,J=Math.floor((n-1)/e);
  for(let g=1;g<=J;g++)if(gcd(g,n)===1){let u=inv(g,n);K.add(u);K.add((n-u)%n)}
  let d=gcd(n,e),pred=d*[...K].filter(u=>(u-a)%d===0).length,actual=0;
  for(let j=0;j<n;j++){
   let b=e*j+a;if(gcd(b,n)!==1)continue;let ok=false;
   for(let g=1;g<=J;g++)if([1,n-1].includes(g*b%n))ok=true;
   if(ok)actual++
  }if(pred!==actual)throw Error("marked profile");checks++;E+=pred
 }if(E!==n*(n-1)-phi(n))throw Error("sum")
}
if(checks!==51891)throw Error("count");console.log("PASS",checks)
```

## Connections

The [rooted-size-change atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) explains why retaining the sheet is necessary. Three underused archive lenses: [Cayley geometric means versus arithmetic addition](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/geometric_proofs_s112.out) demonstrates that the rescaled frame matters, [arithmetic entropy of continued fractions](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/arithmetic_entropy_across_the_repo_boxeph_S218.py) preserves the actual successive denominator rather than a mean ratio, and [golden seam cached states](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/golden_colors_quintic_euler_20261203/README.md) distinguishes address from physical moment. The peer's [all-height free-rider theorem](https://github.com/eliottcassidy2000/each-problem/commit/5ad22aedc23f62ccde3a47a985f9ca52f4c0992c) likewise insists on actual peak occupancy and detuned speed, not merely a count of denominator cells. The remaining hard question is how to lift physical protection constraints, not how to count arrangement cells.
