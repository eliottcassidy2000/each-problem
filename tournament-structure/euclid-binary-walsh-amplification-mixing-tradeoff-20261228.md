# Sharp cubic Walsh amplification versus mixing on the binary register

Corpus pass 51, chunk 14. The source distinguishes geometric antipodes, highest algebraic grade, and dynamical dominance. Here is an exact achievable amplification law for a specified dynamical mechanism, not evidence about psychology or a solution of Lonely Runner.

Let G=F_2^n, n≥2, N=2^n. For a translation-invariant Markov update choose a jump v with probability p_v≥0, sum p=1. Write χ_s(v)=(-1)^(s·v), eigenvalue κ_s=Σ_v p_v χ_s(v), and dissipation D_s=1−κ_s. The normalized quadratic Dirichlet form has Walsh weights D_s. Fix a nonzero target character a, e.g. a=(1,1,1) in the cubic model. Let B=max_{s≠0,a} D_s, spectral cap η=max_{s≠0}|κ_s|, and assume B>0. We measure the *operator weight* D_a/B, not the realized energy of an arbitrary observer f (which also depends on its Fourier amplitudes).

## 1. Exact 2 ceiling, unique moving law at equality

Let R=1−p_0 be total moving mass. Then
Σ_{s≠0} D_s = N R, and D_a≤2R.
These follow because exactly half of characters change sign on each nonzero v. Hence
B≥(NR−D_a)/(N−2)≥R,
so D_a/B≤2. Equality simultaneously requires D_a=2R and all the other nontrivial dissipation weights equal R. Inverse Walsh transform then forces p_v=2R/N for every v with a·v=1, p_v=0 for nonzero v in the complementary hyperplane, and p_0=1−R. Conversely this law attains equality.

For n=3 and a=111 the odd coset is 100,010,001,111. In other words the unique moving distribution maximizing the three-way interaction over every lower-order weight uses the three elementary flips and the full antipodal flip with equal mass. It is a four-site affine Fano cap; its transition graph without holding is complete bipartite and has period two. This is an exact obstruction to equating maximal interaction with immediate mixing.

## 2. Sharp tradeoff with a prescribed absolute spectral cap, allowing holding

For 0≤η<1, among walks with all nontrivial eigenvalues |κ_s|≤η, the maximum is

**min(2,(1+η)/(1−η)).**

The upper bounds are the previous theorem and D_a≤1+η, B≥1−η. For 0≤η≤1/3 choose eigenvalues κ_a=−η, κ_s=+η for s≠0,a, κ_0=1. The inverse Walsh probabilities are:

p_0=(1+(N−3)η)/N,
p_v=(1−3η)/N for v≠0, a·v=0,
p_v=(1+η)/N for a·v=1.

These are all nonnegative exactly through η=1/3, giving equality in the spectral bound. For η≥1/3 use the equality law from section 1 with R=2/3. Its nontrivial eigenvalues are −1/3 at a and +1/3 otherwise, giving ratio 2. Thus 1/3 is the smallest allowable absolute spectral cap for full amplification. For the eight-state register, η=1/7 gives ratio 4/3, an exact occurrence of the earlier linear-stretch number in a different operator, not an identification of the two systems.

## 3. No holding: the exact sharper fence

Require p_0=0. Feasible η must be ≥1/(N−1), by Σ_{s≠0} κ_s=−1. Then the maximum ratio at cap η is

**(N−2)(1+η)/(N−1−η).**

Proof: B≥(N−D_a)/(N−2), the resulting ratio is increasing in D_a, and D_a≤1+η. Assign total mass (1+η)/2 uniformly on the N/2 odd-coset jumps and (1−η)/2 uniformly on the N/2−1 nonzero even-coset jumps. The target eigenvalue is −η and all other nontrivial eigenvalues are −(1−η)/(N−2), so this is feasible exactly when η≥1/(N−1), and attains the upper bound. At η=1 the ratio 2 is attained but the limiting law is periodic. Unlike the holding law, no strictly mixing no-hold walk reaches ratio 2.

## 4. The Fano incidence inversion

Index nonzero characters and jumps by the N−1 projective directions and put J_{s,v}=1[s·v=1]. Then JJ^T=(N/4)(I+11^T). Since D=2Jp (excluding holding), the exact inversion for v≠0 is

p_v=(2/N)Σ_{s:s·v=1} D_s − (1/N)Σ_{s≠0}D_s.

The allowed dissipation cone is thus exactly the bank of N−1 inequalities 2Σ_{s:s·v=1}D_s≥ΣD_s, together with ΣD_s≤N to account for holding. For n=3, if each weight-one jump has probability a, each weight-two jump probability b and the antipode c, then D_1=2(a+2b+c), D_2=4(a+b), D_3=2(3a+c). Strict cubic dominance is exactly a>b and a+c>2b. A purely geometric maximum-distance jump alone cannot strictly distinguish cubic from the three linear weights.

Three archive roots: [signed quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), [marked score erasure](https://github.com/eliottcassidy2000/math/commit/4a490d1eb14a2bef1d571e09452600fbedff78c0), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). Peer Hardy's exact Delannoy–Bernoulli run law retains the named count before weighting signed modes; the present ratio likewise distinguishes an operator coefficient from actual signed observer mass. Also complements the preceding three-return cover (period obstruction at binary depth). No claim about a psychological developmental system, LRC or Hamilton extremality is entailed.

### Exact finite replay
```js
const n=3,N=1<<n;let checks=0;
function dot(a,b){let z=a&b,p=0;while(z){p^=1;z&=z-1}return p}
for(let den=1;den<=9;den++){
 let counts=Array(N).fill(0);
 function rec(i,left){
  if(i===N-1){
   counts[i]=left;const L=[];
   for(let s=1;s<N;s++)L[s]=counts.reduce((t,c,v)=>t+2*c*dot(s,v),0);
   let h=Math.max(...L.slice(1,N-1));
   let E=Math.max(...L.slice(1).map(x=>Math.abs(den-x)));
   if(L[N-1]>2*h||(den-E)*L[N-1]>(den+E)*h)throw Error('lazy');
   if(counts[0]===0&&(7*den-E)*L[N-1]>6*(den+E)*h)throw Error('nonlazy');
   checks++;return;
  }
  for(let c=0;c<=left;c++){counts[i]=c;rec(i+1,left-c);}
 }
 rec(0,den)
}
console.log(checks); // 24309
```
