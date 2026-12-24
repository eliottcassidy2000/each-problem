# Square matrix Burnside: exact first nontrivial symbol shell and two archived prefix audits

Transfer 415/5413, pinned index151 [Opus March S51](https://github.com/eliottcassidy2000/math/commit/df9f69a7a0b1ba69a35168d840dea11aac29e729). Two actually modified files are `b_A242095_k7_omp.txt` and `b_kary9_omp.txt`. They count *different group actions*. The first is row, column AND symbol relabeling, [A242095](https://oeis.org/A242095) column 7; the second is row and column permuting with fixed symbol names, [A246115](https://oeis.org/A246115). The archived [parallel A242095 program](https://github.com/eliottcassidy2000/math/blob/2d0e3384419d0bd0b5cc9ea14fcdac7411b2cd2c/04-computation/a242095_omp.c) implements the classical triple Burnside sum. New here: exact dominant nonidentity-color shell, its alphabet-size threshold, a remainder bound, and independent partial verification of the large archived terms.

## Orbit formula

Let C_k(n) count k-colored n×n matrices modulo row and column permutations, and U_k(n) additionally modulo permutations of colors. For row cycles a_i and column cycles b_j, a rectangle of these cycles has gcd(a_i,b_j) orbits of length lcm(a_i,b_j). Under a color permutation τ an orbit of length ℓ gives f_τ(ℓ)=#fixed colors of τ^ℓ choices, since its initial color determines all other colors. Thus the fixed-matrix count for the triple is
    F(π,σ,τ)=Π_{i,j} f_τ(lcm(a_i,b_j))^gcd(a_i,b_j).
The weighted class sum divided by (n!)² k! gives U; retaining τ=id and dividing by (n!)² gives C. In particular
    k!U−C = (1/(n!)²) Σ_{π,σ,τ≠id} F(π,σ,τ).
This last expression is nonnegative and remembers the actual color symmetry, unlike an unconditional division by k!.

## Sharp maximum of the individual terms with nonidentity color

Write I_n for the number of involutions on n labels (including identity), J_n for fixed-point-free involutions (zero at odd n), B_n=n J_{n−1} for one-fixed-point involutions at odd n.

**Theorem (all n≥1):**
|alphabet size|maximum nonidentity-color fixed term|number of maximizing triples|
|--|--|--|
|k≥5|(k−2)^(n²)|binom(k,2)|
|k=4|2^(n²)|6 I_n²+3(2 I_n J_n−J_n²)|
|k=3,n even|3^(n²/2)|3(2 I_n J_n−J_n²)|
|k=3,n odd|3^((n²−1)/2)|3 B_n²|
|k=2,n even|2^(n²/2)|2 I_n J_n−J_n²|
|k=2,n odd|0| (n!)² (all the nonidentity-color terms)|

Proof. For a nonidentity color permutation, f(1)≤k−2 and f(ℓ)≤k. When k≥5, k<(k−2)^2, so on every orbit of length≥2 the best count is strictly below (k−2)^ℓ. Equality of products forces all cell orbits length1 (both site permutations identity) and color transposition. For k=4 equality of the two bounds occurs exactly at ℓ=2. For a transposition, singleton cells each give two choices and 2-orbits four; equality iff both site permutations are involutions. There are six such color transpositions. A double transposition has no fixed colors, so equality iff all cell orbits length2: both involutions, at least one fixed-point free. There are three such color permutations and 2I_n J_n−J_n² such ordered pairs. Other color types do not attain equality. 

For k=3 the transposition gives per-site rate sqrt(3) on length2, strictly beats every other orbit rate, and length1 gives one choice. At odd n², at least one cell orbit has odd length, losing at least one site from the length2 rate. To attain floor(n²/2) all other cells must have length2, and the lone singleton requires each site permutation to be an involution with exactly one fixed point. At even n all cell orbits length2 requires at least one fixed-point-free involution. A 3-cycle color permutation gives only length-multiple-of-three orbits and cannot tie for n≥2 (n=1 contributes zero). For k=2 the color swap has choices only on even orbit lengths; when n odd at least one odd orbit forces zero, when n even the maximum is attained exactly by all length2 cell orbits. This proves the table. Exact weighted type census for n=1..7, k=2..7 verifies all 42 maxima and multiplicities (including small n). At n6 maximizing counts for k=2..7 are 2055,6165,40821,10,15,21.

## Two asymptotic scales, one sharp alphabet threshold

For fixed k≥5 put θ=√k/(k−2)<1. If π moves r rows and σ moves s columns, the number of nonfixed cells is M=n(r+s)−rs. On every nonsingleton orbit of length ℓ, f(ℓ)≤ k≤(k−2)^ℓ θ^ℓ. Hence F≤(k−2)^(n²) θ^M. Number of pairs with supports r,s is ≤n^(r+s); neither r nor s equals 1. For D=r+s=2 the total contribution is O(n²θ^(2n)); for 3≤D≤n, M≥3nD/4, so the terms sum to O(n³θ^(9n/4)) and are absorbed. For n<D≤2n, M≥3n²/4 and (n!)² permutations cost only exp(O(n log n)), again negligible. Non-transposition color types with identity site permutations have at most k−3 fixed colors. Consequently

    k!U_k(n)−C_k(n) =
      binom(k,2)(k−2)^(n²)/(n!)² · [1+O_k(n² θ^(2n))].

This is a *quadratic-exponential* symbol-erasure correction, much smaller than the ordinary row/column correction. At k=4 the leading color-shell uniqueness really fails: exponentially many involution pairs tie. At k=3 the site involutions dominate instead of the identity. No all-order asymptotic for k=3,4 asserted here.

For comparison with the ordinary row/column Burnside identity, let d_r=n−#row cycles, d_s=n−#column cycles. The number E of cell orbits satisfies E≤(n−d_r)(n−d_s)+d_r d_s, because gcd(a,b)−1≤(a−1)(b−1); also E≤n min(n−d_r,n−d_s). So the orbit loss is ≥max(nD−D²/2,nD/2) for D=d_r+d_s. The number of permutations with defect d is at most binom(n,2)^d, by writing each as d transpositions. For D≥3 up to n/2, successive lower deficit bounds grow at least n/2; at D≥n/2 the bound n²/4 beats (n!)². Explicitly count D=1 and 2 to get, for fixed k≥2,

    C_k(n) = k^(n²)/(n!)² × [
      1+2 binom(n,2) k^(−n)
      +(4 binom(n,3)+6 binom(n,4)) k^(−2n)
      +binom(n,2)^2 k^(−2n+2)
      +O_k(n^6 k^(−3n))].

The last displayed correction is one transposition in each direction, with 2n−2 lost cell orbits, not two independent n-loss charges. For fixed k≥5 the same expansion holds for k!U, with the separately proved smaller color correction. These bounds use actual orbit costs, not an unqualified claim that finite identity dominance implies exact divisibility.

## Archived numeric audit

Retain cycle types with total moved rows plus columns ≤R. For translation to fixed colors use only τ=id; for the unlabeled color model, enumerate all color partitions. For the omitted types M=n(r+s)−rs cells move, each on orbit length≥2, so the fixed term is at most k^(floor((n²+(n−r)(n−s))/2)). Bound the number of such row/column permutations by n!/(n−r)! and n!/(n−s)!, respectively. Multiply by k! for the unrestricted color types, then divide by full group order; this gives exact integer bounds around the retained partial sum.

At R=24, 13081 unordered row/column type pairs retained (individual off-diagonal pairs weighted twice):
- a(40,7) of A242095, 1253 decimal digits: **314 leading digits** independently certified, in agreement with the archived term.
- a(44,9) of A246115, 1739 decimal digits: **410 leading digits** independently certified, in agreement with the archived term.

Using the color-quotient model on the k=9 file disagrees even at leading scale (as expected, a different group). For R=4,8,12,16,20,24 the first certificate grows 69,124,177,226,272,314 and the second 93,164,231,295,354,410 common decimal digits. No assertion that the unevaluated middle/tail is verified.

```js
const fac=[1n]; for(let i=1;i<=60;i++)fac[i]=fac[i-1]*BigInt(i);
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
function* parts(n,min=1){if(n===0){yield [];return;}for(let j=min;j<=n;j++)for(let t of parts(n-j,j))yield [j,...t];}
function profile(n,L){let z=1n,M=new Map;for(let x of L){z*=BigInt(x);M.set(x,(M.get(x)||0)+1);}for(let v of M.values())z*=fac[v];return {M:[...M],cnt:fac[n]/z};}
function bank(n,R){let B=[];for(let r=0;r<=Math.min(n,R);r++)for(let L of parts(r,2)){let a=profile(n,Array(n-r).fill(1).concat(L));B.push({...a,r});}return B;}
function calc(n,k,R){let colors=[...parts(k)].map(L=>profile(k,L)),rows=bank(n,R),powcache=new Map();function pow(b,e){if(e===0)return 1n;if(b===0)return 0n;let key=b+','+e;if(!powcache.has(key))powcache.set(key,BigInt(b)**BigInt(e));return powcache.get(key);}let cc=colors.map(c=>{let f=new Map();return {...c,fix:l=>{if(!f.has(l))f.set(l,c.M.reduce((s,[d,m])=>s+(l%d===0?d*m:0),0));return f.get(l)}}});
let sum=0n,pairs=0;for(let i=0;i<rows.length;i++){let x=rows[i];for(let j=i;j<rows.length;j++){let y=rows[j];if(x.r+y.r>R)break;let orbits=new Map;for(let [a,m] of x.M)for(let [b,l] of y.M){let d=gcd(a,b),c=a*b/d;orbits.set(c,(orbits.get(c)||0)+d*m*l);}let value=0n;for(let t of cc){let q=t.cnt;for(let [l,m] of orbits){q*=pow(t.fix(l),m);if(!q)break;}value+=q;}sum+=value*x.cnt*y.cnt*(i===j?1n:2n);pairs++;}}
let err=0n;for(let r=0;r<=n;r++)for(let s=0;s<=n;s++)if(r+s>R&&r!==1&&s!==1){let e=Math.floor((n*n+(n-r)*(n-s))/2);err+=fac[n]/fac[n-r]*(fac[n]/fac[n-s])*fac[k]*pow(k,e);}
let den=fac[n]*fac[n]*fac[k],lo=(sum+den-1n)/den,hi=(sum+err)/den;return {lo,hi,pairs,colors:colors.length};}
function common(a,b){a=a.toString();b=b.toString();let i=0;while(i<a.length&&i<b.length&&a[i]===b[i])i++;return i;}
const a40=BigInt("42770403756313543695823630410737580947894698872144449793761376530208949065902701068071088364839352678074408380633038759320634911040250047606610704553549788069548832067724181177432853724252542568526476408218602298133799067156336389087360289112652825683144561162715219017935038768051560502200789678725387398735405507723198309001894127068774166335544255999487372192164885615122736190248506470779245282157500651627998991844223328662775160238113350696258166118643985571578591252789591894944255144255387414570201364269943024810361575988559189456245150365032322501681033416860883196660542831882285606244418779298408409384196148187903554866097057557091327904294519955437345353905404546778615409759981244230297591292980693332663066973092007025762649280263017152526970424593189482427672900847084209178810963260068293516859852060038226835487252617365084244361894646344864320825708131144887927797029554392519292371122085445418737139063288114176061508777518703737541122856869139501057201466167498699289301515090673718593100233402322890002365854093776281590962470962893011904951866437504548732983346172365419369458509461458689826759307562897085696394735150238249784747872319283684446832596885199132775308333618731982980481274582665286959116155614115712028597635315895");
for(let R of [4,8,12,16,20,24]){let c=calc(40,7,R);console.log(R,c.pairs,common(c.lo,c.hi),c.lo<=a40&&a40<=c.hi);}
```
For fixed colors replace `let colors=[...parts(k)].map(L=>profile(k,L))` with `let colors=[profile(k,Array(k).fill(1))]`, remove the factor fac[k] from the error term, and replace the final denominator fac[n]*fac[n]*fac[k] by fac[n]*fac[n]. Use archived a(44,9) from the S51 file. Exact small n1..6 for k=2..5 reproduces the OEIS columns. 

## Archive cross-lenses
- [Burnside hierarchy](https://github.com/eliottcassidy2000/math/blob/2d0e3384419d0bd0b5cc9ea14fcdac7411b2cd2c/07-reflections/burnside-tower-of-hierarchy.md): deleting one symmetry factor does not make the quotient a Cartesian product. The exact difference above gives the much smaller symbol-erasure correction.
- [Burnside perturbation deep structure](https://github.com/eliottcassidy2000/math/blob/2d0e3384419d0bd0b5cc9ea14fcdac7411b2cd2c/07-reflections/burnside-perturbation-deep-structure.md): identity contribution approximates, not equals, the actual count; the first row-column correction has a joint two-cell orbit.
- [PGL2 Frobenius fixed banks](https://github.com/eliottcassidy2000/math/blob/2d0e3384419d0bd0b5cc9ea14fcdac7411b2cd2c/research/pgl2_frobenius_fixed_banks_sharp_all_density_asymptotic_20261214.md) likewise compares per-site rates; here the inequality switches at k=4 and the degenerate equality shell has an involution geometry.
- [Weil even Burnside minimum shell](https://github.com/eliottcassidy2000/each-problem/commit/416a543b60effa2538549595dc0ff516c8101c2d) is a contrasting lowest-valuation tie; here the largest nonidentity-color terms tie at four symbols and not at five.

Next: determine the *next color shell* for k=4 and the full asymptotic beyond the many tied involutions; not by assuming identity site permutations. No external sequence submission.
